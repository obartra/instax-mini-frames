import {stepAngle} from './counter'
import {wrapSeat} from './traverse.mjs'
import {loungeLens} from './framing.mjs'
import {selector} from './selector'
import {prepareHousing} from './fabrication'
import {MathUtils as math} from 'three'

const {smoothstep,lerp}=math
export function route({api,scene,cam,film,gpu,m,ring,tiles,reduced,resize,wake,printer,freeze,resume}){
 let lastBay,receiver,identity,returnTo=0,parked=false,dirty=0,active=false
 const seen=new Set([0]),starts=new Map()
 const notes=document.getElementById?.('notes')
 const source=()=>api.getPage()==='files'||api.getBase()==='detail'&&api.position()>=1?1:0
 function request(){
  motion.refresh()
  if(parked&&!dirty)dirty=requestAnimationFrame(now=>{
   dirty=0
   if(parked)paint(-1,now,true,request)
  })
 }
 function ensureReceiver(){
  const id=[api.initial(),api.lang(),api.overview()].join('/')
  if(id===identity)return
  receiver?.dispose()
  const box=api.makeReceiver(()=>motion.go(returnTo))
  if(api.skyKey)box.append(api.skyKey())
  receiver=selector(box,prepareHousing('receiver-'),cam,request)
  receiver.body.visible=false;scene.add(receiver.body)
  identity=id
 }
 function release(){
  parked=active=false
  receiver?.box.close()
  if(receiver)receiver.body.visible=false
  document.body.classList.remove('at-downloads')
  film.scan(0,1);film.invalidate()
  m.rig.position.x=0
  resume()
 }
 function settled(n){
  if(n===-1){
   parked=true
   if(!receiver.box.open)receiver.box.showModal()
   request()
   return
  }
  const previous=source()
  release()
  if(n!==previous)api.switchTo(n===1)
  else wake()
  notes?.style.removeProperty('--guide-opacity')
 }
 function progress(n,now,ready,refresh){
  if(!ready)return 0
  if(seen.has(n))return 1
  if(!starts.has(n))starts.set(n,now)
  const u=reduced.matches?1:Math.min(1,(now-starts.get(n))/(n===1?710:760))
  if(u===1)seen.add(n)
  else refresh()
  return smoothstep(u,0,1)
 }
 function paint(x,now,rest,refresh){
  if(!active){
   active=true;returnTo=source();seen.add(returnTo);freeze()
   document.body.classList.add('at-downloads')
  }
  if(!rest){parked=false;if(receiver?.box.open)receiver.box.close()}
  if(cam.aspect!==innerWidth/innerHeight)resize()
  const a=cam.aspect,wide=a>=1.2,narrow=a<1.25
  const dg=wrapSeat(-x),dp=wrapSeat(1-x),dr=wrapSeat(-1-x)
  if(notes?.open)notes.style.setProperty('--guide-opacity',String(1-smoothstep(Math.abs(dp),.01,.33)))
  if(Math.abs(dr)<1)ensureReceiver()
  const bay=Math.abs(dp)<1?printer(now,request):null
  const fit=wide?Math.min(.87,.54*a):Math.min(.68,.42/a)
  const g=loungeLens(a)
  const lenses=[
   [g.crop,g.shift,.046*smoothstep(a,.86,1.48),0],
   [(narrow?Math.max(.94,.674/a):Math.max(.81,1.16/a))/fit,
    (narrow?0:Math.min(.147,.26/a))*fit+(wide?.092:0),(narrow?-.045:0)*fit+(wide?0:.235),1],
   [receiver?.lens(a)??1,0,0,-1]
  ]
  const i=Math.floor(x),t=smoothstep(x-i,0,1)
  const left=lenses[(i%3+3)%3],right=lenses[((i+1)%3+3)%3]
  // Interpolate projection scale directly. A fixed point on the counter
  // moves monotonically between framings, even when reversing mid-turn.
  const crop=1/lerp(1/left[0],1/right[0],t)
  const offset=lerp(left[1],right[1],t),rise=lerp(left[2],right[2],t)
  film.update(cam,1,1,refresh,1,offset,crop,rise)
  film.traverse(wrapSeat(x))
  // Express a single turning camera in each bay's local coordinates.
  // No model or light moves. Even the depth mask uses the same view.
  function project(seat,distance){
   cam.position.x=5.9*lenses[seat][3]
   cam.rotation.y=distance*stepAngle
   cam.updateMatrixWorld()
  }
  const gallery=Math.abs(dg)<.84
  if(gallery){
   film.yaw(m.rig.rotation.y)
   ring.tableGate(dg*stepAngle,offset,rise,crop)
  }
  const n=wrapSeat(Math.round(x))
  const u=seen.has(n)?1:progress(n,now,n===1?!!bay:receiver.ready,refresh)
  if(bay)lastBay=bay
  const showPrinter=bay&&(seen.has(1)||n===1&&u>0)
  const showReceiver=receiver&&Math.abs(dr)<1&&(seen.has(-1)||n===-1&&u>0)
  m.rig.visible=false
  if(lastBay)lastBay.visible=false
  if(receiver)receiver.body.visible=false
  film.scan(n,u,.5+offset+Math.tan((n===1?dp:dr)*stepAngle)/(crop*a))
  film.compose(gpu,cam,scene,true,null,()=>{
   if(showPrinter){
    project(1,dp)
    film.supports(bay)
    bay.visible=true
    gpu.render(scene,cam)
    bay.visible=false
   }
   if(showReceiver){
    project(2,dr)
    receiver.body.position.x=-5.9
    receiver.body.visible=true
    receiver.draw(now,seen.has(-1)?1:u)
    film.supports(receiver.body,true)
    gpu.render(scene,cam)
    receiver.body.visible=false
   }
   if(gallery){
    project(0,dg)
    m.rig.visible=true
    gpu.render(scene,cam)
   }
  })
  if(gallery)ring.travel()
  window.landCabinet()
  return u===1
 }
 const motion=api.attachTable({
  current:()=>parked?-1:source(),paint,settled,reduce:reduced,
  allowed(el,moving,wheel){
   if(el.closest('.sky-key'))return false
   if(moving||parked)return true
   if(api.overview()||document.querySelector('#darkroom,#mix-ink')||el.closest('#view-tools,#photo-key,#add-ink,a,select,input'))return false
   if(api.getPage()&&api.getPage()!=='files'||api.getBase()==='detail'&&api.position()<1&&!api.getPage())return false
   const tile=tiles.indexOf(el.closest('button'))
   return wheel||tile===-1||tile===api.initial()
  }
 })
 // Warm the two stations on separate idle turns after the diner opens.
 // Save-data visitors still load each station on demand.
 if(window.requestIdleCallback&&!window.navigator?.connection?.saveData){
  const idle=fn=>window.requestIdleCallback(()=>{
   if(!active&&!film.opening&&!document.hidden)fn()
   else setTimeout(()=>idle(fn),650)
  })
  setTimeout(()=>idle(()=>{
   ensureReceiver()
   idle(()=>printer(performance.now(),request,true))
  }),1800)
 }
 window.addEventListener('resize',request)
 return {redrawTable:request,travel:motion.go,resetTravel(){motion.reset();if(active)release();notes?.style.removeProperty('--guide-opacity')}}
}
