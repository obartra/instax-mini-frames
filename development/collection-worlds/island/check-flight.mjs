import {stationShelf} from '../dist/study/room-plan.mjs'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
import {Camera,Node,V} from '../dist/island-engine.js'
const read=f=>readFileSync(new URL('../dist/'+f,import.meta.url),'utf8')
const scene=read('island.js'),orb=read('island-orb.js')
const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>clamp(x)**2*(3-2*clamp(x))
const buildAge=vm.runInNewContext(scene.slice(scene.indexOf('function buildAge('),scene.indexOf('const opening={value'))+';buildAge')
const constructionAt=t=>(buildAge(t)-.45)*1.15
assert.equal(constructionAt(.72),0)
assert(constructionAt(2)>.9 && constructionAt(2)<2)
assert(constructionAt(5.4)<4.48)
assert(Math.abs(constructionAt(5.5)-4.48)<1e-6)
const dummy=new Node()
const pieces=[]
const group={setMatrixAt(i,m){pieces[i]=m.clone()},instanceMatrix:{needsUpdate:false}}
const building=[0,1,2,3,4].map(i=>{
 const node=new Node()
 node.position.set(1,1+i,0);node.scale.set(i===1?.1:4,.16,.12)
 if(i===1){node.scale.x=3;node.rotation.z=Math.PI/2}
 node.updateMatrix()
 return {matrix:node.matrix,at:i,drop:.55,i,group}
})
const assemble=vm.runInNewContext(scene.slice(scene.indexOf('function assemble('),scene.indexOf('let yaw='))+';assemble',{clamp,ease,dummy,building})
assemble(-.1)
assert(pieces.every(m=>m.elements[13]<-20))
assemble(1.2)
const post=pieces[1].elements
assert(Math.abs(post[13]-post[1]*.5-.5)<1e-5)
assert(pieces[2].elements[13]<-20)
assemble(5)
for(const {i,matrix} of building)assert.deepEqual(pieces[i].elements,matrix.elements)
const parameters=scene.match(/const openingTime=.*$/m)[0]
const jump=scene.slice(scene.indexOf('const apex='),scene.indexOf('function jump('))
const path=scene.slice(scene.indexOf('function bankRise('),scene.indexOf('function travel('))
for(const aspect of [402/671,671/402,1,16/9]){
 const camera=new Camera(55+24*ease((1.02-aspect)/.45),aspect,.12,450)
 const {lakePose,openingTime,entry,leap,apex,span}=vm.runInNewContext([parameters,jump,path,';({lakePose,openingTime,entry,leap,apex,span})'].join('\n'),{camera,aim:new V(),V,hold:0,clamp,ease,pi:Math.PI,tau:2*Math.PI})
 let last,prev,peak=0,maxBrake=0,velocity
 for(let i=0;i<=7900;i++){
  const t=i/1000
  lakePose(t/openingTime)
  assert(camera.position.y>.09)
  if(t<5.55)assert(camera.position.y<.18)
  if(last){
   const speed=camera.position.clone().sub(last).multiplyScalar(1000)
   if(velocity)maxBrake=Math.max(maxBrake,speed.distanceTo(velocity)*1000)
   velocity=speed
   peak=Math.max(peak,camera.quaternion.angleTo(prev)*180000/Math.PI)
  }
  last=camera.position.clone();prev=camera.quaternion.clone()
 }
 assert(peak<100,'Abrupt fish tracking '+peak)
 assert(maxBrake<28,'Shore deceleration spike '+maxBrake)
 for(const s of [1.3,1.42,1.55,1.63,1.67]){
  lakePose(s/openingTime);camera.updateMatrixWorld()
  const p=leap(s).project(camera)
  assert(Math.abs(p.x)<.93&&Math.abs(p.y)<.92&&p.z<1,'Fish left frame at '+s+' '+p.toArray())
 }
 lakePose(apex/openingTime)
 const point=leap(apex)
 assert(Math.abs(point.x-camera.position.x)<1e-6&&Math.abs(point.z-camera.position.z)<1e-6)
 assert(point.y-camera.position.y>.72)
 assert(Math.abs(leap(apex+span).y)<1e-5)
 lakePose(entry);camera.updateMatrixWorld()
 for(const x of [-.68,3.12]){
  const p=new V(x,2.7,4).project(camera)
  assert(Math.abs(p.x)<.91,'Lantern clipped '+p.x)
 }
 console.log(aspect.toFixed(2),peak.toFixed(1),'degrees/s',maxBrake.toFixed(1),'m/s²')
}
// Follow the real camera across the lake/spline join and up the path.
const route=scene.slice(scene.indexOf('function travel('),scene.indexOf('function returnOutside('))
const spline=scene.slice(scene.indexOf('function spline('),scene.indexOf('function bankRise('))
const ground=scene.slice(scene.indexOf('const height=(x,z)=>'),scene.indexOf('function geometry('))
for(const aspect of [.46,.6,1,16/9]){
 const camera=new Camera(55,aspect,.12,450)
 const {at,height,openingTime}=vm.runInNewContext([parameters,jump,ground,spline,path,route,
  'let flight;({height,openingTime,at(s){flight=s/openingTime;travel(0)}})'].join('\n'),{
  camera,aim:new V(),V,hold:0,clamp,ease,pi:Math.PI,tau:2*Math.PI,origin:new V(0,3,22),lookStart:new V(),
  automatic:true,fromShelf:true,buffered:false,goal:1,returning:null,cruise:false,lakeArrival:false,quiet:{matches:false},cx:1.28,
  frames:[],gallery:{position:new V(1.28,3.38,-2.16)},document:{body:{classList:{toggle(){},remove(){}}}}
 })
 assert.equal(openingTime,8.75)
 let prior,velocity,lip,rise,minSpeed=Infinity,maxSpeed=0,maxChange=0
 for(let i=2600;i<=8750;i+=5){
  at(i/1000)
  const {x,y,z}=camera.position
  const ground=height(x,z)
  if(ground>=0&&!lip)lip=z
  if(y>.18&&!rise)rise=z
  if(z>=10.77)assert(y<.18,'Camera climbed over open water')
  if(z<=10&&z>=9.4)assert(y-ground>.52,'First stone blocks the approach')
  if(z<9.4&&z>8.4)assert(y-ground>.85,'Too close to the grass')
  if(z<=8.4&&z>4)assert(y-ground>1.35,'Below walking height')
  if(z<5.3)assert(y>3.44&&y<3.65)
  if(prior){
   const v=prior.clone().sub(camera.position).multiplyScalar(200)
   if(i<8150)minSpeed=Math.min(minSpeed,v.z)
   maxSpeed=Math.max(maxSpeed,v.length())
   if(velocity)maxChange=Math.max(maxChange,v.distanceTo(velocity)*200)
   velocity=v
  }
  prior=camera.position.clone()
 }
 assert(rise>lip&&rise-lip<1.4,'Rise should start just before the grass')
 assert(minSpeed>1.5,'Approach stalled before the doors')
 assert(maxSpeed<8.5&&maxChange<18,'Velocity spike at bank or entry')
 console.log(aspect.toFixed(2), (rise-lip).toFixed(2),"units before land",minSpeed.toFixed(2),"minimum forward speed")
}
console.log('Waterline, bank clearance, walking height and unchanged entry duration passed')
assert(!orb.includes('cloneNode'))
for(const f of ['study/atelier.js','study/counter.js'])assert(read(f).includes('window.kumikoCamera?.(l)'))
console.log('Water entry, radial approach, vertical post anchor, settled joins and both shelf cameras passed')

