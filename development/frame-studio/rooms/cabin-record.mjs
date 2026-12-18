import * as T from 'three';
import {MeshoptDecoder} from 'meshoptimizer/meshopt_decoder.module.js';
const frameData=Promise.all([
 fetch('apollo.bin').then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer()}),
 new T.TextureLoader().loadAsync('holiday.webp').then(tex=>{tex.colorSpace=T.SRGBColorSpace;return tex}),
 MeshoptDecoder.ready
]);

// Offline recording only. Build apollo.bin with cabin-build.mjs in a staging
// directory containing holiday.webp and inject the tour's Apollo metadata.
// Call record(index) for 0..39 and 40..42 for the three separated layers.
const V=T.Vector3,scene=new T.Scene(),frame=new T.Group();
scene.add(frame);
const camera=new T.OrthographicCamera(-.37,.37,.46,-.46,.1,10);
camera.position.z=3;
const gpu=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});
gpu.setSize(900,1120);
gpu.toneMapping=T.ACESFilmicToneMapping;
gpu.toneMappingExposure=1.03;
function metal(color,metalness,roughness){
 return new T.MeshPhysicalMaterial({color,metalness,roughness,clearcoat:.35,clearcoatRoughness:.28})
}
function put(g,m,x,y,z,parent){
 const mesh=new T.Mesh(g,m);mesh.position.set(x,y,z);parent.add(mesh)
}
function lamp(color,power,x,y,z){
 const l=new T.DirectionalLight(color,power);l.position.set(x,y,z);scene.add(l)
}
scene.add(new T.HemisphereLight(0xffeed6,0x74371b,.88));
lamp(0xffdec0,2.1,-3,4,2);
lamp(0xff8029,6,2,1,-2);
lamp(0xabcaff,.5,-2,1,2);
lamp(0xfff5e0,1.2,2,4,3);
async function mountFrame(){
 const [buffer,photo]=await frameData;
 const center=new V(),bounds=new T.Box3();
 const colors=['Warm ivory','Tangerine','back:Charcoal'];
 const input=new DataView(buffer);
 for(let at=0;at<buffer.byteLength;){
  const [slot,count,length,vs,is]=[0,4,8,12,16].map(k=>input.getUint32(at+k,true));at+=20;
  const bytes=new Uint8Array(count*8),index=new Uint32Array(length);
  MeshoptDecoder.decodeVertexBuffer(bytes,count,8,new Uint8Array(buffer,at,vs));at+=vs;
  MeshoptDecoder.decodeIndexBuffer(new Uint8Array(index.buffer),length,4,new Uint8Array(buffer,at,is));at+=is;
  const data=new DataView(bytes.buffer),positions=new Float32Array(count*3),normals=new Float32Array(count*3);
  const n=new V();
  for(let i=0;i<count;i++){
   for(let j=0;j<3;j++)positions[3*i+j]=data.getInt16(i*8+2*j,true)/400000;
   const x=data.getInt8(i*8+6)/127,y=data.getInt8(i*8+7)/127;
   const z=1-Math.abs(x)-Math.abs(y);
   n.set(x,y,z);
   if(z<0)n.set(Math.sign(x||1)*(1-Math.abs(y)),Math.sign(y||1)*(1-Math.abs(x)),z);
   n.normalize().toArray(normals,i*3)
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.BufferAttribute(positions,3));g.setAttribute('normal',new T.BufferAttribute(normals,3));
  g.setIndex(new T.BufferAttribute(index,1));
  g.computeBoundingBox();bounds.union(g.boundingBox);
  put(g,metal(apollo.colors[colors[slot]],.03,.32),0,0,0,frame);frame.children.at(-1).userData.layer=slot===2?2:0
 }
 bounds.getCenter(center);
 for(const mesh of frame.children)mesh.position.sub(center);
 for(const [rect,picture] of [[apollo.sheet,false],[apollo.photo,true]]){
  const [x,y,z,w,h]=rect;
  const mat=new T.MeshBasicMaterial({color:picture?0xffffff:0xfffcf4});
  if(picture)mat.map=photo;
  put(new T.PlaneGeometry(w/1000,h/1000),mat,x/1000,y/1000,(z-.15)/1000,frame);
  const print=frame.children.at(-1);print.userData.layer=1;print.position.sub(center);print.castShadow=false
 }
 frame.scale.setScalar(.83/bounds.getSize(new V()).y)
}

mountFrame().then(()=>{
 window.record=index=>{
  const u=Math.min(index,39)/39;
  frame.rotation.set(-.055*Math.sin(u*Math.PI),-.68+1.07*u,0);
  for(const mesh of frame.children)mesh.visible=index<40||mesh.userData.layer===index-40;
  gpu.render(scene,camera);
  return gpu.domElement.toDataURL().split(',')[1]
 }
});
