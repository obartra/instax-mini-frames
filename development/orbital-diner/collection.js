// Source identities stay stable even if two slots use the same filament.
const colors=['f0eadb','202323','ed701c','41a7ab','e43c83','b89cc5','a8bd37','24468f','d8aa32','d63825','ee7967','86c4ab','ffd998','682a44','163753','a83236','306045','8965ac','b6d653','f8f3ec'].map(c=>'#'+c)
const names=['Cream','Ink','Orange','Lagoon','Pink','Lilac','Lime','Cobalt','Gold','Tomato','Coral','Seafoam','Butter','Plum','Midnight','Berry','Pine','Violet','Citron','Snow']
const name=c=>names[colors.indexOf(c)]||'Custom'
const themes={
 'Original':[0,1,2,3,4,5,6,7,8,9],
 'Riviera':[11,14,10,14,10,12,11,12,14,10],
 'Holiday ’66':[19,16,15,16,15,19,16,16,8,15],
 'After hours':[14,1,8,7,17,5,14,17,8,17],
 'Monster movie':[19,1,17,18,17,18,18,1,17,1],
 'Citrus':[12,14,2,6,10,12,6,14,8,2]
}
const copy=value=>JSON.parse(JSON.stringify(value))
export function collectionDraft(defaults,current,locks=[]){
 const ids=defaults.map(p=>p.map(c=>colors.indexOf(c.toLowerCase())))
 const matches=(i,j)=>ids[i].includes(j)
 let base=copy(current),initial=locks.slice(),state={palettes:copy(base),locks:initial.slice()},history=[]
 const preview=()=>Object.entries(themes).find(([,map])=>ids.every((row,i)=>row.every((id,k)=>state.palettes[i][k]===colors[map[id]])))?.[0]
 function change(fn){
  const prior=copy(state)
  fn()
  if(JSON.stringify(state)!==JSON.stringify(prior))history.push(prior)
  if(history.length>60)history.shift()
 }
 const update=(j,c)=>ids.forEach((row,i)=>row.forEach((id,k)=>{if(id===j)state.palettes[i][k]=c}))
 return {
  matches,base:()=>base,get draft(){return state.palettes},get locks(){return state.locks},
  get pending(){return history.length>0},get theme(){return preview()},
  get dirty(){return JSON.stringify(initial)!==JSON.stringify(state.locks)||base.some((_,i)=>this.changed(i))},
  changed:i=>base[i].some((c,k)=>c!==state.palettes[i][k]),
  values:j=>[...new Set(ids.flatMap((row,i)=>row.flatMap((id,k)=>id===j?[state.palettes[i][k]]:[])))],
  swap:(j,c)=>change(()=>update(j,c)),
  keep:j=>change(()=>{state.locks=state.locks.includes(j)?state.locks.filter(i=>i!==j):state.locks.concat(j)}),
  choose:t=>change(()=>themes[t].forEach((c,j)=>{if(!state.locks.includes(j))update(j,colors[c])})),
  undo(){if(history.length)state=history.pop()},
  apply(){base=copy(state.palettes);initial=state.locks.slice();history=[]},
  cancel(){state={palettes:copy(base),locks:initial.slice()};history=[]}
 }
}

