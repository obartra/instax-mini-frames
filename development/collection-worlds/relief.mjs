// Orthographic depth and material maps for the contact sheet and WebGL fallback.
import fs from 'node:fs'
import {deflateSync,crc32} from 'node:zlib'
const u32=n=>{const b=Buffer.alloc(4);b.writeUInt32BE(n);return b}
const chunk=(id,b)=>{const body=Buffer.concat([Buffer.from(id),b]);return Buffer.concat([u32(b.length),body,u32(crc32(body))])}
const W=400,S=W/150
const frames=JSON.parse(fs.readFileSync('dist/frames.json'))
for(const [i,f] of frames.entries()){
 const id=String(i+1).padStart(2,'0'),data=fs.readFileSync('dist/'+id+'.bin'),n=data.readUInt32LE()
 const a=new Int16Array(data.buffer,data.byteOffset+4,n*3),ix=new Uint16Array(data.buffer,data.byteOffset+4+6*n,(data.length-4-6*n)/2)
 const min=[Infinity,Infinity],max=[-Infinity,-Infinity]
 for(let j=0;j<a.length;j++)if(j%3<2){let k=j%3;min[k]=Math.min(min[k],a[j]);max[k]=Math.max(max[k],a[j])}
 const center=min.map((v,k)=>(v+max[k])/200)
 const p=Array.from({length:n},(_,k)=>[W/2+S*(a[3*k]/100-center[0]),W/2-S*(a[3*k+1]/100-center[1]),a[3*k+2]/100])
 const z=new Float32Array(W*W).fill(-1000)
 for(let k=0;k<ix.length;k+=3){
  const [[a,b,c],[d,e,g],[h,j,l]]=[p[ix[k]],p[ix[k+1]],p[ix[k+2]]]
  const det=(d-a)*(j-b)-(h-a)*(e-b)
  if(!det)continue
  for(let y=Math.ceil(Math.min(b,e,j));y<=Math.max(b,e,j);y++)
  for(let x=Math.ceil(Math.min(a,d,h));x<=Math.max(a,d,h);x++){
   const u=((x-a)*(j-b)-(y-b)*(h-a))/det,v=((y-b)*(d-a)-(x-a)*(e-b))/det
   if(u>=-1e-6&&v>=-1e-6&&u+v<=1.000001)z[y*W+x]=Math.max(z[y*W+x],c+u*(g-c)+v*(l-c))
  }
 }
 const row=1+W*3,buf=Buffer.alloc(row*W),side=f.loading==='left'
 for(let k=0;k<z.length;k++){
  const x=k%W,y=Math.floor(k/W),off=row*y+3*x+1
  if(Math.abs((x-W/2)/S+center[0])<(side?31:23)&&Math.abs((y-W/2)/S-center[1])<(side?23:31)&&z[k]<f.photoZ-.01){buf[off]=255;continue}
  if(z[k]<-900)continue
  const dx=(z[k+1]-z[k-1])*S*.5,dy=(z[k+W]-z[k-W])*S*.5
  const light=(.45*dx+.59*dy+.76)/Math.hypot(1,dx,dy)
  buf[off]=1+f.levels.filter(t=>z[k]>=t).length
  buf[off+1]=Math.round(125+98*light)
  buf[off+2]=Math.round(126*Math.pow(Math.max(0,(.23*dx+.38*dy+.896)/Math.hypot(1,dx,dy)),22))
 }
 fs.writeFileSync('dist/relief/'+id+'.png',Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',Buffer.concat([u32(W),u32(W),Buffer.from([8,2,0,0,0])])),chunk('IDAT',deflateSync(buf)),chunk('IEND',Buffer.alloc(0))]))
 f.origin=center
}
fs.writeFileSync('origins.json',JSON.stringify(frames.map(f=>f.origin)))
