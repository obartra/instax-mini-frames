import * as T from 'three'
import {panel} from './machine'
import {engrave} from './icons'

// One lit, camera-facing switch. The native button only owns input and focus.
export function cameraKey(cam,api,wake){
 const key=document.createElement('button')
 key.id='photo-key';key.type='button';key.hidden=true;key.onclick=api.upload
 key.setAttribute('aria-haspopup','dialog')
 document.body.append(key)
 const base=new T.Group(),cap=new T.Group(),corner=new T.Vector3()
 const brass=new T.MeshStandardMaterial({color:0xffca80,metalness:.78,roughness:.22})
 const edge=new T.MeshStandardMaterial({color:0x472116,metalness:.46,roughness:.34})
 const enamel=new T.MeshStandardMaterial({color:0x3f2019,metalness:.15,roughness:.25,emissive:0x140703})
 function lathe(parent,material,profile){
  const mesh=new T.Mesh(new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),56),material)
  mesh.rotation.x=Math.PI/2;parent.add(mesh)
 }
 lathe(base,brass,[[.92,-.22],[.995,-.14],[1,-.04],[.972,.016],[.91,.042],[.83,.042],[.80,0]])
 lathe(base,edge,[[.85,-.06],[.85,.055],[.76,.055],[0,.055]])
 base.add(cap)
 lathe(cap,enamel,[[.764,0],[.767,.087],[.742,.135],[.675,.169],[.55,.18],[0,.19]])
 const mark=panel(cap,1.08,1.08,0,0,.196,()=>{},128)
 engrave(mark,'camera','#fff1ce')
 const shadow=panel(base,2.95,2.95,.035,-.145,-.24,(ctx,w,h)=>{
  const g=ctx.createRadialGradient(w/2,h/2,w*.23,w/2,h/2,w*.5)
  g.addColorStop(0,'#1c0804d9');g.addColorStop(1,'#1c080400')
  ctx.fillStyle=g;ctx.fillRect(0,0,w,h)
 },96)
 shadow.renderOrder=-2
 function press(down){
  cap.position.z=down?.035:.105
  cap.position.y=down?0:.043
  enamel.emissive.setHex(down?0x783113:0x140703)
  wake()
 }
 key.onpointerdown=()=>press(true)
 key.onpointerleave=key.onpointerup=key.onpointercancel=()=>press(false)
 cap.position.set(0,.043,.105)
 return (image,scene)=>{
  key.hidden=!image;base.visible=!!image
  if(!image)return
  if(!base.parent)scene.add(base)
  image.updateWorldMatrix(true,false)
  const {width,height}=image.geometry.parameters
  corner.set(width*.47,-height*.45,0).applyMatrix4(image.matrixWorld).project(cam)
  key.style.transform='translate('+((1+corner.x)*innerWidth/2-23)+'px,'+((1-corner.y)*innerHeight/2-23)+'px)'
  if(key.ariaLabel!==api.t('Change photo','Cambiar foto','Canvia la foto'))key.title=key.ariaLabel=api.t('Change photo','Cambiar foto','Canvia la foto')
  // Project along the same ray, clear of the tallest printed rim.
  const range=2.8
  corner.unproject(cam).sub(cam.position)
  base.position.copy(cam.position).addScaledVector(corner,-range/corner.z)
  base.scale.setScalar(2*range*Math.min(21,Math.max(16,innerHeight*.024))/(innerHeight*cam.projectionMatrix.elements[5]))
  base.quaternion.copy(cam.quaternion)
 }
}