// Lathed flanges, visible hub and individual windings in a small side view.
function reel(c){
 return '<span class="reel" aria-hidden="true" style="--thread:'+c+'"><i></i></span>'
}
const chip=c=>'<i class="chip" style="--thread:'+c+'"></i>'
export function mountCollection(field,data,slots){
 const {frames,defaults,model}=data
 let locks=[]
 try{const value=JSON.parse(localStorage.getItem('diner.kept'));if(Array.isArray(value))locks=value.filter(i=>Number.isInteger(i)&&i>=0&&i<10)}catch{}
 const edits=collectionDraft(defaults,frames.map(f=>f.palette),locks)
 const panel=document.createElement('section')
 panel.id='collection';panel.className='lightfield'
 panel.setAttribute('aria-label','Collection colors')
 panel.innerHTML=`<div class="cc-head"><h2>Collection colors</h2><button data-action="fold" aria-label="Collapse colors" aria-expanded="true">−</button></div>
 <div class="cc-tabs"><button data-action="themes">Themes</button><button data-action="map">Map colors</button><span aria-live="polite"></span></div>
 <div class="cc-scroll"></div>
 <div class="cc-actions"><button data-action="undo">Undo</button><button data-action="before">Before</button><button data-action="cancel">Cancel</button><button data-action="apply">Apply</button></div>`
 document.body.append(panel)
 const area=panel.querySelector('.cc-scroll'),title=panel.querySelector('.cc-tabs span')
 const action=id=>panel.querySelector('[data-action="'+id+'"]')
 let tab='themes',source=2,detail=false,compare=false,fold=false,selectedTheme=edits.theme
 const count=j=>frames.filter((_,i)=>edits.matches(i,j)).length
 const selected=(active)=>active?' aria-pressed="true"':' aria-pressed="false"'
 function render(note){
  const values=edits.values(source),v=values[0],mixed=values.length>1,kept=edits.locks.includes(source)
  const n=frames.filter((_,i)=>edits.changed(i)).length
  const show=compare?edits.base():edits.draft
  slots.forEach(({button},i)=>{
   button.classList.toggle('affected',!compare&&!fold&&(tab==='map'?edits.matches(i,source):edits.changed(i)))
   model.recolor(i,show[i],'fade')
  })
  for(const key of ['map','themes'])action(key).setAttribute('aria-pressed',String(tab===key))
  title.textContent=note||(compare?'Before':tab==='map'?count(source)+' frames':n?n+' changed':'15 frames')
  action('undo').disabled=!edits.pending
  action('cancel').disabled=!edits.dirty&&!compare
  action('apply').disabled=!edits.dirty||compare
  action('apply').textContent=n?'Apply to '+(n===15?'all ':'')+n:'Apply'
  action('before').disabled=!edits.dirty
  action('before').setAttribute('aria-pressed',String(compare))
  action('before').textContent=compare?'Preview':'Before'
  panel.classList.toggle('fold',fold)
  action('fold').textContent=fold?'+':'−'
  action('fold').setAttribute('aria-expanded',String(!fold))
  action('fold').setAttribute('aria-label',fold?'Expand colors':'Collapse colors')
  if(tab==='themes'){
   area.innerHTML='<div class="cc-themes">'+Object.entries(themes).map(([key,map])=>
    '<button data-theme="'+key+'"'+selected(key===selectedTheme)+'><span>'+key+'</span><span class="stripes">'+[0,2,1,3,4].map(j=>chip(edits.locks.includes(j)?edits.values(j)[0]:colors[map[j]])).join('')+'</span></button>'
   ).join('')+'</div><div class="cc-note"><button data-action="map">Edit colors →</button><span>'+(edits.locks.length?edits.locks.length+' kept':'Live preview')+'</span></div>'
  }else if(!detail){
   area.innerHTML='<div class="cc-note"><span>Original → Your filament</span></div><div class="cc-pairs">'+colors.slice(0,10).map((c,j)=>{
    const dst=edits.values(j)
    return '<button data-source="'+j+'"'+selected(j===source)+' aria-label="'+names[j]+' to '+(dst.length>1?'mixed':name(dst[0]))+', '+count(j)+' frames">'+chip(c)+names[j]+'<span>'+(edits.locks.includes(j)?'◆ ':'')+'→</span>'+(dst.length>1?'Mix':reel(dst[0]))+'</button>'
   }).join('')+'</div>'
  }else{
   const stock=[...new Set([...colors,...edits.draft.flat()])]
   area.innerHTML='<div class="cc-note"><button data-action="list">← All colors</button><button data-action="restore">Restore</button></div>'+
    '<div class="cc-swap">'+reel(colors[source])+names[source]+' <span>→</span> '+reel(v)+(mixed?'Mixed':name(v))+'</div>'+
    '<div class="cc-stock">'+stock.map((c,j)=>'<button data-stock="'+c+'" title="'+name(c)+'" aria-label="'+name(c)+(j>=20?' '+(j-19):'')+'"'+selected(!mixed&&v===c)+'>'+reel(c)+'</button>').join('')+'</div>'+
    '<div class="cc-note"><button data-action="keep"'+selected(kept)+'>'+(kept?'☑':'☐')+' Keep in themes</button><label>Custom <input type="color" aria-label="Custom filament" value="'+v+'"></label></div>'
  }
 }
 function apply(){
  if(!edits.dirty)return
  data.saveCollection(edits.draft)
  try{localStorage.setItem('diner.kept',JSON.stringify(edits.locks))}catch{}
  edits.apply()
 }
 panel.onclick=e=>{
  const b=e.target.closest('button')
  if(!b||b.disabled)return
  const d=b.dataset,key=d.action,offset=area.scrollTop
  compare=key==='before'?!compare:false
  if(key==='fold')fold=!fold
  if(key==='map'||key==='themes'){tab=key;detail=false}
  if(d.source!==undefined){source=Number(d.source);detail=true}
  if(d.theme){edits.choose(d.theme);selectedTheme=d.theme}
  if(d.stock||key==='restore'){edits.swap(source,d.stock||colors[source]);selectedTheme=edits.theme}
  if(key==='list')detail=false
  if(key==='keep')edits.keep(source)
  if(key==='undo'||key==='cancel'){edits[key]();selectedTheme=edits.theme}
  if(key==='apply')apply()
  render(key==='apply'?'Applied':'')
  area.scrollTop=d.source!==undefined||['map','themes','list'].includes(key)?0:offset
  if(!b.isConnected){
   const next=[...area.querySelectorAll('button')].find(el=>el.outerHTML.split(' aria-')[0]===b.outerHTML.split(' aria-')[0])
   if(e.detail===0)(next||area.querySelector('button'))?.focus({preventScroll:true})
  }
 }
 panel.onchange=e=>{if(e.target.type==='color'){compare=false;edits.swap(source,e.target.value);selectedTheme=edits.theme;render()}}
 const restore=()=>frames.forEach((f,i)=>model.recolor(i,f.palette))
 const spacer=document.createElement('div')
 spacer.className='cc-length';field.append(spacer)
 render()
 return {panel,spacer,apply,
  sync(i){model.recolor(i,(compare?edits.base():edits.draft)[i])},
  close(){restore();panel.remove()},
  get folded(){return fold}
 }
}
