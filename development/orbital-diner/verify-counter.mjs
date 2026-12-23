import {collectionDraft} from './collection.js'
import {loadPaths} from './toolhead'
import * as T from 'three'
import {jobsFor} from './study-exports'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {populate,counter,illuminate} from './study-counter.js'
const noop=()=>{},ctx=new Proxy({measureText:()=>({width:70}),createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop})},{get:(o,k)=>o[k]||noop})
class Element{
 constructor(tag){this.tag=tag}
 children=[];dataset={};style={};classList={add:noop}
 append(e){this.children.push(e)}
 remove(){}setAttribute(){}addEventListener(){}removeEventListener(){}insertAdjacentHTML(){}
 matches(){return false}
 getContext(){return ctx}

}
globalThis.document={createElement:t=>new Element(t),body:new Element('body'),getElementById:()=>null}
globalThis.Path2D=class{}
globalThis.matchMedia=()=>({matches:false,addEventListener:noop})
T.TextureLoader.prototype.load=()=>new T.Texture()
T.TextureLoader.prototype.loadAsync=async()=>new T.Texture()
globalThis.fetch=async path=>{
 const b=fs.readFileSync('dist/'+path.split('?')[0])
 return {ok:true,json:async()=>JSON.parse(b),arrayBuffer:async()=>b.buffer.slice(b.byteOffset,b.byteOffset+b.length)}
}
const scene=new T.Scene(),cam=new T.PerspectiveCamera()
counter(scene)
const display=await populate(scene,cam,noop)
const {bases}=display
scene.updateMatrixWorld(true)
for(const base of bases){
 let bottom=Infinity,maxAngle=-180,minAngle=180,highest=-90
 const v=new T.Vector3()
 base.traverseVisible(o=>{
  if(!o.isMesh||o.material.transparent)return
  const attr=o.geometry.attributes.position
  for(let i=0;i<attr.count;i++){
   v.fromBufferAttribute(attr,i).applyMatrix4(o.matrixWorld)
   const angle=Math.atan2(v.x,-v.z)*180/Math.PI
   bottom=Math.min(bottom,v.y);maxAngle=Math.max(maxAngle,angle);minAngle=Math.min(minAngle,angle)
   highest=Math.max(highest,Math.atan2(v.y,Math.hypot(v.z,v.x))*180/Math.PI)
  }
 })
 console.log(base.userData.route,bottom,minAngle,maxAngle,highest)
 if(base.userData.route==='bench')assert(maxAngle<71)
 assert(Math.abs(bottom+1.94)<.012)
}
assert.equal(bases.length,2)
for(const base of bases){
 const inv=scene.userData.contacts[base.userData.route].value
 for(const x of [-1.225,1.225])for(const z of [-.701,.731]){
  const world=base.localToWorld(new T.Vector3(x,0,z))
  const local=world.applyMatrix4(inv)
  assert(Math.hypot(local.x-x,local.z-z)<1e-6,'Contact shadow moved off station')
 }
}
const shader={uniforms:{},vertexShader:T.ShaderLib.standard.vertexShader,fragmentShader:T.ShaderLib.standard.fragmentShader}
scene.children.find(o=>o.isMesh).material.onBeforeCompile(shader)
for(const key of ['galleryLocal','benchLocal']){
 assert(shader.uniforms[key])
 assert(shader.fragmentShader.includes(key+'*vec4(worktop.x,0.,worktop.y,1.)'))
}
assert(shader.fragmentShader.includes('sum/24.'))
const {frames,portal}=display
const enclosure=new T.Box3(),v=new T.Vector3()
const jukebox=bases[0]
const inverse=jukebox.matrixWorld.clone().invert()
const plinth=jukebox.getObjectByName('floating-display')
assert(!jukebox.getObjectById(display.model.name.id))
plinth.traverseVisible(o=>{
 if(!o.isMesh||o.material.transparent)return
 const a=o.geometry.attributes.position
 for(let i=0;i<a.count;i++)enclosure.expandByPoint(v.fromBufferAttribute(a,i).applyMatrix4(o.matrixWorld).applyMatrix4(inverse))
})
console.log('Saucer extents',enclosure.min.toArray(),enclosure.max.toArray())
const slots=portal.children.filter(child=>child.userData.route?.startsWith('pick:'))
assert.equal(slots.length,3)
for(let i=0;i<15;i++){
 assert.equal(display.current(),i)
 for(const age of [100,800,4500]){
  display.animate(performance.now()+age,.2)
  scene.updateMatrixWorld(true)
  const boxes=slots.map(g=>new T.Box3().setFromObject(g,true))
  assert(boxes[0].min.y>boxes[1].max.y)
  assert(boxes[1].min.y>boxes[2].max.y)
  if(boxes[2].min.y<=-1.94){
   // Any submerged portion must fit within the .714 radius opening.
   const point=new T.Vector3()
   slots[2].traverse(o=>{
    if(!o.isMesh)return
    const a=o.geometry.attributes.position
    for(let n=0;n<a.count;n++){
     portal.worldToLocal(point.fromBufferAttribute(a,n).applyMatrix4(o.matrixWorld))
     if(point.y<.044)assert(Math.hypot(point.x,point.z)<.714)
    }
   })
  }
  for(const box of boxes)assert(Math.atan2(box.max.x,-box.min.z)*180/Math.PI < -23.8)
 }
 const payload=jobsFor(frames,i,false,{mode:'auto',format:'stl'})
 assert.equal(payload.jobs.length,1)
 assert.equal(payload.jobs[0].key,frames[i].key)
 assert(!payload.index.includes('undefined'))
 await display.step(1)
}
assert.equal(display.current(),0)
await display.pick(-1)
assert.equal(display.current(),14)
assert.equal(jobsFor(frames,14,true,{mode:'manual',format:'3mf'}).jobs.length,15)
console.log('All 15 orbit positions, wraparound and download scopes passed')
const {motion}=display
let socket
bases[0].traverse(o=>{if(o.userData.route==='inspect')socket=o})
const pos=g=>g.getWorldPosition(new T.Vector3()).project(cam)
for(const [w,h,yaw,pitch,lens] of [[390,844,-19,-6,.67*844/390],[1440,900,-16.17,-2,.59]]){
 cam.aspect=w/h;cam.fov=Math.atan(lens)*360/Math.PI;cam.rotation.set(pitch*Math.PI/180,-yaw*Math.PI/180,0,'YXZ')
 cam.updateProjectionMatrix();cam.updateMatrixWorld();display.place()
 const tick=age=>{display.animate(performance.now()+age+(w>400?12000:6000),1);scene.updateMatrixWorld(true)}
 tick(2000)
 for(const slot of slots){
  const at=pos(slot),to=pos(socket)
  assert(Math.abs(at.x)<1&&Math.abs(at.y)<1)
  motion.grab(slot.userData.route,at.x,at.y)
  assert.equal(motion.move(to.x,to.y),true)
  tick(2500)
  assert(!socket.visible)
  const p=pos(slot)
  assert(Math.hypot(p.x-to.x,p.y-to.y)<.001)
  assert.equal(motion.release(false),Number(slot.userData.route.slice(5)))
  tick(2700)
  assert(pos(slot).distanceTo(pos(socket))<.002)
  motion.reset();tick(2900)
  motion.grab(slot.userData.route,at.x,at.y)
  assert.equal(motion.move(-.96,-.75),false)
  tick(3000)
  assert(socket.visible)
  assert(new T.Box3().setFromObject(slot,true).min.y>-1.90)
  assert.equal(motion.release(false),undefined)
  tick(3500)
  assert(pos(slot).x<pos(socket).x)
 }
 motion.grab('inspect',0,0);motion.move(.4,.03);tick(4000)
 assert(socket.rotation.y>.2)
 motion.release(true)
 for(let i=1;i<=8;i++)tick(4000+80*i)
 assert(Math.abs(socket.rotation.y)<.001)
}
const key=new T.DirectionalLight(),sky={},lamp={}
Object.assign(key.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:.1,far:38})
key.shadow.camera.updateProjectionMatrix()
for(let i=0;i<=120;i++){
 const f=i/120,az=22.5-9*f,alt=8.7-4*f
 illuminate(key,sky,lamp,scene,az,alt,1-f,1-.8*f)
 assert(Math.abs(scene.userData.meterLight.r-(1-.68*f))<1e-6)
 const v=key.position.clone().normalize()
 assert(Math.abs(Math.atan2(v.x,-v.z)*180/Math.PI-az)<1e-6)
 assert(Math.abs(Math.asin(v.y)*180/Math.PI-alt)<1e-6)
 // Recover the sun's panorama ray from its projected screen position.
 const rad=Math.PI/180,yaw=(az+15-30*f)*rad,pitch=(-6+10*f)*rad
 const view=new T.PerspectiveCamera(60,i%2?.6:1.9,.01,100)
 view.rotation.set(pitch,-yaw,0,'YXZ');view.updateMatrixWorld()
 const screen=v.clone().project(view),h=Math.tan(30*rad)
 const x=screen.x*h*view.aspect,y=screen.y*h,c=Math.cos(pitch),s=Math.sin(pitch)
 assert(Math.abs(yaw+Math.atan2(x,c-s*y)-az*rad)<1e-7)
 assert(Math.abs(Math.atan2(c*y+s,Math.hypot(x,c-s*y))-alt*rad)<1e-7)
 key.updateMatrixWorld();key.shadow.updateMatrices(key)
 const foot=new T.Vector3(0,-1.94,0).applyMatrix4(key.shadow.matrix)
 const other=new T.Vector3(1,-1.94,2).applyMatrix4(key.shadow.matrix)
 assert(Math.abs((other.z-foot.z)/(other.y-foot.y)-scene.userData.receiverSlope.value)<.0001)
 const top=new T.Vector3(0,1,0),tip=top.clone().addScaledVector(v,-1/v.y)
 assert(Math.abs(tip.length()-1/Math.tan(alt*rad))<1e-6)
 const a=top.applyMatrix4(key.shadow.matrix),b=tip.applyMatrix4(key.shadow.matrix)
 assert(Math.hypot(a.x-b.x,a.y-b.y)<1e-6&&b.z>a.z)
}
assert.equal(key.intensity,0)
assert(scene.environmentIntensity<.1&&lamp.intensity<5&&sky.intensity<.2)
console.log('Desktop and phone grabs, docking, missed drops, rotation, eclipse and solar angles passed')
await display.chooseFrame(14)
assert.equal(display.current(),14)
await display.chooseFrame(0)
assert.equal(display.current(),0)
const draft=display.defaults[0].slice()
draft[0]='#afe2be'
await display.saveColors(0,draft)
assert(jobsFor(frames,0,false,{format:'3mf'}).index.includes(draft[0]))
await display.saveColors(0,display.defaults[0])
const {demo}=display
await demo.select(0)
demo.tick(10,true);demo.tick(110,true)
assert(Math.abs(demo.state.time-.1)<1e-5)
demo.tick(310,false);demo.tick(1000,true)
assert(Math.abs(demo.state.time-.1)<1e-5)
const preview=scene.getObjectByName('file-preview'),physical=scene.getObjectByName('physical-build')
for(const travel of [0,20,40,60,74,78,79,80,74,60,40,20,0]){
 display.animate(performance.now())
 display.journey({departure:travel,journey:80,yaw:travel-19,bench:132,gridYaw:305})
 assert(!demo.bay.payload.visible,"Unbuilt frame at bench")
 assert(!(preview.visible&&physical.visible))
 assert.equal(physical.visible,travel===0||travel===80)
 if(travel===78||travel===79)assert(!preview.visible,'Leave a clear bed before starting')
 if(preview.visible){
  assert(new T.Box3().setFromObject(preview,true).min.y>-1.94+1.168,'Preview entered the plate')
  assert(!socket.visible)
  const head=bases[1].getObjectByName('printhead')
  assert(head.position.x<-.8,'Park the nozzle before receiving the file')
  assert(head.parent.position.y>-.09)
 }
}
demo.seek(1);assert.equal(demo.state.index,1)
demo.seek(-1);assert.equal(demo.state.index,0)
const benchCameras=[[402,671],[1440,900],[390,844],[1024,768]].map(([w,h])=>{
 const a=w/h,mobile=a<=1,lens=mobile?Math.max(.98,.59/a):Math.max(.397,.69/a)
 const c=new T.PerspectiveCamera(2*Math.atan(lens)*180/Math.PI,a,.1,32)
 c.rotation.set(mobile?-Math.atan(.37*lens)-.025:-3*Math.PI/180,-132*Math.PI/180+(mobile?0:Math.atan(.48*a*lens)),0,'YXZ')
 c.updateMatrixWorld()
 return {w,h,mobile,projection:c.projectionMatrix.clone().multiply(c.matrixWorldInverse)}
})
function checkFit(i,n,t){
 const bay=demo.bay
 for(const part of [bay.delivered.children[0],bay.backInFlight]){
  if(!part)continue
  part.updateWorldMatrix(true,false)
  const box=part.geometry.boundingBox
  assert(box.clone().applyMatrix4(part.matrixWorld).min.y>-1.94,'Table '+[i,n,t])
  for(const {w,h,mobile,projection} of benchCameras){
   const rect=box.clone().applyMatrix4(projection.clone().multiply(part.matrixWorld))
   const top=h*(1-rect.max.y)/2,bottom=h*(1-rect.min.y)/2
   const left=w*(1+rect.min.x)/2,right=w*(1+rect.max.x)/2
   assert(top>0&&bottom<(mobile?h*.52:h-10)&&left>(mobile?8:w*.42)&&right<w-8,'Fit '+[i,n,t,w,top,bottom,left,right])
  }
 }
}
function checkGluePose(){
 const front=bases[1].getObjectByName('front-in-flight')
 const rear=bases[1].getObjectByName('back-in-flight')
 assert(front.visible&&rear.visible)
 const axis=o=>new T.Vector3(0,0,1).applyQuaternion(o.quaternion)
 assert(axis(front).dot(axis(rear))<-.97,'Expose both mating surfaces')
}
for(let i=0;i<frames.length;i++){
 await demo.select(i)
 assert.equal(demo.state.count,frames[i].palette.length+6)
 for(let n=0;n<demo.state.count;n++){
  if(n!==demo.state.index)demo.seek(n-demo.state.index)
  if(n<frames[i].palette.length)assert(!demo.bay.payload.visible)
  if(n===demo.state.count-5)assert(demo.bay.payload.visible&&demo.bay.delivered.visible)
  if(n===demo.state.count-4){
   assert(demo.bay.payload.visible)
   for(const by of [0,6,14,40,14,0]){
    display.journey({departure:120+by,journey:80,yaw:132+by,bench:132,gridYaw:305})
    for(const name of ['assembly-grid','assembly-back-grid']){
     assert.equal(scene.getObjectByName(name).visible,by>0&&by<34)
    }
    assert.equal(demo.bay.payload.visible,by<10)
   }
  }
  for(let t=0;t<(n>=demo.state.count-4?[4300,9000,8000,10000][n-demo.state.count+4]:3300);t+=100){
   demo.tick(t,true)
   if(n>=demo.state.count-3||n===demo.state.count-4)checkFit(i,n,t)
   if(n===demo.state.count-2&&t===3100){
    const front=demo.bay.delivered
    const direction=new T.Vector3(0,0,1).applyQuaternion(front.quaternion)
    const forward=new T.Vector3(0,0,1).applyAxisAngle(new T.Vector3(0,1,0),-83*Math.PI/180)
    assert(direction.dot(forward)<-.96,'Rear must face the viewer during bonding')
   }
   if(n===frames[i].palette.length+2||n===frames[i].palette.length+3){
    const front=bases[1].getObjectByName('front-in-flight'),rear=bases[1].getObjectByName('back-in-flight')
    if(!front.visible||!rear.visible)continue
    const box=group=>{
     const obj=group===front?group.children[0]:group.children[0].children.at(-1)
     obj.updateWorldMatrix(true,false)
     return obj.geometry.boundingBox.clone().applyMatrix4(obj.matrixWorld)
    }
    if(n===frames[i].palette.length+3&&t===5000)checkGluePose()
    const a=box(front),b=box(rear)
    assert(!a.intersectsBox(b),'Parts overlap '+[i,n,t,a.min.y,b.max.y])
    assert(Math.min(a.min.y,b.min.y)>-1.94,'Table contact '+[i,n,t,b.min.y])
   }
  }
  scene.updateMatrixWorld(true)
  const rotor=bases[1].getObjectByName('impeller'),bearing=bases[1].getObjectByName('carriage').children[0]
  const local=o=>bearing.parent.parent.worldToLocal(o.getWorldPosition(new T.Vector3()))
  assert(local(rotor).z-local(bearing).z>.46)
  assert(Math.abs(local(rotor).x-local(bearing).x)<.00001)
  bases[1].traverseVisible(o=>assert(o.matrixWorld.elements.every(Number.isFinite)))
 }
}
for(let t=3400;t<=11000;t+=100)demo.tick(t,true)
assert(demo.finished)
const trace=scene.getObjectByName('assembly-grid')
const face=demo.bay.delivered.children[0],originalFace=face.material
const fixed=face.getWorldPosition(new T.Vector3())
for(const by of [0,6,12,18,24,48,18,6,0]){
 display.journey({departure:120+by,journey:80,yaw:132+by,bench:132,gridYaw:305})
 assert.equal(trace.visible,by>0&&by<34)
 assert.equal(demo.bay.payload.visible,by<12)
 assert(face.getWorldPosition(new T.Vector3()).distanceTo(fixed)<1e-6)
 if(trace.visible)assert(trace.getWorldPosition(new T.Vector3()).distanceTo(fixed)<1e-6)
 if(!by)assert.equal(face.material,originalFace)
}
console.log('All printer phases, navigation and pause on departure passed')

