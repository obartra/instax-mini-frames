// Additional index buffers only. Share the originals' exact positions,
// smoothed normals and band boundaries. Never touch downloadable geometry.
import {MeshoptSimplifier as opt} from 'meshoptimizer'
import * as T from 'three'
import fs from 'node:fs'
await opt.ready
fs.mkdirSync('dist/motion',{recursive:true})
for(let i=0;i<=15;i++){
 const name=i?String(i).padStart(2,'0'):'back'
 const b=fs.readFileSync('dist/'+name+'.bin'),n=b.readUInt32LE()
 const g=new T.BufferGeometry(),pos=Float32Array.from(new Int16Array(b.buffer,b.byteOffset+4,3*n),v=>v/100)
 g.setAttribute('position',new T.BufferAttribute(pos,3))
 const idx=new Uint16Array(b.buffer,b.byteOffset+4+6*n,(b.length-4-6*n)/2)
 g.setIndex(new T.BufferAttribute(idx,1));g.computeVertexNormals()
 const [out,err]=!i?[idx,0]:opt.simplifyWithAttributes(Uint32Array.from(idx),pos,3,g.attributes.normal.array,3,[.002,.002,.002],null,3*(i?5200:3900),.0015,[])
 console.log(name,out.length/3,err.toFixed(5))
 fs.writeFileSync('dist/motion/'+name+'.idx',Buffer.from(Uint16Array.from(out).buffer))
}
