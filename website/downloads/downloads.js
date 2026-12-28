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
// The large kits already contain ZIP-compressed 3MF files. Combine the
// individual ZIPs locally so Pages only has to store each kit once.
async function collectionBlob(rows,field='portable',suffix='.zip') {
  const table=Array.from({length:256},(_,i)=>{
    for(let n=0;n<8;n++)i=i&1?0xedb88320^(i>>>1):i>>>1;
    return i>>>0;
  });
  const data=[],directory=[];
  let offset=0,indexSize=0;
  for(const row of rows){
    const response=await fetch(versioned(row[field],row.revision));
    if(!response.ok)throw Error(row.id);
    const bytes=new Uint8Array(await response.arrayBuffer());
    if(bytes[0]!==80||bytes[1]!==75)throw Error(row.id);
    let crc=-1;
    for(const c of bytes)crc=(crc>>>8)^table[(crc^c)&255];
    const name=new TextEncoder().encode(row.key+suffix);
    for(const central of [false,true]){
      const base=central?46:30,header=new Uint8Array(base+name.length);
      const v=new DataView(header.buffer);
      const word=(at,x)=>v.setUint16(at,x,true);
      const long=(at,x)=>v.setUint32(at,x,true);
      long(0,central?0x02014b50:0x04034b50);
      const start=central?6:4;
      if(central){word(4,20);long(42,offset)}
      word(start,20);word(start+8,0x5c21);
      long(start+10,~crc);long(start+14,bytes.length);long(start+18,bytes.length);
      word(start+22,name.length);header.set(name,base);
      if(central){directory.push(header);indexSize+=header.length}
      else data.push(header,bytes);
    }
    offset+=30+name.length+bytes.length;
  }
  const end=new DataView(new ArrayBuffer(22));
  end.setUint32(0,0x06054b50,true);
  end.setUint16(8,rows.length,true);end.setUint16(10,rows.length,true);
  end.setUint32(12,indexSize,true);end.setUint32(16,offset,true);
  return new Blob([...data,...directory,end.buffer],{type:'application/zip'});
}
function collectionLink(pack,data,field='portable',label='Download all 3MF kits',busy='Gathering kits…',outName=pack.family+'-kits.zip',suffix='.zip',primary=true){
  const a=link(label, '#'+pack.family, primary);
  a.addEventListener('click',async event=>{
    event.preventDefault();
    if(a.dataset.busy)return;
    a.dataset.busy='yes';a.textContent=busy;
    try{
      const blob=await collectionBlob(data.designs.filter(r=>r.family===pack.family&&r[field]),field,suffix);
      const url=URL.createObjectURL(blob),save=document.createElement('a');
      save.href=url;save.download=outName;document.body.append(save);save.click();save.remove();
      setTimeout(()=>URL.revokeObjectURL(url),60000);
      a.textContent=label;
    }catch{a.textContent='Retry or choose individual kits below'}
    finally{delete a.dataset.busy}
  });
  return a;
}