const source=slots[2],to=pos(socket),start=pos(source)
motion.grab('pick:1',start.x,start.y)
motion.move(to.x,to.y)
const clock=performance.now()
display.animate(clock+290)
assert(!socket.visible)
motion.release(true)
display.animate(performance.now()+290)
assert(socket.visible)
display.animate(performance.now()+600)
const at=pos(source)
motion.grab('pick:1',at.x,at.y)
motion.move(to.x,to.y)
assert.equal(motion.release(false),1)
const end=motion.finish()
display.animate(end-280)
assert(socket.visible)
const gap=()=>source.getWorldPosition(new T.Vector3()).distanceTo(socket.getWorldPosition(new T.Vector3()))
assert(gap()>.7)
display.animate(end-205)
assert(!socket.visible&&gap()>.7)
display.animate(end)
assert(gap()<.002)
console.log('Table clearance, cancellation, hold and docking order passed')
motion.reset()
let clockMs=performance.now()+30000
globalThis.performance={now:()=>clockMs}
display.animate(clockMs)
let samples=0
globalThis.requestAnimationFrame=callback=>setImmediate(()=>{
 clockMs+=1000/60
 display.animate(clockMs)
 scene.updateMatrixWorld(true)
 const boxes=[]
 for(const slot of portal.children.filter(g=>g.isGroup&&g!==portal.children[0])){
  if(!slot.visible)continue
  const obj=slot.children[0].children[0]
  const local=portal.matrixWorld.clone().invert().multiply(obj.matrixWorld)
  const box=obj.geometry.boundingBox.clone().applyMatrix4(local)
  if(box.min.y<.044){
   const x=Math.max(Math.abs(box.min.x),Math.abs(box.max.x))
   const z=Math.max(Math.abs(box.min.z),Math.abs(box.max.z))
   assert(Math.hypot(x,z)<.714,'Outside aperture')
   samples++
  }
  for(const other of boxes)assert(!other.intersectsBox(box),'Orbit collision '+JSON.stringify([box,other,slot.userData.route]))
  boxes.push(box)
 }
 callback(clockMs)
})
const before=display.current()
await Promise.all([display.step(1),display.step(1),display.step(-1),display.step(-1)])
assert.equal(display.current(),before)
await display.step(-1)
await display.step(1)
assert.equal(display.current(),before)
assert(samples>0)
console.log('Reversals and portal clearance passed',samples)

