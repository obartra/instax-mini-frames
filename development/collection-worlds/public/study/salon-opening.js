// The footage keeps its native aspect. At the end, its crop coincides with
// a 12 by 5 wall at a distance of 6.6 in the opening camera.
export function prepareSalon(night){
 const video=document.createElement('video')
 video.muted=true
 video.defaultMuted=true
 video.playsInline=true
 video.disablePictureInPicture=true
 video.setAttribute('aria-hidden','true')
 video.style.cssText='position:fixed;top:0;left:0;pointer-events:none;z-index:6;opacity:0;transform-origin:0 0;transition:opacity 320ms;max-width:none'
 const theme=night?'night':'day'
 video.preload='auto'
 for(const [ext,type] of [['mp4','video/mp4; codecs="avc1.64001f"'],['webm','video/webm; codecs="vp9"']]){
  if(!video.canPlayType(type))continue
  const source=document.createElement('source')
  source.src=new URL('salon-'+theme+'.'+ext,import.meta.url).href
  source.type=type
  video.append(source)
 }
 video.load()
 return {playSalon: (reduced,gallery,faceWindow)=>playSalon(video,reduced,gallery,faceWindow)}
}
async function playSalon(video,reduced,gallery,faceWindow){
 document.body.append(video)
 let timer,raf,skip=false,finish
 const stop=()=>{console.warn('Entrance playback unavailable',video.error?.message||video.readyState);finish(false)}
 const dismiss=e=>{if(e.type==='keydown'&&e.key!=='Escape')return;skip=true;stop()}
 const smooth=(x)=>{x=Math.max(0,Math.min(x,1));return x*x*(3-2*x)}
 function frame(){
  const w=innerWidth,h=innerHeight,t=video.currentTime
  const start=Math.max(w/910,h/512)
  const end=1.01*Math.max(w/12,h/5)*12/910
  const approach=smooth((t-4.45)/.81)
  const scale=start+(end-start)*approach
  const detail=smooth((t-.85)/1.65)*(1-smooth((t-3.52)/1.09))
  const pan=Math.min(228,Math.max(0,(910-w/start)/2-4))*detail
  video.style.width=910*scale+'px'
  video.style.height=512*scale+'px'
  video.style.transform='translate3d('+(w/2-(455-pan)*scale)+'px,'+(h/2-(256-48*approach)*scale)+'px,0)'
  if(!video.ended)raf=requestAnimationFrame(frame)
 }
 try{
  const done=new Promise(resolve=>{
   finish=resolve
   video.onended=()=>resolve(true)
   video.onerror=stop
   video.onplaying=()=>{
    clearTimeout(timer)
    timer=setTimeout(stop,8500)
    cancelAnimationFrame(raf);frame()
    video.style.opacity='1'
   }
   timer=setTimeout(stop,4000)
   video.play().catch(stop)
  })
  window.addEventListener('keydown',dismiss)
  window.addEventListener('pointerdown',dismiss)
  reduced.addEventListener('change',dismiss)
  if(!await done)return skip?'skip':'fallback'
  cancelAnimationFrame(raf);frame()
  const still=document.createElement('canvas')
  still.width=910;still.height=512
  still.getContext('2d').drawImage(video,0,0,910,512)
  gallery.mountOpening(still)
  faceWindow()
  await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
  return 'played'
 }catch(err){
  console.warn('Using gallery entrance',err)
  gallery.unmountOpening()
  return 'fallback'
 }finally{
  clearTimeout(timer);cancelAnimationFrame(raf)
  window.removeEventListener('keydown',dismiss)
  window.removeEventListener('pointerdown',dismiss)
  reduced.removeEventListener('change',dismiss)
  video.onended=video.onerror=video.onplaying=null
  video.pause();video.replaceChildren();video.load();video.remove()
 }
}
