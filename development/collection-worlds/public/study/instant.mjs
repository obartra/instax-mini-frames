import {develop} from './film.mjs'
// Retain the original crop across repeated edits and detached/rebuilt detail views.
const originals=new WeakMap()
const snapshot=t=>({source:t.source,repeat:t.repeat.clone(),offset:t.offset.clone()})
export function upgradeOriginal(photo,loaded,fit){
 if(originals.has(photo)){fit(loaded);originals.set(photo,snapshot(loaded))}
}
async function slide(dialog,animation,render){
 try{
  let elapsed=0,previous
  while(dialog.open){
   const now=await new Promise(requestAnimationFrame)
   elapsed+=Math.min(.085,(now-(previous??now))/1000)
   previous=now
   if(elapsed>=animation.duration)break
   animation.pose(elapsed)
   render()
  }
 }finally{animation.dispose()}
}

export function editFilm({photo,owner=photo,frame,refresh,render,exchange}){
 if(!photo||document.querySelector('dialog[open]:not(#detail)'))return
 const dialog=document.createElement('dialog')
 dialog.id='instant'
 dialog.setAttribute('aria-label','Change frame photo')
 dialog.innerHTML=`
<div class="emulsion">
  <canvas hidden aria-label="Reposition photo with drag or arrow keys" tabindex="0"></canvas>
  <button type="button">Upload photo</button>
  <button type="button">Take a photo</button>
  <input hidden type="file" accept="image/*">
  <input hidden type="file" accept="image/*" capture="environment">
 </div>
 <button aria-label="Close" class="close-film">\xD7</button>
 <div class="edit-film" hidden>
  <button class="replace-film" aria-label="Choose another photo" title="Choose another photo"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="9" r="1.6"/><path d="m3 17 5-4 3 2 5-5 5 5"/></svg></button>
  <button aria-label="Rotate 90 degrees clockwise" class="rotate-film">\u21BB</button>
  <input type="range" min="1" max="5" step=".01" value="1" aria-label="Zoom">
  <button class="accept-film">Use photo</button>
 </div>
 <span role="status"></span><div class="burst"></div> <button class="restore-film">Restore original</button>`
 const [upload,camera,close,replace,rotate,use,restore]=dialog.querySelectorAll('button')
 const canvas=dialog.querySelector('canvas'),status=dialog.querySelector('span')
 const zoom=dialog.querySelector('[type=range]'),tools=dialog.querySelector('.edit-film')
 const files=dialog.querySelectorAll('[type=file]'),wide=frame.loading==='left'
 dialog.classList.toggle('landscape',wide)
 dialog.classList.toggle('reverse',wide&&!frame.wideRight)
 const width=canvas.width=wide?1240:920,height=canvas.height=wide?920:1240
 const ctx=canvas.getContext('2d',{alpha:false}),touches=new Map()
 let image,turn=0,x=0,y=0,scale=1,busy=false,raf=0
 function paint(){
  raf=0
  if(!image)return
  const w=image.naturalWidth,h=image.naturalHeight
  const [a,b]=turn%2?[h,w]:[w,h]
  const factor=Math.max(width/a,height/b)*scale
  const limit=(v,d)=>Math.min(Math.max(0,d),Math.max(-d,v))
  x=limit(x,(a*factor-width)/2)
  y=limit(y,(b*factor-height)/2)
  ctx.save()
  ctx.translate(width/2+x,height/2+y)
  ctx.rotate(turn*Math.PI/2)
  ctx.drawImage(image,-w*factor/2,-h*factor/2,w*factor,h*factor)
  ctx.restore()
 }
 function redraw(){if(!raf)raf=requestAnimationFrame(paint)}
 function resize(value,point={x:0,y:0}){
  zoom.value=value
  const ratio=Number(zoom.value)/scale
  x=point.x+(x-point.x)*ratio
  y=point.y+(y-point.y)*ratio
  scale=Number(zoom.value)
  redraw()
 }
 function point(e){
  const r=canvas.getBoundingClientRect()
  return {x:width*((e.clientX-r.left)/r.width-.5),y:height*((e.clientY-r.top)/r.height-.5)}
 }
 canvas.onpointerdown=e=>{
  if(busy||touches.size>=2)return
  canvas.setPointerCapture(e.pointerId)
  touches.set(e.pointerId,point(e))
 }
 canvas.onpointermove=e=>{
  const before=touches.get(e.pointerId)
  if(!before||busy)return
  const after=point(e)
  touches.set(e.pointerId,after)
  const other=[...touches.values()].find(p=>p!==after)
  if(other){
   const distance=p=>Math.hypot(p.x-other.x,p.y-other.y)
   resize(scale*distance(after)/Math.max(1,distance(before)),other)
  }else{x+=after.x-before.x;y+=after.y-before.y;redraw()}
 }
 canvas.onlostpointercapture=canvas.onpointerup=canvas.onpointercancel=e=>touches.delete(e.pointerId)
 canvas.onwheel=e=>{e.preventDefault();if(!busy)resize(scale*Math.exp(-e.deltaY*.002),point(e))}
 canvas.onkeydown=e=>{
  if(busy||!e.key.startsWith('Arrow'))return
  e.preventDefault()
  x+=20*((e.key==='ArrowRight')-(e.key==='ArrowLeft'))
  y+=20*((e.key==='ArrowDown')-(e.key==='ArrowUp'))
  redraw()
 }
 zoom.oninput=()=>resize(zoom.value)
 rotate.onclick=()=>{turn=(turn+1)%4;[x,y]=[-y,x];redraw()}
 function choose(){
  touches.clear()
  image=null
  x=y=turn=0
  zoom.value=scale=1
  canvas.hidden=tools.hidden=true
  upload.hidden=camera.hidden=upload.disabled=camera.disabled=false
  restore.hidden=!originals.has(owner)
  for(const input of files)input.value=''
 }
 replace.onclick=()=>{choose();upload.focus()}
 files.forEach((input,i)=>{
  ;[upload,camera][i].onclick=()=>input.click()
  input.onchange=async()=>{
   if(!input.files.length)return
   upload.disabled=camera.disabled=restore.disabled=true
   const url=URL.createObjectURL(input.files[0])
   try{
    const img=new Image()
    img.src=url
    await img.decode()
    if(!dialog.open)return
    image=img
    paint()
    status.textContent=''
    upload.hidden=camera.hidden=restore.hidden=true
    canvas.hidden=tools.hidden=false
    canvas.focus({preventScroll:true})
   }catch{
    status.textContent='Try a different image.'
    upload.disabled=camera.disabled=false
    input.value=''
   }finally{restore.disabled=false;URL.revokeObjectURL(url)}
  }
 })
 async function commit(reset){
  if(busy)return
  busy=true
  cancelAnimationFrame(raf)
  raf=0
  touches.clear()
  if(reset){
   const {source,repeat,offset}=originals.get(owner),img=source.data
   const w=img.naturalWidth||img.width,h=img.naturalHeight||img.height
   ctx.drawImage(img,w*offset.x,h*(1-offset.y-repeat.y),w*repeat.x,h*repeat.y,0,0,width,height)
  }else{paint();develop(canvas)}
  status.textContent=''
  canvas.hidden=false
  canvas.inert=tools.hidden=close.hidden=restore.hidden=upload.hidden=camera.hidden=true
  try{
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
    dialog.classList.add('exposed')
    await new Promise(resolve=>setTimeout(resolve,1520))
    if(!dialog.open)return
    dialog.classList.add('swapping')
    await slide(dialog,exchange(canvas),render)
   }
   if(!dialog.open)return
   let custom=null
   if(reset){
    const original=originals.get(owner)
    photo.dispose()
    photo.source=original.source
    photo.repeat.copy(original.repeat)
    photo.offset.copy(original.offset)
    originals.delete(owner)
   }else{
    custom=canvas.cloneNode()
    custom.getContext('2d').drawImage(canvas,0,0)
    if(!originals.has(owner))originals.set(owner,snapshot(photo))
    photo.dispose()
    photo.source=new photo.source.constructor(custom)
    photo.repeat.set(1,1)
    photo.offset.set(0,0)
   }
   photo.needsUpdate=true
   dialog.close()
   refresh(custom)
  }catch(error){
   console.error(error)
   busy=canvas.inert=close.hidden=false
   dialog.classList.remove('exposed','swapping')
   if(reset)choose()
   else tools.hidden=false
   status.textContent='Could not insert photo. Try again.'
  }finally{render()}
 }
 use.onclick=()=>commit(false)
 restore.onclick=()=>commit(true)
 close.onclick=()=>dialog.close()
 dialog.onclose=()=>{cancelAnimationFrame(raf);image=null;dialog.remove()}
 dialog.onclick=e=>{
  if(busy||e.target!==dialog)return
  const r=dialog.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()
 }
 choose()
 document.body.append(dialog)
 dialog.showModal()
}
