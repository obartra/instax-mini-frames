import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
const {clamp,lerp}=T.MathUtils
const pi=Math.PI
// Borrow the existing GPU canvas only while the guide is open. The film,
// frame buffers and print shader remain resident across the handoff.
export function display(view,panel,host,model,f,palette,initial){
 const {gpu,env,scene}=view,canvas=gpu.domElement
 const set=new T.Scene(),cam=new T.PerspectiveCamera(31,1,.05,35)
 set.environment=env;set.environmentIntensity=1.28
 const key=new T.DirectionalLight(0xffdfa7,.6);key.position.set(2,2,3);set.add(key)
 for(const l of scene.children)if(l.isLight)set.add(l.clone())
 const owned=new Set(),keep=o=>(owned.add(o),o)
 const material=(color,metalness=.12,roughness=.29)=>keep(new T.MeshStandardMaterial({color,metalness,roughness}))
 const add=(parent,geo,mat,x=0,y=0,z=0)=>{
  const mesh=new T.Mesh(keep(geo),mat);mesh.position.set(x,y,z);parent.add(mesh);return mesh
 }
 const gold=material(0xf9b862,.83,.2),black=material(0x301c16,.6),cream=material(0xffedd1)
 const rig=new T.Group(),reels=new T.Group(),platform=new T.Group()
 set.add(rig,reels,platform);rig.add(model)
 const photo=model.children[1],origin=photo.position.clone(),side=f.loading==='left'
 const border=add(model,new T.BoxGeometry(side?86:54,side?54:86,.34),cream,origin.x,origin.y,origin.z-.22)
 const disk=(parent,r,h,y,m)=>add(parent,new T.CylinderGeometry(r,r,h,72),m,0,y)
 disk(platform,1.19,.105,-.067,black)
 disk(platform,1.14,.027,-.013,gold)
 disk(platform,1.09,.012,.004,material(0x142729,.55))
 const glow=keep(new T.MeshBasicMaterial({color:0xffbe68}))
 for(const r of [.94,1.04,1.18])add(platform,new T.TorusGeometry(r,.006,6,100),glow,0,r>1.1?-.055:.015).rotation.x=pi/2
 platform.position.y=-.81
 const rim=material(0x312826,.55,.22)
 const drums=palette.map((color,i)=>{
  const spool=new T.Group(),thread=material(color,.08,.39)
  reels.add(spool)
  const radius=.42
  disk(spool,radius,.53,0,thread)
  const coil=keep(new T.TorusGeometry(radius,.011,6,48))
  for(let n=-11;n<=11;n++)add(spool,coil,thread,0,n*.022).rotation.x=pi/2
  for(const s of [-1,1]){
   disk(spool,.49,.044,s*.29,rim)
   disk(spool,.435,.012,s*.317,thread)
   disk(spool,.337,.015,s*.326,black)
   disk(spool,.21,.02,s*.337,gold)
   disk(spool,.145,.024,s*.35,black)
   for(let j=0;j<6;j++)add(spool,new T.CylinderGeometry(.026,.026,.022,12),gold,.265*Math.cos(j*pi/3),s*.34,.265*Math.sin(j*pi/3))
  }
  // Group the winding and flanges by finish so each reel needs four draws.
  for(const finish of [thread,rim,black,gold]){
   const parts=spool.children.filter(m=>m.material===finish)
   const shapes=parts.map(m=>{m.updateMatrix();spool.remove(m);return m.geometry.clone().applyMatrix4(m.matrix)})
   add(spool,mergeGeometries(shapes),finish)
   shapes.forEach(g=>g.dispose())
  }
  spool.rotation.x=.53;spool.rotation.z=-.25
  return spool
 })
 const steel=new T.Group()
 set.add(steel)
 const brushed=material(0x809598,.52,.29)
 boxPanel()
 function boxPanel(){
  add(steel,new T.BoxGeometry(2.12,1.92,.12),gold,0,0,-.35)
  for(const s of [-1,1])for(let j=0;j<6;j++)add(steel,new T.BoxGeometry(.112,.016,.018),black,s*.828,.47-j*.062,-.276)
 }
 add(steel,new T.BoxGeometry(2.05,1.85,.1),brushed,0,0,-.33)
 for(const x of [-.96,.96])for(const y of [-.84,.84]){
  const pin=add(steel,new T.CylinderGeometry(.032,.032,.02,20),gold,x,y,-.27)
  pin.rotation.x=Math.PI/2
 }
 const rear=new T.Group()
 model.add(rear)
 rear.position.copy(origin);rear.rotation.z=side?0:Math.PI/2
 const magnets=[[36,0],[-36,18],[-36,-18]].map(([x,y])=>{
  const d=add(rear,new T.CylinderGeometry(3,3,3,40),material(0xe2efff,.62,.2),x,y,-6)
  d.rotation.x=Math.PI/2;return d
 })
 let back=0,expose=false,reveal=0,lit=-1,flash=0
 async function geometry(path){
  const b=await fetch(path).then(r=>r.arrayBuffer())
  const n=new Uint32Array(b,0,1)[0],g=new T.BufferGeometry()
  g.setAttribute('position',new T.BufferAttribute(Float32Array.from(new Int16Array(b,4,n*3),v=>v/100),3))
  g.setIndex(new T.BufferAttribute(new Uint16Array(b,4+6*n),1));g.computeVertexNormals()
  return g
 }
 const casting=[]
 if(panel.classList.contains('rooms')){
  for(let j=0;j<4;j++)geometry('cast'+j+'.bin').then(g=>{
   if(disposed){g.dispose();return}
   const item=add(set,g,material([0x33a89f,0xe1a551,0xe07d42,0xe8e0cb][j],.18,.35))
   item.scale.setScalar(.0135)
   casting[j]=item;wake()
  }).catch(()=>{})
 }
 geometry('back.bin').then(g=>{
  if(disposed){g.dispose();return}
  add(rear,g,material(0x969b95,.25,.32),0,0,-8.5)
  wake()
 }).catch(()=>{rear.clear()})
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 let raf=0,disposed=false,last=performance.now(),yaw=0,pitch=0,drag=null,angle=0,tip=0,aspect=1
 let gap=0,mode=initial,time=0,width=4,goal,position,turn=0,tilt=0,scale=1,lift=0
 const bay=n=>n<0?-n-1:n===0?3:n===1?4:n===4?6:n>=5&&n<=8?7:5
 goal=position=bay(initial)
 function wake(){if(!disposed&&!raf)raf=requestAnimationFrame(draw)}
 const art=['0-set','space-age-night','space-age-day'].map(file=>{
  const map=keep(new T.TextureLoader().load('atlas/'+file+'.webp',wake))
  map.colorSpace=T.SRGBColorSpace
  return keep(new T.MeshBasicMaterial({map}))
 })
 const box=(p,m,w,h,d,x,y,z)=>add(p,new T.BoxGeometry(w,h,d),m,x,y,z)
 const light=keep(new T.MeshBasicMaterial({color:0xffe1b3}))
 const bays=[0,1,2,1,2,2,1,2].map((idx,j)=>{
  const room=new T.Group();set.add(room)
  const wall=add(room,new T.PlaneGeometry(1,1),art[idx],0,0,-1.65)
  const arch=new T.Group();room.add(arch)
  box(arch,black,.38,7,1,0,0,-1.22)
  for(const s of [-1,1]){
   box(arch,gold,.046,7,.14,s*.17,0,-.72)
   box(arch,light,.021,6,.1,s*.104,0,-.67)
  }
  for(let a=-4;a<=4;a++)box(arch,rim,.19,.051,.08,0,a*.24,-.67)
  return {room,wall,arch}
 })
 const table=box(set,material(0x4b3028,.72,.29),1,.14,4,0,-1.02,.18)
 const tracks=new T.Group();set.add(tracks)
 for(const z of [-.82,-.62,.94,1.04])box(tracks,gold,160,.017,.035,0,-.94,z)
 const carrier=new T.Group();set.add(carrier);carrier.add(platform)
 platform.position.y=-.835
 disk(platform,.77,.1,-.084,rim)
 const shade=keep(new T.ShaderMaterial({transparent:true,depthWrite:false,
  vertexShader:'varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec2 st;void main(){gl_FragColor=vec4(.01,.004,.002,.76*(1.-smoothstep(.04,.48,length(st-.5))));}'}))
 add(platform,new T.PlaneGeometry(2,1.2),shade,0,.023).rotation.x=-pi/2
 const press=new T.Group();set.add(press)
 for(const s of [-1,1]){
  box(press,rim,.091,1.98,.14,s*.98,.03,-.46)
  box(press,light,.013,1.87,.012,s*.98,.03,-.38)
  box(press,gold,.12,.14,.16,s*.98,.91,-.46)
 }
 box(press,brushed,2.08,.076,.14,0,.91,-.46)
 const carriage=new T.Group();press.add(carriage)
 const nozzle=new T.Group();carriage.add(nozzle)
 const shaft=box(carriage,brushed,.09,1,.09,0,.9,.07)
 box(nozzle,black,.34,.19,.76,0,.91,-.18)
 box(nozzle,gold,.24,.22,.23,0,.785,.07)
 disk(nozzle,.062,.12,.628,rim).position.z=.07
 add(nozzle,new T.CylinderGeometry(.053,.012,.097,16),gold,0,.526,.07)
 box(nozzle,glow,.18,.022,.02,0,.81,.19)
 const face=model.children[0],center=face.geometry.boundingBox.getCenter(new T.Vector3())
 const zSize=face.geometry.boundingBox.getSize(new T.Vector3()).z*model.scale.x
 const plane=new T.Plane(new T.Vector3(0,-1,0),10)
 face.material.clippingPlanes=[plane];face.material.needsUpdate=true
 const rack=new T.Group();set.add(rack)
 box(rack,brushed,3,.056,.067,0,0,-.22)
 for(const d of drums)rack.add(d.clone())
 const spoolCopies=rack.children.slice(1)
 const stream=add(set,new T.CylinderGeometry(.015,.023,1,16),material(0xe4a25b,.18,.11))
 const pool=disk(set,.12,.008,0,stream.material)
 const viewport=host.parentNode
 function resize(){
  const w=host.clientWidth,h=host.clientHeight
  if(!w||!h)return
  aspect=cam.aspect=w/h
  gpu.setSize(w,h,false)
  cam.updateProjectionMatrix()
  const dist=4.52/Math.min(1,aspect*1.12)
  width=Math.max(4.15,aspect*(dist+1.65)*.563)
  bays.forEach(({room,wall,arch},j)=>{
   room.position.x=width*j;arch.position.x=width/2
   wall.scale.set(width+.01,Math.max(3.88,width*.46,(dist+1.65)*.584),1)
  })
  table.scale.x=width*10;table.position.x=width*3.5
  press.position.x=width*3;rack.position.set(width*2,-.59,.34)
  reels.position.x=width*4;steel.position.x=width*6
  wake()
 }
 function draw(now){
  raf=0
  if(disposed||!panel.open)return
  const dt=clamp((now-last)/1000,0,.16);last=now;time=Math.min(5,time+dt)
  const free=reduce.matches?0:1
  const ease=(a,b,k=9)=>!free||Math.abs(a-b)<.0005?b:lerp(a,b,1-Math.exp(-dt*k))
  position=ease(position,goal,7.8)
  const x=width*position,arc=Math.sin(pi*(position%1))
  const smooth=T.MathUtils.smoothstep
  const proximity=n=>1-smooth(Math.abs(position-n),.05,.82)
  const print=proximity(3),drawer=proximity(2),story=proximity(0),spool=proximity(4)
  bays.forEach(({room},j)=>room.visible=Math.abs(position-j)<1.55)
  const distance=4.52/Math.min(1,aspect*1.12)
  cam.position.set(x-.36*arc,.39+2.3*print+.21*arc,distance-.27*arc-.28*drawer)
  cam.lookAt(x,.005-.43*print,0)
  carrier.position.x=x
  platform.position.y=-.835-story*.53
  tracks.visible=table.visible=position>.52
  platform.visible=position>.35
  press.visible=Math.abs(position-3)<1.22
  rack.visible=Math.abs(position-2)<1.2
  steel.visible=Math.abs(position-6)<1
  const isBack=mode===3||mode===9,join=mode===10,sliding=mode===2||mode===4
  const progress=free?smooth(time,.25,1.9):1
  const insertion=mode===2?1-progress:mode===4?progress*.83:0
  gap=ease(gap,insertion,12)
  back=ease(back,+isBack);reveal=ease(reveal,+(mode===-2&&expose))
  flash=ease(flash,0,3)
  angle=ease(angle,yaw,drag?34:12);tip=ease(tip,pitch)
  turn=ease(turn,isBack?pi-.29:join?1.03:mode===-2?0:mode===0?0:sliding?-.22:.24,6)
  tilt=ease(tilt,mode===0?-pi/2:join?-.29:mode===-2?0:-.09)
  scale=ease(scale,isBack?1.23:mode===-3?.79:mode===-1?.7:sliding?.81:mode===1?.28:1)
  lift=ease(lift,mode===0?-.801+zSize*.5:mode===-3?.21:mode===1?-.56:0)
  const drift=free*Math.sin(time*1.64)*Math.exp(-time*.72)
  rig.rotation.set(tip+tilt,angle+turn+.15*drift,.07*drift)
  rig.position.set(x+(side?.39*gap:0),lift+(side?0:.36*gap)+.07*drift,.12*arc)
  rig.scale.setScalar(scale*(1+reveal*.16))
  rig.visible=mode<5||mode>8
  const separating=join?1-progress:0
  rear.visible=isBack||join||sliding||back>.05
  rear.position.z=origin.z-separating*41
  face.position.copy(center).multiplyScalar(-1)
  face.position.y+=reveal*160
  face.position.z+=reveal*17+separating*18
  face.visible=reveal<.95&&back<.88
  photo.visible=!(isBack||join||mode===0||mode===1)
  photo.position.copy(origin)
  if(side)photo.position.x-=66*gap
  else photo.position.y-=66*gap
  border.visible=photo.visible&&(sliding||reveal>.01)
  border.position.copy(photo.position);border.position.z-=.22
  magnets.forEach((d,j)=>{
   d.visible=mode!==3
   d.position.z=-7-(mode===9?24*(1-smooth(time,.25+j*.49,.94+j*.49))*free:0)
  })
  const printProgress=free?smooth(time,.1,3):1
  plane.constant=mode===0&&time<3&&free?lift+zSize*(printProgress-.5)+.002:12
  nozzle.position.set(mode===0?lerp(.63*Math.sin(time*15),.87,smooth(time,2.66,3.25)):.87,
    mode===0?lerp(-1.26+zSize*printProgress,0,smooth(time,3,3.5)):0,mode===0?.42*Math.sin(time*3.9)*(1-smooth(time,2.65,3.2)):0)
  if(!free)nozzle.position.set(.87,0,0)
  shaft.scale.y=Math.max(.001,-nozzle.position.y)
  shaft.position.set(nozzle.position.x,.91+nozzle.position.y/2,nozzle.position.z+.07)
  shaft.visible=shaft.scale.y>.01
  if(shaft.visible){
   const bridge=nozzle.children[0]
   bridge.position.set(0,.91-nozzle.position.y,-.18-nozzle.position.z*.5)
   bridge.scale.z=1+nozzle.position.z/.76
  }else{nozzle.children[0].position.set(0,.91,-.18);nozzle.children[0].scale.z=1}
  reels.visible=Math.abs(position-4)<1.2
  reels.rotation.y=angle*.38;reels.rotation.x=tip*.45
  const size=Math.min(1.03,1.94*Math.max(.86,aspect)/drums.length,2.55/drums.length)
  reels.scale.setScalar(size);reels.position.y=.19
  rack.scale.setScalar(Math.min(.46,1.88/drums.length))
  drums.forEach((d,i)=>{
   d.position.set((i-(drums.length-1)/2)*1.075,.044*drift,0)
   d.rotation.y=free*time*.35+i+(i===lit?flash*3:0)
   d.position.z=i===lit?.28:0;d.scale.setScalar(i===lit?1.08:1)
   const copy=spoolCopies[i];copy.position.x=d.position.x;copy.rotation.y=d.rotation.y
  })
  stream.visible=pool.visible=mode===6&&free&&time<2.1
  if(stream.visible){
   const a=1-smooth(time,1.7,2.1)
   stream.scale.set(a,1.5,a)
   stream.position.set(x-.43,.98,.1)
   pool.position.set(x-.43,.23,.1)
   pool.scale.setScalar(a*progress)
  }
  casting.forEach((o,j)=>{
   o.visible=j===mode-5||j===1&&(mode===7||mode===8)
   o.position.set(x,.06+(mode===6||j===1?0:.45*(1-progress)),0)
   o.rotation.set(tip-.64+(mode===7&&j===2?.78*(1-progress):0),angle+.18+.19*drift,.035)
   if(j===1&&mode===6)o.scale.z=.0135*(.05+.95*progress)
   else o.scale.z=.0135
   if(j===2&&mode===7)o.translateZ(.135)
   if(j===1&&mode===8)o.translateZ(.14+.34*progress)
  })
  gpu.clear();gpu.render(set,cam)
  if(position!==goal||angle!==yaw||tip!==pitch||flash||reveal!==+(mode===-2&&expose)||free&&time<5)wake()
 }
 viewport.onpointerdown=e=>{
  if(drag||e.button!==0)return
  viewport.setPointerCapture(e.pointerId)
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,yaw,pitch}
 }
 viewport.onpointermove=e=>{
  if(drag?.id!==e.pointerId)return
  yaw=clamp(drag.yaw+(e.clientX-drag.x)*.012,-1.48,1.14)
  pitch=clamp(drag.pitch+(e.clientY-drag.y)*.009,-.62,.68);wake()
 }
 viewport.onlostpointercapture=viewport.onpointercancel=viewport.onpointerup=()=>{drag=null;wake()}
 host.append(canvas)
 const observer=new ResizeObserver(resize);observer.observe(host);resize()
 return {
  step(next){mode=next;yaw=pitch=0;time=0;goal=bay(next);wake()},
  travel(next,u){goal=reduce.matches?bay(mode):lerp(bay(mode),bay(next),.034*u);wake()},
  reel(i){if(i!==lit){lit=i;flash=1;wake()}},
  light(hex){glow.color.set(hex).lerp(new T.Color(0xffdf9c),.43);wake()},
  full(v){expose=v;wake()},
  paint(values,k){key.color.set(values[k]).lerp(new T.Color(0xfff4e8),.8)
   const unique=[...new Set(values)]
   spoolCopies.forEach((d,j)=>{d.visible=j<unique.length;d.children[0].material.color.set(unique[j]||unique[0])});wake()},
  destroy(){
   disposed=true;observer.disconnect();cancelAnimationFrame(raf)
   face.material.clippingPlanes=null;face.material.needsUpdate=true
   viewport.onpointerdown=viewport.onpointermove=viewport.onlostpointercapture=viewport.onpointercancel=viewport.onpointerup=null
   owned.forEach(o=>o.dispose())
   document.body.prepend(canvas);view.resize()
  }
 }
}
