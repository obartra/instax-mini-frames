import {catController,clipsFor} from './cat.js?v=175'
// Each cat owns its pose and coat, while geometry and image maps stay shared.
export function copyRig(source){
 const root=source.clone(),pairs=new Map()
 function match(a,b){
  pairs.set(a,b)
  a.children.forEach((child,i)=>match(child,b.children[i]))
 }
 match(source,root)
 for(const [a,b] of pairs)if(a.isSkinnedMesh){
  b.skeleton=a.skeleton.clone()
  b.skeleton.bones=a.skeleton.bones.map(bone=>pairs.get(bone))
  b.bind(b.skeleton,a.bindMatrix)
 }
 return root
}

// Forward travel in mm from the uploaded Rocketbox clips. Sampled with
// Three.AnimationMixer at 32 points per stride. Each increment cancels
// backward foot motion weighted by heel and toe proximity to the ground.
const daySteps=[0,38,73,104,134,164,197,231,261,294,331,370,407,443,483,520,557,595,628,652,677,709,745,776,812,845,874,903,938,977,1017,1057,1098]
const nightSteps=[0,11,19,30,45,63,82,102,121,142,163,185,208,229,250,270,290,313,335,357,375,390,408,426,447,468,491,515,538,562,586,609,638,664,672,683,699,717,736,755,774,796,817,839,861,882,903,925,945,967,989,1011,1029,1045,1062,1082,1102,1123,1145,1168,1192,1216,1240,1263,1302,1318,1326,1337,1350,1370,1389,1409,1429,1451,1471,1492,1513,1534,1555,1578,1598,1621,1644,1665,1683,1699,1718,1738,1758,1778,1800,1824,1848,1872,1896,1924,1966]
const trotSpeed=.84
// Integral of a smooth speed ramp. Drive both rigs from distance so the
// feet keep their phase when Squash checks his stride and slips past.
function ramp(t,w){
 if(t<=0)return 0
 if(t>=w)return t-w/2
 const u=t/w
 return w*u*u*u*(1-u/2)
}
export function tease(t){
 // Suede closes the gap only after Squash has stopped to listen.
 const suede=.638*(Math.max(0,t-.29)-ramp(t-2.37,.46))+.53*ramp(t-3.68,.54)
 const bow=smooth((t-2.34)/.42)*(1-smooth((t-3.46)/.6))
 const squash=trotSpeed*(t-ramp(t-2.18,.64))+.94*ramp(t-3.29,.38)
 const stand=smooth((t-2.27)/.52)*(1-smooth((t-3.25)/.32))
 const tap=smooth((t-2.87)/.22)*(1-smooth((t-3.21)/.25))
 const glance=smooth((t-3.08)/.31)*(1-smooth((t-3.48)/.54))
 return {suede,bow,squash,stand,glance,tap}
}
export function crossing(elapsed,dark){
 const cat=dark?elapsed*trotSpeed:-1
 const seconds=elapsed-(dark?4.65:0)
 const steps=dark?nightSteps:daySteps
 // Keep the original patrol travel speeds and fit the footfalls to them.
 const loops=Math.max(0,seconds)*(dark?.56:.92)*1000/steps.at(-1)
 const clipTime=loops*(dark?5.3:44/30)
 const whole=Math.floor(loops),f=(loops-whole)*(steps.length-1)
 const i=Math.floor(f),frac=f-i
 const travel=(whole*steps.at(-1)+steps[i]+frac*(steps[i+1]-steps[i]))*.001
 // The lamp, its projected footprint and penumbra all start outside the jamb.
 const guard=travel-(dark?1.83:.22)
 return {cat,guard,clipTime,started:seconds>=0,done:guard>3.9}
}
const clamp=x=>Math.min(1,Math.max(0,x))
function smooth(x){x=clamp(x);return x*x*(3-2*x)}

export function doorPlanes(N,Un){
 return [1.53,3.545].map((edge,i)=>{
  const normal=new N(1,0,(edge-2.5)/4.62).normalize()
  if(i)normal.negate()
  return new Un().setFromNormalAndCoplanarPoint(normal,new N(2.5,1.48,-.38))
 })
}

