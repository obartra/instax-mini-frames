'use strict';
const cutSrc=s=>s.replace(/\.webp$/,'-cut.webp');
const viewLabels={Front:'Front',Oblique:'Angled',Rear:'Back',Low:'Low side',Exploded:'Exploded'};
const descriptions={Front:'The lattice and frame hide the film border, leaving the picture in view.',Oblique:'An angled view shows the raised lattice and the depth of the frame.',Rear:'The matching back stays fixed while the photo slides through its entry edge. Three pockets hold the magnets.',Low:'A view along the side shows how the front and matching back sit together.',Exploded:'The front, photograph, matching back and magnets, separated to show how they fit together.'};
const dataPromise=fetch('frames.json').then(r=>{if(!r.ok)throw Error('Frame data could not be loaded');return r.json()});
const catalog=document.querySelector('.catalog');
const inputs=[...document.querySelectorAll('input[name=view]')];
let frames=[],selectedFrame=null,lastFocus=null;
const dialog=document.querySelector('#frame-dialog');
const $=s=>document.querySelector(s);
function setCollectionView(view){
  frames.forEach(frame=>{
    const card=catalog.querySelector(`[data-id="${frame.id}"]`),image=card.querySelector('img');
    image.src=cutSrc(frame.views[view].src);
    image.alt=`${frame.title}, ${viewLabels[view].toLowerCase()} view`;
    card.querySelector('.preview').setAttribute('aria-label',`Explore ${frame.title}, ${viewLabels[view].toLowerCase()} view`);
    drawPhotoOutline(card.querySelector('.photo-outline'),frame.views[view]);
  });
  $('#view-status').textContent=`All frames: ${viewLabels[view].toLowerCase()} view.`;
}
inputs.forEach(input=>{
  input.closest('label').addEventListener('pointerdown',event=>{
    if(event.button!==0)return;
    event.preventDefault();input.focus({preventScroll:true});
  });
  input.addEventListener('change',async()=>{
    if(!input.checked)return;
    await ready;setCollectionView(input.value);
  });
});
function detailView(view){
  const image=$('#detail-image');image.src=selectedFrame.views[view].src;image.alt=`${selectedFrame.title}, ${viewLabels[view].toLowerCase()} view`;
  $('#detail-description').textContent=descriptions[view];
  drawPhotoOutline($('#film-outline'),selectedFrame.views[view]);
  updatePhotoOutline();
  $('#detail-choices').querySelectorAll('button').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.view===view)));
}
function specification(label,value){const div=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=label;dd.textContent=value;div.append(dt,dd);return div;}
function showFrame(id,opener){
  selectedFrame=frames.find(f=>f.id===id);if(!selectedFrame)return;
  lastFocus=opener;
  $('#detail-id').textContent=selectedFrame.orientation;
  $('#detail-title').textContent=selectedFrame.title;$('#detail-about').textContent=selectedFrame.about;
  $('#detail-size').textContent=`${selectedFrame.size.join(' × ')} mm, ${selectedFrame.depth} mm assembled depth`;
  const choices=$('#detail-choices');choices.replaceChildren();
  Object.entries(viewLabels).forEach(([view,label])=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.dataset.view=view;b.addEventListener('click',()=>detailView(view));choices.append(b);});
  $('#detail-specs').replaceChildren(specification('Photo entry (front view)',`${selectedFrame.loading[0].toUpperCase()+selectedFrame.loading.slice(1)} edge`),specification('Front / back print time',`${selectedFrame.files.Front.time} / ${selectedFrame.files.Back.time}`),specification('Front / back material',`${selectedFrame.files.Front.grams.toFixed(2)} g / ${selectedFrame.files.Back.grams.toFixed(2)} g`),specification('Total material',`${(selectedFrame.files.Front.grams+selectedFrame.files.Back.grams).toFixed(2)} g`));
  $('#detail-print-specs').replaceChildren(specification('Front / back infill',`${selectedFrame.files.Front.infill} / ${selectedFrame.files.Back.infill}`));
  const downloads=$('#detail-downloads');downloads.replaceChildren();
  window.FrameDownloads.render(downloads,'kumiko',selectedFrame.id);
  detailView($('input[name=view]:checked').value);
  document.body.classList.add('modal-open');dialog.showModal();dialog.querySelector('.close').focus({preventScroll:true});
}
let photoOutlineVisible=false;
function drawPhotoOutline(svg,view){
  const points=p=>p.map(x=>x.join(',')).join(' '),path=p=>'M'+p.map(x=>x.join(',')).join('L')+'Z';
  const sheet=view.overlay?.sheet||view.filmOutline,image=view.overlay?.image||view.imageOutline;svg.setAttribute('viewBox','0 0 '+(view.overlay?.raster_size||[600,430]).join(' '));
  svg.querySelector('.film-edge').setAttribute('points',points(sheet));
  svg.querySelector('.image-edge').setAttribute('points',points(image));
  svg.querySelector('.film-band').setAttribute('d',path(sheet)+path(image));
}
function updatePhotoOutline(){
  document.querySelectorAll('.photo-outline').forEach(svg=>svg.classList.toggle('is-visible',photoOutlineVisible));
  $('#show-photo-outline').checked=photoOutlineVisible;$('#collection-photo-outline').checked=photoOutlineVisible;
  $('#photo-outline-note').hidden=!photoOutlineVisible;$('#collection-outline-note').hidden=!photoOutlineVisible;
}
['#show-photo-outline','#collection-photo-outline'].forEach(selector=>$(selector).addEventListener('change',event=>{photoOutlineVisible=event.target.checked;updatePhotoOutline();}));
function closeFrame(){dialog.close();}
dialog.querySelector('.close').addEventListener('click',closeFrame);
dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const b=dialog.getBoundingClientRect();if(event.clientX<b.left||event.clientX>b.right||event.clientY<b.top||event.clientY>b.bottom)closeFrame();});
dialog.addEventListener('close',()=>{document.body.classList.remove('modal-open');lastFocus?.focus({preventScroll:true});});
const ready=dataPromise.then(data=>{frames=data;frames.forEach(frame=>drawPhotoOutline(catalog.querySelector(`[data-id="${frame.id}"] .photo-outline`),frame.views.Front));catalog.addEventListener('click',event=>{const opener=event.target.closest('[data-open]');if(opener)showFrame(opener.dataset.open,opener);});return data;}).catch(error=>{const p=document.createElement('p');p.textContent='Interactive views are unavailable. Front previews and download links remain below.';catalog.before(p);console.error(error);return[];});