// Check both signs of lateral motion, correct bind and a stable skull.
const rig=vm.runInNewContext(scene.slice(scene.indexOf('const koi='),scene.indexOf('let scales'))+';({swim,skin,bones})',{Group:Node,Node,scene:new Node(),clamp,ease})
assert.equal(rig.bones.length,8)
const tail=[],head=[]
for(let i=0;i<=200;i++){
 rig.swim(i/200)
 tail.push(new V(-.48,0,0).applyMatrix4(rig.skin[5]).z)
 head.push(new V(.48,0,0).applyMatrix4(rig.skin[0]).z)
 for(const joint of rig.skin)assert(Math.abs(joint.determinant()-1)<1e-5)
}
assert(Math.max(...tail)>.05&&Math.min(...tail)<-.035)
assert(Math.max(...head.map(Math.abs))<.018)
// The hit target is now the entire miniature. Both worlds leave the
// destination in the topmost modal rather than flying past other spheres.
const window={}
vm.runInNewContext(orb.slice(orb.indexOf(' let current'),orb.indexOf(' let dark,dialog')),{window})
const sphere={material:{visible:true}}
window.kumikoSkin(sphere,false)
assert.equal(sphere.material.visible,false)
assert(!orb.includes('modal.insertBefore(model,back)'))
assert(!orb.includes('body > main')&&!orb.includes('frame.animate(')&&!orb.includes('layers.forEach('))
for(const theme of ['day','night']){
 const plate=readFileSync(new URL('../dist/basin-'+theme+'.webp',import.meta.url))
 assert.equal(plate.toString('ascii',8,12),'WEBP')
 assert(plate.length<75000)
}
console.log('Koi spine, transparent island and isolated approach passed')

