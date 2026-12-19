'use strict';
(() => {
  const data = JSON.parse(document.getElementById('balcony-data').textContent);
  const byId = new Map(data.models.map(m => [m.id, m]));
  const labels = {'Front':'Front','Three-quarter':'Angled','Side':'Side','Exploded':'Exploded','Closed':'Closed'};
  const explanations = {'Front':'The photograph becomes the view through the doorway.','Three-quarter':'See the depth, projecting slab and decorative relief.','Side':'See how far the façade projects from the back.','Exploded':'The separate printed components and how they fit together.','Closed':'The shutters in their closed position.'};
  const $ = id => document.getElementById(id);
  const dialog = $('frame-dialog');
  let active = null, opener = null;
  const currentView = () => document.querySelector('input[name="view"]:checked').value;
  function updateView(view) {
    for (const m of data.models) {
      const card = document.getElementById(m.slug);
      const image = card.querySelector('.preview img');
      const browse = m.browse || m.views;
      image.src = browse[view];
      image.alt = m.name + ', ' + labels[view].toLowerCase() + ' view';
      card.querySelector('.preview').href = browse[view];
    }
    $('view-status').textContent = 'All balconies: ' + labels[view].toLowerCase() + ' view.';
  }
  document.querySelectorAll('input[name="view"]').forEach(input => input.addEventListener('change', () => {
    if (input.checked) updateView(input.value);
  }));
  function detailView(view) {
    $('detail-image').src = active.views[view];
    $('detail-image').alt = active.name + ', ' + labels[view].toLowerCase() + ' view';
    $('detail-description').textContent = explanations[view];
    $('detail-choices').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.view === view)));
  }
  function element(tag, content) { const el = document.createElement(tag); if (content !== undefined) el.textContent = content; return el; }
  function show(m, source) {
    active = m; opener = source;
    $('detail-title').textContent = m.name;
    $('tile-workshop').href = '../studio/?collection=mediterranean-balconies&frame=mediterranean-balconies-' + m.id + '&lesson=tile';
    $('detail-kind').textContent = m.kind;
    $('detail-about').textContent = m.description;
    $('detail-depth').textContent = m.depth + ' mm deep with the standard back fitted.';
    $('detail-hardware').textContent = ['Three 6 × 3 mm disc magnets', ...Object.entries(m.pins).map(([size,n]) => n + ' smooth steel pins, ' + size)].join('; ') + '.';
    $('detail-download').href = '../downloads/#mediterranean-balconies-' + m.id;
    $('detail-parts').open = false; $('detail-assembly').open = false;
    $('detail-palette').replaceChildren(...m.palette.map(name => {
      const row = element('div'), swatch = element('span');
      swatch.className = 'swatch'; swatch.style.setProperty('--swatch', data.colors[name]); swatch.setAttribute('aria-hidden','true');
      row.append(swatch, element('span', name)); return row;
    }));
    $('detail-part-rows').replaceChildren(...m.parts.map(values => {
      const tr = element('tr'); values.forEach(value => tr.append(element('td', value))); return tr;
    }));
    $('detail-steps').replaceChildren(...m.steps.map(step => element('li', step)));
    $('detail-choices').replaceChildren(...Object.keys(m.views).map(view => {
      const b = element('button', labels[view]); b.type = 'button'; b.dataset.view = view;
      b.addEventListener('click', () => detailView(view)); return b;
    }));
    detailView(currentView());
    dialog.showModal(); document.body.classList.add('modal-open'); dialog.querySelector('.close').focus({preventScroll:true});
  }
  document.querySelectorAll('[data-open]').forEach(a => a.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || typeof dialog.showModal !== 'function') return;
    const m = byId.get(a.dataset.open); if (!m) return;
    event.preventDefault(); show(m,a);
  }));
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => { document.body.classList.remove('modal-open'); opener?.focus({preventScroll:true}); });
})();
