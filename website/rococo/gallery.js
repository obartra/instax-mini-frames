'use strict';
const cutSrc=s=>s.replace(/\.webp$/,'-cut.webp');
const labels={Front:'Front',Oblique:'Angled',Low:'Low side',Rear:'Back',Exploded:'Exploded'};
const descriptions={Front:'See the shape of the opening and how the frame surrounds your photograph.',Oblique:'See the rounded edges, stepped layers and depth of the frame.',Low:'See the frame’s profile from a shallow angle.',Rear:'The matching back holds the whole photograph and carries three magnets.',Exploded:'See how the front, whole photograph, matching back and magnets fit together.'};
const $=s=>document.querySelector(s),catalog=$('.catalog'),dialog=$('#frame-dialog');
let frames=[],selectedFrame=null,lastFocus=null;
function outline(svg,v){
 const o=v.overlay;svg.style.display=o?'':'none';if(!o)return;
 svg.setAttribute('viewBox','0 0 '+o.raster_size.join(' '));
 const points=p=>p.map(q=>q.join(',')).join(' '),path=p=>'M'+p.map(q=>q.join(' ')).join('L')+'Z';
 svg.querySelector('.sheet-outline').setAttribute('points',points(o.sheet));svg.querySelector('.image-outline').setAttribute('points',points(o.image));svg.querySelector('.film-band').setAttribute('d',path(o.sheet)+path(o.image));
}
function setCollectionView(view){
 frames.forEach(f=>{const c=catalog.querySelector(`[data-id="${f.id}"]`),v=f.views[view];c.querySelector('img').src=cutSrc(v.src);c.querySelector('img').alt=`${f.title}, actual ${labels[view].toLowerCase()} view`;outline(c.querySelector('svg'),v);});
 $('#view-status').textContent=`All ${frames.length} frames: ${labels[view].toLowerCase()} view.`;
}
const ready=fetch('frames.json?v=current-nine',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error('Unable to load frame data');return r.json();}).then(data=>{frames=data;setCollectionView($('input[name=view]:checked').value);return data;}).catch(()=>{$('#view-status').textContent='Interactive views are unavailable; front previews remain visible.';return[];});
$('input#film-outline').addEventListener('change',e=>{document.body.classList.toggle('show-film',e.target.checked);const note=$('#collection-outline-note');if(note)note.hidden=!e.target.checked;});
document.querySelectorAll('input[name=view]').forEach(input=>{input.closest('label').addEventListener('pointerdown',e=>{if(e.button!==0)return;e.preventDefault();input.focus({preventScroll:true});});input.addEventListener('change',async()=>{if(input.checked){await ready;setCollectionView(input.value);}});});
function specification(label,value){const d=document.createElement('div'),t=document.createElement('dt'),v=document.createElement('dd');t.textContent=label;v.textContent=value;d.append(t,v);return d;}
function detailView(view){const v=selectedFrame.views[view];$('#detail-image').src=v.src;$('#detail-image').alt=`${selectedFrame.title}, actual ${labels[view].toLowerCase()} view`;outline($('.detail-visual svg'),v);$('#detail-description').textContent=descriptions[view];$('#detail-choices').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===view)));}
function showFrame(id,opener){
 selectedFrame=frames.find(f=>f.id===id);if(!selectedFrame)return;lastFocus=opener;const f=selectedFrame;
 $('#detail-id').textContent=f.orientation;$('#detail-title').textContent=f.title;$('#detail-about').textContent=f.about;
 $('#detail-size').textContent=f.size.map(n=>n.toFixed(1)).join(' × ')+' mm'+(f.depth?', '+f.depth.toFixed(1)+' mm assembled depth':'');
 $('#detail-choices').replaceChildren();Object.entries(labels).filter(([v])=>f.views[v]).forEach(([v,l])=>{const b=document.createElement('button');b.type='button';b.textContent=l;b.dataset.view=v;b.addEventListener('click',()=>detailView(v));$('#detail-choices').append(b);});
 const specs=[];if(f.frontDepth)specs.push(specification('Front depth',f.frontDepth.toFixed(2)+' mm'));if(f.depth)specs.push(specification('Assembled depth',f.depth.toFixed(1)+' mm'));if(f.loading)specs.push(specification('Photo entry (front view)',f.loading+' edge'));specs.push(specification('Photo','86 × 54 mm, untrimmed'));$('#detail-specs').replaceChildren(...specs);
 window.FrameDownloads.render($('#detail-downloads'),'rococo',f.id);
 detailView($('input[name=view]:checked').value);document.body.classList.add('modal-open');dialog.showModal();dialog.querySelector('.close').focus({preventScroll:true});
}
catalog.addEventListener('click',async e=>{const opener=e.target.closest('[data-open]');if(opener){await ready;showFrame(opener.dataset.open,opener);}});
dialog.querySelector('.close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close();});dialog.addEventListener('close',()=>{document.body.classList.remove('modal-open');lastFocus?.focus({preventScroll:true});});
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
