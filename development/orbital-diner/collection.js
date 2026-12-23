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

// Lathed flanges, visible hub and individual windings in a small side view.
function reel(c){
 return '<span class="reel" aria-hidden="true" style="--thread:'+c+'"><i></i></span>'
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
