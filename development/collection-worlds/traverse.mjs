import {cruiseAt} from './inertia.mjs'
// One unit is the arc between adjacent seats. Only wrap at projection time.
export const wrapSeat=n=>n-3*Math.floor((n+1.5)/3)+0
export function tableMotion({current,paint,settled,allowed,reduce}){
 let x=0,v=0,target=0,last=0,frame=0,active=false,anchor=0,drag,wheel=0,block=0
 // Integrate a short cosine ramp, a steady cruise and a soft stop.
 // The start speed comes from the finger, bounded so a snap never overshoots.
 let run
 function snap(){
  const delta=target-x,d=Math.abs(delta)
  const duration=.19+.74*Math.pow(d,.78)
  const speed=delta?Math.min(1,Math.max(0,v*duration/delta)):0
  run={from:x,delta,duration,speed,elapsed:0}
  last=performance.now()
  schedule()
 }
 const schedule=()=>{if(!frame)frame=requestAnimationFrame(tick)}
 function begin(){
  if(!active){x=target=anchor=current();v=0;active=true}
  last=performance.now();schedule()
 }
 function release(){
  const distance=x-anchor
  const threshold=Math.min(.30,155/Math.max(260,innerWidth*.86))
  // A short deliberate pull should work even after holding still. Preserve
  // long continuous drags, but avoid skipping a seat on a fast short flick.
  const projected=x+Math.max(-.42,Math.min(.42,v*.14))
  target=Math.round(projected)
  if(Math.abs(distance)<1.05&&Math.sign(distance)*v>-.5&&
     (Math.abs(distance)>=threshold||Math.abs(distance)>.065&&Math.abs(v)>.85))
   target=anchor+Math.sign(distance)
  snap()
 }
 function tick(now){
  frame=0
  if(!active)return
  const dt=Math.max(0,Math.min(.064,(now-last)/1000));last=now
  if(!drag?.lock&&!wheel){
   const {from,delta,duration,speed}=run
   run.elapsed+=dt
   const u=run.elapsed/duration
   if(reduce.matches||u>=1||!delta){x=target;v=0}
   else {
    const t=cruiseAt(u,speed)
    const next=from+delta*t
    if(dt)v=(next-x)/dt
    x=next;schedule()
   }
  }
  const rest=!drag?.lock&&!wheel&&x===target
  const ready=paint(x,now,rest,schedule)
  if(rest&&ready){active=false;settled(wrapSeat(x))}
 }
 function clear(){clearTimeout(wheel);wheel=0;drag=null}
 function go(n){
  clear();begin()
  target=Math.round(x)+wrapSeat(n-Math.round(x))
  snap()
 }
 const listen=(type,fn)=>window.addEventListener(type,fn,{capture:true,passive:false})
 function stop(e){if(e.cancelable)e.preventDefault();e.stopImmediatePropagation()}
 listen('pointerdown',e=>{
  if(e.button!==0||!e.isPrimary||!allowed(e.target,active))return
  clear()
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,time:e.timeStamp,lock:active,origin:x}
  if(active){anchor=Math.round(x);v=0;stop(e)}
 })
 listen('pointermove',e=>{
  const d=drag
  if(!d||d.id!==e.pointerId)return
  const dx=e.clientX-d.x,dy=e.clientY-d.y
  if(!d.lock){
   if(Math.hypot(dx,dy)<6)return
   if(Math.abs(dx)<Math.abs(dy)*1.06){drag=null;return}
   d.lock=true
   e.target.dispatchEvent(new PointerEvent('pointercancel',{bubbles:true,pointerId:d.id}))
   begin();d.origin=x;v=0
  }
  stop(e)
  const next=d.origin+dx/Math.max(260,innerWidth*.86)
  const dt=Math.max(5,e.timeStamp-d.time)
  const follow=1-Math.exp(-dt/32)
  v=Math.max(-3.2,Math.min(3.2,v+follow*((next-x)*1000/dt-v)))
  d.time=e.timeStamp;x=next;schedule()
 })
 function up(e){
  if(!drag||e.pointerId!==drag.id)return
  const d=drag;drag=null
  if(!d.lock)return
  stop(e);block=performance.now()+100
  if(e.type==='pointercancel'||e.timeStamp-d.time>85)v=0
  release()
 }
 listen('pointerup',up)
 listen('pointercancel',e=>{if(e.isTrusted)up(e)})
 listen('click',e=>{if(e.detail&&performance.now()<block)stop(e)})
 listen('wheel',e=>{
  if(e.ctrlKey||!allowed(e.target,active,true)||drag)return
  const dx=e.shiftKey&&!e.deltaX?e.deltaY:e.deltaX
  if(!dx||(!wheel&&!e.shiftKey&&Math.abs(dx)<Math.abs(e.deltaY)*1.08)){
   if(active)stop(e)
   return
  }
  stop(e);if(!wheel&&active)anchor=Math.round(x);begin();v=0
  x+=dx*(e.deltaMode===1?18:e.deltaMode===2?innerWidth:1)/Math.max(320,Math.min(1080,innerWidth*.77))
  clearTimeout(wheel);wheel=setTimeout(()=>{wheel=0;release()},65)
 })
 listen('blur',()=>{if(active){clear();v=0;release()}else drag=null})
 return {go,refresh(){if(active)schedule()},reset(){clear();cancelAnimationFrame(frame);frame=0;active=false}}
}
