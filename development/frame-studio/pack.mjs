import fs from 'node:fs';
import {Document,NodeIO} from '@gltf-transform/core';
import {EXTMeshoptCompression} from '@gltf-transform/extensions';
import {MeshoptEncoder,MeshoptDecoder} from 'meshoptimizer';
await Promise.all([MeshoptEncoder.ready,MeshoptDecoder.ready]);
const io=new NodeIO().registerExtensions([EXTMeshoptCompression]).registerDependencies({'meshopt.encoder':MeshoptEncoder,'meshopt.decoder':MeshoptDecoder});
const data=JSON.parse(fs.readFileSync('data.json'));
function clip(poly,h,dir){
 let q=[];
 for(let i=0;i<poly.length;i++){
 let a=poly[i],b=poly[(i+1)%poly.length];
 if((a[6]-h)*dir>=0)q.push(a);
 if((a[6]-h)*(b[6]-h)<0)q.push(a.map((x,j)=>x+(b[j]-x)*(h-a[6])/(b[6]-a[6])));
 }
 return q;
}
for(let {key:k} of data.designs){
 if(process.argv.length>2&&!process.argv.slice(2).includes(k))continue;
 const meta=JSON.parse(fs.readFileSync('cache/'+k+'.scene')),b=fs.readFileSync('cache/'+k+'.bin');
 const doc=new Document(),scene=doc.createScene(),buf=doc.createBuffer(),mats=new Map();
 doc.createExtension(EXTMeshoptCompression).setRequired(true);
 const att=(arr,type)=>doc.createAccessor().setBuffer(buf).setType(type).setArray(arr);
 let offset=b.byteOffset,total=0;
 for(const part of meta.parts){
 const v=new Float32Array(b.buffer,offset,7*part.v);offset+=v.byteLength;
 const f=new Uint32Array(b.buffer,offset,3*part.f);offset+=f.byteLength;
 const mesh=doc.createMesh(part.name);scene.addChild(doc.createNode(part.name).setMesh(mesh));
 // Avoid slivers when triangles touch the flat Rococo ledge exactly.
 const ledge=k.startsWith('rococo-')&&part.name==='Front'&&part.levels.length===1;
 const cuts=[-Infinity,...(ledge?[Math.fround(.36)]:part.levels),Infinity];
 for(let s=0;s<part.roles.length;s++){
 const role=part.roles[s],lo=cuts[s],hi=cuts[s+1],p=[],n=[],ix=[],map=new Int32Array(part.v).fill(-1);
 function add(x){
 const l=Math.hypot(x[3],x[4],x[5])||1;
 for(let j=0;j<3;j++){p.push(x[j]/1000);n.push(x[j+3]/l)}
 return p.length/3-1
 }
 for(let i=0;i<f.length;i+=3){
 const a=v[f[i]*7+6],c=v[f[i+1]*7+6],d=v[f[i+2]*7+6],min=Math.min(a,c,d),max=Math.max(a,c,d);
 if(ledge){
  if(max<=lo||min>hi||(min===hi&&max>hi))continue;
 }else if(max<lo||min>=hi)continue;
 if(min>=lo&&(max<hi||(ledge&&max===hi))){
 for(let t=i;t<i+3;t++){const id=f[t];if(map[id]===-1)map[id]=add(v.subarray(id*7,id*7+7));ix.push(map[id])}
 }else{
 let poly=Array.from(f.subarray(i,i+3),id=>Array.from(v.subarray(id*7,id*7+7)));
 poly=clip(clip(poly,lo,1),hi,-1);
 if(poly.length<3)continue;
 const ids=poly.map(add);
 for(let t=2;t<ids.length;t++)ix.push(ids[0],ids[t-1],ids[t]);
 }
 }
 if(ledge&&!ix.length)continue;
 if(!ix.length)throw Error(k+' '+part.name+' missing '+role);
 if(!mats.has(role)){
 const rgb=data.colors[role.replace(/^back:/,'')][0].slice(1).match(/../g).map(x=>(parseInt(x,16)/255)**2.2);
 mats.set(role,doc.createMaterial(role).setBaseColorFactor([...rgb,1]).setRoughnessFactor(.54).setMetallicFactor(0))
 }
 const prim=doc.createPrimitive().setMaterial(mats.get(role)).setAttribute('POSITION',att(new Float32Array(p),'VEC3')).setAttribute('NORMAL',att(new Float32Array(n),'VEC3')).setIndices(att(new Uint32Array(ix),'SCALAR'));
 mesh.addPrimitive(prim);total+=ix.length/3
 }
 }
 if(offset!==b.byteOffset+b.length)throw Error(k);
 const file='out/'+k+'.glb',bytes=await io.writeBinary(doc);
 const decoded=await io.readBinary(bytes);
 let count=0;
 for(const mesh of decoded.getRoot().listMeshes())for(const prim of mesh.listPrimitives()){
 const pos=prim.getAttribute('POSITION'),ix=prim.getIndices().getArray();
 if(!pos.getArray().every(Number.isFinite)||!prim.getAttribute('NORMAL').getArray().every(Number.isFinite)||ix.some(i=>i>=pos.getCount()))throw Error(k);
 count+=ix.length/3;
 }
 if(count!==total)throw Error(k);fs.writeFileSync(file,bytes);
 console.log(k,count,bytes.length)
}