await display.wheel(3*182)
assert.equal(display.current(),(before+3)%15)
await display.wheel(-3*182)
assert.equal(display.current(),before)
const drag=display.scrub(1.37)
display.animate(clockMs)
assert.equal(display.current(),(before+1)%15)
display.scrub(-.74)
display.animate(clockMs)
assert.equal(display.current(),(before+14)%15)
await display.scrub(-.74,0,true)
await drag
assert.equal(display.current(),before)
console.log('Multi-frame wheel, scrub reversal and cancellation passed')
for(const offset of [1,2,3]){
 const slot=slots[3-offset],start=pos(slot),target=pos(socket),from=display.current()
 motion.grab(slot.userData.route,start.x,start.y)
 assert(motion.move(target.x,target.y))
 assert.equal(motion.release(false),offset)
 await display.pick(offset)
 assert.equal(display.current(),(from+offset)%15)
 assert.equal(display.print().frame,frames[display.current()])
 assert(socket.visible)
 assert(slots.every(slot=>slot.visible&&slot.children.length===1))
}
console.log('Magnetic drops and selected print sync passed')

// Check the envelope of every saved segment, including travel. Its depth
// extrema occur at its endpoints because XY travel is piecewise linear.
const bridge=bases[1].getObjectByName('cross-rail'),machine=bridge.parent
const inMachine=o=>{
 const bounds=new T.Box3()
 o.updateWorldMatrix(true,true)
 o.traverse(child=>{
  if(!child.geometry)return
  if(!child.geometry.boundingBox)child.geometry.computeBoundingBox()
  bounds.union(child.geometry.boundingBox.clone().applyMatrix4(machine.matrixWorld.clone().invert().multiply(child.matrixWorld)))
 })
 return bounds
}
const rear=-.82,plate=inMachine(machine.getObjectByName('build-plate'))
assert(plate.min.z>rear)
// The guides extend beyond the bridge and are checked against the shell below.
const overhang=inMachine(bridge).min.z-bridge.position.z
let checks=0,minZ=Infinity
for(const id of [...frames.keys(),'back']){
 const file=id==='back'?'back':String(id+1).padStart(2,'0')
 const b=fs.readFileSync('dist/'+file+'.bin')
 const vertices=new Int16Array(b.buffer,b.byteOffset+4,b.readUInt32LE()*3)
 const box=new T.Box3().setFromArray(vertices),size=box.getSize(new T.Vector3()),center=box.getCenter(new T.Vector3())
 const k=Math.min(1.78/size.x,1.20/size.y)
 assert(-.407+size.z*k+.023<-.012)
 for(const row of await loadPaths(id))for(const p of row.lines){
  const z=.15-(p.y*100-center.y)*k
  assert(Math.abs((p.x*100-center.x)*k)<=.891&&z>=-.451&&z<=.751)
  minZ=Math.min(minZ,z+overhang)
  assert(z>plate.min.z&&z<plate.max.z&&z+overhang>rear)
  checks++
 }
}
console.log('Bridge and plate clearance passed',checks,minZ)

