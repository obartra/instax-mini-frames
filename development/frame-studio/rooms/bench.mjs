import * as T from 'three';
import {softboxes} from './scenery.mjs';
// R08 uses the kit's installed Y-up coordinates, in meters. Its back rotates
// 90 degrees around Z and translates by (0,-7,3.6) mm. The three magnets
// follow the pocket axes. The printed rim stays attached to the front.
export function fitBench(scene,body,model){
 const front=model.getObjectByName('Front'),back=model.getObjectByName('Back');
 const film=body.children.slice(1).map(mesh=>[mesh,mesh.position.y]);
 // Keep the printed surface in front of the paper at oblique angles.
 const print=film.find(([mesh])=>mesh.material.map)?.[0];
 if(print){
  print.position.z+=.00006;
  print.material.polygonOffset=true;
  print.material.polygonOffsetFactor=-.01;print.material.polygonOffsetUnits=-1
 }
 const magnets=[[0,29],[-18,-43],[18,-43]].map(([x,y])=>{
  const mesh=new T.Mesh(new T.CylinderGeometry(.003,.003,.003,48),new T.MeshStandardMaterial({color:0xe9e6e0,metalness:.87,roughness:.24}));
  mesh.rotation.x=Math.PI/2;mesh.position.set(x/1000,y/1000,.0052);model.add(mesh);return mesh
 });
 scene.environment=softboxes();scene.environmentIntensity=.52;
 const [ambient,key,fill,rim]=scene.children.slice(1);
 ambient.intensity=1.16;key.intensity=2.5;key.color.set(0xffefdd);rim.intensity=3.5;fill.color.set(0xc9e4ff);
 const fz=front.position.z,bz=back.position.z;
 return (apart,slide,ratio,cam)=>{
  const distance=(ratio<1?.106:.119)*apart;
  front.position.z=fz+distance;back.position.z=bz-distance;
  for(const m of magnets)m.position.z=.0052-distance-.047*apart;
  for(const [mesh,y] of film)mesh.position.y=y-.128*slide;
  const diagonal=ratio<1;
  const vertical=Math.max(.166+.132*slide+(diagonal?.178:.014)*apart, (.135+(diagonal?.117:.205)*apart)/ratio);
  cam.top=vertical/2;cam.bottom=-cam.top;cam.right=cam.top*ratio;cam.left=-cam.right;
  cam.position.y=-.055*slide;cam.updateProjectionMatrix()
 }
}
