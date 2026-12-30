export function hsv(hex){
 const [r,g,b]=hex.slice(1).match(/../g).map(x=>parseInt(x,16)/255)
 const v=Math.max(r,g,b),d=v-Math.min(r,g,b)
 const h=!d?0:v===r?(g-b)/d:v===g?2+(b-r)/d:4+(r-g)/d
 return [(h*60+360)%360,v?d/v:0,v]
}
export function rgb(h,s,v){
 return '#'+[5,3,1].map(n=>{
  const k=(n+h/60)%6
  return Math.round(255*v*(1-s*Math.max(0,Math.min(k,4-k,1)))).toString(16).padStart(2,'0')
 }).join('')
}
// Choosing a hue on a neutral filament should give a visible new color.
// Respect any slider the user has adjusted, including deliberate gray or black.
export function hueDefaults([,s,v],adjusted){
 if(s*v>=.18)return [s,v]
 return [adjusted.has(1)?s:Math.max(.8,s),adjusted.has(2)?v:Math.max(.92,v)]
}
export function mixInk(original,t,preview,finish,mountTools,personal,saveRolls){
 const panel=document.createElement('dialog')
 panel.id='mix-ink'
 panel.ariaLabel=t('New color','Nuevo color','Nou color')
 panel.innerHTML='<div></div><button type="button">×</button><i></i><button type="button">✓</button>'
 const [cancel,apply]=panel.querySelectorAll('button')
 cancel.ariaLabel=t('Cancel','Cancelar','Cancel·la')
 apply.ariaLabel=t('Apply color','Aplicar color','Aplica el color')
 const start=hsv(original),values=[...start],adjusted=new Set()
 const sliders=[t('Hue','Tono','To'),t('Saturation','Saturación','Saturació'),t('Brightness','Brillo','Brillantor')].map((label,n)=>{
  const el=document.createElement('input')
  el.type='range';el.min=0;el.max=n?1:360;el.step=n?.001:.1
  el.value=values[n];el.ariaLabel=label
  const initial=el.valueAsNumber
  el.readChannel=()=>el.valueAsNumber===initial?start[n]:el.valueAsNumber
  el.oninput=el.onchange=()=>update(n)
  if(n===0)el.onclick=()=>update(0)
  panel.firstChild.append(el)
  return el
 })
 let color
 function update(n){
  const value=sliders[n].readChannel()
  if(value===values[n]&&adjusted.has(n))return
  if(n===0&&!adjusted.has(0)){
   const [s,v]=hueDefaults(start,adjusted)
   sliders[1].value=s;sliders[2].value=v
   values[1]=sliders[1].readChannel();values[2]=sliders[2].readChannel()
  }
  adjusted.add(n);values[n]=value
  paint();preview(color)
 }
 function paint(){
  const [h,s,v]=values
  color=rgb(h,s,v)
  apply.disabled=color===original.toLowerCase()
  panel.style.setProperty('--sample',color)
  labelRoll()
  sliders[1].style.setProperty('--track','linear-gradient(to right,white,'+rgb(h,1,1)+')')
  sliders[2].style.setProperty('--track','linear-gradient(to right,black,'+rgb(h,s,1)+')')
 }
 const bar=document.createElement('div'),row=document.createElement('div')
 const keep=document.createElement('button')
 bar.className='roll-controls'
 keep.className='save-item'
 row.className='personal'
 bar.append(row,keep);panel.append(bar)
 function labelRoll(){
  const list=personal(),saved=list.includes(color)
  keep.disabled=!saved&&list.length>=4
  keep.textContent=saved?t('Remove roll','Quitar bobina','Treu la bobina'):keep.disabled?
   t('4/4 · Select to remove','4/4 · Elige para quitar','4/4 · Tria per treure'):
   t('Save roll','Guardar bobina','Desa la bobina')
  for(const b of row.children)b.ariaPressed=String(b.value===color)
 }
 function rack(){
  row.replaceChildren()
  for(const hex of personal().slice(0,4)){
   const b=document.createElement('button')
   b.value=hex;b.type='button';b.ariaLabel=hex;b.style.setProperty('--ink',hex)
   b.onclick=()=>{
    hsv(hex).forEach((value,k)=>{sliders[k].value=value;values[k]=sliders[k].readChannel();adjusted.add(k)})
    paint();preview(color)
   }
   row.append(b)
  }
 }
 keep.onclick=()=>{
  const list=personal()
  const next=list.includes(color)?list.filter(v=>v!==color):[color,...list]
  if(!saveRolls(next)){keep.textContent=t('Storage unavailable','Sin espacio','Sense espai');return}
  rack();labelRoll();preview(color)
 }
 rack()
 let finished=false
 function close(save){
  if(finished)return
  finished=true
  if(save){
   // Commit the final control positions even if the last input event was delayed.
   sliders.forEach((el,n)=>{values[n]=el.readChannel()})
   paint()
  }
  mountTools?.()
  if(panel.open)panel.close()
  panel.remove()
  finish(save?color:null)
 }
 apply.onclick=()=>close(true)
 cancel.onclick=()=>close(false)
 panel.onclose=()=>close(false)
 panel.oncancel=e=>{e.preventDefault();close(false)}
 panel.onkeydown=e=>{
  if(e.target.closest('#view-tools'))return
  e.stopPropagation()
  if(e.key==='Enter'&&!apply.disabled&&e.target.tagName==='INPUT'){e.preventDefault();close(true)}
 }
 panel.onclick=e=>{
  if(e.target.closest('#view-tools'))return
  e.stopPropagation()
  if(e.target!==panel)return
  const b=panel.getBoundingClientRect()
  if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)close(false)
 }
 panel.localize=()=>{
  labelRoll()
  panel.ariaLabel=t('New color','Nuevo color','Nou color')
  cancel.ariaLabel=t('Cancel','Cancelar','Cancel·la')
  apply.ariaLabel=t('Apply color','Aplicar color','Aplica el color')
  sliders.forEach((s,n)=>s.ariaLabel=[t('Hue','Tono','To'),t('Saturation','Saturación','Saturació'),t('Brightness','Brillo','Brillantor')][n])
 }
 paint();document.body.append(panel);panel.showModal();mountTools?.(panel)
 return ()=>close(false)
}