export function visit(T,scene,renderer,phase,angle,paint,signal,preview,quiet,anchors,camera){
 const {kc,na,rt,N,Un,Pi,ya}=T
 const group=new rt()
 group.name='Les habitués'
 scene.add(group)
 // The open door leaves are painted on z=-5. Clip along sight lines
 // from the hall camera to the two inner edges, including paws and tails.
 const jambs=doorPlanes(N,Un)
 renderer.localClippingEnabled=true
 function soft(w,h,color,opacity,clip=false,beam=false){
  const c=document.createElement('canvas')
  c.width=c.height=128
  const ctx=c.getContext('2d')
  const gradient=ctx.createRadialGradient(64,64,0,64,64,64)
  gradient.addColorStop(0,'#fff')
  gradient.addColorStop(.4,'#ffffff75')
  gradient.addColorStop(1,'#ffffff00')
  ctx.fillStyle=gradient;ctx.fillRect(0,0,128,128)
  if(beam){
   ctx.clearRect(0,0,128,128)
   for(let i=0;i<128;i++){
    const half=3+i*.48,light=ctx.createLinearGradient(0,64-half,0,64+half)
    for(const k of [0,.25,.5,.75,1])light.addColorStop(k,'rgba(255,241,207,'+(.83*(1-i/128)*Math.sin(Math.PI*k))+')')
    ctx.fillStyle=light
    ctx.fillRect(i,64-half,1,half*2)
   }
  }
  const plane=Pi(w,h,ya(c),{color,transparent:true,depthWrite:false,opacity,clippingPlanes:clip?jambs:null})
  group.add(plane)
  return plane
 }
 function actor(root,clips,behind){
  const mixer=new na(root)
  const frame=new rt()
  frame.add(root);group.add(frame)
  frame.visible=false
  if(behind)frame.scale.z=.19
  root.traverse(m=>{
   if(!m.isMesh)return
   m.frustumCulled=false
   if(behind)m.material.clippingPlanes=jambs
  })
  return {frame,root,play(name){
   mixer.stopAllAction()
   mixer.clipAction(clips.find(c=>c.name===name)).reset().play()
  },tick:time=>mixer.setTime(time)}
 }
 let guard,runner,friend,lens,halo,pool,ray,shadow,clock=0,next=preview?.65:7+Math.random()*10
 let nextTease=true,pass=null,dir=1,timer,last=performance.now()
 const residents=[]
 const restrained=quiet.matches||navigator.connection?.saveData
 async function read(file,decoder){
  const response=await fetch(new URL(file,import.meta.url),{priority:'low',signal})
  if(!response.ok)throw Error(file)
  const loader=new kc()
  if(decoder)loader.setMeshoptDecoder(decoder)
  return loader.parseAsync(await response.arrayBuffer(),'')
 }
 async function cats(){
  const {MeshoptDecoder}=await import('./decoder.js')
  const {scene:base,animations}=await read('cats.glb',MeshoptDecoder)
  if(signal.aborted)return
  const {Cat,CATS}=catController(T)
  function cat(name,near=false){
   const pet=new Cat(copyRig(base),clipsFor(name,animations)).setLook(CATS[name])
   pet.object.name=name
   // Carry the room tint into the underside of the coat. Keep the existing
   // key, hemisphere, roughness and normal maps for the rest of the lighting.
   const skin=pet.mesh.material,coat=skin.onBeforeCompile
   skin.roughness=.91
   skin.onBeforeCompile=shader=>{
    coat(shader)
    shader.uniforms.roomNight=phase
    shader.fragmentShader='uniform float roomNight;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
     float heightAboveFloor=smoothstep(.002,.126,vBind.y);
     float upFacing=dot(normal,vec3(viewMatrix[1]));
     vec3 bounce=mix(vec3(.108,.052,.018),vec3(.043,.023,.014),roomNight);
     vec3 tint=mix(vec3(.95,.845,.72),vec3(.73,.64,.59),roomNight);
     outgoingLight=(outgoingLight*tint+diffuseColor.rgb*bounce*(.5-.5*upFacing))*
        mix(.38,1.,heightAboveFloor);
     #include <opaque_fragment>`)
   }
   skin.customProgramCacheKey=()=>'salon-coat-169'
   pet.detail=near?0:1
   pet.mesh.visible=near;pet.low.visible=!near
   pet.object.scale.multiplyScalar(near?1.52:1.34)
   return pet
  }
  anchors.other.position.y=-20
  paint()
  if(restrained)return
  // Put the actual rigs on the floor, with their world transforms intact.
  // This lets the leg solver lock paws to a spot as the body moves.
  function hallwayCat(name){
   const pet=cat(name,true)
   pet.object.scale.multiplyScalar(1.34/1.52)
   pet.mesh.material.clippingPlanes=jambs
   group.add(pet.object)
   const pad=soft(.96,.39,0x130c0a,.84,true)
   const feet=pet.legs.map(leg=>({joint:leg.bones[3],shadow:soft(.14,.11,0x100906,.88,true)}))
   for(const m of [pad,...feet.map(f=>f.shadow)])m.rotation.x=-Math.PI/2
   function hideCat(){
    pet.object.visible=pad.visible=false
    for(const f of feet)f.shadow.visible=false
   }
   hideCat()
   return {hideCat,tip:pet.object.getObjectByName("tail_tip"),show(distance,dt,t,pair){
    if(distance>=3.88){hideCat();return}
    const leading=name==='squash'
    const x=2.54+dir*(distance-1.85),ground=leading?.295:.319,z=leading?-4.64:-4.73
    if(!pet.object.visible)pet.setPosition(x,ground,z,dir*Math.PI/2)
    pet.object.visible=pad.visible=true
    pet.object.position.set(x,ground,z)
    const stand=leading?(pair?.stand||0):0,bow=leading?0:pair.bow
    pet.weights.Idle=stand
    pet.weights.PlayBow=bow
    pet.weights[leading?'Trot':'Walk']=1-bow-stand
    pet.actions.PlayBow.time=bow?Math.max(0,t-2.4):0
    pet.phase=(distance/((leading?.326:.273)*pet.object.scale.x))%1
    pet.speed=leading?trotSpeed*(1-stand):.53*(1-bow)
    const reaction=leading?(pair?.glance||0):0
    pet.yaw=-dir*reaction*1.42
    pet.pitch=.23*reaction
    pet.swish=-dir*stand*.35
    // Lower the white tip toward Suede, then whip it out of reach.
    const flick=leading&&pair?smooth((t-3.22)/.17)*(1-smooth((t-3.5)/.42)):0
    pet.tailLift=-1.05*stand+1.49*flick
    // Aim the nearer paw just under the moving tip. Release before the
    // recoil so the paw falls away independently of the tail.
    pet.tapWeight=leading?0:pair.tap
    if(pet.tapWeight){
     pet.tapLeg=dir>0?1:0
     pet.tapPoint=runner.tip.getWorldPosition(pet.tapPoint||new N())
     pet.tapPoint.x-=dir*.015
     pet.tapPoint.y-=.017
    }
    pet.samplePose(dt)
    pad.position.set(x+dir*.06,ground-.003,z)
    for(const {joint,shadow} of feet){
     joint.getWorldPosition(shadow.position)
     shadow.material.opacity=.88*(1-smooth((shadow.position.y-ground-.016)/.055))
     shadow.position.y=ground+.002
     shadow.visible=shadow.material.opacity>.02
    }
   }}
  }
  runner=hallwayCat('squash')
  friend=hallwayCat('suede')
  // Start the clock when the rigs are ready, even on a slow connection.
  for(const [name,delay,side,x,z,rest] of [
   ['tres',19,1,-3.64,-2.36,'Sleep'],
   ['peanut',40,-1,-.82,3.54,'Sleep'],
   ['rufus',61,-1,2.88,-1.62,'Sit']
  ]){
   const start=clock+delay
   const pet=cat(name)
   const mask=jambs.map(p=>p.clone())
   pet.mesh.material.clippingPlanes=mask
   group.add(pet.object);pet.object.visible=false
   const contact=soft(1.03,.59,0x241409,.72)
   const tight=soft(.41,.69,0x170d09,.85)
   tight.rotation.x=-Math.PI/2;tight.visible=false
   const feet=pet.legs.map(leg=>{
    const foot=soft(.15,.16,0x120904,.85)
    foot.rotation.x=-Math.PI/2;foot.visible=false
    return {foot,joint:leg.bones[3]}
   })
   contact.rotation.x=-Math.PI/2;contact.visible=false
   residents.push({pet,mask,side,start,x,z,rest,contact,tight,feet})
  }
 }
 async function watchman(){
  const {scene:body,animations}=await read('guard.glb')
  if(signal.aborted)return
  guard=actor(body,animations,true)
  lens=body.getObjectByName('LampTip')
  halo=soft(.37,.37,0xffcc71,.78,true)
  ray=soft(1.23,.36,0xffdf95,.25,true,true)
  pool=soft(.92,.24,0xffc065,.39,true)
  shadow=soft(1.06,.13,0x180e08,.7,true)
  hide()
 }
 function hide(){
  runner?.hideCat();friend?.hideCat()
  for(const m of [guard?.frame,halo,ray,pool,shadow])if(m)m.visible=false
 }
 function walk(pet,distance,floor,contact,time,started=true,direction=dir){
  pet.frame.rotation.y=0
  pet.frame.visible=contact.visible=started&&distance<3.88
  if(!pet.frame.visible)return
  const x=2.54+direction*(distance-1.85)
  pet.frame.position.set(x,floor,-4.855)
  pet.root.rotation.y=direction*Math.PI/2
  contact.position.set(x,floor,-4.96)
  pet.tick(time)
 }
 function patrol(dt,dark){
  if(!pass){
   if(clock<next||!guard||dark&&!runner)return false
   pass={start:clock,dark,pair:dark&&nextTease}
   guard.play(dark?'Suspicious':'Walk')
   lens.visible=dark
  }
  dark=pass.dark
  const elapsed=clock-pass.start
  const pair=pass.pair?tease(elapsed):null
  const {cat,guard:distance,clipTime,started,done}=crossing(elapsed-(pair?4.5:0),dark)
  if(done){
   if(dark)nextTease=!nextTease
   hide();dir=-dir;pass=null;next=clock+43+Math.random()*30
   return true
  }
  if(dark)runner.show(pair?pair.squash:cat,dt,elapsed,pair)
  if(pair)friend.show(pair.suede,dt,elapsed,pair)
  walk(guard,distance,.345,shadow,clipTime,started)
  if(halo&&!guard.frame.visible)halo.visible=ray.visible=pool.visible=false
  if(dark&&guard.frame.visible){
   const p=lens.getWorldPosition(new N())
   const drop=p.y-.37,reach=.87+.065*Math.sin(clipTime*1.52)
   halo.visible=ray.visible=pool.visible=true
   halo.position.set(p.x,p.y,-4.72)
   ray.scale.x=Math.hypot(reach,drop)/1.23
   ray.rotation.z=Math.atan2(-drop,dir*reach)
   ray.position.set(p.x+dir*reach*.5,p.y-drop*.5,-4.755)
   pool.position.set(p.x+dir*reach,.37,-4.79)
  }
  return true
 }
 function settle(r,dt){
  const {pet,start,x,z,rest,contact}=r,t=clock-start
  if(t<0||r.done)return false
  if(!pet.object.visible){
   pet.setPosition(2.54+r.side*1.72,.345,-4.86,-r.side*Math.PI/2)
   pet.moveTo({x:2.54,z:-4.76},.39)
   pet.object.visible=contact.visible=true
   r.step=0
  }
  const pos=pet.object.position
  for(let remaining=dt;remaining>0;remaining-=.05){
   if(!r.step&&Math.abs(pos.x-2.54)<.38){
    r.step=1;pet.moveTo({x:2.54,z:-3.86},.39)
   }else if(r.step===1&&pos.z>-4.12){
    r.step=2;pet.moveTo({x,z},.39)
   }else if(!pet.arrive.active&&!pet.pose){
    pet.play(rest);r.finish=clock+1.6
   }
   pet.update(Math.min(.05,remaining))
  }
  if(clock>=r.finish)r.done=true
  const inside=smooth((pos.z+4.77)/.84)
  pos.y=.345*(1-inside)
  for(let i=0;i<2;i++)r.mask[i].constant=jambs[i].constant+inside*12
  if(pet.object.name==='tres')anchors.other.position.copy(pos)
  contact.position.set(pos.x-.07,.006,pos.z-.095)
  contact.material.opacity=.72*inside
  r.tight.visible=true
  r.tight.position.set(pos.x,.009,pos.z)
  r.tight.rotation.set(-Math.PI/2,pet.heading,0,'YXZ')
  r.tight.material.opacity=.86*inside
  for(const {foot,joint} of r.feet){
   joint.getWorldPosition(foot.position)
   foot.material.opacity=.78*(1-smooth((foot.position.y-.015)/.075))
   foot.visible=inside>.97&&foot.material.opacity>.01
   foot.position.y=.011
  }
  return true
 }
 // Wake sleeping cats briefly for individual gestures. No perpetual render loop.

 function gesture(pet,time,period,action,rest){
  if(!pet)return false
  const beat=Math.floor(time/period),t=time%period
  if(t>5.6){
   if(pet.pose===rest&&pet.weights[rest]>.98)return false
   pet.play(rest)
   for(let i=0;i<8;i++)pet.update(.1)
   return true
  }
  if(pet.beat!==beat){pet.beat=beat;pet.play(action)}
  if(t>4.4&&pet.pose!==rest)pet.play(rest)
  pet.update(.075)
  return true
 }
 let raf=0
 function animate(now){
  if(signal.aborted)return
  if(now-last<30){raf=requestAnimationFrame(animate);return}
  loop()
 }
 function loop(){
  if(signal.aborted)return
  const now=performance.now(),a=(angle()%360+360)%360
  const dt=Math.min(pass?.pair ? .05 : .35,(now-last)/1000)
  last=now
  if(document.hidden||document.querySelector('dialog[open]')||quiet.matches){
   timer=setTimeout(loop,500);return
  }
  clock+=dt
  const here=a===130
  let redraw=false,moving=false
  if(!here){
   if(pass){hide();pass=null}
   next=Math.max(next,clock+2.4)
  }else{
   redraw=patrol(dt,phase.value>.5)
   moving=!!pass
  }
  for(const r of residents){
   // Do not admit a third cat into the two-cat shot.
   if(pass?.pair&&!r.pet.object.visible&&clock-pass.start<9)r.start+=dt
   const changed=settle(r,dt)
   if(!r.pet.object.visible)continue
   const p=r.pet.object.position.clone().project(camera)
   const visible=p.z>=-1&&p.z<=1&&Math.abs(p.x)<1.4&&Math.abs(p.y)<1.45
   if(changed&&(visible||r.visible))redraw=moving=true
   r.visible=visible
   if(visible&&r.done&&gesture(r.pet,clock+r.start, r.rest==='Sit'?29:37,
     r.rest==='Sit'?'ScratchEar':'PlayBow',r.rest))redraw=true
  }
  if(redraw)paint()
  if(moving)raf=requestAnimationFrame(animate)
  else timer=setTimeout(loop,redraw?80:280)
 }
 const report=e=>{if(!signal.aborted)console.warn('Visitor unavailable',e)}
 cats().catch(report)
 if(restrained)return ()=>scene.remove(group)
 // Keep the guard behind the initial scene, artwork and sky requests.
 const idle=window.requestIdleCallback?.(()=>watchman().catch(report),{timeout:5000})
 const fallback=idle==null?setTimeout(()=>watchman().catch(report),500):null
 loop()
 return ()=>{
  cancelAnimationFrame(raf);clearTimeout(timer);clearTimeout(fallback);window.cancelIdleCallback?.(idle)
  scene.remove(group)
  group.traverse(m=>{m.geometry?.dispose();m.material?.dispose();m.skeleton?.dispose()})
 }
}
