// Build lightweight scene geometry separately from exact manufacturing files.
import {readFileSync as read,writeFileSync as write,mkdirSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {MeshoptSimplifier as opt} from 'meshoptimizer'
import {unzipSync,zipSync,strToU8} from 'three/addons/libs/fflate.module.js'
await opt.ready
const root=process.argv[2]||'../..',base=root+'/development/shared-backs/'
const frames=JSON.parse(read('dist/frames.json'))
mkdirSync('dist/kits',{recursive:true})
const back=read(base+'standard/Back.3mf')
const kit=read(root+'/website/casting/Gravity-Casting-Kit.zip')
const trays=unzipSync(kit)
const digest=b=>createHash('sha256').update(b).digest('hex')
function preview(data,id,limit=0){
 const raw=execFileSync('python3',['-c',`
import io,sys,struct
sys.path.insert(0,sys.argv[1])
from mesh_io import arrays
v,f=arrays(io.BytesIO(sys.stdin.buffer.read()))
sys.stdout.buffer.write(struct.pack('<I',v.size)+v.astype('<f4').tobytes()+f.astype('<u4').tobytes())
`,root+'/tools'],{input:data,maxBuffer:64000000})
 const count=raw.readUInt32LE(0)
 const vertices=new Float32Array(raw.buffer,raw.byteOffset+4,count)
 const indices=new Uint32Array(raw.buffer,raw.byteOffset+4+count*4,raw.length/4-1-count)
 if(!indices.length||!vertices.length||!vertices.every(v=>Math.abs(v)<327)||!indices.every(v=>v<count/3))throw Error(id)
 const idx=limit?opt.simplify(indices,vertices,3,limit*3,.01,['Permissive'])[0]:indices
 const [remap,n]=opt.compactMesh(idx)
 if(n>=65536)throw Error('Mesh too large '+id)
 const v=new Int16Array(3*n)
 remap.forEach((dest,src)=>{if(dest<n)for(let k=0;k<3;k++)v[3*dest+k]=Math.round(vertices[3*src+k]*100)})
 write('dist/'+id+'.bin',Buffer.concat([Buffer.from(new Uint32Array([n]).buffer),Buffer.from(v.buffer),Buffer.from(Uint16Array.from(idx).buffer)]))
 console.log(id,n,idx.length/3)
 return {sourceTriangles:indices.length/3,triangles:idx.length/3}
}
preview(back,'back')
for(const [key,name] of Object.entries({cavity:'Solid-Flat/01-Solid-Cavity-Aligned',lid:'Solid-Flat/02-Solid-Lid',solid:'Checks/S-Back-Solid-Aligned',overflow:'Checks/S-As-cast-Solid-Aligned',plate:'Fixtures/Plate-print-two',stop:'Fixtures/Stop-print-four',pin:'Fixtures/Locator-print-two'}))preview(trays[name+'.3mf'],'mold-'+key)
write('dist/cast.zip',kit)
for(const [i,f] of frames.entries()){
 const id=String(i+1).padStart(2,'0')
 const front=read(base+'space-age/R'+id+'-Front.3mf')
 Object.assign(f,preview(front,id,54000))
 const info=f.title+'\nPrint each file separately at 100%. Use the supplied orientation.\nFront: 0.18 mm first layer, then 0.08 mm with automatic supports.\nBack: 0.20 mm first layer, then 0.08 mm without supports.\nUse the four locating nubs and keep adhesive in the recessed channels.\n'
 const notes=f.palette.map((color,n)=>(n?'After layer '+f.after[n-1]:'Start')+' '+color).join('\n')
 write('dist/kits/'+f.key+'-kit.zip',zipSync({'Front.3mf':front,'Back.3mf':back,'MODEL-SHA256.txt':strToU8(digest(front)+'  Front.3mf\n'+digest(back)+'  Back.3mf\n'),'README.txt':strToU8(info),'FILAMENTS.txt':strToU8(notes)},{level:0,mtime:new Date(2026,0,1)}))
}
write('dist/frames.json',JSON.stringify(frames,null,1)+'\n')
