export function directVisit(name,paint,{quiet,dark,resetDeparture}){
 const space=name==='space',motion=window.OrbMotion
 const move=motion.start(paint,quiet.matches)
 const frame=document.createElement('iframe')
 frame.title=space?'Space Age':'Rococo'
 frame.id=space?'space-flight':'courtyard-flight'
 frame.inert=true
 frame.style.cssText='position:fixed;inset:0;width:100%;height:100%;border:0;opacity:0;z-index:100'
 const timeout=setTimeout(cancel,45000)
 function cancel(){
  move.stop();move.resetSiblings?.();frame.remove();clearTimeout(timeout);resetDeparture()
 }
 function commit(){
  clearTimeout(timeout);move.stop()
  frame.style.opacity=1;frame.inert=false;frame.focus()
 }
 if(space){
  frame.waitForStation=pending=>Promise.all([move.presented,Promise.race([
   Promise.resolve(pending).catch(()=>{}),new Promise(resolve=>setTimeout(resolve,6500))])])
  frame.departure=()=>({anchor:move.anchor,commit(){
   commit()
   if(!quiet.matches)motion.sky(frame,false,move.anchor)
  }})
 }else{
  frame.paneMs=305
  frame.revealCourtyard=async()=>{
   await move.presented
   if(!frame.isConnected)return
   commit()
   if(!quiet.matches)return motion.windowDive(move,frame).time
  }
 }
 frame.onerror=cancel
 frame.src='./'+(space?'study':'rococo')+'.html?'+(dark?'night':'day')+'&v=243'+(space?'#stations':'')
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
