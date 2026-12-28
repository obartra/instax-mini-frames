// Run from site root with the original 640x360, 24 fps take and a preview output path.
import {execFileSync} from 'node:child_process'
import {writeFileSync,mkdirSync,openSync,closeSync,writeSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {mkdtempSync,rmSync} from 'node:fs'
const [, ,input,output]=process.argv
const folder='dist/study/boiserie'
mkdirSync(folder,{recursive:true})
const ff=(...args)=>execFileSync('ffmpeg',['-loglevel','error','-y',...args],{maxBuffer:200e6})
const raw=ff('-i',input,'-an','-pix_fmt','rgb24','-f','rawvideo','-')
const size=640*360*3
if(raw.length!==192*size)throw Error('Unexpected take')
const frame=i=>raw.subarray(i*size,(i+1)*size)
const first=frame(0),last=frame(191)
const webp=(file,w,h,pixels)=>execFileSync('ffmpeg',['-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s',w+'x'+h,'-i','-','-lossless','1',folder+'/'+file+'.webp'],{input:pixels})
webp('base',640,360,first)
const tracks=[],atlases=[]
function add(name,x,y,w,h,start,duration,from,to,kind){
 const id=tracks.length,n=to-from+1,cols=w>200?6:8
 const atlas=Buffer.alloc(w*cols*h*Math.ceil(n/cols)*3)
 tracks.push({name,x,y,w,h,start,duration,n,cols})
 atlases.push(atlas)
 for(let j=0;j<n;j++){
  const t=j/(n-1),source=frame(kind==='wood'?64:from+j)
  for(let v=0;v<h;v++)for(let u=0;u<w;u++){
   const k=((y+v)*640+x+u)*3,b=((Math.floor(j/cols)*h+v)*w*cols+j%cols*w+u)*3
   const smooth=z=>{z=Math.min(1,Math.max(0,z));return z*z*(3-2*z)}
   const edge=Math.min(x?u:10,x+w<640?w-1-u:10,y?v:10,h-1-v)
   const delay=(v+.45*Math.abs(u-w/2))/(h+.225*w)
   const mix=kind==='wood'?smooth((1.1*t-delay)*10):smooth(j/3)
   const finish=kind==='wood'?0:smooth((j-n+7)/6)
   const base=kind==='gold'?frame(64):first
   for(let c=0;c<3;c++){
    const target=source[k+c]*(1-finish)+last[k+c]*finish
    atlas[b+c]=Math.round(first[k+c]+smooth(edge/3)*(base[k+c]*(1-mix)+target*mix-first[k+c]))
   }
  }
 }
 webp(id,w*cols,h*Math.ceil(n/cols),atlas)
}
for(const [x,side] of [[0,'Left'],[452,'Right']])add(side+' moulding',x,0,188,260,.2,1.35,0,32,'wood')
add('Left dado',0,257,188,63,1.36,.74,40,58)
add('Under window',197,257,246,63,1.72,1.12,53,80)
add('Right dado',452,257,188,63,1.36,.74,53,70)
for(const [x,side] of [[0,'Left'],[452,'Right']])add(side+' gilding',x,0,188,260,2.24,2.12,65,112,'gold')
writeFileSync(folder+'/tracks.json',JSON.stringify(tracks))
const tmp=mkdtempSync(tmpdir()+'/boiserie-'),file=tmp+'/frames',fd=openSync(file,'w')
for(let f=0;f<144;f++){
 const dest=Buffer.from(first)
 tracks.forEach(({x,y,w,h,start,duration,n,cols},id)=>{
  if(f/24<start)return
  const j=Math.round(Math.min(1,(f/24-start)/duration)*(n-1))
  for(let v=0;v<h;v++){
   const b=((Math.floor(j/cols)*h+v)*w*cols+j%cols*w)*3
   atlases[id].copy(dest,((v+y)*640+x)*3,b,b+w*3)
  }
 })
 writeSync(fd,dest)
}
closeSync(fd)
ff('-f','rawvideo','-pix_fmt','rgb24','-s','640x360','-r','24','-i',file,'-an','-c:v','libx264','-pix_fmt','yuv420p','-crf','15','-movflags','+faststart',output)
rmSync(tmp,{recursive:true})
