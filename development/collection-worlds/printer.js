import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

// The sheet is a real scroll surface registered to the aperture of this
// printer, keeping selection, native links and system text rendering.
export function printer(env){
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,.1,900)
 scene.environment=env;scene.environmentIntensity=1.65
 cam.position.z=500
 const sun=new T.DirectionalLight(0xffeed6,2.3);sun.position.set(-3,4,4)
 scene.add(sun,new T.HemisphereLight(0xfff4e1,0x713712,1.52))
 const brass=new T.MeshStandardMaterial({color:0xefab55,metalness:.84,roughness:.22})
 const steel=new T.MeshStandardMaterial({color:0xffe9d4,metalness:.95,roughness:.21})
 const black=new T.MeshStandardMaterial({color:0x291817,roughness:.46})
 const enamel=new T.MeshStandardMaterial({color:0xb43716,metalness:.32,roughness:.23})
 const lamp=new T.MeshBasicMaterial({color:0xffc575})
 const root=new T.Group(),rotor=new T.Group()
 scene.add(root);root.add(rotor)
 function add(g,m,x,y,z,parent=root){
  const part=new T.Mesh(g,m);part.position.set(x,y,z);parent.add(part);return part
 }
 const rod=(m,r,len,x,y,z,parent)=>add(new T.CylinderGeometry(r,r,len,36).rotateZ(Math.PI/2),m,x,y,z,parent)
 const box=(m,w,h,d,r,...xyz)=>add(new RoundedBoxGeometry(w,h,d,2,r),m,...xyz)
 box(black,482,900,20,10,0,-422,-28)
 box(steel,486,75,32,13,0,-2,-18)
 box(enamel,479,67,32,13,0,-2,-11)
 box(black,451,50,25,10,0,-4,0)
 rod(steel,5,440,0,16,13)
 rod(brass,3,440,0,-26,16)
 rod(black,15,414,0,-5,12)
 for(const side of [-1,1]){
  box(brass,15,890,12,5,side*233,-460,-12)
  box(steel,6,900,9,3,side*223,-460,-9)
  rod(brass,22,30,side*215,-5,14)
  rod(steel,18,12,side*199,-5,14)
  for(let i=0;i<9;i++)rod(black,22.4,1.1,side*(204+i*3),-5,14)
  box(lamp,125,2,2,1,side*112,24,9)
 }
 rotor.position.set(0,-5,12)
 for(let i=0;i<12;i++){
  const a=i*Math.PI/6
  box(brass,382,1.2,1.2,.4,0,15*Math.sin(a),15*Math.cos(a),rotor)
 }
 // Batch the housing by finish. Only the feed cylinder turns.
 for(const group of [root,rotor])for(const m of [black,steel,brass]){
  const parts=group.children.filter(o=>o.material===m)
  if(parts.length<2)continue
  const items=parts.map(o=>{o.updateMatrix();group.remove(o);return (o.geometry.index?o.geometry.toNonIndexed():o.geometry).applyMatrix4(o.matrix)})
  add(mergeGeometries(items),m,0,0,0,group)
 }
 const project=(gpu)=>{
  const w=innerWidth,h=innerHeight
  cam.left=-w/2;cam.right=w/2;cam.top=h/2;cam.bottom=-h/2;cam.updateProjectionMatrix()
  gpu.clearDepth();gpu.render(scene,cam)
 }
 function feed(gpu,rect,offset,u){
  const w=innerWidth,h=innerHeight
  root.scale.setScalar(rect.width/440)
  root.position.set(rect.left+rect.width/2-w/2,h/2-rect.top+24*rect.width/440-(1-u)*h*.48,0)
  root.rotation.x=(1-u)*-.72
  rotor.rotation.x=-offset/15
  project(gpu)
 }
 return feed
}
