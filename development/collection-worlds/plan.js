import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
window.buildBooth=function(beats,canvas,show,current){
 let focus
 const gpu=new T.WebGLRenderer({canvas,antialias:devicePixelRatio<=1.3}),scene=new T.Scene(),cam=new T.PerspectiveCamera(38,1,.05,60)
 gpu.setPixelRatio(Math.min(1.4,devicePixelRatio,Math.sqrt(850000/(innerWidth*innerHeight))))
 const look=new T.Vector3(),to=new T.Vector3(),eye=new T.Vector3(),spots=[]
 let id=0,raf=0,last=0,progress=0
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 function wake(){if(!raf)raf=requestAnimationFrame(draw)}
 const texture=name=>{const t=new T.TextureLoader().load(name,wake);t.colorSpace=T.SRGBColorSpace;return t}
 const env=texture('booth.webp');env.mapping=T.EquirectangularReflectionMapping;scene.environment=env
 scene.background=new T.Color('#1d1010')
 scene.add(new T.HemisphereLight(0xffecd0,0xd7875e,1.82))
 const light=new T.DirectionalLight(0xffe1b5,2.1);light.position.set(-5,7,3);scene.add(light)
 const rim=new T.DirectionalLight(0x7ccaff,2.8);rim.position.set(2,5,-4);scene.add(rim)
 const mat=(color,metalness=.14,roughness=.35)=>new T.MeshStandardMaterial({color,metalness,roughness})
 const dark=mat(0x251916),brass=mat(0xffc48c,.93,.19),red=mat(0xc93809),leather=mat(0x691a0e),ivory=mat(0xffdfac),teal=mat(0x296569),steel=mat(0xa99177,.78,.25),lit=new T.MeshBasicMaterial({color:0xffce83})
 function put(g,m,x,y,z){
  const obj=new T.Mesh(g,m);obj.position.set(x,y,z);scene.add(obj)
  obj.userData.beat=id;spots.push(obj);return obj
 }
 const box=(m,x,y,z,w,h,d,r=.06)=>put(new RoundedBoxGeometry(w,h,d,2,r),m,x,y,z)
 const cyl=(m,x,y,z,r,h)=>put(new T.CylinderGeometry(r,r,h,48),m,x,y,z)
 const ring=(m,x,y,z,r,d)=>put(new T.TorusGeometry(r,d,8,64),m,x,y,z)
 const panel=(file,x,y,z,w,h)=>put(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:texture(file),transparent:true,alphaTest:.04}),x,y,z)
 box(steel,0,-.14,0,9.6,.26,4.75,.13)
 box(brass,0,-.31,0,9.65,.12,4.8)
 box(dark,0,-.49,0,9.49,.3,4.58)
 for(let j=-11;j<=11;j++)box(leather,j*.49,1.25,-2.78,.485,3.5,.55,.22)
 box(brass,0,4.27,-2.84,12,3.42,.33,.15)
 panel('atlas/0-set.webp',0,4.28,-2.65,11.7,3.18)
 id=1
 box(brass,0,1.5,-1.33,2.37,3,.94,.26)
 box(red,0,1.51,-1.22,2.25,2.88,.95,.23)
 box(dark,0,1.53,-.81,2,2.57,.22,.11)
 for(const x of [-1.03,1.03])box(lit,x,1.61,-.71,.042,2.08,.04)
 for(let j=0;j<4;j++)box(j===1?red:ivory,-.69+j*.46,.53,-.6,.42,.34,.25)
 for(let j=-2;j<=2;j++){
  if(!j)continue
  panel('rack/'+(3+j+'').padStart(2,'0')+'.webp',-1.64+.09*j*j,1.67+j*.61,-.11,.72,.59)
 }
 id=3
 for(const r of [.79,.86])ring(brass,0,1.73,-.64,r,.037)
 cyl(ivory,0,1.73,-.635,.765,.04).rotation.x=Math.PI/2
 panel('rack/03.webp',0,1.73,-.58,1.6,1.31)
 id=2
 cyl(ivory,-3,.055,-.41,.58,.07)
 const cup=new T.Group();scene.add(cup)
 for(const obj of [cyl(brass,0,0,0,.34,.61),cyl(dark,0,.31,0,.314,.015),ring(brass,-.356,0,0,.143,.037)])cup.add(obj)
 cup.position.set(-3.07,.87,-.51);cup.rotation.z=-.44
 for(let j=0;j<6;j++)put(new T.SphereGeometry(.103-j*.012,16,12),mat(0x8d3209,.56,.12),-2.88+.25*Math.sin(j*.46),1.25+j*.135,-.51)
 panel('rack/09.webp',-2.56,1.39,-.18,1.05,.86)
 id=4
 box(dark,-2.06,.08,1,2.44,.16,1.61)
 box(lit,-2.06,.17,1,2.3,.04,1.46)
 box(ivory,-2.06,.206,1,1.51,.04,1)
 panel('coast.webp',-2.06,.229,1,1.16,.86).rotation.x=-Math.PI/2
 id=5
 box(red,2.89,1.06,-1.38,2.4,2.12,.99,.18)
 box(dark,2.89,1.09,-1.01,2.22,1.89,.42)
 for(const y of [.34,1,1.68])box(brass,2.89,y,-.62,2.25,.05,.67)
 for(let j=0;j<6;j++){
  id=j<3?6:5
  const x=2.22+j%3*.67,y=j<3?1.33:.68
  cyl([teal,ivory,dark,red,mat(0xe0a445),mat(0x9062ba)][j],x,y,-.58,.257,.46)
  for(const s of [-1,1])cyl(brass,x,y+s*.242,-.58,.302,.04)
 }
 id=7
 cyl(brass,.15,.08,1.03,.95,.16);cyl(teal,.15,.17,1.03,.91,.04)
 id=8
 box(ivory,.28,.255,.97,1.05,.115,.77)
 id=10
 for(const x of [-.1,.3,.69])cyl(steel,x,.34,.74,.055,.05)
 const parts=spots.filter(s=>s.userData.beat===10)
 const front=panel('rack/03.webp',.05,.53,1.06,1.84,1.5);front.rotation.x=-1.26
 id=9
 box(teal,2.5,.13,1,1.6,.28,1.2)
 box(dark,2.5,.278,1,1.22,.05,.85)
 box(ivory,2.5,.302,1,1.05,.028,.72)
 id=11
 box(brass,4.03,.58,.34,1.05,1.16,.83,.13)
 box(dark,4.03,.91,.77,.87,.14,.06)
 box(ivory,4.03,.64,.88,.68,.68,.02).rotation.x=-.29
 for(let j=0;j<5;j++)box(dark,4.03,.45+.083*j,.956-.024*j,j===4?.52:.36,.015,.015)
 id=12
 box(steel,1.45,1.34,-1.72,.59,2.56,.15)
 panel('rack/03.webp',1.44,1.36,-.915,.88,.72)
 const ray=new T.Raycaster()
 const ticket=spots.filter(s=>s.userData.beat===11).slice(2)
 const baseY=ticket.map(s=>s.position.y)
 const activeReels=spots.filter(s=>s.userData.beat===6)
 const threadLamp=new T.PointLight(0xffb02a,0,2)
 scene.add(threadLamp)

 canvas.onclick=e=>{
  const b=canvas.getBoundingClientRect()
  ray.setFromCamera({x:2*(e.clientX-b.left)/b.width-1,y:1-2*(e.clientY-b.top)/b.height},cam)
  const obj=ray.intersectObjects(spots,false)[0]?.object
  if(obj)show(obj.userData.beat)
 }
 let at=current()
 focus=i=>{
  at=i
  progress=0;last=performance.now()
  to.fromArray(beats[i][7]);eye.fromArray(beats[i][8])
  eye.sub(to).multiplyScalar(Math.max(1,(i===0?1.44:1.05)/cam.aspect)).add(to)
  wake()
 }
 function resize(){
  if(!canvas.clientWidth||!canvas.clientHeight)return
  gpu.setSize(canvas.clientWidth,canvas.clientHeight,false)
  cam.aspect=canvas.clientWidth/canvas.clientHeight;cam.updateProjectionMatrix();if(canvas.clientHeight)focus(current())
 }
 function draw(t){
  raf=0;if(canvas.hidden)return
  const k=reduced.matches?1:1-Math.exp(-Math.max(0,t-last)*.007)
  progress=reduced.matches?1:Math.min(1,progress+Math.max(0,t-last)/1600)
  const phase=T.MathUtils.smoothstep(progress,.15,.86)
  const apart=(at===8||at===10)?phase:0
  front.position.y=.53+apart*.46
  front.position.z=1.06-apart*.46
  parts.forEach((d,j)=>{d.position.y=.34+.24*T.MathUtils.smoothstep(apart,j*.15,.65+j*.15);d.position.z=.74+.49*apart})
  ticket.forEach((p,j)=>p.position.y=baseY[j]-(at===11?.24*phase:0))
  const reel=[0,1,0,2][Math.min(3,Math.floor(progress*4))]
  activeReels.forEach((s,j)=>s.position.z=-.58+(at===6&&Math.floor(j/3)===reel?.19:0))
  threadLamp.position.set(2.22+.67*reel,1.54,.05)
  threadLamp.intensity=at===6?.65:0
  last=t;look.lerp(to,k);cam.position.lerp(eye,k);cam.lookAt(look)
  gpu.render(scene,cam)
  if(progress<1||cam.position.distanceTo(eye)+look.distanceTo(to)>.003)wake()
 }
 resize();look.copy(to);cam.position.copy(eye)
 new ResizeObserver(resize).observe(canvas)
 return focus
}
