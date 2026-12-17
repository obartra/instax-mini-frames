import fs from 'node:fs';
import draco3d from 'draco3dgltf';import {KHRDracoMeshCompression} from '@gltf-transform/extensions';import {NodeIO} from '@gltf-transform/core';
import {EXTMeshoptCompression,KHRMeshQuantization} from '@gltf-transform/extensions';
import {MeshoptDecoder} from 'meshoptimizer';
await MeshoptDecoder.ready;
const io=new NodeIO().registerExtensions([EXTMeshoptCompression,KHRMeshQuantization,KHRDracoMeshCompression]).registerDependencies({'draco3d.decoder':await draco3d.createDecoderModule(),'meshopt.decoder':MeshoptDecoder});
for(let {key} of JSON.parse(fs.readFileSync('data.json')).designs){
 if(!key.startsWith('rococo'))continue;for(const dir of ['mobile']){
 const doc=await io.read(dir+'/'+key+'.glb');
 let fd=fs.openSync('cache/'+key+'.'+dir,'w'),count=0;
 for(const node of doc.getRoot().listNodes()){
 const s=node.getScale(),t=node.getTranslation();
 if(node.getRotation()[3]!==1)throw Error(key);
 for(const prim of node.getMesh().listPrimitives()){
 const pos=prim.getAttribute('POSITION'),ix=prim.getIndices().getArray();
 const a=new Float32Array(ix.length*3);let pt=[];
 for(let j=0;j<ix.length;j++){
 pos.getElement(ix[j],pt);
 for(let i=0;i<3;i++)a[j*3+i]=(pt[i]*s[i]+t[i])*1000;
 }
 fs.writeSync(fd,a);count+=ix.length/3;
 }}
 fs.closeSync(fd)
 }
 console.log(key)
}