// Replaying construction must reset each independent roof course. Exercise
// the same function as the live assembly against the packed range table.
const packet=readFileSync(new URL('../dist/garden/roof.bin',import.meta.url))
const verts=packet.readUInt32LE(0),indexCount=packet.readUInt32LE(4)
const start=8+13*verts+verts%2+2*indexCount
const lengths=Array.from({length:20},(_,i)=>packet.readUInt16LE(start+i*2))
assert(lengths.every(n=>n>0&&n%3===0))
assert.equal(lengths.reduce((a,b)=>a+b),indexCount)
const courses=lengths.map(()=>new Node())
const seat=vm.runInNewContext(scene.slice(scene.indexOf('function seatDetails('),scene.indexOf('finishes.then'))+';seatDetails',{courses,ease,roofFallback:[],lamps:[{}]})
for(const [time,n] of [[0,0],[3.06,1],[3.74,10],[4.55,20],[0,0],[4.55,20]]){
 seat(time)
 assert.equal(courses.filter(o=>o.visible).length,n)
 if(n===20)assert(courses.every(o=>o.position.y===5.44&&o.scale.y===3.36))
}
assert(scene.includes('for(let j=0;j<30;j++)put(unit,cedar'))
assert(scene.includes('for(let j=0;j<24;j++)beam('))
assert(scene.includes('function screen('))
assert(!orb.includes('fly.time+=Math.min'))
console.log('Twenty independent roof ranges, rewind, deck, screens, rafters and elapsed-time launch passed')
const doors={age:6,flight:1,automatic:true,leaves:[new Node(),new Node()],cx:0,frames:[],ease}
const slide=vm.runInNewContext(scene.slice(scene.indexOf('function slideScreens'),scene.indexOf('// Hipped roof'))+';slideScreens',doors)
for(const automatic of [true,false]){
 doors.automatic=automatic
 for(const count of [0,7,8]){
  doors.frames.length=count
  for(const flight of [0,.49,.65,.75,.83,1,0]){
   doors.flight=flight;slide()
   const [left,right]=doors.leaves.map(x=>x.position.x)
   assert.equal(left,-right)
   if(count<8||flight<=(automatic?.754:.5))assert.equal(right,.44)
   if(count===8&&flight===1)assert(right>1.35)
  }
 }
}

