import fs from 'node:fs';
import draco3d from 'draco3dgltf';import {KHRDracoMeshCompression} from '@gltf-transform/extensions';import {NodeIO} from '@gltf-transform/core';
import {EXTMeshoptCompression,KHRMeshQuantization} from '@gltf-transform/extensions';
import {MeshoptDecoder} from 'meshoptimizer';
await MeshoptDecoder.ready;
const io=new NodeIO().registerExtensions([EXTMeshoptCompression,KHRMeshQuantization,KHRDracoMeshCompression]).registerDependencies({'draco3d.decoder':await draco3d.createDecoderModule(),'meshopt.decoder':MeshoptDecoder});
import * as T from 'three';
import {setStage} from './scenery.mjs';
const grad={addColorStop(){}},ctx={createImageData:()=>({data:new Uint8Array(256*256*4)}),createRadialGradient:()=>grad,createLinearGradient:()=>grad,fillRect(){},putImageData(){}};
globalThis.document={createElement:()=>({getContext:()=>ctx})};
import {getBounds} from '@gltf-transform/functions';
const ids=['space-age','rococo','greco-roman','mediterranean-balconies','kumiko','brutalist'];
let worst=0,count=0;
for(const {key,family} of JSON.parse(fs.readFileSync('data.json')).designs){
 const doc=await io.read('out/'+key+'.glb');
 const {min,max}=getBounds(doc.getRoot().listScenes()[0]);
 const size=new T.Vector3(...max).sub(new T.Vector3(...min));
 for(const aspect of [.39,.475,.58,.74,1,1.15,1.55,2.12,3.8]){
 const chapter=ids.indexOf(family),scene=new T.Scene(),hero=new T.Group();
 scene.add(hero,new T.HemisphereLight(),new T.DirectionalLight(),new T.DirectionalLight(),new T.DirectionalLight());
 const stage=setStage(scene,hero,size,{chapter,rich:aspect>1},{clientWidth:aspect*500,clientHeight:500},{shadowMap:{}});
 scene.traverse(m=>{if(m.isMesh){m.geometry.computeBoundingSphere();if(!Number.isFinite(m.geometry.boundingSphere.radius))throw Error(key)}});
 let bound=0;
 for(let j=0;j<=16;j++){
 const u=Math.min(j/12,1);
 stage.camera.zoom=1;
 stage.pose(j<=12?0:(j%2-.5),j<=12?0:(j>14?.5:-.5),u);
 stage.camera.updateMatrixWorld();scene.updateMatrixWorld();
 for(let k=0;k<8;k++){
 const p=size.clone().multiply(new T.Vector3(k&1?.5:-.5,k&2?.5:-.5,k&4?.5:-.5)).applyMatrix4(hero.matrixWorld).project(stage.camera);
 bound=Math.max(bound,Math.abs(p.x),Math.abs(p.y));
 }
 count++
 }
 if(bound>1)console.log(key,aspect,bound);
 worst=Math.max(worst,bound);stage.clear()
 }
}
console.log('poses',count,'largest NDC',worst);
if(!(worst<=1))process.exitCode=1