// Sweep the real moving assemblies over the entire rectangular workspace,
// including simultaneous XYZ extremes and parking between prints.
const housing=machine.getObjectByName('enclosure')
assert(housing)
const shellGeometry=housing.geometry,verts=shellGeometry.attributes.position
const local=machine.matrixWorld.clone().invert().multiply(housing.matrixWorld)
const triangles=[]
for(let i=0;i<shellGeometry.index.count;i+=3){
 const tri=new T.Triangle()
 for(const [n,v] of [tri.a,tri.b,tri.c].entries())
  v.fromBufferAttribute(verts,shellGeometry.index.getX(i+n)).applyMatrix4(local)
 triangles.push(tri)
}
// Compare the actual aperture with the screen at several heights.
const meter=machine.getObjectByName('printer-meter')
assert(meter && !meter.material.transparent && meter.material.depthWrite)
assert.equal(scene.userData.meterLight,meter.material.color)
const {width:mw,height:mh}=meter.geometry.parameters
const {x:mx,y:my,z:mz}=meter.position
const ray=new T.Ray(),hit=new T.Vector3()
function housingDepth(x,y){
 ray.origin.set(x,y,2);ray.direction.set(0,0,-1)
 let z=-Infinity
 for(const t of triangles)if(ray.intersectTriangle(t.a,t.b,t.c,false,hit))z=Math.max(z,hit.z)
 return z
}
for(const dy of [-.11,0,.11]){
 const margins=[-1,1].map(sign=>{
  const x=mx+sign*mw/2,y=my+dy
  const gap=mz-housingDepth(x,y)
  assert(gap>0&&gap<.025)
  let margin=0
  while(margin<.05&&housingDepth(x+sign*margin,y)<1)margin+=.002
  assert(margin>.002&&margin<.03)
  return margin
 })
 assert(Math.abs(margins[0]-margins[1])<.012)
}
for(const sign of [-1,1]){
 assert(housingDepth(mx,my+sign*mh/2)<mz)
 assert(housingDepth(mx,my+sign*(mh/2+.04))>mz)
}
// Test the entire printer, including any obsolete backing left in front.
machine.updateWorldMatrix(true,true)
const meterRay=new T.Raycaster()
for(const x of [-.36,0,.36])for(const y of [-.28,0,.28]){
 const point=meter.localToWorld(new T.Vector3(x*mw,y*mh,0))
 const eye=machine.localToWorld(new T.Vector3(mx+x*mw,my+y*mh,1.4))
 meterRay.set(eye,point.clone().sub(eye).normalize())
 const first=meterRay.intersectObject(machine,true).find(({object})=>{
  for(let part=object;part!==machine;part=part.parent)if(!part.visible)return false
  return true
 })
 assert(first?.object===meter,'Printer meter obstructed at '+[x,y])
}
console.log('Printer glass centred, recessed and unobstructed')
function sweep(name,component,x,y,z){
 const box=inMachine(component)
 box.translate(new T.Vector3(-x[0],-y[0],-z[0]))
 box.min.add(new T.Vector3(x[1],y[1],z[1]))
 box.max.add(new T.Vector3(x[2],y[2],z[2]))
 const padded=box.clone().expandByScalar(.003)
 const hits=triangles.filter(t=>padded.intersectsTriangle(t))
 if(hits.length)console.log(name,box.min.toArray(),box.max.toArray(),hits.length,hits[0]?.getMidpoint(new T.Vector3()))
 return {box,hits}
}
const stay=[0,0,0],height=[bridge.position.y,-.405,-.012]
const depth=[bridge.position.z,-.451,.751]
const sweeps=[]
for(const part of ['printhead','carriage']){
 const item=bridge.getObjectByName(part)
 sweeps.push(sweep(part,item,[item.position.x,-.891,.891],height,depth))
}
for(const mesh of bridge.children.filter(o=>o.isMesh))sweeps.push(sweep('beam',mesh,stay,height,depth))
const movingCount=sweeps.length
for(const guide of machine.getObjectByName('guides').children)sweeps.push(sweep('guides',guide,stay,height,stay))
sweeps.push(sweep('plate',machine.getObjectByName('build-plate'),stay,stay,stay))
for(const post of machine.children.filter(o=>o.name==='lift-post')){
 const {box,hits}=sweep('lift',post,stay,stay,stay)
 assert(!hits.length)
 for(const moving of sweeps.slice(0,movingCount))assert(!moving.box.intersectsBox(box))
}
assert(sweeps.every(item=>!item.hits.length))
console.log('XYZ swept volumes clear',triangles.length,'housing faces and both lift posts')
import {flight,paper} from './study-photo.js'
import {projector} from './study-projection.js'
const card=flight(),slow=flight()
for(let i=1;i<=408;i++){
 card.advance(i/240)
 assert(Math.abs(card.rotation.length()-1)<1e-8)
 const facing=new T.Vector3(0,0,1).applyQuaternion(card.rotation).dot(card.pos.clone().normalize().negate())
 if(i===96)assert(card.pos.x<-.04&&card.pos.y<-.16)
 if(i===168)assert(card.pos.x<-.08&&card.pos.y>-.15)
 if(i===168)assert(Math.abs(facing)<.35)

 if(i===240)assert(facing<-.7)
 if(i===408)assert(card.pos.y/card.pos.z>3.8)
}
for(let i=1;i<=34;i++)slow.advance(i/20)
assert(slow.pos.distanceTo(card.pos)<1e-8&&slow.rotation.angleTo(card.rotation)<1e-6)
for(const rotation of [-1,0,1]){
 const film=paper({photo:{image:{width:600,height:800},repeat:{x:1,y:1}},rotation})
 const sheet=film.pivot.children[0]
 const [front,back]=sheet.material.slice(4)
 assert(front.map&&back.map&&front.map!==back.map)
 assert.equal(back.map.image.width/back.map.image.height,54/86)
 film.update(.25);film.dispose()
}
const table=new T.Scene()
counter(table);table.updateMatrixWorld()
const testSheet=paper({photo:{image:{width:600,height:800},repeat:{x:1,y:1}},rotation:0})
const sight=new T.Raycaster()
let obscured=0
for(let i=0;i<=102;i++){
 testSheet.update(i/60)
 const mesh=testSheet.pivot.children[0]
 mesh.updateWorldMatrix(true,false)
 for(const x of [-.027,.027])for(const y of [-.043,.043]){
  const corner=new T.Vector3(x,y,0).applyMatrix4(mesh.matrixWorld)
  assert(Math.hypot(corner.x,corner.z)>7.62)
  if(i<51||i>67)continue
  sight.far=corner.length()
  sight.set(new T.Vector3(),corner.normalize())
  const blocked=sight.intersectObjects(table.children,false).length>0
  if(i<=52)assert(!blocked)
  if(i>=66){assert(blocked,'table gap at '+i+' '+x+' '+y);obscured++}
 }
}
testSheet.dispose()
console.log('Traced poses, reverse, table occlusion and portrait exit passed',obscured)
const pivot=new T.Group(),base=new T.Group()
pivot.add(base);base.position.y=-1.94
const emitter=projector(base),beam=base.children.at(-1)
let alignmentSamples=0,worst=0
for(const [w,h] of [[390,844],[1024,768],[1600,900],[844,390]]){
 const half=Math.max(.59,.67*h/w,.72*(1-T.MathUtils.smoothstep(w/h,1.32,1.52)))
 const view=new T.PerspectiveCamera(2*Math.atan(half)*180/Math.PI,w/h,.1,32)
 emitter.place(w/h)
 const station=w>h?68:55
 const panel={offsetLeft:w*(w>h?.77:.5),offsetTop:h*(w>h?.45:.50),offsetHeight:176,style:{setProperty(k,v){panel[k]=parseFloat(v)}}}
 for(let i=1;i<200;i++){
  const power=1-Math.abs(100-i)/100
  view.rotation.set(-.08,-(station+(i-100)*.12)*Math.PI/180,0,'YXZ')
  emitter.power(power,station,half*w/h,view,panel,w,h)
  const positions=beam.geometry.attributes.position
  const project=v=>v.applyMatrix4(base.matrixWorld).project(view)
  const center=j=>project(new T.Vector3().fromBufferAttribute(positions,j).lerp(new T.Vector3().fromBufferAttribute(positions,j+1),.5))
  const source=project(new T.Vector3(0,.052,0)),end=center(0)
  assert(source.distanceTo(center(2))<1e-6)
  const dx=(1+end.x)*w/2-panel.offsetLeft-panel['--cx']
  const dy=(1-end.y)*h/2-panel.offsetTop-panel['--cy']-(w<=h?panel.offsetHeight-5:0)
  worst=Math.max(worst,Math.hypot(dx,dy));alignmentSamples++
 }
}
assert(worst<.01)
console.log('Projector and panel alignment',alignmentSamples,'samples, maximum error in pixels',worst)

