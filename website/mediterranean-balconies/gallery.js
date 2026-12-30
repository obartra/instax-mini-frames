'use strict';
(() => {
  const $ = id => document.getElementById(id);
  const data = JSON.parse($('balcony-data').textContent);
  const byId = new Map(data.models.map(m => [m.id, m]));
  const labels = {'Front':'Front','Three-quarter':'Angled','Side':'Side','Exploded':'Exploded','Closed':'Closed'};
  const explanations = {'Front':'The photograph becomes the view through the doorway.','Three-quarter':'See the depth, projecting slab and decorative relief.','Side':'See how far the facade projects from the back.','Exploded':'The printed components and how they fit together, before finishing.','Closed':'The shutters in their closed position.'};
  const notes = {
    Catalan: 'Matte PLA with a terracotta body and back. Each facade has its own palette.',
    Delft: 'Porcelain-white PLA with blue relief. Paint the gold accents by hand.',
    Spanish: 'Saffron yellow and bottle green over a terracotta body. Apply clear gloss to the visible faces.'
  };
  const dialog = $('frame-dialog');
  let active, opener, detailPose;
  const selection = name => document.querySelector('input[name="' + name + '"]:checked').value;
  const finish = m => m.finishes[selection('finish')] || m;

  function element(tag, content) {
    const el = document.createElement(tag);
    if (content !== undefined) el.textContent = content;
    return el;
  }

  function swatch(name) {
    const dot = element('span');
    dot.className = 'swatch';
    dot.style.setProperty('--swatch', data.colors[name]);
    dot.title = name;
    dot.setAttribute('aria-label', name);
    return dot;
  }

  function display(image, src, model, view) {
    if (image.getAttribute('src') === src) return;
    // A fresh element avoids showing the previous finish while the new image loads.
    const next = new Image(880, 880);
    if (image.id) next.id = image.id;
    if (image.hasAttribute('loading')) next.setAttribute('loading', image.getAttribute('loading'));
    next.alt = [model.name, selection('finish'), labels[view].toLowerCase() + ' view'].join(', ');
    next.src = src;
    image.replaceWith(next);
  }

  function updateGallery() {
    const view = selection('view');
    for (const m of data.models) {
      const card = $(m.slug);
      const variant = finish(m);
      const src = (variant.browse || variant.views)[view];
      display(card.querySelector('.preview img'), src, m, view);
      card.querySelectorAll('[data-open]').forEach(a => { a.href = src; });
      card.querySelector('.palette-strip').replaceChildren(...variant.palette.map(swatch));
    }
    $('view-status').textContent = selection('finish') + ' · ' + labels[view] + ' view. ' + notes[selection('finish')];
  }

  function detailView(view) {
    detailPose = view;
    display($('detail-image'), finish(active).views[view], active, view);
    $('detail-description').textContent = explanations[view];
    $('detail-choices').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.view === view)));
  }

  function detailFinish() {
    const variant = finish(active);
    $('detail-finish').textContent = notes[selection('finish')];
    $('detail-palette').replaceChildren(...variant.palette.map(name => {
      const row = element('div'), dot = swatch(name);
      dot.setAttribute('aria-hidden','true');
      row.append(dot, element('span', name));
      return row;
    }));
    $('detail-part-rows').replaceChildren(...active.parts.map(([part, qty, color, ...settings]) => {
      const tr = element('tr');
      for (const value of [part, qty, variant.recipes?.[part] ?? color, ...settings]) tr.append(element('td', value));
      return tr;
    }));
    detailView(detailPose);
  }

  function show(m, source) {
    active = m; opener = source; detailPose = selection('view');
    $('detail-title').textContent = m.name;
    $('detail-kind').textContent = m.kind;
    $('detail-about').textContent = m.description;
    $('detail-depth').textContent = m.depth + ' mm deep with the standard back fitted.';
    $('detail-hardware').textContent = ['Three 6 × 3 mm disc magnets', ...Object.entries(m.pins).map(([size,n]) => n + ' smooth steel pins, ' + size)].join('; ') + '.';
    $('detail-download').href = '../downloads/#mediterranean-balconies-' + m.id;
    $('detail-parts').open = false; $('detail-assembly').open = false;
    $('detail-steps').replaceChildren(...m.steps.map(step => element('li', step)));
    $('detail-choices').replaceChildren(...Object.keys(m.views).map(view => {
      const b = element('button', labels[view]); b.type = 'button'; b.dataset.view = view;
      b.addEventListener('click', () => detailView(view)); return b;
    }));
    for (const input of dialog.querySelectorAll('[name="detail-finish"]')) input.checked = input.value === selection('finish');
    detailFinish();
    dialog.showModal();
    dialog.scrollTop = 0;
    document.body.classList.add('modal-open');
    dialog.querySelector('.close').focus({preventScroll:true});
  }

  document.querySelectorAll('input[name="view"], input[name="finish"]').forEach(input => input.addEventListener('change', updateGallery));
  dialog.querySelectorAll('[name="detail-finish"]').forEach(input => input.addEventListener('change', () => {
    document.querySelector('input[name="finish"][value="' + input.value + '"]').checked = true;
    detailFinish();
  }));
  document.querySelectorAll('[data-open]').forEach(a => a.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || typeof dialog.showModal !== 'function') return;
    const m = byId.get(a.dataset.open); if (!m) return;
    event.preventDefault(); show(m,a);
  }));
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    document.body.classList.remove('modal-open');
    updateGallery();
    opener?.focus({preventScroll:true});
  });
  window.addEventListener('pageshow', updateGallery);
})();
