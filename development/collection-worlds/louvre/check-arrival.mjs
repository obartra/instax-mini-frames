import fs from 'node:fs'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {prepareArrival} from '../dist/study/louvre-arrival.js'
const read=f=>fs.readFileSync('dist/'+f,'utf8')
const roomHTML=read('rococo.html')
assert(roomHTML.includes('data-day="./study/courtyard-day.webp" data-night="./study/courtyard-night.webp"'))
assert(read('study/counter.js').includes('rococo.html?v='))
const code=read('study/atelier.js').split('\n').slice(1).join('\n').split('export{pm as castSteps')[0]
const T=vm.runInNewContext(code.replaceAll('import.meta.url',JSON.stringify(import.meta.url))+';({Ai,Mn,Mt,_t,lt,nt,Qe,cs,Qn,Ze,rt,Zt,xn,tn,un,ss})',{URL,URLSearchParams,console,performance})
globalThis.window={addEventListener(){}}
globalThis.Image=class{async decode(){assert(fs.existsSync(new URL(this.src)))}}
for(const [night,w,h] of [[false,390,844],[true,1440,900]]){
 globalThis.innerWidth=w;globalThis.innerHeight=h
 let turn=0,peak=0,finalDir,started=false,through=false
 let target=null,blurs=0,now,seen=0,inside=0,lock
 globalThis.requestAnimationFrame=cb=>{now??=performance.now();cb(now+=1000/60)}
 const visit=await prepareArrival(night)
 const landing=new T.Zt(45,w/h,.025,50),room=new T.Ai(),photo=new T.Qe(new T.lt(),new T._t()),original=photo.material
 landing.position.set(0,2.92,0);landing.rotation.y=Math.PI/2
 const widths=[]
 let firstPosition,firstDirection
 const renderer={autoClear:true,domElement:{width:w,height:h},getRenderTarget:()=>target,setRenderTarget:t=>{target=t},capabilities:{isWebGL2:true,getMaxAnisotropy:()=>4},render(s,cam){
  const post=s.children[0]?.material?.uniforms?.previousFromClip
  if(post){
   assert(post.value.elements.every(Number.isFinite))
   peak=Math.max(peak,s.children[0].material.uniforms.exposure.value);assert(!target);blurs++;return
  }
  if(seen<=120&&seen%15===0){
   cam.updateMatrixWorld()
   const corner=x=>cam.position.clone().set(x,-19.5,112.7).project(cam)
   widths.push(corner(17.5).distanceTo(corner(-17.5)))
  }
  let dir=cam.getWorldDirection(cam.position.clone())
  if(!seen++){
   assert(dir.z<-.8,'Approach faces palace')
   firstPosition=cam.position.clone();firstDirection=dir
  }else if(seen===2){
   const delta=cam.position.clone().sub(firstPosition)
   assert(delta.clone().normalize().dot(firstDirection)>.999,'Launch follows the glass sightline')
  }
  if(s===room){
   assert(dir.z<.001,'Never turn back to look at the courtyard')
   if(cam.position.z<5){
    through=true
    const yaw=Math.atan2(-dir.x,-dir.z)
    assert(yaw>=turn-.0001&&yaw-turn<.06,'Continuous quarter-turn')
    turn=yaw
   }
   if(photo.visible){assert(through);inside++}
   finalDir=dir
  }
 }}
 let gallery={arrival:{...T,renderer,room,photo,landing,orb:{visible:true},bars:[{}],lock:f=>lock=f}}
 const stage={...T,renderer,landing:landing.clone(),lock:f=>lock=f}
 let resolve
 stage.ready=new Promise(r=>resolve=r)
 await visit({arrival:stage},async()=>{assert(seen>0);resolve(gallery.arrival)},{matches:false},()=>{started=true;lock()})
 const gains=widths.slice(1).map((w,i)=>w/widths[i]-1)
 console.log('Projected pyramid growth per quarter-second',gains.map(g=>(100*g).toFixed(1)))
 assert(gains[0]>.055&&gains[0]<.07)
 assert(gains.length===8&&gains.every(g=>g>.025&&g<.085),'Uneven courtyard entry')
 assert(started&&finalDir.x<-.99&&peak>2.5)
 // One post pass per motion frame up to the final turn. A shorter
 // flight should reduce the number of draws, never lose the shutter.
 assert(blurs>350&&!target)
 assert(inside>55&&through&&!lock&&photo.material===original&&renderer.autoClear)
 // The frame set can arrive after the approach reaches the palace.
 // Confirm that the courtyard is still being drawn while it is pending.
 let unlock,frame=0,stampLate,landed=false
 const pathLate=[]
 const late={...T,fromOrb:true,landing:landing.clone(),lock:f=>lock=f,
  ready:new Promise(resolve=>unlock=resolve),
  renderer:{...renderer,render(scene,cam){
   if(scene===room){landed=true;return}
   if(frame>360&&frame<465&&!scene.children[0]?.material?.uniforms?.previousFromClip)
    pathLate.push(cam.position.clone())
  }}}
 globalThis.requestAnimationFrame=cb=>{
  stampLate??=performance.now()
  assert(++frame<950)
  if(frame===470)unlock(gallery.arrival)
  cb(stampLate+=1000/60)
 }
 await visit({arrival:late},async()=>{},{matches:false})
 assert(landed&&pathLate.length>90&&pathLate[0].distanceTo(pathLate.at(-1))>1)
 // A slow GPU reduces resolution but must still enter through the window.
 const taps=new Set()
 const slow={...T,renderer:{...renderer,render(scene){
  const u=scene.children[0]?.material?.uniforms
  if(u?.previousFromClip)taps.add(u.samples.value)
 }},landing:landing.clone(),lock:f=>lock=f}
 let ticks=0,clock=performance.now(),ratio=1
 slow.ready=Promise.resolve(gallery.arrival)
 slow.renderer.setPixelRatio=v=>ratio=v;slow.renderer.getPixelRatio=()=>ratio
 globalThis.requestAnimationFrame=cb=>{assert(++ticks<=175);cb(clock+=800)}
 assert.equal(await visit({arrival:slow},async()=>{},{matches:false}),false)
 assert(taps.has(4)&&!target)
 assert(slow.lowPower&&!lock&&ticks>110&&ratio>.60&&ratio<.7)
 // Simulate one blocked frame amid a 60 Hz flight. An isolated stall
 // shouldn't drop resolution or teleport the camera to the next landmark.
 let i=0,previous,largest=0
 const uneven={...T,fromOrb:night,renderer:{...renderer,render(scene,cam){
  if(scene===room||scene.children[0]?.material?.uniforms?.previousFromClip)return
  if(previous)largest=Math.max(largest,previous.distanceTo(cam.position))
  previous=cam.position.clone()
 }},landing:landing.clone(),lock:f=>lock=f,ready:Promise.resolve(gallery.arrival)}
 let stamp
 globalThis.requestAnimationFrame=cb=>{assert(++i<650);stamp??=performance.now();cb(stamp+=i===130?600:1000/60)}
 const shown=[]
 assert.equal(await visit({arrival:uneven},async()=>{shown.push(i)},{matches:false}),false)
 assert(shown.length===1&&Math.abs(shown[0]-(night?0:39))<=3)
 assert(largest<3.2&&!uneven.lowPower&&i/60>6&&i/60<7.3)
 console.log('60 Hz with one stall',i,'ticks')
 for(const hz of [30,60]){
  let count=0,stamp,first=false,post=false,arrived=false
  const upstream=[]
  const fast={...uneven,fromOrb:true,paneMs:254,renderer:{...renderer,render(scene,cam){
   if(scene.children[0]?.material?.uniforms?.previousFromClip){
    if(!first){assert.equal(scene.children[0].material.uniforms.exposure.value,0);post=true}
   }else if(scene===room)arrived=true
   else if(count/hz<.42)upstream.push(cam.position.clone())
  }}}
  globalThis.requestAnimationFrame=cb=>{
   assert(++count<hz*8)
   stamp??=performance.now()
   cb(stamp+=1000/hz)
  }
  let released=0,polled=0
  const pause=Math.ceil(.72*hz)
  await visit({arrival:fast},async()=>{
   assert(post);first=true
   fast.crossed.then(()=>{released=count})
   return ()=>{
    polled++
    // Freeze the parent late in the dissolve while the courtyard keeps ticking.
    return 1000*(count-Math.min(3,Math.max(0,count-pause)))/hz
   }
  },{matches:false})
  assert(polled>=Math.ceil(.9*hz)+3)
  assert(released/hz>=.55&&released/hz<.68)
  const pane=landing.position.clone().set(-53,35.5,319.7)
  assert(Math.abs(upstream[0].distanceTo(pane)-15.24)<.001)
  const before=Math.floor(.254*hz)
  const matched=upstream[before].clone().lerp(upstream[before+1],.254*hz-before)
  assert(matched.distanceTo(pane)<.01)
  let velocity=60
  for(let n=1;n<upstream.length;n++){
   const speed=upstream[n].distanceTo(upstream[n-1])*hz
   assert(Math.abs(speed-velocity)<1)
   velocity=speed
  }
  console.log(w,h,hz+' Hz ready room',count/hz)
  assert(first&&arrived&&count/hz>6&&count/hz-.254<7.7)
 }
 console.log(night?'night':'day',blurs,'blur passes',seen,'renders',inside,'inside frames',Math.round(turn*180/Math.PI),'degrees')
}
