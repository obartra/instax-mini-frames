// Repack the tour mesh at build time instead of shipping the full workshop
// viewer, GLTF parser and Draco decoder for a single object.
import {writeFileSync} from 'node:fs';
import {NodeIO} from '@gltf-transform/core';
import {KHRDracoMeshCompression} from '@gltf-transform/extensions';
import draco from 'draco3dgltf';
import {MeshoptEncoder as encoder} from 'meshoptimizer';
import {BufferGeometry,BufferAttribute} from 'three';
import {shadePlanes} from './planes.mjs';
const root=process.argv[2];
const io=new NodeIO().registerExtensions([KHRDracoMeshCompression]).registerDependencies({'draco3d.decoder':await draco.createDecoderModule()});
const doc=await io.read(root+'/gallery/space-age-R08.glb');
await encoder.ready;
const chunks=[],names=['Warm ivory','Tangerine','back:Charcoal'];
for(const mesh of doc.getRoot().listMeshes())for(const primitive of mesh.listPrimitives()){
 const slot=names.indexOf(primitive.getMaterial().getName());
 if(slot<0)throw Error('Unknown finish');
 const g=new BufferGeometry();
 for(const name of ['position','normal'])g.setAttribute(name,new BufferAttribute(primitive.getAttribute(name.toUpperCase()).getArray(),3));
 g.setIndex(new BufferAttribute(primitive.getIndices().getArray(),1));
 shadePlanes(g,'space-age-R08');
 const index=Uint32Array.from(g.index.array);
 const [order,count]=encoder.reorderMesh(index,true,true);
 const vertices=new Uint8Array(count*8),data=new DataView(vertices.buffer);
 for(let i=0;i<order.length;i++){
  if(order[i]>=count)continue;
  const at=order[i]*8;
  for(let axis=0;axis<3;axis++){
   const q=Math.round(g.attributes.position.array[i*3+axis]*400000);
   if(Math.abs(q)>32767)throw Error('Frame exceeds quantization bounds');
   data.setInt16(at+axis*2,q,true)
  }
  const n=g.attributes.normal;
  const x=n.getX(i),y=n.getY(i),z=n.getZ(i),d=Math.abs(x)+Math.abs(y)+Math.abs(z)||1;
  data.setInt8(at+6,Math.round(127*(z>=0?x/d:Math.sign(x||1)*(1-Math.abs(y/d)))));
  data.setInt8(at+7,Math.round(127*(z>=0?y/d:Math.sign(y||1)*(1-Math.abs(x/d)))));
 }
 const v=encoder.encodeVertexBuffer(vertices,count,8);
 const ix=encoder.encodeIndexBuffer(new Uint8Array(index.buffer),index.length,4);
 chunks.push(new Uint8Array(new Uint32Array([slot,count,index.length,v.length,ix.length]).buffer),v,ix)
}
writeFileSync(root+'/apollo.bin',Buffer.concat(chunks));
