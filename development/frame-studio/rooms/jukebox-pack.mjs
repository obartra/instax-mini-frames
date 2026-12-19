// Miniatures only. Keep the printable files and inspection models untouched.
import {NodeIO,Logger} from '@gltf-transform/core';
import {KHRDracoMeshCompression} from '@gltf-transform/extensions';
import {weld,simplify} from '@gltf-transform/functions';
import {MeshoptSimplifier} from 'meshoptimizer';
import draco from 'draco3dgltf';
import fs from 'node:fs';
const dir=process.argv[2], chunks=[];
const io=new NodeIO().registerExtensions([KHRDracoMeshCompression]).registerDependencies({'draco3d.decoder':await draco.createDecoderModule()});
const frames=JSON.parse(fs.readFileSync(dir+'/tour.html','utf8').match(/const frames=(.+);/)[1]).filter(f=>f.family==='space-age');
await MeshoptSimplifier.ready;
for(const item of frames){
 const doc=await io.read(dir+'/'+item.key+'.glb');
 doc.setLogger(new Logger(Logger.Verbosity.ERROR));
 doc.getRoot().listExtensionsUsed().forEach(e=>e.dispose());
 const parts=()=>doc.getRoot().listMeshes().flatMap(m=>m.listPrimitives());
 const faces=parts().reduce((a,p)=>a+p.getIndices().getCount()/3,0);
 await doc.transform(weld(),simplify({simplifier:MeshoptSimplifier,ratio:Math.min(1,3100/faces),error:.012,lockBorder:false}));
 for(const p of parts()){
  const slot=item.groups.indexOf(p.getMaterial().getName());
  const pos=p.getAttribute('POSITION').getArray(),norm=p.getAttribute('NORMAL').getArray(),idx=p.getIndices().getArray();
  if(slot<0||pos.length/3>=65536||idx.length>=65536)throw Error(item.key);
  const id=Number(item.key.slice(-2))-1;
  const head=new Uint16Array([id,slot,pos.length/3,idx.length]);
  // Store X,Y,Z to 0.01 mm and octahedrally packed unit normals.
  const data=new Int16Array(pos.length/3*4);
  for(let i=0;i<pos.length;i+=3){
   const j=4*i/3;
   for(let k=0;k<3;k++)data[j+k]=Math.round(pos[i+k]*100000);
   const sum=Math.abs(norm[i])+Math.abs(norm[i+1])+Math.abs(norm[i+2])||1;
   const a=norm[i]/sum,b=norm[i+1]/sum;
   const pack=(x,y)=>127+Math.round(127*(norm[i+2]<0?(1-Math.abs(y))*(x<0?-1:1):x));
   data[j+3]=pack(a,b)|(pack(b,a)<<8)
  }
  for(const a of [head,data,Uint16Array.from(idx)])chunks.push(Buffer.from(a.buffer))
 }
}
fs.writeFileSync(dir+'/reel/miniatures.bin',Buffer.concat(chunks));