{
 const printer=scene.getObjectByName('printer-projector'),bench=scene.getObjectByName('assembly-projector')
 const panel={offsetLeft:201,offsetTop:370,offsetHeight:160,style:{setProperty:noop}}
 const view=new T.PerspectiveCamera(90,402/671,.1,32)
 for(const [w,h] of [[402,671],[1440,900],[390,844]]){
  const split=w<=h
  let fixed
  for(let i=0;i<=80;i++){
   const t=1-Math.abs(i-40)/40,yaw=55+77*t
   view.rotation.set(0,-yaw*Math.PI/180,0,'YXZ')
   display.projectGuide({projection:1,stationYaw:55,printerWidth:.72,yaw},view,panel,w,h)
   assert.equal(bench.visible,split)
   const points=[printer,bench].map(o=>o.getWorldPosition(new T.Vector3()))
   fixed??=points
   points.forEach((v,j)=>assert(v.distanceTo(fixed[j])<1e-8,'Projector slid across table'))
   const gain=o=>o.children.at(-1).material.uniforms.gain.value
   assert.equal(gain(printer)+(split?gain(bench):0),1)
   if(t===0||t===1){
    const active=split&&t===1?bench:printer
    assert.equal(gain(active),1)
    if(split)assert(Math.abs(active.getWorldPosition(v).project(view).x)<1e-6)
   }
  }
 }
}
import {framePanels} from './study-panels'
{
 const frameTick=globalThis.requestAnimationFrame
 let selection,gridCamera,progress
 globalThis.matchMedia=()=>({matches:true})
 document.querySelector=()=>null
 const open=framePanels(null,{...display,scene,returnOrbit:i=>selection=display.returnOrbit(i),
  toJukebox:()=>pose(0)})
 function pose(value){
  const {mix,zoom,tilt}=open.gallery(value,-94)
  progress=mix
  const field=document.body.children.at(-1)
  gridCamera=new T.PerspectiveCamera(2*Math.atan(zoom)*180/Math.PI,field.clientWidth/field.clientHeight,.1,32)
  gridCamera.rotation.set(tilt,94*Math.PI/180,0,'YXZ')
  gridCamera.updateMatrixWorld()
 }
 await Promise.all(frames.map((_,i)=>display.load(i)))
 const prints=frames.map((_,i)=>display.model.models.get(i).children[1].material)
 for(const [i] of frames.entries()){
  const shader={...T.ShaderLib.physical,uniforms:{}}
  display.model.models.get(i).children[0].material.onBeforeCompile(shader)
  if(frames[i].key==='space-age-R01'){
   const level=shader.uniforms.levels.value[1]
   const attr=display.model.models.get(i).children[0].geometry.getAttribute('position')
   for(let j=0;j<attr.count;j++)if(attr.getX(j)<40)assert(attr.getZ(j)+.003<level)
  }
  if(frames[i].key==='space-age-R10'){
   // The disc face must stay below the first color change, including the blend width.
   const level=shader.uniforms.levels.value[0]
   const attr=display.model.models.get(i).children[0].geometry.getAttribute('position')
   let plateau=-Infinity, rim=0
   for(let j=0;j<attr.count;j++){
    const z=attr.getZ(j)
    if(Math.abs(attr.getX(j))>40)plateau=Math.max(plateau,z)
    rim=Math.max(rim,z)
   }
   assert.equal(level,16.6)
   assert(plateau>16.58 && plateau+.003<level && rim>level+1)
   assert(shader.fragmentShader.includes('levels[j]+w,layerZ)'))
  }
  assert.equal(shader.uniforms.galleryFill,scene.userData.frameFill)
  assert(shader.fragmentShader.includes('irradiance+=galleryFill'))
  assert(shader.fragmentShader.includes('diffuseColor.rgb=mix(oldColor'))
 }
 const extraPrint=display.model.exhibit(0).children[1].material
 const maps=prints.map(m=>m.map)
 for(const fill of [1,.6,.2,.6,1]){
  illuminate(key,sky,lamp,scene,22.5,8.7,1,fill)
  const daylight=(fill-.2)/.8
  for(const [i,n] of [1.04,.98,.92].entries())
   assert(Math.abs(scene.userData.frameFill.value.toArray()[i]-n*(1-daylight))<1e-6)
  for(const mat of [...prints,extraPrint]){
   const rgb=mat.color.toArray()
   for(const [i,night] of [.55,.50,.46].entries())
    assert(Math.abs(rgb[i]-(night+(1-night)*daylight))<1e-6)
  }
  prints.forEach((m,i)=>assert.equal(m.map,maps[i]))
 }
 console.log('All 15 prints and assembly copy follow night, transition and daylight')
 const scans=[],scan=display.model.scan
 display.model.scan=(i,amount,plane)=>{
  if(plane===undefined)scans.push([i,amount])
  scan(i,amount,plane)
 }
 for(let i=0;i<frames.length;i++){
  pose(1)
  await Promise.resolve()
  const field=document.body.children.at(-1)
  assert.equal(field.tag,'section')
  for(const [w,h] of [[366,770],[1380,810],[801,320]]){
   field.clientWidth=w;field.clientHeight=h
   pose(1)
   assert.equal(progress,1)
   const grid=scene.getObjectByName('gallery')
   grid.updateMatrixWorld(true)
   const projection=gridCamera.projectionMatrix.clone().multiply(gridCamera.matrixWorldInverse)
   const rendered=grid.children.map(group=>{
    const box=new T.Box3()
    for(const mesh of group.children){
     const b=mesh.geometry
     if(!b.boundingBox)b.computeBoundingBox()
     box.union(b.boundingBox.clone().applyMatrix4(projection.clone().multiply(mesh.matrixWorld)))
    }
    return box
   })
   assert.equal(rendered.length,frames.length)
   for(const [j,b] of rendered.entries()){
    const key=field.children[j]
    assert(!key.disabled)
    const [side,,x,y]=key.style.cssText.match(/-?[0-9.]+(?=px)/g).map(Number)
    const center=b.getCenter(new T.Vector3())
    assert(Math.abs((1+center.x)*w/2-x-side/2)<side*.1)
    assert(Math.abs((1-center.y)*h/2-y-side/2)<side*.1)
    assert(b.min.x>=-1&&b.max.x<=1&&b.min.y>=-1&&b.max.y<=1)
    for(const other of rendered.slice(j+1))assert(!b.intersectsBox(other))
   }
  }
  assert.equal(scene.getObjectByName("gallery").children[display.current()],display.model.models.get(display.current()))
  field.children[i].onclick()
  globalThis.requestAnimationFrame=frameTick
  await selection
  assert.equal(progress,0)
  assert(!scene.getObjectByName('gallery'))
  assert.equal(display.current(),i)
  assert.equal(display.model.disc.children[0],display.model.models.get(i))
  // Project the lower return against the foreground at the desktop snap.
  scene.updateMatrixWorld(true)
  for(const [w,h] of [[768,1024],[1024,768],[1440,900],[1920,1080],[2560,1080]]){
   const a=w/h, smooth=T.MathUtils.smoothstep
   const lens=Math.max(.59,.67/a,.72*(1-smooth(a,1.32,1.52)))
   const wide=smooth(w,740,980)*smooth(a,1,1.32)
   const orbit=Math.min(12,Math.atan(.19*lens*a)*180/Math.PI)
   const camera=new T.PerspectiveCamera(2*Math.atan(lens)*180/Math.PI,a,.1,32)
   camera.rotation.set((-6+4*wide)*Math.PI/180,(19-(13-orbit)*wide)*Math.PI/180,0,'YXZ')
   camera.updateMatrixWorld()
   const projection=camera.projectionMatrix.clone().multiply(camera.matrixWorldInverse)
   const bounds=[1,14,13,12].map(rank=>{
    const mesh=display.model.models.get((i+rank)%frames.length).children[0]
    return mesh.geometry.boundingBox.clone().applyMatrix4(projection.clone().multiply(mesh.matrixWorld))
   })
   for(let j=1;j<bounds.length;j++){
    const gap=(bounds[j].min.x-bounds[j-1].max.x)*w/2
    assert(gap>2,'Lower arc overlap '+[w,i,j,gap])
   }

  }
 }
 globalThis.matchMedia=()=>({matches:false})
 const track=display.takeOrbit()
 assert.equal(track.length,frames.length)
 for(const [i,point] of track.entries()){
  if(i<2)continue
  const length=point.position.distanceTo(track[i-1].position)
  assert(length>1.35&&length<1.86,'Gap in the return arc '+i+' '+length)
 }
 await display.returnOrbit(display.current())
 const closure=track[1].position.distanceTo(track.at(-1).position)
 assert(closure>1.35&&closure<1.86,'Orbit must close behind the cabinet')
 // Sweep the real saucer extents at phone, tablet and desktop bearings.
 for(const [w,h] of [[402,671],[1024,768],[1440,900],[2048,1344]]){
  pose(.001)
  const field=document.body.children.at(-1)
  field.clientWidth=w;field.clientHeight=h
  const center=w<=720?-55:-36-Math.atan(.54*Math.min(.52*w/h,.96))*180/Math.PI
  const stop=w<=720?-19:-6-Math.min(12,Math.atan(.19*.59*w/h)*180/Math.PI)
  for(let n=0;n<=100;n++){
   const p=Math.max(.0001,n/100)
   const bearing=stop-8+(center+10-stop+8)*p
   const {mix,tilt,zoom}=open.gallery(p,bearing)
   const wide=T.MathUtils.smoothstep(w/h,1,1.32)
   const lens=T.MathUtils.lerp(Math.max(.59,.67*h/w,.72*(1-T.MathUtils.smoothstep(w/h,1.32,1.52))),zoom,mix)
   const camera=new T.PerspectiveCamera(2*Math.atan(lens)*180/Math.PI,w/h,.1,32)
   camera.rotation.set(T.MathUtils.lerp((-6+4*wide)*Math.PI/180,tilt,mix),-bearing*Math.PI/180,0,'YXZ')
   camera.updateMatrixWorld()
   const screen=[];let hero
   scene.updateMatrixWorld(true)
   for(let k=0;k<frames.length;k++){
    const face=display.model.models.get((display.current()+k)%frames.length).children[0]
    const box=face.geometry.boundingBox.clone().applyMatrix4(inverse.clone().multiply(face.matrixWorld))
    const label=[w,n,k,box.min.toArray(),box.max.toArray()].join(' ')
    if(face.parent.visible){
     const rect=new T.Box3().setFromPoints(Array.from({length:8},(_,j)=>{
      const b=face.geometry.boundingBox
      return new T.Vector3((j&1?b.min:b.max).x,(j&2?b.min:b.max).y,(j&4?b.min:b.max).z)
       .applyMatrix4(face.matrixWorld).project(camera)
     }))
     const c=rect.getCenter(new T.Vector3()),s=rect.getSize(new T.Vector3())
     if(Math.abs(c.x)<1&&Math.abs(c.y)<1&&s.y>.025){
      for(const prev of screen){
       const gap=2*Math.max(Math.abs(c.x-prev.c.x)/(s.x+prev.s.x),Math.abs(c.y-prev.c.y)/(s.y+prev.s.y))
       // Opposite sides of the orbit can project onto each other.
       // Check 3D separation in flight and projected spacing on approach.
       if(p>=.81)assert(gap>.70,'Projected pileup '+[w,n,prev.k,k,gap])
      }
      screen.push({c,s,k})
     }
    }
    if(!k)hero=box
    else assert(!box.intersectsBox(hero),'Selected collision '+label)
    assert(box.min.y>.14,'Counter intrusion '+label)
    assert(!box.intersectsBox(enclosure),'Saucer intrusion '+label)
   }

  }

  pose(0)
  await selection
 }
 console.log('All 15 paths clear the table and saucer across 404 camera poses')
 const picked=display.current(),original=display.model.disc.children[0]
 let previous=original.getWorldPosition(new T.Vector3())
 pose(.001)
 const field=document.body.children.at(-1)
 field.clientWidth=1360;field.clientHeight=820
 for(let n=0;n<=96;n++){
  pose(Math.max(.0001,Math.min(1,n/40,(90-n)/40))*(n<90?1:0))
  const position=original.getWorldPosition(new T.Vector3())
  assert(position.distanceTo(previous)<.44,'Selected frame jumped')
  previous=position
  if(progress>0){
   assert.equal(original.parent.name,'gallery')
   const rim=original.children[0].children[0]
   assert.equal(rim.geometry,original.children[0].geometry)
   if(progress===1)assert(Math.abs(rim.material.uniforms.level.value-.55)<.001)
  }else if(n>50)break
 }
 await selection
 assert.equal(progress,0)
 assert.equal(display.current(),picked)
 assert.equal(display.model.disc.children[0],original)
 globalThis.requestAnimationFrame=frameTick
 for(const offset of [1,2,3]){
  const old=display.current(),i=(old+offset)%frames.length
  scans.length=0
  await display.pick(offset)
   const swap=scans.findIndex(([id])=>id===i)
   assert(swap>0)
   assert.deepEqual(scans[swap-1],[old,0])
   assert.deepEqual(scans[swap],[i,0])
   assert(scans.slice(0,swap).some(([,v])=>v>0&&v<1))
   assert(scans.slice(swap).some(([,v])=>v>0&&v<1))
   assert.deepEqual(scans.at(-1),[i,1])
 }
 console.log('World grid bounds, tap targets and sequential teleport scans passed')
}
await demo.select(0)
const count=demo.state.count
const movingBack=fs.readFileSync("dist/motion/back.idx")
assert.deepEqual(movingBack,fs.readFileSync("dist/back.bin").subarray(4+fs.readFileSync("dist/back.bin").readUInt32LE()*6))
await demo.method(true)
assert.equal(demo.state.count,count+7)
const stage=bases[1].getObjectByName('Aligned casting tools')
const jet=stage.getObjectByName('Pour strand'),cup=stage.getObjectByName('Mixing cup')
// Check complete sweeps, including the last third of the turn and the
// impact ripples. A single midpoint capture missed both collisions.
{
 const rig=await (await import('./study-casting.js')).casting(new T.Group())
 const pool=rig.stage.getObjectByName('Flowing surface')
 for(const [phase,limit] of [[1,18],[2,12],[4,-.055]]){
  for(let frame=0;frame<=100;frame++){
   rig.update(phase,frame/100)
   if(!pool.visible)continue
   const a=pool.geometry.attributes.position
   for(let j=2;j<a.array.length;j+=3)assert(a.array[j]<=limit+.00001,'Overflow at '+phase+' / '+frame)
  }
 }
 const bounds=name=>{
  const o=rig.stage.getObjectByName(name)
  o.updateMatrix()
  return new T.Box3().setFromBufferAttribute(o.geometry.attributes.position).applyMatrix4(o.matrix)
 }
 rig.update(5,.3)
 for(let f=0;f<=160;f++){
  rig.update(3,f/160)
  assert(!bounds('Cavity rubber').intersectsBox(bounds('Lid rubber')),'Mold collision at '+f)
 }
}
for(let phase=0;phase<8;phase++){
 assert(stage.visible)
 for(let t=0;t<=6000;t+=100){
  demo.tick(t,true)
  if(t===4000&&[1,2,4].includes(phase)){
   assert(jet.visible&&cup.visible)
   const pos=jet.geometry.attributes.position
   assert(pos.array.every(Number.isFinite))
   assert(Math.abs(pos.getZ(0)-cup.position.z)<.3)
   const pool=stage.getObjectByName('Flowing surface').geometry.attributes.position
   assert(pool.array.every(Number.isFinite))
   const row=phase===4?15:12,col=phase===4?14:3
   assert(pool.getZ(row*224+col*2)>pool.getZ(row*224+111-col*2),'Pool must lead at impact '+phase)
   assert(pos.getZ(pos.count-1)<pos.getZ(0)-15)
  }
 }
 demo.seek(1)
}
assert(!stage.visible)
demo.seek(1)
for(let t=0;t<=5000;t+=100)demo.tick(t,true)
checkGluePose()
const backInHand=bases[1].getObjectByName('back-in-flight').children[0].children.at(-1)
function checkFlatFaces(geometry){
 const {position,normal}=geometry.attributes
 let checked=0
 for(let i=0;i<position.count;i+=3){
  if(position.getZ(i)!==position.getZ(i+1)||position.getZ(i)!==position.getZ(i+2))continue
  for(let j=0;j<3;j++)assert(Math.abs(normal.getZ(i+j))>.999,'Wall normals leaked onto a flat face')
  checked++
 }
 assert(checked>100)
}
checkFlatFaces(backInHand.geometry)
for(const name of ["Trimmed casting","Casting with vents"])checkFlatFaces(stage.getObjectByName(name).geometry)
await demo.method(false)
assert.equal(demo.state.count,count)
console.log('All casting stages, stream attachment and print switch passed')
for(const name of fs.readdirSync('dist').filter(f=>/^(?:\d\d|back|mold-\w+)\.bin$/.test(f))){
 const raw=fs.readFileSync('dist/'+name)
 const end=4+6*raw.readUInt32LE()
 const p=new Int16Array(raw.buffer,raw.byteOffset+4,3*raw.readUInt32LE())
 const buffers=[raw.subarray(end)]
 if(!name.startsWith('mold-'))buffers.push(fs.readFileSync('dist/motion/'+name.replace('.bin','.idx')))
 const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3()
 for(const bytes of buffers){
  assert(bytes.length&&bytes.length%6===0)
  for(let i=0;i<bytes.length;i+=6){
   a.fromArray(p,3*bytes.readUInt16LE(i))
   b.fromArray(p,3*bytes.readUInt16LE(i+2))
   c.fromArray(p,3*bytes.readUInt16LE(i+4))
   assert(b.sub(a).cross(c.sub(a)).lengthSq()>0,name)
  }
 }
}
console.log('Static and moving previews have no collapsed triangles')

{
 const original=display.defaults
 const session=collectionDraft(original,original)
 session.swap(2,'#ee7967')
 assert.equal(original.filter((_,i)=>session.changed(i)).length,4)
 session.choose('Holiday ’66')
 assert.deepEqual(session.values(2),['#a83236'])
 session.undo()
 assert.deepEqual(session.values(2),['#ee7967'])
 session.cancel()
 assert(!session.dirty)
 session.choose('Riviera')
 assert.equal(original.filter((_,i)=>session.changed(i)).length,15)
 session.apply()
 assert(!session.dirty)
 session.swap(0,'#ededed')
 assert.equal(original.filter((_,i)=>session.changed(i)).length,12)
 session.choose('Original')
 assert.deepEqual(session.draft,original)
 console.log('Collection mapping, replacement, history and theme counts passed')
}
