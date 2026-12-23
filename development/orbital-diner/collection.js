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
export function collectionDraft(defaults,current){
 const ids=defaults.map(p=>p.map(c=>colors.indexOf(c.toLowerCase())))
 const matches=(i,j)=>ids[i].includes(j)
 let base=copy(current),state={palettes:copy(base)},history=[]
 const preview=()=>Object.entries(themes).find(([,map])=>ids.every((row,i)=>row.every((id,k)=>state.palettes[i][k]===colors[map[id]])))?.[0]
 function change(fn){
  const prior=copy(state)
  fn()
  if(JSON.stringify(state)!==JSON.stringify(prior))history.push(prior)
  if(history.length>60)history.shift()
 }
 const update=(j,c)=>ids.forEach((row,i)=>row.forEach((id,k)=>{if(id===j)state.palettes[i][k]=c}))
 return {
  matches,base:()=>base,get draft(){return state.palettes},
  get pending(){return history.length>0},get theme(){return preview()},
  get dirty(){return base.some((_,i)=>this.changed(i))},
  changed:i=>base[i].some((c,k)=>c!==state.palettes[i][k]),
  values:j=>[...new Set(ids.flatMap((row,i)=>row.flatMap((id,k)=>id===j?[state.palettes[i][k]]:[])))],
  swap:(j,c)=>change(()=>update(j,c)),
  choose:t=>change(()=>themes[t].forEach((c,j)=>{update(j,colors[c])})),
  undo(){if(history.length)state=history.pop()},
  apply(){base=copy(state.palettes);history=[]},
  cancel(){state={palettes:copy(base)};history=[]}
 }
}

// The product cutout encodes winding intensity in green. Retain the neutral
// reflections on the hub and flanges when the selected filament changes.
const spool='data:image/webp;base64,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'
function reel(c){
 const rgb=c.slice(1).match(/../g).map(hex=>parseInt(hex,16)/255)
 const matrix=rgb.map(k=>[.5*(1-k),k,.5*(1-k),0,0].join(' ')).join(' ')
 return `<svg class="reel" aria-hidden="true" viewBox="0 0 120 100">
  <filter id="spool-dye" color-interpolation-filters="sRGB"><feColorMatrix values="${matrix} 0 0 0 1 0"/></filter>
  <image href="${spool}" width="120" height="100" filter="url(#spool-dye)"/>
 </svg>`
}
const chip=c=>'<i class="chip" style="--thread:'+c+'"></i>'
export function mountCollection(field,data,slots){
 const {frames,defaults,model}=data
 const edits=collectionDraft(defaults,frames.map(f=>f.palette))
 const panel=document.createElement('section')
 panel.id='collection';panel.className='lightfield'
 panel.setAttribute('aria-label','Collection colors')
 panel.innerHTML=`<div class="cc-head"><button data-action="back" aria-label="Back">←</button><h2></h2><button data-action="fold" aria-label="Collapse colors">−</button></div>
 <div class="cc-scroll"></div>
 <div class="cc-actions"><button data-action="map">Edit colors →</button><button data-action="undo">Undo</button><button data-action="apply">Apply</button></div>`
 document.body.append(panel)
 const area=panel.querySelector('.cc-scroll'),title=panel.querySelector('h2')
 const action=id=>panel.querySelector('[data-action="'+id+'"]')
 let screen='themes',source=0,fold=false
 const count=j=>frames.filter((_,i)=>edits.matches(i,j)).length
 const selected=active=>' aria-pressed="'+active+'"'
 function render(){
  const themesOpen=screen==='themes',detail=screen==='detail'
  const n=frames.filter((_,i)=>edits.changed(i)).length
  field.classList.toggle('whole',!detail&&n===frames.length)
  slots.forEach(({button},i)=>{
   button.classList.toggle('affected',!fold&&(detail?edits.matches(i,source):edits.changed(i)))
   model.recolor(i,edits.draft[i],'fade')
  })
  panel.classList.toggle('fold',fold)
  title.textContent=fold||themesOpen?'Collection colors':detail?'Replace '+names[source]:'Choose a color'
  action('back').hidden=fold||themesOpen
  action('fold').textContent=fold?'+':'−'
  action('fold').setAttribute('aria-expanded',String(!fold))
  action('fold').setAttribute('aria-label',fold?'Expand colors':'Collapse colors')
  action('undo').hidden=!edits.pending
  action('apply').hidden=!n
  action('apply').textContent='Apply to '+(n===15?'all ':'')+n
  action('map').hidden=!themesOpen
  panel.querySelector('.cc-actions').hidden=!themesOpen&&!edits.pending&&!n
  if(themesOpen){
   const active=edits.theme
   area.innerHTML='<div class="cc-themes">'+Object.entries(themes).map(([key,map])=>
    '<button data-theme="'+key+'"'+selected(key===active)+'><span class="swatches">'+[...new Set(map)].slice(0,5).map(j=>chip(colors[j])).join('')+'</span>'+key+'</button>'
   ).join('')+'</div>'
  }else if(!detail){
   area.innerHTML='<div class="cc-pairs">'+colors.slice(0,10).map((c,j)=>{
    const dst=edits.values(j),current=dst.length>1?'Mixed':name(dst[0])
    return '<button data-source="'+j+'" aria-label="'+names[j]+', '+current+', '+count(j)+' frames">'+chip(c)+names[j]+(current!==names[j]?'<small>→ '+current+'</small>':'')+'</button>'
   }).join('')+'</div>'
  }else{
   const values=edits.values(source),v=values[0],mixed=values.length>1
   area.innerHTML='<div class="cc-preview">'+reel(v)+'<strong>'+(mixed?'Mixed':name(v))+'</strong><small>'+count(source)+' frames</small></div>'+
    '<div class="cc-stock">'+colors.map(c=>'<button data-stock="'+c+'" aria-label="'+name(c)+'"'+selected(!mixed&&v===c)+'>'+chip(c)+'</button>').join('')+
    '<label>Custom<input type="color" aria-label="Custom filament" value="'+v+'"></label></div>'
  }
 }
 function apply(){
  if(!edits.dirty)return
  data.saveCollection(edits.draft)
  edits.apply()
 }
 panel.onclick=e=>{
  const b=e.target.closest('button')
  if(!b)return
  const d=b.dataset,key=d.action
  if(key==='fold')fold=!fold
  if(key==='back')screen=screen==='detail'?'map':'themes'
  if(key==='map')screen='map'
  if(d.source!==undefined){source=Number(d.source);screen='detail'}
  if(d.theme)edits.choose(d.theme)
  if(d.stock)edits.swap(source,d.stock)
  if(key==='undo')edits.undo()
  if(key==='apply'){apply();screen='themes'}
  render()
  if(e.detail===0&&(!b.isConnected||b.hidden)){
   const next=[...area.querySelectorAll('button')].find(el=>el.getAttribute('aria-label')===b.getAttribute('aria-label')&&el.dataset.theme===d.theme)
   ;(next||area.querySelector('button'))?.focus({preventScroll:true})
  }
 }
 panel.onchange=e=>{if(e.target.type==='color'){edits.swap(source,e.target.value);render()}}
 render()
 return {panel,apply,
  sync(i){model.recolor(i,edits.draft[i])},
  close(){frames.forEach((f,i)=>model.recolor(i,f.palette));panel.remove()}
 }
}
