import fs from 'node:fs';
import {NodeIO,Logger} from '@gltf-transform/core';
import {EXTMeshoptCompression,KHRMeshQuantization} from '@gltf-transform/extensions';
import draco3d from 'draco3dgltf';import {KHRDracoMeshCompression} from '@gltf-transform/extensions'; import {draco,meshopt,weld} from '@gltf-transform/functions';
import {MeshoptEncoder,MeshoptDecoder} from 'meshoptimizer';
await Promise.all([MeshoptEncoder.ready,MeshoptDecoder.ready]);
const io=new NodeIO().registerExtensions([EXTMeshoptCompression,KHRMeshQuantization,KHRDracoMeshCompression]).registerDependencies({'draco3d.decoder':await draco3d.createDecoderModule(),'draco3d.encoder':await draco3d.createEncoderModule(),'meshopt.encoder':MeshoptEncoder,'meshopt.decoder':MeshoptDecoder});
for(let {key} of JSON.parse(fs.readFileSync('data.json')).designs){
 if(process.argv.length>2&&!process.argv.slice(2).includes(key))continue;
 const p=key+'.glb',doc=await io.read('out/'+p);
 doc.setLogger(new Logger(Logger.Verbosity.ERROR));
 function stats(d){
 let f=0;const names=new Set();
 for(const mesh of d.getRoot().listMeshes())for(const prim of mesh.listPrimitives()){
 const pos=prim.getAttribute('POSITION'),ix=prim.getIndices().getArray();
 if(!pos.getArray().every(Number.isFinite)||!prim.getAttribute('NORMAL').getArray().every(Number.isFinite)||ix.some(i=>i>=pos.getCount()))throw Error(key);
 f+=ix.length/3;names.add(prim.getMaterial().getName());
 }
 return [f,[...names].sort().join('/')]
 }
 const [t,n]=stats(doc);
 doc.getRoot().listExtensionsUsed().forEach(e=>e.dispose());await doc.transform(draco({quantizePosition:16,quantizeNormal:8,quantizationVolume:'scene'}));
 const bytes=await io.writeBinary(doc),next=await io.readBinary(bytes),[t2,n2]=stats(next);
 if(n!==n2)throw Error(key+' '+t+' '+t2+' '+n+' '+n2);
 fs.writeFileSync('draco/'+p,bytes);console.log(key,t,fs.statSync('out/'+p).size,bytes.length)
}
