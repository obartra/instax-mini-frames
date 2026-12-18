// SPDX-License-Identifier: MIT
import fs from 'node:fs';
import {NodeIO} from '@gltf-transform/core';
import {KHRDracoMeshCompression} from '@gltf-transform/extensions';
import {prune,draco} from '@gltf-transform/functions';
import draco3d from 'draco3dgltf';
import {MeshoptSimplifier} from 'meshoptimizer';
import {BufferAttribute,BufferGeometry} from 'three';

await MeshoptSimplifier.ready;
const io=new NodeIO().registerExtensions([KHRDracoMeshCompression]).registerDependencies({
 'draco3d.decoder':await draco3d.createDecoderModule(),
 'draco3d.encoder':await draco3d.createEncoderModule()
});
const [file,temp]=process.argv.slice(2);
for(const mobile of [false,true]){
 const doc=await io.read('out/'+file),root=doc.getRoot(),buffer=root.listBuffers()[0];
 for(const node of root.listNodes())if(node.getName()!=='Back')node.dispose();
 const mesh=doc.createMesh('Front');
 root.listScenes()[0].addChild(doc.createNode('Front').setMesh(mesh));
 for(const [i,color] of ['Antique gold','Warm ivory'].entries()){
  const material=root.listMaterials().find(m=>m.getName()===color);
  if(!material)throw Error(file+' missing '+color);
  const pos=new Float32Array(fs.readFileSync(temp+'/'+i+'.pos').buffer);
  const idx=new Uint32Array(fs.readFileSync(temp+'/'+i+'.idx').buffer);
  const target=(mobile?[68000,16000]:[132000,32000])[i]*3;
  const [indices]=MeshoptSimplifier.simplify(idx,pos,3,Math.min(target,idx.length),.005,['LockBorder']);
  const geometry=new BufferGeometry();
  geometry.setAttribute('position',new BufferAttribute(pos,3));
  geometry.setIndex(new BufferAttribute(indices,1));
  geometry.computeVertexNormals();
  const attr=(array,type='VEC3')=>doc.createAccessor().setType(type).setBuffer(buffer).setArray(array);
  mesh.addPrimitive(doc.createPrimitive().setMaterial(material).setIndices(attr(indices,'SCALAR'))
   .setAttribute('POSITION',attr(pos)).setAttribute('NORMAL',attr(geometry.attributes.normal.array)));
 }
 await doc.transform(prune(),draco({quantizePosition:15,quantizationVolume:'scene'}));
 await io.write(process.env.DEST+(mobile?'/small/':'/')+file,doc);
}
