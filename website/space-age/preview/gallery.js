'use strict';
const labels={Front:'Front',Oblique:'Angled',Low:'Low side',Opposed:'Other angle',Back:'One-piece back',Assembled:'Assembled',AssembledLow:'Assembled low side',AssembledOpposed:'Assembled other side',AssembledMouthFacing:'Loading side',Reference:'Design reference'};
const descriptions={Front:'The shared coastal sample sits behind the actual sculpted rim.',Oblique:'Actual model view: see the rounded rims, recessed areas and raised contours.',Low:'Actual model view: compare the depth and level changes from the side.',Opposed:'Actual model view from the other angle.',Back:'The matching one-piece back alone, including its guides.',Assembled:'Actual front and matching one-piece back with the shared sample photograph.',AssembledLow:'Complete pair from a low side angle; small engineering rear edges may be visible.',AssembledOpposed:'Complete pair from the opposite angle.',AssembledMouthFacing:'Complete pair facing the photo loading route.',Reference:'Original design reference, showing the intended shapes and color palette.'};
const $=s=>document.querySelector(s),catalog=$('.catalog'),dialog=$('#frame-dialog');
let frames=[],selected=null,lastFocus=null,detailViewName='Front';
const ready=fetch('frames.json').then(response=>{
 if(!response.ok)throw Error('Frame data could not be loaded');
 return response.json();
}).then(data=>{
 frames=data;setCollectionView($('input[name=view]:checked').value);return true;
}).catch(()=>{
 $('#gallery-error').hidden=false;
 $('#gallery-error').textContent='Frame details could not be loaded. The front previews are still available; reload the page to try again.';
 for(const control of document.querySelectorAll('input[name=view],#film-outline,[data-open]'))control.disabled=true;
 return false;
});
function outline(svg,view){
 const o=view.overlay;svg.toggleAttribute('hidden',!o);if(!o)return;
 svg.setAttribute('viewBox','0 0 '+o.raster_size.join(' '));
 const points=p=>p.map(q=>q.join(',')).join(' '),path=p=>'M'+p.map(q=>q.join(' ')).join('L')+'Z';
 svg.querySelector('.sheet-outline').setAttribute('points',points(o.sheet));
 svg.querySelector('.image-outline').setAttribute('points',points(o.image));
 svg.querySelector('.film-band').setAttribute('d',path(o.sheet)+path(o.image));
}
function setCollectionView(view){
 for(const f of frames){const card=catalog.querySelector('[data-id="'+f.id+'"]'),v=f.views[view],im=card.querySelector('img');im.src=v.src;im.alt=f.title+', actual '+labels[view].toLowerCase()+' view';card.querySelector('.preview').setAttribute('aria-label','Explore '+f.title+', '+labels[view].toLowerCase()+' view');outline(card.querySelector('svg'),v);}
 $('#view-status').textContent=frames.length+' frames: '+labels[view].toLowerCase()+' view.';
}
function spec(label,value){const d=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=label;dd.textContent=value;d.append(dt,dd);return d;}
function backLabel(frame){return frame.backModel==='Matching custom back'?'Custom':frame.backModel;}
function setDetailView(name){
 detailViewName=name;const v=selected.views[name],im=$('#detail-image');im.src=v.src;im.alt=selected.title+(name==='Reference'?', original design reference':', actual '+labels[name].toLowerCase()+' view');im.classList.toggle('is-reference',name==='Reference');outline($('.detail-visual svg'),v);
 $('#detail-description').textContent=descriptions[name];
 for(const b of $('#detail-choices').querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.view===name));
}
function fillFrame(id,view){
 selected=frames.find(f=>f.id===id);if(!selected)return;
 $('#detail-orientation').textContent=selected.orientation;$('#detail-title').textContent=selected.title;$('#detail-size').textContent=selected.size.map(n=>n.toFixed(1)).join(' × ')+' mm';$('#detail-about').textContent=selected.about;
 $('#detail-choices').replaceChildren();
 for(const [name,label]of Object.entries(labels)){if(!selected.views[name])continue;const b=document.createElement('button');b.type='button';b.dataset.view=name;b.textContent=label;b.addEventListener('click',()=>setDetailView(name));$('#detail-choices').append(b);}
 const specs=[spec('Colors','Whole-layer filament swaps'),spec('Whole photo','86 × 54 mm, untrimmed'),spec('Image visible',selected.visible.toFixed(1)+'%'),spec('Photo entry (front view)',selected.photoEntry+' edge'),spec('Matching back included',backLabel(selected)+' · one piece')];
 $('#detail-specs').replaceChildren(...specs);$('#frame-position').textContent=selected.title+', frame '+(frames.indexOf(selected)+1)+' of '+frames.length;
 setDetailView(selected.views[view]?view:'Front');
}
catalog.addEventListener('click',async e=>{const opener=e.target.closest('[data-open]');if(!opener||!await ready)return;lastFocus=opener;fillFrame(opener.dataset.open,$('input[name=view]:checked').value);document.body.classList.add('modal-open');dialog.showModal();dialog.querySelector('.close').focus({preventScroll:true});});
for(const input of document.querySelectorAll('input[name=view]'))input.addEventListener('change',async()=>{if(input.checked&&await ready)setCollectionView(input.value);});
$('#film-outline').addEventListener('change',e=>{document.body.classList.toggle('show-film',e.target.checked);$('#collection-outline-note').hidden=!e.target.checked;});
function step(direction){const i=(frames.indexOf(selected)+direction+frames.length)%frames.length;fillFrame(frames[i].id,detailViewName);}
$('#previous-frame').addEventListener('click',()=>step(-1));$('#next-frame').addEventListener('click',()=>step(1));
dialog.querySelector('.close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();});
dialog.addEventListener('close',()=>{document.body.classList.remove('modal-open');lastFocus?.focus({preventScroll:true});});

