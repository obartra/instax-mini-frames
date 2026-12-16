'use strict';

const labels = {
  Front: 'Front', Oblique: 'Angled', Low: 'Low side', Opposed: 'Other angle',
  Back: 'One-piece back', Assembled: 'Assembled', AssembledLow: 'Assembled low side',
  AssembledOpposed: 'Assembled other side', AssembledMouthFacing: 'Loading side'
};
const descriptions = {
  Front: 'See how the sculpted rim frames the photograph.',
  Oblique: 'An angled view shows the rounded rims, recesses and raised contours.',
  Low: 'Compare the depth and level changes from the side.',
  Opposed: 'See the sculpted contours from the other angle.',
  Back: 'The matching one-piece back, with photo guides and three magnet pockets.',
  Assembled: 'The front and its matching one-piece back with the whole photograph.',
  AssembledLow: 'The complete pair from a low side angle.',
  AssembledOpposed: 'The complete pair from the opposite angle.',
  AssembledMouthFacing: 'The complete pair facing the photo entry.'
};
const $ = selector => document.querySelector(selector);
const cutSrc = src => src.replace(/\.webp$/, '-cut.webp');
const catalog = $('.catalog'), dialog = $('#frame-dialog');
let frames = [], selected = null, lastFocus = null, detailViewName = 'Front';

const dataURL = new URL('frames.json', document.currentScript.src);
const revision = new URL(document.currentScript.src).searchParams.get('v');
if (revision) dataURL.searchParams.set('v', revision);
const ready = fetch(dataURL).then(response => {
  if (!response.ok) throw Error('Frame data could not be loaded');
  return response.json();
}).then(data => {
  const cards = document.querySelectorAll('article.frame[data-id]');
  if (data.length !== cards.length || data.some((frame, i) => frame.id !== cards[i].dataset.id)) {
    throw Error('Gallery and frame data are out of sync');
  }
  frames = data;
  buildPalette();
  setCollectionView($('input[name=view]:checked').value);
  return true;
}).catch(() => {
  $('#gallery-error').hidden = false;
  $('#gallery-error').textContent = 'Frame details could not be loaded. The front previews are still available; reload the page to try again.';
  for (const control of document.querySelectorAll('input[name=view],#film-outline,[data-open]')) control.disabled = true;
  return false;
});

function outline(svg, view) {
  const o = view.overlay;
  svg.toggleAttribute('hidden', !o);
  if (!o) return;
  svg.setAttribute('viewBox', '0 0 ' + o.raster_size.join(' '));
  const points = polygon => polygon.map(point => point.join(',')).join(' ');
  const path = polygon => 'M' + polygon.map(point => point.join(' ')).join('L') + 'Z';
  svg.querySelector('.sheet-outline').setAttribute('points', points(o.sheet));
  svg.querySelector('.image-outline').setAttribute('points', points(o.image));
  svg.querySelector('.film-band').setAttribute('d', path(o.sheet) + path(o.image));
}

function setCollectionView(view) {
  for (const frame of frames) {
    const card = catalog.querySelector('[data-id="' + frame.id + '"]');
    const v = frame.views[view], image = card.querySelector('img');
    image.src = cutSrc(v.src);
    image.alt = frame.title + ', ' + labels[view].toLowerCase() + ' view';
    card.querySelector('.preview').setAttribute('aria-label', 'Explore ' + image.alt);
    outline(card.querySelector('svg'), v);
  }
  $('#view-status').textContent = frames.length + ' frames: ' + labels[view].toLowerCase() + ' view.';
}

function spec(label, value) {
  const div = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd');
  dt.textContent = label;
  dd.textContent = value;
  div.append(dt, dd);
  return div;
}

function setDetailView(name) {
  detailViewName = name;
  const view = selected.views[name], image = $('#detail-image');
  image.src = view.src;
  image.alt = selected.title + ', ' + labels[name].toLowerCase() + ' view';
  outline($('.detail-visual svg'), view);
  $('#detail-description').textContent = descriptions[name];
  for (const button of $('#detail-choices').querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.view === name));
  }
}

function fillFrame(id, view) {
  selected = frames.find(frame => frame.id === id);
  if (!selected) return;
  $('#detail-orientation').textContent = selected.orientation;
  $('#detail-title').textContent = selected.title;
  $('#detail-size').textContent = selected.size.map(n => n.toFixed(1)).join(' × ') + ' mm';
  $('#detail-about').textContent = selected.about;
  $('#detail-choices').replaceChildren();
  for (const [name, label] of Object.entries(labels)) {
    if (!selected.views[name]) continue;
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.view = name;
    button.textContent = label;
    button.addEventListener('click', () => setDetailView(name));
    $('#detail-choices').append(button);
  }
  const back = selected.backModel === 'Matching custom back' ? 'Custom' : selected.backModel;
  printSteps(selected);
  $('#detail-specs').replaceChildren(
    spec('Front', Object.keys(selected.colorPlan.filaments).length + ' colors · ' + selected.colorPlan.changes.length + (selected.colorPlan.changes.length === 1 ? ' change' : ' changes')),
    spec('Photo', '86 × 54 mm, untrimmed'),
    spec('Image visible', selected.visible.toFixed(1) + '%'),
    spec('Photo entry (front view)', selected.loading + ' edge'),
    spec('Matching back', back + ', one piece'),
    spec('Magnets', 'Three, 6 × 3 mm')
  );
  window.FrameDownloads.render($('#detail-downloads'), 'space-age', selected.id);
  $('#frame-position').textContent = selected.title + ', frame ' + (frames.indexOf(selected) + 1) + ' of ' + frames.length;
  setDetailView(selected.views[view] ? view : 'Front');
}

