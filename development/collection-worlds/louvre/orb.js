// A connected iframe must keep its parent when the dialog opens. Moving it
// into the dialog on click would reload the document, losing the warm scene.
const paneMs=305
let pendingSalon=null
function primeSalon(stage){
 if(stage.started)return
 stage.started=true
 stage.frame.src=Yu+(stage.night?'&night':'&day')
}
function releaseSalon(){
 const old=pendingSalon
 if(!old)return
 pendingSalon=null
 clearTimeout(old.timeout);clearTimeout(old.preload)
 old.dialog.remove()
}
function stageSalon(night){
 if(pendingSalon&&pendingSalon.night===night)return pendingSalon
 releaseSalon()
 const dialog=document.createElement('dialog'),frame=document.createElement('iframe')
 dialog.id='salon';dialog.ariaLabel='Rococo'
 dialog.style.cssText='display:block;position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:0;border:0;background:#352516;overflow:hidden;visibility:hidden;pointer-events:none'
 frame.id='salon-room';frame.title='Rococo salon';frame.inert=true
 frame.style.cssText='position:absolute;inset:0;width:100%;height:100%;border:0;display:block;opacity:0'
 let start
 const clicked=new Promise(resolve=>{start=resolve})
 const stage=pendingSalon={night,dialog,frame,start}
 frame.paneMs=paneMs
 frame.revealCourtyard=async()=>{stage.ready=true;const reveal=await clicked;return reveal()}
 dialog.append(frame);document.body.append(dialog)
 return stage
}
// Keep the room still. Only the salon miniature moves until the window dive.
function throughSalon(dialog,frame,night,reduced,rect,turnModel){
 const shelf=document.querySelector('main canvas + canvas')
 const flying=!reduced&&!!shelf&&!!rect
 const move=window.OrbMotion.start(flying?turnModel?.():null,!flying)
 let dive,cleared=false
 // Opening the transparent dialog does not mean the shelf is covered.
 document.body.classList.add('salon-approach')
 if(flying)document.body.classList.add('boarding')
 function clear(){
  if(cleared)return
  cleared=true;move.stop();dive?.cancel()
  document.body.classList.remove('salon-approach')
  if(flying)document.body.classList.remove('boarding')
 }
 async function enter(){
  await move.presented
  if(cleared)return
  move.stop()
  frame.style.opacity='1'
  if(!flying){clear();return}
  dive=window.OrbMotion.windowDive(move,frame)
  dive.finished.then(clear)
  return ()=>cleared?null:dive.time()
 }
 return {enter,clear}
}
function Dm(i,e,prepareSpace,turnModel){
 const stage=stageSalon(i),n=stage.dialog,s=stage.frame
 pendingSalon=null
 clearTimeout(stage.preload)
 primeSalon(stage)
 s.prepareSpace=prepareSpace
 clearTimeout(stage.timeout)
 const r=document.querySelector('#palace-orb')?.getBoundingClientRect()
 const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
 n.style.visibility='visible';n.style.pointerEvents='auto'
 n.style.background='transparent'
 // Keep an exit available even if a module or WebGL initialization fails.
 const notice=document.createElement('div'),label=document.createElement('span')
 const back=document.createElement('button'),direct=document.createElement('a')
 notice.style.cssText='position:absolute;z-index:16;bottom:max(7%,env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);width:max-content;max-width:92%;background:#151412ee;color:#fff4d9;padding:12px 16px;border-radius:20px;text-align:center;font:16px Georgia'
 label.style.display='block';label.textContent='Loading Rococo…'
 back.type='button';back.textContent='Back';back.onclick=()=>n.close()
 direct.href=s.src;direct.target='_top';direct.textContent='Retry flight'
 for(const el of [back,direct])el.style.cssText='display:inline-block;font:inherit;color:#ffe1a3;background:none;border:0;padding:12px;cursor:pointer;text-decoration:underline'
 notice.append(label,back,direct)
 let revealed=false
 function status(copy){
  if(!n.open||revealed)return
  label.textContent=copy
  n.prepend(notice)
 }
 s.roomDelayed=()=>{if(!n.open)return;revealed=false;status('The gallery is still loading…')}
 s.roomAvailable=()=>{if(s.style.opacity==='1'){revealed=true;clearWait()}}
 const timer=setTimeout(()=>status('Still loading Rococo…'),8000)
 function clearWait(){clearTimeout(timer);notice.remove()}
 let returning=false,uncovered=false
 s.returnToSpace=()=>{
  if(returning||!n.open)return false
  const source=s.departure?.()
  if(!source)return false
  returning=true
  let wave
  try{
   e(true,source)
   if(!reduced&&source.openSky)wave=source.openSky(n,true)
  }catch(error){
   console.warn('Restarting Space Age',error)
   location.assign('./study.html?v=196'+(i?'&night':'&day')+'#stations')
  }finally{
   n.style.pointerEvents='none'
   s.inert=true
   if(!wave)n.close('return')
   else{
    // Keep the dialog in the top layer until the wave has passed.
    // Always release modal focus, even if a webview drops finish events.
    const done=()=>{
     clearTimeout(limit)
     if(!n.open)return
     uncovered=true
     n.close('return')
    }
    const limit=setTimeout(done,3250)
    wave.then(done,done)
   }
  }
  return true
 }
 const message=b=>{
  if(b.source!==s.contentWindow||b.origin!==location.origin)return
  if(b.data==='rococo:return')s.returnToSpace()
  else if(b.data==='rococo:failed'){clearWait();revealed=false;status('The room could not open.')}
 }
 window.addEventListener('message',message)
 n.onclose=()=>{
  travel.clear();clearWait();window.removeEventListener('message',message)
  if(!returning){n.remove();e(false);return}
  if(reduced||uncovered){n.remove();return}
  const cleanup=setTimeout(()=>n.remove(),380)
  const finish=()=>{clearTimeout(cleanup);n.remove()}
  n.animate([{opacity:1},{opacity:0}],{duration:240,fill:'forwards'}).finished.then(finish,finish)
 }
 n.showModal()
 const trip=document.querySelector('#island-portal')?.trip
 if(trip)trip.claimed=true
 const travel=trip?{
  enter:()=>trip.reveal(s),
  clear:()=>trip.cancel()
 }:throughSalon(n,s,i,reduced,r,turnModel)
 stage.start(()=>{
  if(!n.open)return 0
  revealed=true;clearWait()
  s.inert=false;s.focus();return travel.enter()
 })
}
Dm.warm=night=>{
 if(navigator.connection?.saveData||document.hidden||document.querySelector('dialog#salon[open]'))return
 const stage=stageSalon(night)
 clearTimeout(stage.timeout)
 // Ignore passes through the shelf. Reuse the connected document on tap.
 if(!stage.started&&!stage.preload&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&
    !/2g/.test(navigator.connection?.effectiveType||'')){
  stage.preload=setTimeout(()=>{
   if(stage===pendingSalon&&!document.hidden&&!navigator.connection?.saveData)primeSalon(stage)
  // Avoid starting a second WebGL world while a phone is still painting
  // the shelf. Selecting Rococo always calls primeSalon immediately.
  },matchMedia('(pointer:coarse)').matches?1300:280)
 }
 stage.timeout=setTimeout(()=>{if(stage===pendingSalon)releaseSalon()},90000)
}
Dm.cool=releaseSalon