// The miniature must project from the actual camera as the shelf enters,
// before the final heading. No delayed request or duplicate on first paint.
const shelf=read('study/counter.js')
const views=[],testWindow={collectionTheme:{night:true}}
vm.runInNewContext(orb.slice(orb.indexOf(' const views='),orb.indexOf(' // Sample real')),{
 window:testWindow,Image:class {set src(url){views.push(url)} decode(){return Promise.resolve()}}
})
assert.equal(views.length,1)
assert.match(views[0],/basin-night/)
const projectStart=shelf.indexOf('x.projectIsland=camera=>')
const projectEnd=shelf.indexOf('}L.position.set',projectStart)
assert(projectStart>0&&projectEnd>projectStart)
const testCamera=new Camera(60,.6,.1,32),island=new Node(),projection={}
island.position.set(-.4,.1,-4)
let box,cubeSlot
vm.runInNewContext(shelf.slice(projectStart,projectEnd),{
 stationShelf,x:projection,L:island,s:new Node(),k:Math.tan(Math.PI/6),z:V,G:{r:.1},p:670,d:402,he:4.6,
 M:{fill:1},C:1,window:{kumikoSlot:rect=>box=rect,castSlot:rect=>cubeSlot=rect}
})
testCamera.rotation.y=.2
projection.projectIsland(testCamera)
const during=parseFloat(box.left),cubeDuring=cubeSlot.x
testCamera.rotation.y=0
projection.projectIsland(testCamera)
assert(during>parseFloat(box.left)+60)
assert(cubeDuring>cubeSlot.x+60)
assert(Math.abs(cubeSlot.y-670*stationShelf(.6).cubeY)<.01)
testCamera.rotation.y=Math.PI
projection.projectIsland(testCamera)
assert.equal(box,null)
assert.equal(cubeSlot,null)
console.log('Kumiko theme preload and moving shelf projection passed')

