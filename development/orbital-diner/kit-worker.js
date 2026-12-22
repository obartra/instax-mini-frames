import {unzipSync,zipSync,strToU8,strFromU8} from 'three/addons/libs/fflate.module.js'
// Only our bundled single-mesh, untransformed millimetre models are accepted.
function stl(bytes){
 const xml=strFromU8(unzipSync(bytes)['3D/3dmodel.model'])
 if(!xml.includes('unit="millimeter"')||xml.includes('transform=')||xml.split('<mesh>').length!==2)throw Error('Unexpected mesh')
 const count=(xml.match(/<triangle /g)||[]).length
 const v=new Float32Array(3*(xml.match(/<vertex /g)||[]).length)
 let i=0
 for(const [,x,y,z] of xml.matchAll(/<vertex x="([^"]+)" y="([^"]+)" z="([^"]+)"/g)){v[i++]=+x;v[i++]=+y;v[i++]=+z}
 if(!count||!i||i!==v.length||!v.every(Number.isFinite))throw Error('Invalid vertices')
 const out=new Uint8Array(84+50*count),d=new DataView(out.buffer)
 d.setUint32(80,count,true)
 let at=84
 for(const [,a,b,c] of xml.matchAll(/<triangle v1="(\d+)" v2="(\d+)" v3="(\d+)"/g)){
  const A=a*3,B=b*3,C=c*3
  if(Math.max(A,B,C)>=v.length)throw Error('Index')
  const x=v[B]-v[A],y=v[B+1]-v[A+1],z=v[B+2]-v[A+2],u=v[C]-v[A],w=v[C+1]-v[A+1],h=v[C+2]-v[A+2]
  const nx=y*h-z*w,ny=z*u-x*h,nz=x*w-y*u,L=Math.hypot(nx,ny,nz)||1
  for(const n of [nx/L,ny/L,nz/L,v[A],v[A+1],v[A+2],v[B],v[B+1],v[B+2],v[C],v[C+1],v[C+2]]){d.setFloat32(at,n,true);at+=4}
  at+=2
 }
 if(at!==out.length)throw Error('Triangle count')
 return out
}
self.onmessage=async({data:{jobs,index,format='3mf'}})=>{
 try{
  const files={'START-HERE.txt':strToU8(index)}
  function part(key,bytes){
   files[key+'.'+format]=format==='stl'?[stl(bytes),{level:3}]:bytes
  }
  for(const {key,notes} of jobs){
   const r=await fetch('kits/'+key+'-kit.zip')
   if(!r.ok)throw Error(key)
   const src=unzipSync(new Uint8Array(await r.arrayBuffer()))
   const dir=jobs.length===1?'':key+'/'
   if(!src['Front.3mf']||!src['Back.3mf'])throw Error(key)
   part(dir+'Front',src['Front.3mf'])
   if(!files['Back.'+format])part('Back',src['Back.3mf'])
   files[dir+'FILAMENTS.txt']=strToU8(notes)
   self.postMessage({key})
  }
  const bytes=zipSync(files,{level:0})
  self.postMessage({bytes},[bytes.buffer])
 }catch(e){self.postMessage({error:true})}
}
