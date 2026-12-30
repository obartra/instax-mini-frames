import {Raycaster,Vector2} from 'three'

// Intercept only gestures which begin on a visible photo. A ray through the
// front first distinguishes the actual window from its rectangular texture.
export function directTouch({cam,api,subject,enabled,canvas,surface,pickBand,wake}){
 const ray=new Raycaster(),pointer=new Vector2(),held=new Map()
 let gesture,timer,raf,queued
 // Ease the print slightly forward under the bezel while the user adjusts it.
 const lifted=new WeakMap()
 function lift(image,active){
  if(!image.scale||typeof matchMedia==='undefined'||matchMedia('(prefers-reduced-motion: reduce)').matches)return
  const serial=(lifted.get(image)||0)+1
  lifted.set(image,serial)
  const start=performance.now(),from=image.scale.x,to=active?1.045:1
  function move(now){
   if(serial!==lifted.get(image))return
   const u=Math.min(1,Math.max(0,(now-start)/155))
   image.scale.setScalar(to+(from-to)*(1-u)**3);wake()
   if(u<1)requestAnimationFrame(move)
  }
  requestAnimationFrame(move)
 }
 function hit(x,y){
  const pair=subject()
  if(!pair)return
  const [face,image]=pair
  pointer.set(x/innerWidth*2-1,1-y/innerHeight*2)
  ray.setFromCamera(pointer,cam)
  const target=ray.intersectObjects(pair.filter(o=>o?.visible),false)[0]
  if(!target)return
  if(target.object===image)return {image}
  const z=face.worldToLocal(target.point).z
  return {band:api.frames[api.initial()].levels.filter(level=>level<=z).length}
 }
 function crop(){
  if(!queued)return
  api.setCrop(...queued);queued=null
 }
 function queue(...args){
  queued=args
  if(!raf)raf=requestAnimationFrame(()=>{raf=0;crop()})
 }
 const point=e=>[e.clientX,e.clientY]
 const distance=([x,y],[a,b])=>Math.hypot(x-a,y-b)
 function down(e){
  if(e.button!==0||!enabled()||!(canvas===e.target||surface.contains(e.target)))return
  const pos=point(e)
  if(!gesture){
   const item=hit(...pos)
   if(!item)return
   if(!item.image){
    if(item.band!=null)pickBand(item.band,e)
    return
   }
   if(api.routePhotoTap?.())return
   gesture={start:pos,crop:api.crop(),image:item.image}
   if(api.hasPhoto())timer=setTimeout(()=>{
    if(gesture&&!gesture.moved){gesture.moved=true;api.clearPhoto();wake()}
   },850)
  }else if(!held.size)return
  e.stopImmediatePropagation()
  e.target.setPointerCapture(e.pointerId)
  held.set(e.pointerId,pos)
  if(held.size===2){
   clearTimeout(timer);crop()
   if(api.hasPhoto())lift(gesture.image,true)
   gesture.moved=true;gesture.scale=api.crop()
   gesture.span=Math.max(8,distance(...held.values()))
  }
 }
 function move(e){
  if(!held.has(e.pointerId))return
  e.stopImmediatePropagation()
  const pos=point(e),g=gesture
  held.set(e.pointerId,pos)
  if(!g.moved&&distance(pos,g.start)<5)return
  if(!g.moved&&api.hasPhoto())lift(g.image,true)
  g.moved=true;clearTimeout(timer)
  if(!api.hasPhoto())return
  if(held.size>=2){
   const [z,x,y]=g.scale
   queue(z*distance(...held.values())/g.span,x,y)
  }else{
   const [z,x,y]=g.crop
   queue(z,x-(pos[0]-g.start[0])/90,y-(pos[1]-g.start[1])/90)
  }
 }
 function end(e){
  if(!held.delete(e.pointerId))return
  clearTimeout(timer);crop();e.stopImmediatePropagation()
  if(held.size){
   gesture.start=held.values().next().value;gesture.crop=api.crop()
   return
  }
  if(gesture.moved)lift(gesture.image,false)
  const tap=!gesture.moved&&e.type==='pointerup'&&enabled()
  gesture=null
  if(tap)api.upload()
 }
 window.addEventListener('pointerdown',down,true)
 window.addEventListener('pointermove',move,true)
 for(const name of ['pointerup','pointercancel','lostpointercapture'])window.addEventListener(name,end,true)
 window.addEventListener('wheel',e=>{
  if(!enabled()||!api.hasPhoto()||!(e.target===canvas||surface.contains(e.target))||!hit(...point(e))?.image)return
  e.preventDefault();e.stopImmediatePropagation()
  const [z,x,y]=queued||api.crop()
  queue(z*Math.exp(-e.deltaY*.003),x,y)
 },{capture:true,passive:false})
}
