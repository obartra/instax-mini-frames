import fs from 'node:fs';
import {NodeIO,Logger} from '@gltf-transform/core';
import {EXTMeshoptCompression,KHRMeshQuantization} from '@gltf-transform/extensions';
import draco3d from 'draco3dgltf';import {KHRDracoMeshCompression} from '@gltf-transform/extensions'; import {draco,simplify,weld} from '@gltf-transform/functions';
import {MeshoptEncoder,MeshoptDecoder,MeshoptSimplifier} from 'meshoptimizer';
await Promise.all([MeshoptSimplifier.ready,MeshoptEncoder.ready,MeshoptDecoder.ready]);
const io=new NodeIO().registerExtensions([EXTMeshoptCompression,KHRMeshQuantization,KHRDracoMeshCompression]).registerDependencies({'draco3d.decoder':await draco3d.createDecoderModule(),'draco3d.encoder':await draco3d.createEncoderModule(),'meshopt.encoder':MeshoptEncoder,'meshopt.decoder':MeshoptDecoder});
// Collection-only meshes. Never overwrite the close-up viewer or kit files.
const root=process.argv[2];
fs.mkdirSync(root+'/gallery',{recursive:true});
for(const p of fs.readdirSync(root).filter(name=>name.endsWith('.glb'))){
 const key=p.slice(0,-4),doc=await io.read(root+'/'+p);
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
 doc.getRoot().listExtensionsUsed().forEach(e=>e.dispose());
 await doc.transform(weld());
 await doc.transform(simplify({simplifier:reliefReducer(doc,key),
  ratio:Math.min(1,(key.startsWith('rococo')?31000:18500)/t),
  error:.004,lockBorder:true}),draco({quantizePosition:15,quantizeNormal:8,quantizationVolume:'scene'}));
 const bytes=await io.writeBinary(doc),next=await io.readBinary(bytes),[t2,n2]=stats(next);
 if(n!==n2)throw Error(key+' '+t+' '+t2+' '+n+' '+n2);
 fs.writeFileSync(root+'/gallery/'+p,bytes);console.log(key,t,t2,fs.statSync(root+'/'+p).size,bytes.length)
}

// After welding, preserve shading on densely carved relief using the source
// normals. The first argument is a glTF-Transform Document.
function reliefReducer(doc, key) {
  if (!key.startsWith('rococo')) return MeshoptSimplifier;
  const normals = new Map();
  for (const mesh of doc.getRoot().listMeshes()) {
    for (const prim of mesh.listPrimitives()) {
      const positions = prim.getAttribute('POSITION').getArray();
      normals.set(positions, prim.getAttribute('NORMAL').getArray());
    }
  }
  return {
    simplify(indices, positions, stride, count, error, flags) {
      const n = normals.get(positions);
      if (!n) throw Error('Lost position-normal binding for ' + key);
      return MeshoptSimplifier.simplifyWithAttributes(
        indices, positions, stride, n, 3, [0.09, 0.09, 0.09], null,
        count, error * 1.2, flags,
      );
    }
  };
}
