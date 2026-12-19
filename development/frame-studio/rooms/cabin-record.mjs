import * as T from 'three';
import {MeshoptDecoder} from 'meshoptimizer/meshopt_decoder.module.js';
const frameData=Promise.all([
 fetch('apollo.bin').then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer()}),
 new T.TextureLoader().loadAsync('holiday.webp').then(tex=>{tex.colorSpace=T.SRGBColorSpace;return tex}),
 MeshoptDecoder.ready
]);

// Offline recording only. Build apollo.bin with cabin-build.mjs in a staging
// directory containing holiday.webp and inject the tour's Apollo metadata.
// Call record(index) for 0..39, 40..42 for the separate layers and 43 for the open macro.
const V=T.Vector3,scene=new T.Scene(),frame=new T.Group();
scene.add(frame);
const camera=new T.OrthographicCamera(-.37,.37,.46,-.46,.1,10);
camera.position.z=3;
const gpu=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});
gpu.setSize(900,1120);
gpu.toneMapping=T.ACESFilmicToneMapping;
gpu.toneMappingExposure=1.03;
function metal(color,metalness,roughness){
 return new T.MeshPhysicalMaterial({color,metalness,roughness,clearcoat:.19,clearcoatRoughness:.36})
}
function put(g,m,x,y,z,parent){
 const mesh=new T.Mesh(g,m);mesh.position.set(x,y,z);parent.add(mesh)
}
function lamp(color,power,x,y,z){
 const l=new T.DirectionalLight(color,power);l.position.set(x,y,z);scene.add(l)
}
scene.add(new T.HemisphereLight(0xffeed6,0x74371b,.88));
lamp(0xffdec0,1.85,-3,4,2);
lamp(0xff8029,4,2,1,-2);
lamp(0xabcaff,.5,-2,1,2);
lamp(0xfff5e0,1.2,2,4,3);
// Interpolate the measured inner and outer feet of the printed bead every
// ten degrees. Reconstruct the curved highlight without the STL chord edges.
function bead(){
 const inner=[33.69,33.88,34,33.6,31.85,29.59,27.57,26.23,25.53,25.34,25.59,26.46,27.83,29.87,32.26,34.03,34.29,34.09,33.71];
 const outer=[42.6,42.54,42.52,42.24,40.87,38.98,36.89,35.3,34.36,34.27,34.97,36.32,38.44,40.91,43.03,44.18,44.39,44.3,44.19];
 const radius=(path,u)=>{
  const i=Math.floor(u),f=u-i;
  const at=k=>path[18-Math.abs(18-((i+k+36)%36))];
  const a=at(0),b=at(1),c=(b-at(-1))*.5,d=(at(2)-a)*.5;
  return a+f*(c+f*(3*(b-a)-2*c-d+f*(2*(a-b)+c+d)))
 };
 const n=288,m=40,v=[],indices=[];
 for(let i=0;i<n;i++){
  const a=i*2*Math.PI/n,l=radius(inner,36*i/n)-.31,r=radius(outer,36*i/n)+.31;
  for(let j=0;j<=m;j++){
   const t=j/m,b=Math.min(1,t/.32,(1-t)/.32);
   const d=l+(r-l)*t,z=14.72+2.42*Math.sqrt(b*(2-b));
   v.push(.001*d*Math.sin(a),.001*d*Math.cos(a),.001*z);
   if(j<m){
    const p=i*(m+1)+j,q=((i+1)%n)*(m+1)+j;
    indices.push(p,q,p+1,p+1,q,q+1)
   }
  }
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(indices);g.computeVertexNormals();
 return g
}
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
  put(slot===1?bead():g,metal(apollo.colors[colors[slot]],.03,.32),0,0,0,frame);frame.children.at(-1).userData.layer=slot===2?2:0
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

// The print mesh has duplicate vertices along tessellation boundaries.
// Weld coincident samples for shading only. Smooth the ivory shell
// while preserving the actual silhouette, aperture and separately made back.
function polish(){
 const nodes=new Map(),refs=[];
 for(const mesh of frame.children){
  if(mesh.userData.layer!==0||mesh.material.color.getHex()!==new T.Color(apollo.colors["Warm ivory"]).getHex())continue;
  const g=mesh.geometry,p=g.attributes.position,ids=g.index.array;
  const row=[];
  for(let i=0;i<p.count;i++){
   const x=new V().fromBufferAttribute(p,i);
   const key=x.toArray().map(a=>Math.round(a*50000)).join();
   if(!nodes.has(key))nodes.set(key,{x,n:new V(),adj:new Set()});
   row.push(nodes.get(key))
  }
  for(let i=0;i<ids.length;i+=3){
   const a=row[ids[i]],b=row[ids[i+1]],c=row[ids[i+2]];
   a.adj.add(b).add(c);b.adj.add(a).add(c);c.adj.add(a).add(b);
   const normal=b.x.clone().sub(a.x).cross(c.x.clone().sub(a.x));
   if(normal.lengthSq()<1e-22)continue;
   normal.normalize();
   a.n.add(normal);b.n.add(normal);c.n.add(normal)
  }
  refs.push([g,row])
 }
 for(const v of nodes.values())v.n.normalize();
 for(let k=0;k<5;k++){
  for(const v of nodes.values()){
   const sum=v.n.clone().multiplyScalar(2);
   for(const u of v.adj){
    const d=u.x.distanceTo(v.x);
    if(d<.003&&v.n.dot(u.n)>.35)sum.addScaledVector(u.n,1/(1+d*900))
   }
   v.next=sum.normalize()
  }
  for(const v of nodes.values())v.n=v.next
 }
 // A small bilateral filter keeps specular highlights continuous where
 // the tessellator switches between long and short triangles.
 const cells=new Map();
 const key=(x,y,z)=>x+256*y+65536*z;
 for(const v of nodes.values()){
  v.grid=v.x.toArray().map(x=>Math.floor(x/.002));
  const id=key(...v.grid);
  if(!cells.has(id))cells.set(id,[]);
  cells.get(id).push(v)
 }
 for(const v of nodes.values()){
  const [x,y,z]=v.grid,sum=new V();
  for(let i=x-1;i<=x+1;i++)for(let j=y-1;j<=y+1;j++)for(let k=z-1;k<=z+1;k++){
   for(const u of cells.get(key(i,j,k))||[]){
    const d=u.x.distanceToSquared(v.x);
    if(d>4e-6)continue;
    sum.addScaledVector(u.n,Math.exp(-d*700000)*Math.max(0,v.n.dot(u.n)))
   }
  }
  v.next=sum.normalize()
 }
 for(const v of nodes.values())v.n=v.next;
 for(const [g,row] of refs)row.forEach((v,i)=>v.n.toArray(g.attributes.normal.array,3*i))
}

mountFrame().then(()=>{
 polish();
 window.record=index=>{

  if(index===43)frame.rotation.set(0,0,0);
  else frame.rotation.set(-.065*Math.sin(Math.PI*index/24)*(index<24?1:0),index<24?-.54*(1-index/24):.36*(Math.min(index,39)-24)/15,0);
  for(const mesh of frame.children)mesh.visible=index===43?mesh.userData.layer===0:index<40||mesh.userData.layer===index-40;
  gpu.render(scene,camera);
  return gpu.domElement.toDataURL().split(',')[1]
 }
});