// Keep the same download nodes across switches so printer settings and
// in-progress bundle downloads survive a change of method.
function chooseMethod(container,actions,note,mold,family,details){
 const prints=[...actions.children],original=note.textContent;
 const toggle=document.createElement('button');
 toggle.type='button';toggle.className='method-switch';
 const casting=family==='brutalist'?'Print the mold · Lightweight cement':'Print the mold box · Plaster or mineral stone';
 let cast=true;
 function show(){
  note.textContent=cast?casting:original;
  if(!cast)for(const a of prints)if(a.dataset.settings)a.href=versioned(a.dataset.settings+machineSlug(chosen)+'.zip',a.dataset.revision);
  actions.replaceChildren(...(cast?[mold]:prints),toggle);
  toggle.textContent=cast?'Print the frame instead':'Switch to casting molds';
  container.querySelectorAll('.format-note').forEach(p=>p.hidden=cast);
  if(details)details.hidden=!cast;
 }
 toggle.onclick=()=>{cast=!cast;show();toggle.focus()};
 show();
}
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
  const note=document.createElement('p');note.className='download-contents';note.textContent=row.contents|| (family==='mediterranean-balconies'?'Complete multi-part kit + ▲ standard back':row.complete?(row.back_type==='standard'?'Front + ▲ standard back':'Front + matching back'):'Front only, no matching back included');
  const actions=document.createElement('div');actions.className='model-download-actions';
  if(row.bambu)actions.append(link('Bambu Studio 3MF',row.bambu,true,row.revision));
  if(row.portable)actions.append(link(row.kit?'Download 3MF kit':'STL + universal 3MF',row.portable,!row.bambu,row.revision));
  if(row.settings){const a=link('Printer settings',row.settings+machineSlug(chosen)+'.zip',false,row.revision);a.dataset.settings=row.settings;a.dataset.revision=row.revision||'';actions.append(a)}
  let details;
  container.append(note,actions);
  if(row.casting){
   const c=row.casting,p=document.createElement('p');p.className='format-note casting-note';
   const wt=family==='brutalist'?`Lightweight cement ~${c.weight_g.lightweight_cement} g (std ~${c.weight_g.cement} g, ${c.cast_depth_mm} mm)`:`Plaster ~${c.weight_g.plaster} g / Jesmonite ~${c.weight_g.jesmonite} g`;
   const meth=c.has_undercuts?`Print the PLA box and master for a silicone mold (~${c.silicone_ml} mL). The flexible mold releases the undercuts.`:'Print the TPU 95A mold directly or use the silicone box.';
   const tint=family==='brutalist'?' Check the cured gray before adding optional cement pigment to a new batch.':'';
   p.textContent=`${meth} ${wt}.${tint} Print Back-Flat for the cast front. `;
   const g=document.createElement('a');g.href=url('../guide/#casting');g.textContent='Casting guide';p.append(g);
   container.append(p);details=p;
  }
  if(row.format_note){const p=document.createElement('p');p.className='format-note';p.textContent=family==='mediterranean-balconies'?'Includes a parts list, filament changes and assembly instructions.':row.format_note;container.append(p)}
  if(row.molds)chooseMethod(container,actions,note,link('Casting molds (3MF)',row.molds,true,row.revision),family,details);
  const status=document.querySelector('#detail-status');if(status)status.textContent=row.complete?'Use these matching pieces together.':'This is the current front model; a matching back is not included.';
 }catch{container.replaceChildren();const a=document.createElement('a');a.href=url('./#'+family+'-'+id);a.textContent='Download models';container.append(a)}
}
window.FrameDownloads={render,async getCasting(family,id){const data=await ready;return data.designs.find(x=>x.family===family&&x.id===id)?.casting||null;}};
ready.then(data=>{
 const select=document.querySelector('#download-printer'),filter=document.querySelector('#download-collection');
 function printerDescription(){
  const p=document.querySelector('#printer-description'),noSettings=Boolean(data.collections[filter?.value])&&!data.collections[filter.value].bambu;if(select)select.closest('label').hidden=noSettings;if(p)p.textContent=data.collections[filter?.value]?.availability==='pending'?names[filter.value]+' downloads are in preparation.':data.collections[filter?.value]?.kit?'Open each 3MF separately. The kit includes print and assembly notes.':noSettings?names[filter.value]+' downloads are STL and universal 3MF. Choose your printer and filament in your slicer.':'Settings for '+chosen.replace(' 0.4 nozzle','')+', 0.4 mm nozzle.';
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
  const note=document.createElement('p');note.textContent=(pack.kit?'Complete kits with printing and assembly notes':pack.family==='mediterranean-balconies'?'Eight complete kits + the shared ▲ standard back':pack.back_type?`All fronts + the shared ▲ ${pack.back_type} back`:pack.count===pack.complete_pairs?'Matching fronts and backs':'Fronts for every design, matching backs for some');
  const actions=document.createElement('div');actions.className='model-download-actions';
  [['Bambu Studio 3MF',pack.bambu],[pack.kit?'3MF kits':'STL + universal 3MF',pack.portable]].filter(([,file])=>file).forEach(([label,file],i)=>actions.append(link(label+', '+(file.bytes?(file.bytes/1000000).toFixed(file.bytes<10000000?1:0)+' MB':'ZIP'),file.url,i===0,pack.revision)));
  if(pack.bundle)actions.append(collectionLink(pack,data));
  if(pack.molds?.bundle)chooseMethod(card,actions,note,collectionLink(pack,data,'molds','Casting molds (all 3MFs)','Gathering molds…',pack.family+'-casting-molds.zip','-molds.zip',true),pack.family);
  else if(pack.molds?.url)chooseMethod(card,actions,note,link('Casting molds (3MF)',pack.molds.url,true,pack.revision),pack.family);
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
