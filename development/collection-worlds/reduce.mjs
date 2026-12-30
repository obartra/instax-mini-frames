import {MeshoptSimplifier as opt} from 'meshoptimizer'
import fs from 'node:fs'
await opt.ready
for(let i=1;i<=15;i++){
 const file='dist/'+String(i).padStart(2,'0')+'.bin'
 const b=fs.readFileSync(file),n=b.readUInt32LE(),pos=new Int16Array(b.buffer,b.byteOffset+4,n*3)
 const idx=Uint32Array.from(new Uint16Array(b.buffer,b.byteOffset+4+n*6,(b.length-4-n*6)/2))
 const [out,err]=opt.simplify(idx,Float32Array.from(pos),3,7200*3,.003,['Permissive'])
 const [remap,count]=opt.compactMesh(out)
 const dst=new Int16Array(count*3)
 remap.forEach((v,k)=>{if(v<count)dst.set(pos.subarray(k*3,k*3+3),v*3)})
 console.log(file,n,count,out.length/3,err)
 fs.writeFileSync(file,Buffer.concat([Buffer.from(new Uint32Array([count]).buffer),Buffer.from(dst.buffer),Buffer.from(Uint16Array.from(out).buffer)]))
}
