(()=>{'use strict';
const root=new URL('./',document.currentScript.src);
const catalogURL=new URL('catalog.json',root);
const scriptRevision=new URL(document.currentScript.src).searchParams.get('v');if(scriptRevision)catalogURL.searchParams.set('v',scriptRevision);
const ready=fetch(catalogURL).then(r=>{if(!r.ok)throw Error('Files could not be loaded');return r.json()});
const names={'rococo':'Rococo','kumiko':'Kumiko','space-age':'Space Age','brutalist':'Brutalist','greco-roman':'Greco-Roman','mediterranean-balconies':'Mediterranean Balconies'};
let chosen='Bambu Lab P2S 0.4 nozzle';try{chosen=localStorage.getItem('instax-printer')||chosen}catch{}
const machineSlug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const url=s=>new URL(s,root).href;
function versioned(path,revision){const target=new URL(path,root);if(revision)target.searchParams.set('v',revision);return target.href}
function link(label,path,primary=false,revision=''){const a=document.createElement('a');a.textContent=label;a.href=versioned(path,revision);a.download='';if(primary)a.className='primary';return a}
async function render(container,family,id){
 try{
  const data=await ready,row=data.designs.find(x=>x.family===family&&x.id===id);if(!row)return;
  if(!data.models.includes(chosen))chosen='Bambu Lab P2S 0.4 nozzle';
  container.replaceChildren();container.classList.add('model-downloads');
  if(row.availability==='pending'){
   const note=document.createElement('p');note.className='format-note';note.textContent=row.status_note;container.append(note);
   const status=document.querySelector('#detail-status');if(status)status.textContent='Downloads in preparation.';
   return;
  }
  const note=document.createElement('p');note.className='download-contents';note.textContent=family==='mediterranean-balconies'?'Complete multi-part kit + ▲ standard back':row.complete?(row.back_type==='standard'?'Front + ▲ standard back':'Front + matching back'):'Front only, no matching back included';
  const actions=document.createElement('div');actions.className='model-download-actions';
  if(row.bambu)actions.append(link('Bambu Studio 3MF',row.bambu,true,row.revision));
  if(row.portable)actions.append(link('STL + universal 3MF',row.portable,!row.bambu,row.revision));
  if(row.settings){const a=link('Printer settings',row.settings+machineSlug(chosen)+'.zip',false,row.revision);a.dataset.settings=row.settings;a.dataset.revision=row.revision||'';actions.append(a)}
  container.append(note,actions);
  if(row.format_note){const p=document.createElement('p');p.className='format-note';p.textContent=family==='mediterranean-balconies'?'Includes a parts list, filament changes and assembly instructions.':row.format_note;container.append(p)}
  const status=document.querySelector('#detail-status');if(status)status.textContent=row.complete?'Use these matching pieces together.':'This is the current front model; a matching back is not included.';
 }catch{container.replaceChildren();const a=document.createElement('a');a.href=url('./#'+family+'-'+id);a.textContent='Download models';container.append(a)}
}
window.FrameDownloads={render};
ready.then(data=>{
 const select=document.querySelector('#download-printer'),filter=document.querySelector('#download-collection');
 function printerDescription(){
  const p=document.querySelector('#printer-description'),noSettings=Boolean(data.collections[filter?.value])&&!data.collections[filter.value].bambu;if(select)select.closest('label').hidden=noSettings;if(p)p.textContent=data.collections[filter?.value]?.availability==='pending'?names[filter.value]+' downloads are in preparation.':noSettings?names[filter.value]+' downloads are STL and universal 3MF. Choose your printer and filament in your slicer.':'Settings for '+chosen.replace(' 0.4 nozzle','')+', 0.4 mm nozzle.';
 }
 if(select){
  select.replaceChildren();data.models.forEach(model=>{const o=document.createElement('option');o.value=model;o.textContent=model.replace('Bambu Lab ','').replace(' 0.4 nozzle','');select.append(o)});
  select.value=data.models.includes(chosen)?chosen:'Bambu Lab P2S 0.4 nozzle';chosen=select.value;
  select.addEventListener('change',()=>{chosen=select.value;try{localStorage.setItem('instax-printer',chosen)}catch{}document.querySelectorAll('a[data-settings]').forEach(a=>a.href=versioned(a.dataset.settings+machineSlug(chosen)+'.zip',a.dataset.revision));printerDescription()});
  select.disabled=false;printerDescription();
 }
 document.querySelectorAll('[data-download-family]').forEach(e=>render(e,e.dataset.downloadFamily,e.dataset.downloadId));
 const packs=document.querySelector('#collection-pack-list');
 if(packs)Object.values(data.collections||{}).forEach(pack=>{
  const card=document.createElement('article');card.className='collection-pack';card.dataset.collection=pack.family;
  const title=document.createElement('h3');title.textContent=names[pack.family]||pack.title;
  if(pack.availability==='pending'){
   const note=document.createElement('p');note.textContent=pack.status_note;card.append(title,note);packs.append(card);return;
  }
  const note=document.createElement('p');note.textContent=pack.family==='mediterranean-balconies'?'Eight complete kits + the shared ▲ standard back':pack.back_type?`All fronts + the shared ▲ ${pack.back_type} back`:pack.count===pack.complete_pairs?'Matching fronts and backs':'Fronts for every design, matching backs for some';
  const actions=document.createElement('div');actions.className='model-download-actions';
  [['Bambu Studio 3MF',pack.bambu],['STL + universal 3MF',pack.portable]].filter(([,file])=>file).forEach(([label,file],i)=>actions.append(link(label+', '+(file.bytes?(file.bytes/1000000).toFixed(file.bytes<10000000?1:0)+' MB':'ZIP'),file.url,i===0,pack.revision)));
  card.append(title,note,actions);
  if(pack.count!==pack.complete_pairs){const p=document.createElement('p');p.className='collection-pack-note';p.textContent=(pack.count-pack.complete_pairs)+' designs include the front only; their matching backs are not included.';card.append(p)}
  packs.append(card);
 });
 if(filter){
  const update=()=>{document.querySelectorAll('.download-card').forEach(e=>e.hidden=filter.value!=='all'&&e.dataset.family!==filter.value);document.querySelectorAll('.collection-pack').forEach(e=>e.hidden=filter.value!=='all'&&e.dataset.collection!==filter.value);printerDescription()};
  filter.addEventListener('change',update);
  const applyHash=()=>{const key=location.hash.slice(1),row=data.designs.find(x=>x.key===key);if(row){filter.value=row.family;update();requestAnimationFrame(()=>document.getElementById(key)?.scrollIntoView({block:'start'}))}};
  const query=new URL(location.href).searchParams.get('collection');filter.value=Object.hasOwn(data.collections,query)?query:'all';
  update();applyHash();filter.disabled=false;addEventListener('hashchange',applyHash);
 }
}).catch(()=>{});
})();