// The shared miniature clock never transforms a parent layer.
const api={}
const viewport={window:api}
vm.runInNewContext(read('orb-motion.js'),viewport)
const motion=api.OrbMotion
for(const [w,h] of [[390,844],[1280,720]]){
 viewport.innerWidth=w;viewport.innerHeight=h
 const cam=new Camera(62,w/h,.05,30),root=new Node(),mini=new Node()
 root.add(mini);root.position.z=-4;root.rotation.y=.16;mini.position.x=.42
 mini.scale.setScalar(.32);root.updateMatrixWorld(true)
 const initial=mini.matrixWorld.clone()
 mini.userData.station=true
 const ship=motion.place(mini,cam,motion.pose(motion.lead))
 assert(ship.anchor.flightRadius*h*.7>Math.hypot(w,h)/2)
 ship.restore()
 mini.userData.station=false
 for(const ms of [95,560,1080]){
  const frame=motion.place(mini,cam,motion.pose(ms))
  if(ms===1080){
   assert(Math.abs(frame.anchor.cx-.5)<1e-6&&Math.abs(frame.anchor.cy-.5)<1e-6)
   assert(Math.abs(frame.anchor.radius*h/Math.min(w,h)-.38)<1e-6)
  }
  frame.restore()
  assert(mini.matrixWorld.equals(initial))
 }
}
// Slow independent winds, seamless cycles and a protected central view.
const wind=vm.runInNewContext(orb.slice(orb.indexOf(' const fogKeyframes='),orb.indexOf(' const fogLayers='))+';({fogKeyframes,breeze})')
assert.notEqual(...wind.fogKeyframes)
for(const [layer,period] of wind.fogKeyframes.entries()){
 assert(period>=6000)
 let previous=wind.breeze(layer,0)
 for(let ms=16;ms<period;ms+=16){
  const [x,y]=wind.breeze(layer,ms)
  assert(Math.abs(x)<=.023&&Math.abs(y)<=.006)
  assert(Math.hypot(x-previous[0],y-previous[1])<.0004)
  previous=[x,y]
 }
 assert(Math.abs(wind.breeze(layer,period)[0]-wind.breeze(layer,0)[0])<1e-6)
}
// Simulate shader stalls, a suspended tab and a ready lake. Neither
// the miniature nor the incoming layer should jump ahead on resume.
let tick,finished=false
Object.assign(viewport,{document:{hidden:false},requestAnimationFrame:f=>{tick=f},cancelAnimationFrame(){}})
const fly=orb.slice(orb.indexOf('  let film,stopClock'),orb.indexOf('  if(composite){',orb.indexOf('  function carryIsland(')))
assert(!/clipPath|polygon|maskImage|gradient|ridgeView|animate\(/.test(fly))
for(const [W,H] of [[390,844],[844,390],[320,640],[1280,720],[1024,1024],[2400,600]]){
 for(const delay of [0,1600]){
  const lens={style:{},classList:{remove(){}}},layer={style:{}},frames=[]
  const film={remove(){},getContext:()=>({clearRect(){}})}
  const size=Math.min(W,H),lakeWidth=Math.max(W,H,H*.82/Math.tan((W/H<.7?79:55)*Math.PI/360))
  const carry=vm.runInNewContext(fly+
   ';film=testCanvas;arrival={at:duration+delay,layer,resolve(){complete()}};carryIsland',{
    W,H,w:.33*size,x:.25*W,y:.4*H,size,lakeWidth,duration:motion.lead,motion,
    delay,lens,layer,fogLayers:[],testCanvas:film,pair:{},prepareView(){return ''},complete(){finished=true},mark(){},dark:false,
    waterline(ctx,g,l,x,y,span,view){frames.push({x,y,span,view})}
   })
  finished=false
  motion.clock(carry)
  for(let i=0;i<=140&&!finished;i++){
   viewport.document.hidden=i===12
   tick(i*500)
   assert(!layer.style.clipPath&&!layer.style.maskImage&&!layer.style.transform)
   assert.equal(Number(layer.style.opacity||0),finished?1:0)
  }
  assert(finished)
  for(const [i,{x,y,span,view}] of frames.entries()){
   if(i){
    assert(view>=frames[i-1].view-.001&&span>=frames[i-1].span-.001)
    assert(y>=frames[i-1].y-.001)
   }
   assert(1.35*view>=Math.min(span*.142,Math.max(x,W-x)))
   assert(.9*view>=Math.min(span*.255,Math.max(y,H-y)),[W,H,i,view,span])
  }
  for(const frame of frames.slice(-3)){
   assert(frame.span*.112>W/2&&frame.span*.127>H/2)
   assert(frame.x===W/2&&frame.y===H/2)
  }
  assert(Math.abs(frames.at(-1).view-lakeWidth)<.001)
 }
}
for(let t=0;t<=motion.lead;t+=10){
 const p=motion.pose(t)
 assert.equal(p.kick,0)
 assert.equal(p.sway,0)
 assert(p.bank<=0&&p.bank>-.025)
}
assert.equal(motion.pose(12000).p,1)
console.log('Water-level projection, forward travel and slow arrivals passed')

const roomDelay=vm.runInNewContext(orb.slice(orb.indexOf('function roomDelay('),orb.indexOf('function openBasin('))+';roomDelay')
function stream(...ranges){
 return {currentTime:1,duration:9.16,buffered:{length:ranges.length,start:i=>ranges[i][0],end:i=>ranges[i][1]}}
}
assert.equal(roomDelay(stream([0,9.16]),1460),0)
assert.equal(roomDelay(stream([0,3.5]),1460),0)
assert.equal(roomDelay(stream([0,1.2],[4,9.16]),1460),100)
assert.equal(roomDelay(stream(),3350),50)
assert.equal(roomDelay(stream(),3400),0)
console.log('Warm, buffered, fragmented and timed-out movie starts passed')

// Exercise the real gate against a delayed wall without depending on decoder timing.
const gateState={clip:{currentTime:5.1,playbackRate:1,pause(){this.paused=true},
 animate(){return {cancel(){}}},play(){this.paused=false;return Promise.resolve()}},
 closing:false,failed:false,done:false,painted:false,mark(){},performance,interrupted(){assert.fail('Unexpected playback rejection')},
 getComputedStyle:()=>({transform:'none'})}
const gate=vm.runInNewContext('let drift,advanced;'+orb.slice(orb.indexOf('function gate(){'),orb.indexOf('frame.traceIsland=label'))+';gate',gateState)
gate()
assert.equal(gateState.clip.playbackRate,.65)
gateState.clip.currentTime=6.22
gate()
assert.equal(gateState.clip.paused,true)
gate()
assert.equal(gateState.clip.paused,true)
gateState.painted=true
gate()
assert.equal(gateState.clip.paused,false)
assert.equal(gateState.clip.currentTime,6.22)
assert.equal(gateState.clip.playbackRate,1)
console.log('Closed screens, delayed artwork and in-place resume passed')

// An open miniature, without the experimental 228 globe overlay.
for(const src of [read('study/atelier.js'),shelf,read('island.js'),read('study/miniature.mjs')]){
 assert(!src.includes('crystal.mjs')&&!src.includes('stationGlass('))
}
const leapSheet=readFileSync(new URL('../dist/kohaku-leap.webp',import.meta.url))
assert.equal(leapSheet.toString('ascii',8,12),'WEBP')
assert(leapSheet.length<24000)
assert(orb.includes('prefers-reduced-motion:no-preference')&&orb.includes(':not(.tracking)::after'))
assert(orb.includes('lakeWidth')&&orb.includes('carryIsland(ms)'))
console.log('Open silhouettes, optional koi leap and lake entry passed')

// A single flight clock drives the gate, timber and blossom reveal.
const phase=vm.runInNewContext(scene.slice(scene.indexOf('function gateProgress('),scene.indexOf('function arrivalTorii('))+';gateProgress',{ease})
assert.equal(phase(0),0)
assert.equal(phase(.57),0)
assert(phase(1.15)>0&&phase(1.15)<1&&constructionAt(1.15)>0)
for(let i=1;i<=240;i++)assert(phase(i/120)>=phase((i-1)/120))
assert.equal(phase(2.06),1)
const joint=vm.runInNewContext(scene.slice(scene.indexOf('function gateJoint('),scene.indexOf('function arrivalTorii('))+';gateJoint')
assert(joint(13)[0]<joint(12)[0]&&joint(12)[0]<joint(8)[0]&&joint(8)[0]<joint(0)[0])
for(let i=0;i<14;i++){
 const [start,length]=joint(i)
 assert(start>=0&&length>0&&start+length<=1.441)
}
assert(!/diffuseColor.a|transparent:true/.test(scene.slice(scene.indexOf('function arrivalTorii('),scene.indexOf('let revealGate'))))
assert(scene.includes('arrival&&!quiet.matches&&!buffered?arrivalTorii():null'))
assert(scene.includes('scene.remove(mesh);geo.dispose();mat.dispose()'))
assert(readFileSync(new URL('orb-views.py',import.meta.url),'utf8').includes('=makeTorii()'))
console.log('Shared gate, overlapping construction and flight-only disposal passed')

// Reproduce both desktop and portrait sightlines during a slow station load.
for(const [width,height] of [[1360,830],[390,780]]){
 const side=Math.min(width,height)*.295
 const dx=Math.min(1.1*side,.325*width)
 const left=width/2+dx-side/2
 const lens={style:{translate:''},getBoundingClientRect:()=>({left,width:side,right:left+side})}
 let next
 const env={innerWidth:width,innerHeight:height,window:{},document:{getElementById:id=>id==='kumiko-orb'?lens:null},
  requestAnimationFrame:fn=>{next=fn},cancelAnimationFrame(){}}
 vm.runInNewContext(read('orb-motion.js'),env)
 const api=env.window.OrbMotion
 const move=api.start(step=>({anchor:{station:true,cx:.5-dx*(1-step.p)/width}}),false)
 for(let ms=0;ms<=7600;ms+=20){
  next(ms)
  if(ms===0)assert.equal(parseFloat(lens.style.translate),0)
  if(ms>=720)assert(left+parseFloat(lens.style.translate)>width,'Gate blocked the hull')
 }
 move.stop()
 move.resetSiblings()
 assert.equal(lens.style.translate,'')
}
