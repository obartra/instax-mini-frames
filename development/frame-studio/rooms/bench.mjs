import * as T from 'three';
import {softboxes} from './scenery.mjs';

// Each preview is already in installed coordinates. Explode rigid subassemblies
// along the front axis. The photo travels along the slot in the standard back.
export function fitBench(scene,body,model,meta,size){
 const back=model.getObjectByName('Back');
 const [cx,cy,,w,h]=meta.sheet;
 const axis=w>h?[1,0]:[0,meta.reverseBack?-1:1];
 const mat=!!model.getObjectByName('Mat');
 const pieces=model.children.map(part=>{
  const layer=part===back?-1:part.name.startsWith('Mat') ? .94 : mat ? 1.98 :
   /^Rail/.test(part.name)?1.38:/^Shutter|^Blind/.test(part.name)?1.15:1;
  return {part,layer,z:part.position.z}
 });
 const film=body.children.slice(1).map(mesh=>[mesh,mesh.position.clone()]);
 model.updateWorldMatrix(true,true);
 const bottom=new T.Box3().setFromObject(back).min.z-model.position.z;
 const magnets=[[36,0],[-36,18],[-36,-18]].map(([x,y])=>{
  const m=new T.Mesh(new T.CylinderGeometry(.003,.003,.003,40),new T.MeshStandardMaterial({color:0xe9e6e0,metalness:.87,roughness:.24}));
  m.rotation.x=Math.PI/2;
  m.position.set((cx+x*axis[0]-y*axis[1])/1000,(cy+x*axis[1]+y*axis[0])/1000,bottom+.0016);
  model.add(m);return m
 });
 scene.environment=softboxes();scene.environmentIntensity=.52;
 const [ambient,key,fill,rim]=scene.children.slice(1);
 ambient.intensity=1.16;key.intensity=2.5;key.color.set(0xffefdd);rim.intensity=3.5;fill.color.set(0xc9e4ff);
 const homeZ=model.position.z;
 const span=Math.max(.12,size.x,size.y),travel=span/2+.062;
 const mult=mat?1.39:meta.key.startsWith('mediterranean')?1.26:1;
 return (apart,slide,ratio,cam,joining=false)=>{
  const distance=joining?.046*apart:(ratio<1?.106:.119)*apart;
  for(const {part,layer,z} of pieces)part.position.z=z+(joining?Math.sign(layer):layer)*distance;
  for(const m of magnets)m.position.z=bottom+.0016-distance-(joining?0:.047*apart);
  for(const [mesh,p] of film){
   mesh.visible=!joining;mesh.position.copy(p);mesh.position.x-=axis[0]*travel*slide;mesh.position.y-=axis[1]*travel*slide
  }
  const diagonal=ratio<1;
  if(joining)apart*=.44/mult;
  const vertical=Math.max(span+.046+Math.abs(axis[1])*travel*slide+(diagonal?.178:.014)*apart*mult,
   (span+.015+axis[0]*travel*slide+(diagonal?.117:.205)*apart*mult)/ratio);
  cam.top=vertical/2;cam.bottom=-cam.top;cam.right=cam.top*ratio;cam.left=-cam.right;
  // Center the extra mat layer within the camera's field of view.
  model.position.z=homeZ-(mat&&!joining?.49:0)*distance;
  for(const [mesh,p] of film)mesh.position.z=p.z-(mat&&!joining?.49:0)*distance;
  cam.position.x=-axis[0]*travel*.43*slide;cam.position.y=-axis[1]*travel*.43*slide;cam.updateProjectionMatrix()
 }
}
