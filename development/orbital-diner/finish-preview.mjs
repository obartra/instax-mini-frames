// Run after contour extraction. Coordinates are stored as hundredths of a
// millimetre. Test cross products in that integer grid, without an epsilon.
// Only WebGL index buffers change, never the CAD files or the contour graph.
import fs from 'node:fs'
function clean(p,ix){
 let n=0
 for(let i=0;i<ix.length;i+=3){
  const a=ix[i]*3,b=ix[i+1]*3,c=ix[i+2]*3
  if(Math.max(a,b,c)>=p.length)throw Error('Invalid index')
  const x=p[b]-p[a],y=p[b+1]-p[a+1],z=p[b+2]-p[a+2]
  const u=p[c]-p[a],v=p[c+1]-p[a+1],w=p[c+2]-p[a+2]
  if(y*w===z*v&&z*u===x*w&&x*v===y*u)continue
  ix[n++]=ix[i];ix[n++]=ix[i+1];ix[n++]=ix[i+2]
 }
 if(!n||n%3)throw Error('Invalid preview')
 return n
}
const frames=JSON.parse(fs.readFileSync('dist/frames.json'))
for(const name of fs.readdirSync('dist').filter(f=>/^(?:\d\d|back|mold-\w+)\.bin$/.test(f))){
 const path='dist/'+name,raw=fs.readFileSync(path),size=raw.readUInt32LE()
 const offset=4+6*size
 const p=new Int16Array(raw.buffer,raw.byteOffset+4,size*3)
 const ix=new Uint16Array(raw.buffer,raw.byteOffset+offset,(raw.length-offset)/2)
 const count=clean(p,ix)
 fs.writeFileSync(path,raw.subarray(0,offset+count*2))
 if(name.startsWith('mold-'))continue
 if(name!=='back.bin')frames[Number(name.slice(0,2))-1].triangles=count/3
 const file='dist/motion/'+name.replace('.bin','.idx'),motion=fs.readFileSync(file)
 const low=new Uint16Array(motion.buffer,motion.byteOffset,motion.length/2)
 fs.writeFileSync(file,motion.subarray(0,clean(p,low)*2))
}
fs.writeFileSync('dist/frames.json',JSON.stringify(frames,null,1)+'\n')