// Same once-in-view playback and reduced-motion behavior as the Rococo page.
const demo = document.querySelector('#insertion-demo');
if (demo) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const scene = demo.closest('.insertion-scene');
  let visible = false;
  let waitingForFrame = false;
  let sourcesLoaded = false;
  const revealFrame = () => {
    waitingForFrame = false;
    if (!demo.paused && !reduced.matches) scene.classList.add('is-playing');
  };
  demo.addEventListener('playing', () => {
    if (waitingForFrame) return;
    waitingForFrame = true;
    // Keep the identical still over the video until a decoded frame is ready.
    if (demo.requestVideoFrameCallback) demo.requestVideoFrameCallback(revealFrame);
    else requestAnimationFrame(() => requestAnimationFrame(revealFrame));
  });
  demo.addEventListener('ended', () => scene.classList.remove('is-playing'));
  const syncPlayback = () => {
    if (reduced.matches) scene.classList.remove('is-playing');
    if (visible && !reduced.matches && !demo.ended) {
      if (!sourcesLoaded) {
        demo.querySelectorAll('source[data-src]').forEach(source => {
          source.src = source.dataset.src;
        });
        sourcesLoaded = true;
        demo.load();
      }
      demo.play().catch(() => {});
    } else demo.pause();
  };
  reduced.addEventListener('change', syncPlayback);
  new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting && entries[0].intersectionRatio >= .25;
    syncPlayback();
  }, {threshold: [0, .25]}).observe(demo);
}
