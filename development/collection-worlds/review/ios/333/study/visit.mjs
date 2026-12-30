// Register before room keyboard shortcuts so Escape cancels only the flight.
let cancelVisit
addEventListener('keydown',event=>{
 if(!cancelVisit||event.key!=='Escape')return
 event.preventDefault();event.stopImmediatePropagation();cancelVisit()
},true)

export function unavailable(name,button){
 const status=document.createElement('div')
 status.setAttribute('role','alert')
 status.style.cssText='position:fixed;inset:auto 5% 10%;z-index:2147483646;text-align:center;padding:12px;background:#181818;color:white;pointer-events:none'
 status.textContent=name+' could not open. Select it again to retry.'
 document.body.append(status)
 button?.focus({preventScroll:true})
 setTimeout(()=>status.remove(),6000)
}

export function directVisit(name,paint,{quiet,dark,resetDeparture}){
 const space=name==='space',motion=window.OrbMotion
 const move=motion.start(paint,quiet.matches)
 const frame=document.createElement('iframe')
 frame.title=space?'Space Age':'Rococo'
 frame.id=space?'space-flight':'courtyard-flight'
 frame.inert=true
 frame.style.cssText='position:fixed;inset:0;width:100%;height:100%;border:0;opacity:0;z-index:100'
 const source=document.querySelector('button[aria-label="Enter '+frame.title+'"]')
 const timeout=setTimeout(fail,45000)
 const back=document.createElement('button')
 back.textContent='Return'
 back.style.cssText='position:fixed;bottom:10%;left:50%;transform:translateX(-50%);min-height:44px;z-index:101;padding:0 20px;background:#181818;color:white'
 back.onclick=()=>cancel()
 const slow=setTimeout(()=>document.body.append(back),6500)
 cancelVisit=cancel
 function failed(event){
  if(!space&&event.source===frame.contentWindow&&event.origin===location.origin&&event.data==='rococo:failed')fail()
 }
 addEventListener('message',failed)
 function finish(){
  cancelVisit=null;clearTimeout(timeout);clearTimeout(slow);back.remove()
  removeEventListener('message',failed);frame.onerror=null;move.stop()
 }
 function fail(){cancel(true)}
 function cancel(error=false){
  if(cancelVisit!==cancel)return
  finish();move.resetSiblings?.();frame.remove();resetDeparture()
  if(error)unavailable(frame.title,source)
  else source?.focus({preventScroll:true})
 }
 function commit(){
  finish()
  frame.style.opacity=1;frame.inert=false;frame.focus()
 }
 if(space){
  frame.waitForStation=pending=>Promise.all([move.presented,Promise.race([
   Promise.resolve(pending).catch(()=>{}),new Promise(resolve=>setTimeout(resolve,6500))])])
  frame.departure=()=>({anchor:move.anchor,commit(){
   if(cancelVisit!==cancel)return
   commit()
   if(!quiet.matches)motion.sky(frame,false,move.anchor)
  }})
 }else{
  frame.paneMs=305
  frame.revealCourtyard=async()=>{
   await move.presented
   if(!frame.isConnected||cancelVisit!==cancel)return
   commit()
   if(!quiet.matches)return motion.windowDive(move,frame).time
  }
 }
 frame.onerror=fail
 frame.src='./'+(space?'study':'rococo')+'.html?'+(dark?'night':'day')+'&v=277'+(space?'#stations':'')
 document.body.append(frame)
}
export function carryOrb(globe,step,camera,renderer,scene){
 const order=globe.renderOrder
 camera.updateMatrixWorld()
 const from=globe.getWorldPosition(globe.position.clone()).project(camera).x
 const pose=window.OrbMotion.place(globe,camera,step)
 // Clear adjacent miniatures along their own screen-space rays.
 const rest=[]
 const u=Math.min(1,step.p*1.7)
 for(const other of globe.parent.children){
  if(other===globe||!other.visible||other.userData.station===undefined)continue
  const start=other.position.clone(),point=other.getWorldPosition(start.clone()).project(camera)
  rest.push([other,start])
  point.x+=(point.x<from?-1:1)*2.3*u*u*(3-2*u)
  other.position.copy(other.parent.worldToLocal(point.unproject(camera)))
 }
 // The moving transparent card must also clear the salon's raised mesh.
 globe.renderOrder=order+10
 try{renderer.render(scene,camera);return pose}finally{
  globe.renderOrder=order
  for(const [other,start] of rest)other.position.copy(start)
  pose.restore()
 }
}