catalog.addEventListener('click', async event => {
  const opener = event.target.closest('[data-open]');
  if (!opener || !await ready) return;
  lastFocus = opener;
  fillFrame(opener.dataset.open, $('input[name=view]:checked').value);
  document.body.classList.add('modal-open');
  dialog.showModal();
  dialog.querySelector('.close').focus({preventScroll: true});
});
for (const input of document.querySelectorAll('input[name=view]')) {
  input.closest('label').addEventListener('pointerdown', event => {
    if (event.button !== 0) return;
    event.preventDefault();
    input.focus({preventScroll: true});
  });
  input.addEventListener('change', async () => {
    if (input.checked && await ready) setCollectionView(input.value);
  });
}
for (const input of document.querySelectorAll('#film-outline,#detail-film-outline')) {
  input.addEventListener('change', () => {
    document.body.classList.toggle('show-film', input.checked);
    $('#film-outline').checked = $('#detail-film-outline').checked = input.checked;
    $('#collection-outline-note').hidden = !input.checked;
  });
}
function step(direction) {
  const index = (frames.indexOf(selected) + direction + frames.length) % frames.length;
  fillFrame(frames[index].id, detailViewName);
}
$('#previous-frame').addEventListener('click', () => step(-1));
$('#next-frame').addEventListener('click', () => step(1));
dialog.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const r = dialog.getBoundingClientRect();
  if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
});
dialog.addEventListener('close', () => {
  document.body.classList.remove('modal-open');
  lastFocus?.focus({preventScroll: true});
});


function chip(hex, name) {
  const tag = document.createElement('span');
  tag.className = 'filament';
  tag.style.setProperty('--sample', hex);
  tag.textContent = name;
  return tag;
}

function buildPalette() {
  const palette = new Map();
  const choices = $('#spool-picker');
  for (const frame of frames) {
    const {id, colorPlan: plan} = frame;
    const card = document.querySelector('article[data-id="' + id + '"] .frame-copy');
    const strip = document.createElement('div');
    strip.className = 'swatch-strip';
    for (const [hex, name] of Object.entries(plan.filaments)) {
      if (!palette.has(hex)) palette.set(hex, {name, ids: []});
      palette.get(hex).ids.push(id);
      const dot = chip(hex, name);
      dot.title = name;
      strip.append(dot);
    }
    card.querySelector('.small').replaceWith(strip);
    const label = document.createElement('label');
    const box = document.createElement('input');
    box.type = 'checkbox';
    box.value = id;
    label.append(box, id + ' · ' + frame.title);
    choices.append(label);
  }
  function refresh() {
    const picks = [...choices.querySelectorAll(':checked')].map(box => box.value);
    const list = $('#spool-list');
    list.replaceChildren();
    for (const [hex, {name, ids}] of [...palette].sort((a,b) => b[1].ids.length - a[1].ids.length)) {
      const used = ids.filter(id => !picks.length || picks.includes(id));
      if (!used.length) continue;
      const item = document.createElement('li');
      const note = document.createElement('small');
      note.textContent = hex.toUpperCase() + ' · ' + used.join(', ');
      item.append(chip(hex, name), note);
      list.append(item);
    }
    const n = picks.length || frames.length;
    $('#spool-total').textContent = list.children.length + ' colors for ' + n + (n === 1 ? ' front' : ' fronts');
  }
  choices.addEventListener('change', refresh);
  $('#spool-reset').onclick = () => {
    choices.querySelectorAll('input').forEach(box => box.checked = false);
    refresh();
  };
  refresh();
}

function printSteps(frame) {
  const plan = frame.colorPlan;
  const estimate = frame.frontEstimate;
  $('#swap-estimate').textContent = 'P2S estimate for one front · ' + estimate.grams.toFixed(1) + ' g · ' + estimate.time + ' · ' + estimate.layers + ' layers. Includes supports. Allow extra for color changes and purging.';
  const list = $('#swap-list');
  list.replaceChildren();
  const steps = [{color: plan.initial_color, after_completed_layer: 0}, ...plan.changes];
  for (const {color, after_completed_layer: end} of steps) {
    const row = document.createElement('li');
    const note = document.createElement('small');
    note.textContent = end ? 'After layer ' + end + ' · ' + (plan.first_layer_mm + (end - 1) * plan.layer_height_mm).toFixed(2) + ' mm' : 'Start with this color';
    row.append(chip(color, plan.filaments[color]), note);
    list.append(row);
  }
  $('#swap-title').textContent = frame.id + ' · Front color changes';
}
