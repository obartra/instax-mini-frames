// Index the original positions and smooth normals rather than re-shading a coarse mesh.
import {MeshoptSimplifier as opt} from 'meshoptimizer'
import * as T from 'three'
import fs from 'node:fs'
await opt.ready
const list=[]
for(let i=1;i<=15;i++){
 const b=fs.readFileSync('dist/'+String(i).padStart(2,'0')+'.bin'),n=b.readUInt32LE()
 const p=new Int16Array(b.buffer,b.byteOffset+4,n*3)
 const idx=new Uint16Array(b.buffer,b.byteOffset+4+n*6,(b.length-4-n*6)/2)
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(new T.BufferAttribute(idx,1));g.computeVertexNormals()
 const [out]=opt.simplifyWithAttributes(idx,g.attributes.position.array,3,g.attributes.normal.array,3,[.22,.22,.22],null,10500*3,.025,['Permissive'])
 console.log(i,out.length/3)
 list.push(Buffer.from(new Uint32Array([out.length]).buffer),Buffer.from(out.buffer,out.byteOffset,out.byteLength))
}
fs.writeFileSync('dist/outer.bin',Buffer.concat(list))
