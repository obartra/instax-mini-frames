import fs from 'node:fs';
import draco3d from 'draco3dgltf';import {KHRDracoMeshCompression} from '@gltf-transform/extensions';import {NodeIO} from '@gltf-transform/core';
import {EXTMeshoptCompression,KHRMeshQuantization} from '@gltf-transform/extensions';
import {MeshoptDecoder} from 'meshoptimizer';
await MeshoptDecoder.ready;
const io=new NodeIO().registerExtensions([EXTMeshoptCompression,KHRMeshQuantization,KHRDracoMeshCompression]).registerDependencies({'draco3d.decoder':await draco3d.createDecoderModule(),'meshopt.decoder':MeshoptDecoder});
import * as T from 'three';
import assert from 'node:assert/strict';
import {shadePlanes} from './planes.mjs';
const root=process.argv[2];
let files=0,faces=0,planes=0,pedimentArea=0;
for(const sub of ['','small/']){
 const dir=root+'/'+sub;
 const models=fs.readdirSync(dir).filter(f=>f.endsWith('.glb'));
 assert.equal(models.length,sub?8:57);
 for(const file of models){
  const doc=await io.read(dir+file);
  files++;
  for(const mesh of doc.getRoot().listMeshes())for(const p of mesh.listPrimitives()){
   const g=new T.BufferGeometry();
   for(const attr of ['POSITION','NORMAL'])g.setAttribute(attr.toLowerCase(),new T.BufferAttribute(p.getAttribute(attr).getArray(),3));
   const ids=p.getIndices().getArray();
   g.setIndex(new T.BufferAttribute(ids.slice(),1));
   const before=g.attributes.position;
   shadePlanes(g,file);
   const {position,normal}=g.attributes;
   const tri=new T.Triangle(),corners=[tri.a,tri.b,tri.c],face=new T.Vector3();
   assert.equal(ids.length,g.index.count);
   for(let i=0;i<ids.length;i+=3){
    faces++;
    for(let j=0;j<3;j++){
     const k=g.index.array[i+j];
     const v=corners[j].fromBufferAttribute(position,k);
     if(v.x!==before.getX(ids[i+j])||v.y!==before.getY(ids[i+j])||v.z!==before.getZ(ids[i+j]))throw Error(file+' moved vertex');
    }
    if(tri.getArea()<2e-11)continue;
    tri.getNormal(face);
    // The sloping Ionic roof has two broad extruded faces, neither axis-aligned.
    if(file==='greco-roman-G05.glb'&&mesh.getName()==='Front'&&Math.abs(face.z)<.01&&face.y>.92&&face.y<.94&&
       Math.abs(face.x)>.36&&tri.getArea()>2e-6&&tri.a.y>.035){
     for(let j=0;j<3;j++){
      const v=new T.Vector3().fromBufferAttribute(normal,g.index.array[i+j]);
      assert(v.dot(face)>.998,'Ionic Pediment roof normal')
     }
     pedimentArea+=tri.getArea()
    }
    for(let a=0;a<3;a++){
     const n=face.getComponent(a);
     if(Math.abs(n)<.9994)continue;
     const h=corners.map(v=>v.getComponent(a));
     if(Math.max(...h)-Math.min(...h)>.0000199)continue;
     planes++;
     for(let j=0;j<3;j++)if(normal.getComponent(g.index.array[i+j],a)*Math.sign(n)<.99998)throw Error(file+' plane shading')
    }
   }
  }
 }
}
assert(pedimentArea>.00012,'Missing sloped roof coverage');
console.log({files,faces,planes,pedimentArea});
