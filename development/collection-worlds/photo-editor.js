import {album} from './personal'
import {cameraCut} from './icons'
import {image} from './images'
const art={
 camera:cameraCut,
 album:'M2 3H22V21H2ZM4 5V17L10 11L14 15L17 12L20 16V5ZM14 9a2 2 0 1 0 4 0a2 2 0 1 0-4 0',
 turn:'M20 2V11H11L14.6 7.4A6 6 0 1 0 18 14H21A9 9 0 1 1 16.8 5.2Z',
 cancel:'M4 6L6 4L12 10L18 4L20 6L14 12L20 18L18 20L12 14L6 20L4 18L10 12Z',
 ok:'M2 12L5 9L10 14L20 4L23 7L10 20Z'
}
export const icon=k=>'<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="'+art[k]+'"/></svg>'

// The same physical print, viewed with the long margin on the left, bottom or right.
export function orientations(print,wide,right=false){
 function rotated(turns){
  if(!turns)return print
  const cv=document.createElement('canvas'),swap=Math.abs(turns)%2
  cv.width=swap?print.height:print.width;cv.height=swap?print.width:print.height
  const c=cv.getContext('2d')
  c.translate(cv.width/2,cv.height/2);c.rotate(turns*Math.PI/2)
  c.drawImage(print,-print.width/2,-print.height/2)
  return cv
 }
 return wide?(right?[rotated(2),rotated(1),print]:[print,rotated(-1),rotated(2)]):[rotated(1),print,rotated(-1)]
}
export function editPhoto({t,mountTools,wide,right=false,eject,finish,commit,restore}){
 if(document.getElementById('darkroom'))return
 const box=document.createElement('dialog')
 box.id='darkroom'
 box.ariaLabel=t('Change photo','Cambiar foto','Canvia la foto')
 const button=(k,label)=>'<button type="button" class="'+k+'" title="'+label+'" aria-label="'+label+'">'+icon(k)+'</button>'
 box.innerHTML='<div class="stock '+(wide?'wide':'')+'"><canvas></canvas><div class="sources">'+
 button('album',t('Photo library','Galería','Galeria'))+button('camera',t('Take a photo','Hacer una foto','Fes una foto'))+'</div></div>'+
 '<div class="tools">'+button('cancel',t('Cancel','Cancelar','Cancel·la'))+button('turn',t('Rotate 90°','Girar 90°','Gira 90°'))+
 '<input type="range" min="1" max="4" step=".01" value="1" aria-label="Zoom">'+button('ok',t('Use photo','Usar foto','Utilitza la foto'))+
 '</div><input hidden type="file" accept="image/*"><input hidden type="file" accept="image/*" capture="environment">'
 box.classList.toggle("lip-right",right)
 const $=sel=>box.querySelector(sel),cv=$('canvas'),ctx=cv.getContext('2d'),zoom=$('[type=range]')
 let w,h
 function size(landscape){
  wide=landscape
  w=cv.width=wide?744:552;h=cv.height=wide?552:744
  $('.stock').classList.toggle('wide',wide)
 }
 size(wide)
 let img,turn=0,x=0,y=0,request=0,raf=0
 const fingers=new Map()
 function paint(){
  if(!img)return
  const swap=turn%2,iw=swap?img.height:img.width,ih=swap?img.width:img.height
  const scale=Math.max(w/iw,h/ih)*Number(zoom.value)
  const mx=(iw*scale-w)/2,my=(ih*scale-h)/2
  x=Math.max(-mx,Math.min(mx,x));y=Math.max(-my,Math.min(my,y))
  ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#241d18';ctx.fillRect(0,0,w,h)
  ctx.translate(w/2+x,h/2+y);ctx.rotate(turn*Math.PI/2);ctx.scale(scale,scale)
  ctx.drawImage(img,-img.width/2,-img.height/2)
 }
 function redraw(){if(selected)savedState(null);if(!raf)raf=requestAnimationFrame(()=>{raf=0;paint()})}
 const saved=document.createElement('div')
 saved.className='saved-prints'
 const keep=document.createElement('button')
 keep.className='save-item'
 const original=document.createElement('button')
 original.className='originals'
 original.hidden=!restore
 original.onclick=()=>box.close('restore')
 box.append(saved,keep,original)
 let selected=null,confirm=false
 function savedState(item){
  selected=item;confirm=false
  keep.textContent=item?t('Remove photo','Eliminar foto','Elimina la foto'):t('Save photo','Guardar foto','Desa la foto')
  for(const tile of saved.children)tile.ariaPressed=String(item?.id===tile.item.id)
 }
 function tile(item){
  const b=document.createElement('button'),thumb=new Image()
  b.item=item
  thumb.src=item.data;thumb.alt=t('Saved photo','Foto guardada','Foto desada')+' '+item.id
  b.classList.toggle('wide-print',item.wide)
  b.classList.toggle('right-print',item.wide&&item.right)
  b.append(thumb);b.onclick=()=>reuse(item);saved.prepend(b)
  return b
 }
 keep.onclick=async()=>{
  if(!img)return
  if(selected&&!confirm){
   confirm=true;keep.textContent=t('Confirm removal','Confirmar eliminación','Confirma la supressió');return
  }
  keep.disabled=true
  const item=selected,token=request
  try{
   if(item){
    await album('delete',item.id)
    Array.from(saved.children).find(b=>b.item===item)?.remove()
    if(item===selected)savedState(null)
   }else{
    paint()
    const next={wide,right:wide&&right,data:cv.toDataURL('image/jpeg',.94)}
    next.id=await album('add',next)
    tile(next);saved.scrollLeft=0
    if(request===token)savedState(next)
   }
  }catch{keep.textContent=t('Storage unavailable','Almacenamiento no disponible','Emmagatzematge no disponible')}
  finally{keep.disabled=false}
 }
 async function reuse(item){
  const token=++request
  const next=await image(item.data)
  if(token!==request||!box.open)return
  right=item.right??false;box.classList.toggle("lip-right",right);img=next;size(item.wide);turn=x=y=0;zoom.value=1;savedState(item)
  box.classList.add('loaded');paint()
 }
 const inputs=box.querySelectorAll('[type=file]')
 inputs.forEach((input,n)=>{
  $(n?'.camera':'.album').onclick=()=>input.click()
  input.onchange=async()=>{
   const file=input.files[0];if(!file)return
   const url=URL.createObjectURL(file),id=++request
   input.value=''
   try{
    const next=await image(url)
    if(!box.open||id!==request)return
    img=next;size(img.width===img.height?wide:img.width>img.height);turn=x=y=0;zoom.value=1;savedState(null);box.classList.add('loaded');paint()
   }catch{if(box.open)alert(t('Try a JPEG or PNG.','Prueba con JPEG o PNG.','Prova amb JPEG o PNG.'))}
   finally{URL.revokeObjectURL(url)}
  }
 })
 const span=()=>{const [a,b]=fingers.values();return b?Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY):0}
 cv.onpointerdown=e=>{if(img){fingers.set(e.pointerId,e);cv.setPointerCapture(e.pointerId)}}
 cv.onpointermove=e=>{
  const prev=fingers.get(e.pointerId);if(!prev)return
  const size=span();fingers.set(e.pointerId,e)
  if(size>0)zoom.value=Number(zoom.value)*span()/size
  const k=w/cv.getBoundingClientRect().width/fingers.size
  x+=(e.clientX-prev.clientX)*k;y+=(e.clientY-prev.clientY)*k;redraw()
 }
 cv.onlostpointercapture=e=>fingers.delete(e.pointerId)
 cv.onwheel=e=>{e.preventDefault();zoom.value=Number(zoom.value)*Math.exp(-e.deltaY*.002);redraw()}
 zoom.oninput=redraw
 $('.turn').onclick=()=>{turn=(turn+1)%4;[x,y]=[-y,x];redraw()}
 $('.cancel').onclick=()=>box.close()
 $('.ok').onclick=()=>{
  if(!img)return
  paint()
  if(box.open)box.close('ok')
 }
 box.onclose=()=>{
  cancelAnimationFrame(raf)
  mountTools();box.remove();finish()
  if(box.returnValue==='restore')restore?.()
  if(box.returnValue==='ok')commit(orientations(cv,wide,right),wide,right)
 }
 document.body.append(box)
 if(eject())box.classList.add('eject')
 box.localize=()=>{
  savedState(selected)
  original.textContent=t('Restore original photos','Restaurar fotos originales','Recupera les fotos originals')
  box.ariaLabel=t('Change photo','Cambiar foto','Canvia la foto')
  for(const [k,text] of Object.entries({
   album:t('Photo library','Galería','Galeria'),camera:t('Take a photo','Hacer una foto','Fes una foto'),
   cancel:t('Cancel','Cancelar','Cancel·la'),turn:t('Rotate 90°','Girar 90°','Gira 90°'),ok:t('Use photo','Usar foto','Utilitza la foto')
  }))$('.'+k).title=$('.'+k).ariaLabel=text
 }
 box.showModal();box.localize()
 mountTools(box)
 album().then(list=>{
  if(!box.open)return
  for(const item of list)tile(item)
 }).catch(()=>{})
}
