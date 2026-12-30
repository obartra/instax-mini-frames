import {spoolPlan} from './spools.mjs'
import {display} from './portrait'
export function guide(frames,selected,view,click){
 const panel=document.querySelector('#notes'),q=s=>panel.querySelector(s),keys=[...panel.querySelectorAll('.keys button')]
 const link=(path,title)=>'<a target="_blank" rel="noopener" href="https://obartra.github.io/instax-mini-frames/'+path+'">'+title+' ↗</a>'
 let scene,mode,frame,index,palette,ink,token=0
 function step(next){
  mode=next
  const story=mode===-1,number=String(index+1).padStart(2,'0')
  q('.edition').textContent=story?'Space Age · 15 designs':'Print guide · '+number
  q('.serial').textContent=story?'Space Age  /  Collection':'Space Age  /  '+number+' of 15'
  q('h2').textContent=story?'Zero-G Breakfast':frame.title
  q('.size').textContent=mode===1?palette.colors.length+' spool'+(palette.colors.length===1?'':'s')+' · '+palette.steps.length+' print stages':story?number+'  /  '+frame.title:frame.mm.join(' × ')+' mm  ·  '+frame.orientation
  q('.keys').hidden=story
  q('.turn').textContent=mode===2?'Slide photo in':'↔  Drag to turn'
  q('.turn').setAttribute('aria-label',mode===2?'Slide photo in':'Turn model')
  keys.forEach((key,j)=>key.setAttribute('aria-pressed',j===mode))
  q('.switch').textContent=story?'Print this frame':'Collection'
  let html
  if(story){
   html='<p>A radio dial becomes Orbit Receiver. A television becomes Chromatic CRT. These 15 frames borrow their curves from the appliances and spacecraft of the 1960s.</p><p>Each takes one Instax Mini print and the same magnetic back. Try Apollo Egg for a centered portrait or Twin Arc Console for a wide shot.</p>'+link('space-age/#photo-fit','Check photo fit')
  }else if(mode===0){
   html='<p><strong>PLA · 0.4 mm nozzle</strong><br>Keep the kit orientation. Print the first layer at 0.18 mm and the rest at a fixed 0.08 mm.</p><p>Use three walls, 15% gyroid infill and automatic supports.'+(index===7?' <strong>Apollo Egg needs 20 top shell layers.</strong>':'')+'</p>'
  }else if(mode===1){
   html='<div class="recipe">'+palette.steps.map((slot,j)=>{
    const hex=palette.colors[slot-1]
    return '<div><i style="background:'+hex+'"></i>'+(j?'After layer '+frame.after[j-1]:'First layer')+'<b>Spool '+slot+' · '+hex+'</b></div>'
   }).join('')+'</div>'+(ink?'<p>Set the final band to '+ink[0]+' in the slicer. Kits use the original colors.</p>':'')+link('filaments/?collection=space-age','Plan filaments')
  }else{
   html='<ol><li>Print the back without supports. Glue three 6 × 3 mm disc magnets into its pockets.</li><li>After drying, check the fit. Glue the halves together, keeping the channel clear.</li><li>Once cured, slide an 86 × 54 mm Instax Mini print in from the <strong>'+frame.loading+'</strong>.</li></ol>'+link('guide/','Illustrated assembly')
  }
  q('.facts').innerHTML=html
  panel.scrollTop=0
  scene?.step(mode)
 }
 async function show(print){
  if(panel.open)return
  click()
  const id=++token
  index=selected();frame=frames[index];ink=view.finish()
  const bands=frame.palette.slice()
  if(ink)bands[bands.length-1]='#'+ink[1].toString(16).padStart(6,'0')
  palette=spoolPlan(bands)
  step(print?0:-1)
  panel.showModal()
  try{
   const model=await view.fetchModel(index)
   if(id===token&&panel.open)scene=display(view,panel,q('.model'),model,frame,palette.colors,mode)
  }catch(err){
   console.error(err)
   q('.model').style.background='center / contain no-repeat url(rack/'+String(index+1).padStart(2,'0')+'.webp)'
   q('.turn').hidden=true
  }
 }
 document.querySelectorAll('[data-notes]').forEach(b=>b.onclick=()=>show(b.dataset.notes==='print'))
 keys.forEach((key,j)=>key.onclick=()=>{click();step(j)})
 q('.turn').onclick=()=>{
  if(mode!==2)return scene?.turn()
  click()
  const label=scene?.slide()?'Slide photo out':'Slide photo in'
  q('.turn').textContent=label
  q('.turn').setAttribute('aria-label',label)
 }
 q('.switch').onclick=()=>{click();step(mode===-1?0:-1)}
 q('.returnKey').onclick=()=>panel.close()
 panel.onkeydown=e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   e.preventDefault()
   if(mode<0)scene?.turn()
   else{step((mode+(e.key==='ArrowLeft'?2:1))%3);keys[mode].focus({preventScroll:true})}
  }
 }
 panel.onclose=()=>{
  token++;click();scene?.destroy();scene=null
  q('.model').style.background='';q('.turn').hidden=false
 }
 return panel
}
