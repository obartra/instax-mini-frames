;(()=>{
 // The screen-space lens follows a projected slot in either world.
 const lens=document.createElement('button')
 lens.id='kumiko-orb';lens.ariaLabel='Enter Kumiko';lens.hidden=true
 lens.style.cssText='position:fixed;z-index:6;border:0;appearance:none;border-radius:0;padding:0;cursor:pointer;background:transparent center/contain no-repeat;box-shadow:none;touch-action:manipulation;-webkit-tap-highlight-color:transparent'
 // Share the diner's stacking context. Keep the two canvases adjacent.
 const diner=document.querySelector('main > canvas:not(#gallery)')
 if(diner)diner.before(lens)
 else document.body.append(lens)
 const style=document.createElement('style')
 style.textContent='body:not(.salon-approach):is(.boarding,.departing) #kumiko-orb{opacity:0!important;transition:opacity .32s;pointer-events:none!important} body.arriving #kumiko-orb,body:has(#startup:not(.ready)) #kumiko-orb,body:not(.salon-approach):has(dialog[open]) #kumiko-orb:not(.tracking){display:none!important} #island-portal::backdrop{background:transparent}'
 style.textContent+=' body.kumiko-travel :is(#exports,#sun,#light,#worlds,#word,#brand){opacity:0!important;pointer-events:none!important}'
 // The transparent foreground carries the advancing salon. Let it occlude
 // the gate naturally, with the opaque panorama still behind both.
 style.textContent+=' body.salon-approach main > canvas + canvas{z-index:7} body.salon-approach #kumiko-orb{pointer-events:none!important}'
 document.head.append(style)
 // The fish only animates over visible water. Hide it on the first frame
 // of a flight, before switching to the waterline camera and live koi.
 if(!navigator.connection?.saveData)style.textContent+=`
 @media (prefers-reduced-motion:no-preference){
  #kumiko-orb:not([hidden]):not(.tracking)::after{
   content:"";position:absolute;pointer-events:none;left:15%;top:36%;
   width:50%;height:40.625%;background:url("./kohaku-leap.webp?v=232") no-repeat;
   background-size:2000% 100%;animation:kohaku-leap 8.6s 1.8s infinite;
   opacity:0;
  }
  html[data-theme="night"] #kumiko-orb::after{filter:brightness(.85)}
  @keyframes kohaku-leap{
   0%{background-position:0 0;opacity:1;animation-timing-function:steps(19,end)}
   16%{background-position:100% 0;opacity:1}
   17%,100%{background-position:100% 0;opacity:0}
  }
 }`
 // Only these two cropped layers move. Both use the same small atlas.
 // Transform animations run on the compositor, with no shelf timer.
 const fogKeyframes=[8400,6200]
 function breeze(layer,ms){
  const a=2*Math.PI*ms/fogKeyframes[layer]+(layer?-.82:.5)
  return [(layer?.023:.016)*Math.sin(a),.006*Math.cos(a)]
 }
 const fogLayers=[0,1].map(i=>{
  const el=document.createElement('span')
  el.style.cssText='position:absolute;pointer-events:none;left:-3.5%;top:3.059375%;width:107%;height:53.5%;background:no-repeat 0 '+(i?100:0)+'% /100% 200%'
  return el
 })
 const stillGate=document.createElement('span')
 stillGate.style.cssText='position:absolute;pointer-events:none;inset:0;background:inherit;background-size:contain'
 lens.style.backgroundSize='0 0'
 lens.append(fogLayers[0],stillGate,fogLayers[1])
 window.OrbMotion.watch(lens,({lift,x,y,still})=>{
  for(const [i,part] of [fogLayers[0],stillGate,fogLayers[1]].entries()){
   part.style.translate=still||!lift?'':(x*(i-1)*3)+'% '+(-3.6*lift-y*i*.65)+'%'
   part.style.scale=still||!lift?'':String(1+.052*lift)
   part.style.filter=lift?'brightness('+(1+.14*lift)+')':''
  }
 })
 const calm=matchMedia('(prefers-reduced-motion: reduce)')
 const winds=[]
 let mistImage
 function setWind(){
  for(const wind of winds)wind.cancel()
  winds.length=0
  if(calm.matches||navigator.connection?.saveData)return
  fogLayers.forEach((layer,i)=>{
   const duration=fogKeyframes[i]
   winds.push(layer.animate(Array.from({length:33},(_,k)=>{
    const [x,y]=breeze(i,k*duration/32)
    return {transform:'translate3d('+100*x+'%,'+200*y+'%,0)'}
   }),{duration,iterations:Infinity}))
  })
 }
 function mistTheme(night){
  if(navigator.connection?.saveData)return
  mistImage=new Image()
  mistImage.src='./mist-'+(night?'night':'day')+'.webp?v=245'
  for(const layer of fogLayers)layer.style.backgroundImage='url("'+mistImage.src+'")'
  setWind()
 }
 calm.addEventListener?.('change',setWind)
 // Fixed-size compositor layers keep zoomed mist out of the lake canvas.
 // Use the shelf's phase, then advance on the existing bounded flight clock.
 function mistFlight(modal){
  const times=winds.length?winds.map(w=>w.currentTime||0):null
  const layers=fogLayers.map((el,i)=>{
   const copy=document.createElement('span')
   copy.style.cssText=el.style.cssText
   Object.assign(copy.style,{left:'0',top:'0',width:'320px',height:'160px',
    transformOrigin:'0 0',willChange:'transform',zIndex:i?'4':'2'})
   modal.append(copy)
   return copy
  })
  return {
   place(cx,cy,span,ms){
    if(.10*span>=Math.max(cx,innerWidth-cx)){
     for(const layer of layers)layer.hidden=true
     return
    }
    for(let i=0;i<2;i++){
     const [x,y]=times?breeze(i,times[i]+ms):[0,0]
     layers[i].style.transform='translate3d('+(cx+(x-.5)*span)+'px,'+
      (cy+(y-.421875)*span)+'px,0) scale('+(span/320)+')'
    }
   },
   remove(){for(const layer of layers)layer.remove()}
  }
 }
 // The transparent miniature and its touch target are one element. Never
 // leave a glass sphere underneath or upload a second globe texture.
 let current
 window.kumikoSkin=(mesh,night,load,redraw)=>{
  if(!mesh)return false
  if(current&&current.mesh!==mesh)current.mesh.material.visible=true
  current={mesh,redraw}
  mesh.material.visible=false
  return false
 }
 let dark,dialog,warm=false,prepared,liveOnly=false
 // Decode the selected miniature while the collection loads. Keep the
 // other theme off the network until it is selected.
 // The eye is already on the lake. The near gate travels past us while
 // the distant shrine follows the much smaller motion of the first lake shot.
 function waterline(ctx,gate,lake,cx,cy,span,view){
  const a=span/2
  ctx.save()
  ctx.translate(cx,cy)
  ctx.beginPath()
  ctx.rect(-.142*span,-.255*span,.284*span,.51*span)
  ctx.clip()
  ctx.drawImage(lake,-1.35*view,-.9*view,2.7*view,1.8*view)
  ctx.restore()
  ctx.drawImage(gate,cx-a,cy-a,span,span)
 }
 window.paintWaterline=waterline
 const views=new Map(),arcs=new Map()
 function prepareView(night){
  const key=night?'night':'day'
  if(!views.has(key)){
   const image=new Image()
   image.src='./basin-'+key+'.webp?v=245'
   views.set(key,image)
   image.decode?.().catch(()=>views.delete(key))
  }
  return views.get(key).src
 }
 // The parquet pass samples the same decoded image as the interactive orb.
 window.kumikoImage=night=>{
  prepareView(night)
  return views.get(night?'night':'day')
 }
 prepareView(window.collectionTheme?.night)
 // Sample real display cadence before deciding whether the device can
 // afford two WebGL worlds. Keep the normal camera on healthy devices.
 const cadence=[]
 let prev=0
 function measure(now){
  if(prev&&now>prev&&!document.hidden)cadence.push(now-prev)
  prev=document.hidden?0:now
  if(cadence.length>36)cadence.shift()
  requestAnimationFrame(measure)
 }
 requestAnimationFrame(measure)
 const narrow=()=>innerWidth/innerHeight>=.46&&innerWidth/innerHeight<=.717&&matchMedia('(pointer:coarse)').matches
 function constrained(){
  return narrow()&&!navigator.connection?.saveData&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&
   (devicePixelRatio>=2||cadence.filter(ms=>ms>52).length>=3||cadence.some(ms=>ms>280))
 }
 // At very low frame rates the small orbit becomes a sequence of abrupt
 // jumps between pointer samples. Reuse the static shelf until departure.
 window.slowShelf=()=>{
  const cutoff=narrow()?150:350
  return cadence.filter(ms=>ms>cutoff).length>=3
 }
 window.warmKumiko=(night,onTap=false)=>{
  prepareView(night)
  if(!dialog&&!arcs.has(night)&&(onTap||!navigator.connection?.saveData)&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   const gate=new Image(),lake=new Image(),key=night?'night':'day'
   gate.src='./threshold-'+key+'.webp?v=245'
   lake.src='./skim-'+key+'.webp?v=245'
   const ready=Promise.all([gate.decode(),lake.decode()])
   arcs.delete(!night)
   const pair={gate,lake,ready}
   arcs.set(night,pair)
   ready.catch(()=>{if(arcs.get(night)===pair)arcs.delete(night)})
  }
  if(!constrained()||dialog||liveOnly)return
  if(prepared?.night===night&&!prepared.video.error)return
  if(prepared){prepared.video.oncanplaythrough=null;prepared.video.removeAttribute('src');prepared.video.load()}
  const video=document.createElement('video')
  video.setAttribute('playsinline','');video.setAttribute('webkit-playsinline','');video.setAttribute('muted','')
  video.disablePictureInPicture=true
  video.muted=true;video.playsInline=true;video.preload='auto'
  const ext=video.canPlayType('video/mp4; codecs="avc1.42E01E"')?'mp4':'webm'
  // Keep the decoder in its final parent from the first byte through playback.
  const shell=document.createElement('dialog')
  shell.append(video)
  prepared={night,video,shell}
  video.oncanplaythrough=()=>{
   if(prepared?.video===video&&!dialog)warmLake()
  }
  // Let the decoder request just the opening ranges. Both MP4s are fast-start.
  // Choose once before downloading. Never swap decoders mid-flight.
  const link=navigator.connection
  const slowLink=link&&(link.downlink<=1.5||['3g','2g','slow-2g'].includes(link.effectiveType))
  const lighter=ext==='mp4'&&(slowLink||cadence.filter(ms=>ms>52).length>=3)
  video.src='./approach-'+(night?'night':'day')+(lighter?'-30':'')+'.'+ext+'?v=276'
  video.load()

 }

 function warmLake(){
  if(warm||navigator.connection?.saveData)return
  warm=true
  // Cache code only when the shelf is reachable. No hidden renderer.
  for(const href of ['./island-engine.js?v=222','./island.js?v=278']){
   const link=document.createElement('link')
   Object.assign(link,{rel:'modulepreload',href,fetchPriority:'low'})
   document.head.append(link)
  }
 }
 function orb(rect,night,painted){
  lens.hidden=!rect
  if(!rect)return
  if(dark!==night){
   dark=night
   mistTheme(night)
   lens.style.backgroundImage='url("'+prepareView(night)+'")'
  }
  if((rect.opacity??1)>.6&&!dialog){window.warmKumiko(night);if(!constrained())warmLake()}
  Object.assign(lens.style,rect)
 }
 window.kumikoSlot=orb
 let press
 lens.onpointerdown=e=>{
  if(e.isPrimary&&e.button===0){
   press=[e.clientX,e.clientY]
   lens.setPointerCapture(e.pointerId)
  }
 }
 lens.onpointercancel=()=>{press=null}
 lens.onpointerup=e=>{
  if(!press||!e.isPrimary)return
  const [x,y]=press;press=null
  if(Math.hypot(x-e.clientX,y-e.clientY)<14)openBasin()
 }
 lens.onclick=openBasin
 // Leave a short runway for the movie before the room shares the link.
 // A missing range or a slow stream must never block the live fallback.
 function roomDelay(video,elapsed){
  if(elapsed>=3400)return 0
  for(let i=0;i<video.buffered.length;i++){
   const from=video.buffered.start(i),to=video.buffered.end(i)
   if(from<=video.currentTime&&to>=video.currentTime&&
      (to-video.currentTime>=2.5||to>=video.duration-.05))return 0
  }
  return Math.min(100,3400-elapsed)
 }
 function openBasin(){
  if(dialog||lens.hidden)return
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches
  const began=performance.now()
  const stats=window.kumikoPerformance={events:[],worstGap:0,videoGap:0}
  const mark=label=>stats.events.push([label,Math.round(performance.now()-began)])
  mark('tap')
  stats.prepared=prepared?.video.readyState??-1
  window.warmKumiko(dark,true)
  const composite=!still
  const player=composite&&prepared?.night===dark?prepared:null
  const clip=player&&!player.video.error?player.video:null
  const modal=dialog=clip?player.shell:document.createElement('dialog'),frame=document.createElement('iframe')
  if(clip){prepared=null;clip.oncanplaythrough=null}
  modal.id='island-portal'
  document.body.classList.add('kumiko-travel')
  window.dispatchEvent(new CustomEvent('kumiko-open',{detail:{composite:true}}))
  const back=document.createElement('button')
  back.hidden=true;back.textContent='Return';back.ariaLabel='Return to worlds'
  back.style.cssText='position:absolute;left:5%;bottom:5%;background:#102d3a99;color:white;border:1px solid #fff9;border-radius:22px;width:88px;height:44px;font:17px Georgia;z-index:10'
  modal.ariaLabel='Kumiko';modal.style.cssText='position:fixed;inset:0;max-width:none;max-height:none;width:100%;height:100%;background:transparent;padding:0;border:0;overflow:hidden'
  frame.title='Kumiko';frame.style.cssText='position:absolute;inset:0;width:100%;height:100%;border:0;opacity:0;visibility:hidden'
  frame.style.background=dark?'#0f2035':'#accad0'
  modal.append(back);document.body.append(modal);modal.showModal()

  let done=false,closing=false,failed=false,deadline,watch,alarm
  function mount(){
   if(closing||failed||frame.isConnected)return
   mark('request')
   frame.src='./island.html?fly&'+(dark?'night':'day')+'&v=278'
   modal.insertBefore(frame,back)
  }
  // The cutaway already has a transparent layer. Apply the same 3D
  // approach trajectory to it without moving either room canvas.
  const W=innerWidth,H=innerHeight,w=parseFloat(lens.style.width)||100
  const x=(parseFloat(lens.style.left)||0)+w*.5
  const y=(parseFloat(lens.style.top)||0)+w*.5
  const size=Math.min(W,H),aspect=W/H
  const portrait=Math.min(1,Math.max(0,(1.02-aspect)/.45))
  const fov=clip?78.69:55+24*portrait*portrait*(3-2*portrait)
  const screen=clip?Math.max(H,W/.6):H
  // The view includes overscan above and below the arrival frustum.
  // Project its centre at the same density as the decoded or live flight.
  const lakeWidth=Math.max(W,H,screen*.82/Math.tan(fov*Math.PI/360))
  const motion=window.OrbMotion,duration=motion.lead
  const pair=arcs.get(dark)
  let film,stopClock,arrival,elapsed=0,begin=0,mist
  function resetCamera(){
   stopClock?.()
   lens.style.transform=''
   mist?.remove();mist=null
   film?.remove();film=null
   for(const layer of fogLayers)layer.hidden=false
   lens.style.backgroundImage='url("'+prepareView(dark)+'")'
   lens.classList.remove('tracking')
  }
  function carryIsland(ms){
   elapsed=ms
   const lead=duration
   const run=Math.max(0,ms-Math.max(lead,begin+400,arrival?.at??ms))
   const u=Math.min(1,ms/lead),v=Math.min(1,run/1000)
   const align=u*u*(3-2*u)
   const dx=(W*.5-x)*align,dy=(H*.5-y)*align
   const start=1.07*w,end=Math.max(5.25*W,4.6*H)
   const mid=Math.max(start*1.2,Math.min(1.53*size,end*.39))
   const distance=Math.log(mid/start)
   // Match log-scale velocity on both sides of readiness. Keep the
   // far shore moving forward through the last rendered frame.
   const speed=distance*1000/lead
   const span=start*Math.exp(distance*u*u*(2-u)+speed*v+(Math.log(end/mid)-speed)*v*v)
   const first=.57*start,final=lakeWidth
   const farMid=Math.max(first,Math.min(.63*final,mid*.59))
   const delta=Math.log(farMid/first)
   const slope=Math.min(.52,delta*1000/lead)
   const view=first*Math.exp(delta*u*u*(3-2*u)+slope*lead/1000*u*u*(u-1)+
    Math.log(final/farMid)*v*v*(3-2*v)+slope*v*(1-v)**2+.214*v*v*(v-1))
   if(film){
    const ctx=film.getContext('2d')
    ctx.clearRect(0,0,W,H)
    const cy=y+dy-.018*w*(1-align)
    mist?.place(x+dx,cy,span,ms-begin)
    waterline(ctx,pair.gate,pair.lake,x+dx,cy,span,view)
   }else lens.style.transform='translate3d('+dx+'px,'+dy+'px,0) scale('+span/start+')'
   if(!arrival||run<1016)return
   arrival.layer.style.opacity='1'
   mark('water');resetCamera();arrival.resolve()
   return false
  }
  if(composite){
   lens.classList.add('tracking')
   function turn(){
    if(!lens.classList.contains('tracking')||closing||failed||film||!pair?.gate.naturalWidth||!pair.lake.naturalWidth)return
    begin=elapsed
    if(mistImage?.naturalWidth)mist=mistFlight(modal)
    for(const layer of fogLayers)layer.hidden=true
    film=document.createElement('canvas')
    const density=Math.min(devicePixelRatio,1.6,1500/Math.max(W,H))
    film.width=Math.round(W*density);film.height=Math.round(H*density)
    const ctx=film.getContext('2d')
    ctx.scale(film.width/W,film.height/H)
    ctx.imageSmoothingQuality='medium'
    film.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:3'
    modal.append(film)
    lens.style.backgroundImage='none'
    carryIsland(elapsed)
   }
   if(pair?.gate.complete&&pair.lake.complete)turn()
   else pair?.ready.then(turn,()=>{})
   stopClock=motion.clock(carryIsland)
  }
  function enterWater(layer){
   layer.style.opacity='0'
   const finished=new Promise(resolve=>{
    arrival={layer,resolve,at:Math.max(duration,elapsed)}
   })
   return {finished}
  }
  let painted=false,drift,advanced=performance.now()
  function interrupted(){
   if(closing||failed||done||clip.ended)return
   // The buffered room starts indoors. A cut from the lake would skip
   // the entire crossing, so offer a retry with the live camera.
   liveOnly=true
   frame.failIsland()
  }
  function gate(){
   if(!clip||closing||failed||done)return
   if(painted){
    if(drift||clip.playbackRate===.65)clip.playbackRate=1
    if(drift){
     const pose=getComputedStyle(clip).transform
     drift.cancel();drift=null;advanced=performance.now()
     clip.animate([{transform:pose},{transform:'none'}],{duration:440,easing:'ease-out'})
     clip.play().catch(interrupted)
    }
   }else if(clip.currentTime>=6.2&&!drift){
    mark('door-hold')
    clip.pause()
    drift=clip.animate([{transform:'scale(1)'},{transform:'scale(1.045) translateX(.7%)'}],{duration:4000,direction:'alternate',iterations:Infinity,easing:'ease-in-out'})
   }else if(clip.currentTime>=5&&!drift&&clip.playbackRate===1)clip.playbackRate=.65
  }
  frame.traceIsland=label=>{
   mark(label)
   if(label==='frames'){painted=true;gate()}
  }
  let endClip
  const completed=new Promise(resolve=>endClip=resolve)
  const resetWatch=()=>{advanced=performance.now()}
  const release=()=>{
   document.removeEventListener('visibilitychange',resetWatch)
   endClip()
   clearInterval(watch);clearTimeout(alarm)
   resetCamera()
   if(clip){
    clip.onended=clip.onerror=clip.onplaying=clip.ontimeupdate=null;clip.playbackRate=1
    clip.pause();clip.remove()
    for(const a of clip.getAnimations())a.cancel()
    if(clip.hasAttribute('src')){clip.removeAttribute('src');clip.load()}
   }
  }
  if(clip){
   clip.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:1;opacity:0;pointer-events:none'

   frame.playback=new Promise(resolve=>{
    let started=false
    const fallback=()=>{
     if(started)return
     started=true;clearTimeout(alarm);clearInterval(watch)
     if(!closing&&!failed){
      clip.onplaying=clip.onerror=clip.ontimeupdate=null
      clip.pause();clip.remove()
      clip.removeAttribute('src');clip.load()
      mark('live-fallback');mount()
     }
     resolve(false)
    }
    clip.onended=()=>{clearInterval(watch);mark('clip-end');endClip()}
    clip.onerror=()=>started?interrupted():fallback()
    let lastMedia=0
    const moving=()=>{
     if(closing||failed||done)return
     if(clip.currentTime<=.035)return
     if(clip.currentTime>lastMedia){lastMedia=clip.currentTime;advanced=performance.now()}
     if(started)return
     clearTimeout(alarm);started=true
     document.addEventListener('visibilitychange',resetWatch)
     mark('clip-playing')
     // Keep the gate intact until the two camera views overlap.
     clip.pause()

     function startRoom(){
      if(closing||failed||done||frame.isConnected)return
      const delay=roomDelay(clip,performance.now()-began)
      if(delay&&!clip.error&&!clip.ended)setTimeout(startRoom,delay)
      else mount()
     }

     let prevTime
     function sample(time){
      if(closing||failed||done||!clip.isConnected||clip.ended)return
      gate()
      if(prevTime)stats.videoGap=Math.max(stats.videoGap,Math.round(time-prevTime))
      prevTime=time
      clip.requestVideoFrameCallback(sample)
     }
     clip.requestVideoFrameCallback?.(sample)
     enterWater(clip).finished.then(()=>{
      if(done||closing||failed||!clip.isConnected)return
      advanced=performance.now()
      arrival=null
      clip.play().catch(interrupted)
      startRoom()
     },()=>{})
     resolve(true)
    }
    // 'playing' can fire for a frozen first frame. Do not commit until
    // the media clock has moved. Watch later stalls independently.
    clip.onplaying=moving
    clip.ontimeupdate=()=>{moving();gate()}
    watch=setInterval(()=>{
     if(closing||failed||done||document.hidden||drift)return
     moving()
     if(started&&!arrival&&!drift&&performance.now()-advanced>2400){
      clearInterval(watch);mark('clip-stall');interrupted()
     }
    },80)
    alarm=setTimeout(fallback,1800)
    clip.play().catch(fallback)
   })
  }
  const stop=()=>{
   clearTimeout(deadline);release()
   document.body.classList.remove('kumiko-travel')
   current?.redraw()
  }
  frame.syncLight=light=>window.dispatchEvent(new CustomEvent('kumiko-light',{detail:light}))
  const close=async()=>{
   if(closing)return
   closing=true;stop()
   const light=frame.readLight?.()
   if(typeof light==='boolean')frame.syncLight(light)
   if(done&&!still&&!failed){
    const px=k=>parseFloat(lens.style[k])||0
    const radius=px('width')/2
    const center=(px('left')+radius)+'px '+(px('top')+radius)+'px'
    const move=modal.animate([{clipPath:'circle(150vmax at 50% 50%)'},{clipPath:'circle('+radius+'px at '+center+')'}],{duration:570,easing:'cubic-bezier(.44,.04,.22,1)',fill:'forwards'})
    await move.finished.catch(()=>{})
   }
   modal.close()
  }
  // Keep the live house opaque in the top layer until the destination
  // has submitted a frame. The opener can be an unrelated third room.
  frame.visitWorld=(name,x,y,paint)=>{
   if(closing||failed||modal.trip)return
   const still=matchMedia('(prefers-reduced-motion: reduce)').matches
   const salon=!!document.querySelector('#gallery')
   const transfer=salon!==(name==='rococo')
   const light=frame.readLight?.()
   if(typeof light==='boolean')frame.syncLight(light)
   const move=motion.start(paint,still,{cx:x/innerWidth,cy:y/innerHeight,radius:.1625*Math.min(innerWidth,innerHeight)/innerHeight})
   let dive
   const trip=modal.trip={
    claimed:false,lead:move.presented,freeze:move.stop,
    active:()=>modal.trip===trip&&!closing,
    get anchor(){return move.anchor},
    cancel(){
     if(!trip.active())return
     move.stop();dive?.cancel()
     modal.trip=null;frame.resetDeparture?.();frame.focus()
    },
    finish(){
     if(!trip.active())return
     move.stop();done=false;close()
    },
    async reveal(layer){
     await move.presented
     if(!trip.active())return
     move.stop()
     if(layer)layer.style.opacity='1'
     if(!still&&name==='rococo'){
      dive=motion.windowDive(move,layer||modal,!layer)
      dive.finished.then(trip.finish)
      return dive.time
     }
     if(!still)await motion.sky(modal,true,move.anchor)
     trip.finish()
    }
   }
   if(!transfer)window.dispatchEvent(new Event(salon?'resume-salon':'resume-diner'))
   else if(salon)document.querySelector('#space')?.click()
   else window.dispatchEvent(new Event('visit-salon'))
   if(!trip.claimed)trip.cancel()
  }
  if(window.castRoom)delete frame.visitWorld
  back.onclick=close;frame.leaveIsland=close
  modal.oncancel=e=>{e.preventDefault();if(!modal.trip)close()}
  modal.onclose=()=>{
   modal.trip?.freeze();stop();modal.remove();dialog=null
   if(current){current.redraw()}
   if(!modal.trip?.claimed)window.dispatchEvent(new Event("kumiko-close"))
   if(!modal.trip?.claimed&&!lens.hidden)lens.focus({preventScroll:true})
  }
  frame.failIsland=()=>{
   if(closing||failed)return
   mark('failed');failed=true;stop();back.hidden=false;frame.hidden=true;frame.remove()
   modal.style.background='#142f38';modal.style.color='white'
   const message=document.createElement('div')
   message.style.cssText='position:absolute;inset:30% 10%;text-align:center;font:20px/1.5 Georgia'
   message.setAttribute('role','alert')
   message.textContent='Kumiko could not open. Check your connection and WebGL support.'
   const retry=document.createElement('button')
   retry.textContent='Try again';retry.style.cssText='display:block;margin:20px auto;padding:14px 24px;border:0;border-radius:28px'
   retry.onclick=()=>{modal.addEventListener('close',()=>lens.click(),{once:true});close()}
   message.append(retry);modal.append(message);retry.focus()
  }
  frame.onerror=frame.failIsland
  frame.onload=()=>{
   try{
    const win=frame.contentWindow
    if(win.location.href==='about:blank')return
    win.addEventListener('error',e=>{
     if(!e.error||closing||failed||done)return
     mark('runtime-error');frame.failIsland()
    })
   }catch{frame.failIsland()}
  }
  deadline=setTimeout(frame.failIsland,45000)
  frame.enterIsland=async()=>{
   const recorded=await frame.playback
   mark('renderer-ready')
   if(recorded)await completed
   else if(!still)await new Promise(resolve=>setTimeout(resolve,Math.max(0,670-performance.now()+began)))
   if(!modal.open||closing||failed)return false
   done=true;clearTimeout(deadline);back.hidden=true
   frame.style.visibility="visible";frame.style.opacity=1
   if(recorded){
    stats.video=clip.getVideoPlaybackQuality?.().droppedVideoFrames
    const fade=clip.animate([{opacity:1},{opacity:0}],{duration:180,fill:'forwards'})
    fade.finished.then(release).catch(release)
   }else if(!still){
    // Keep the live camera on skim(0) until visible. Otherwise the
    // renderer can spend the first half of the dismantling offscreen.
    await enterWater(frame).finished.then(release,release)
    if(closing||failed||!modal.open)return false
   }
   mark('live')
   frame.focus({preventScroll:true})
   return !closing
  }
  if(!clip){if(composite)setTimeout(mount,145);else mount()}
 }
})()
