// Decode the full product meshes offline. Dimensions are in metres.
import {NodeIO} from '@gltf-transform/core';
import {KHRDracoMeshCompression} from '@gltf-transform/extensions';
import draco from 'draco3dgltf';
import {readFileSync,writeFileSync} from 'node:fs';
const [site,tmp]=process.argv.slice(2);
const io=new NodeIO().registerExtensions([KHRDracoMeshCompression]).registerDependencies({'draco3d.decoder':await draco.createDecoderModule()});
const list=JSON.parse(readFileSync(site+'/tour.html','utf8').match(/const frames=(.+);/)[1]).filter(f=>f.family==='space-age');
for(const item of list){
 const doc=await io.read(site+'/'+item.key+'.glb'),buffers=[];
 for(const mesh of doc.getRoot().listMeshes())for(const p of mesh.listPrimitives()){
  const name=p.getMaterial().getName();
  const index=Uint32Array.from(p.getIndices().getArray());
  const v=p.getAttribute('POSITION').getArray(),n=p.getAttribute('NORMAL').getArray();
  if(!item.colors[name])throw Error(name);
  buffers.push(Buffer.from(new Uint32Array([parseInt(item.colors[name].slice(1),16),+name.startsWith('back:'),v.length,index.length]).buffer));
  for(const a of [v,n,index])buffers.push(Buffer.from(a.buffer,a.byteOffset,a.byteLength))
 }
 writeFileSync(tmp+'/'+item.key+'.bin',Buffer.concat(buffers))
}
writeFileSync(tmp+'/list.json',JSON.stringify(list));
