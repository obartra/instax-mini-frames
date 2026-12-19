import * as T from 'three';
const gpu=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});
gpu.setSize(1024,1024);
gpu.toneMapping=T.ACESFilmicToneMapping;gpu.toneMappingExposure=1.03;
const camera=new T.OrthographicCamera(-.5,.5,.5,-.5,.01,10);camera.position.z=3;
const scene=new T.Scene(),group=new T.Group();
scene.add(group,new T.HemisphereLight(0xffeed6,0x74371b,.88));
for(const [color,power,x,y,z] of [[0xffdec0,1.85,-3,4,2],[0xff8029,4,2,1,-2],[0xabcaff,.5,-2,1,2],[0xfff5e0,1.2,2,4,3]]){
 const lamp=new T.DirectionalLight(color,power);lamp.position.set(x,y,z);scene.add(lamp)
}
window.capture=async item=>{
 for(const mesh of group.children){mesh.geometry.dispose();mesh.material.dispose()}
 group.clear();
 const bin=await fetch(item.key+'.bin').then(r=>r.arrayBuffer());
 const bounds=new T.Box3();
 for(let offset=0;offset<bin.byteLength;){
  const [color,back,count,length]=new Uint32Array(bin,offset,4);offset+=16;
  const g=new T.BufferGeometry();
  for(const attr of ['position','normal']){
   g.setAttribute(attr,new T.BufferAttribute(new Float32Array(bin,offset,count),3));offset+=4*count
  }
  g.setIndex(new T.BufferAttribute(new Uint32Array(bin,offset,length),1));offset+=4*length;
  g.computeBoundingBox();bounds.union(g.boundingBox);
  const mesh=new T.Mesh(g,new T.MeshPhysicalMaterial({color,metalness:.03,roughness:.38,clearcoat:.15,clearcoatRoughness:.36}));
  mesh.userData.back=back;group.add(mesh)
 }
 const center=bounds.getCenter(new T.Vector3()),size=bounds.getSize(new T.Vector3());
 const scale=.92/Math.max(size.x,size.y);
 for(const mesh of group.children)mesh.position.sub(center);
 group.scale.setScalar(scale);
 const [x,y,z,w,h]=item.photo;
 return {key:item.key,title:item.title,photo:[(x*.001-center.x)*scale,(center.y-y*.001)*scale,w*.001*scale,h*.001*scale],size:[size.x*scale,size.y*scale]}
};
window.snap=(back,yaw)=>{
 group.rotation.y=yaw;
 for(const mesh of group.children)mesh.visible=mesh.userData.back===back;
 gpu.render(scene,camera);return gpu.domElement.toDataURL().split(',')[1]
};
