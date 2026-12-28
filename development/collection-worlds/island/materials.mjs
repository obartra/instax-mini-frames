// Generate seamless reflectance maps offline. No canvas painting in the render loop.
import {execFileSync} from 'node:child_process'
const N=512
let seed=73
const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
function field(w,h=w){
 const a=Float32Array.from({length:w*h},()=>rand()-.5)
 return (x,y)=>{x*=w/N;y*=h/N
 const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,get=(p,q)=>a[((j+q)%h)*w+(i+p)%w]
 return (get(0,0)*(1-u)+get(1,0)*u)*(1-v)+(get(0,1)*(1-u)+get(1,1)*u)*v}
}
const layers=[3,7,16,40,88,162].map(n=>field(n))
const warp=field(260,4),weft=field(5,234)
for(const name of ['meadow','linen']){
 const data=new Float32Array(N*N*3)
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){
  const [a,b,c,d,e,f]=layers.map(fn=>fn(x,y)),grain=rand()-.5
  const v=a*17+b*29+c*37+d*28+e*38+f*32+grain*45
  const yarn=warp(x,y)*27+weft(x,y)*24+grain*20+6*Math.cos(y*Math.PI*.875)+4*Math.sin(x*Math.PI*.84)+7*b+5*c
  data.set(name==='meadow'?[105+v+32*c,126+v-10*a,61+.65*v-18*b]:[173+yarn,164+yarn,136+yarn],3*(x+y*N))
 }
 if(name==='meadow')for(let i=0;i<58000;i++){
  const x=rand()*N,y=rand()*N,len=1+rand()*7,dx=rand()-.4,v=rand()*84-35
  for(let j=0;j<len;j++){
   const k=3*((Math.floor(x+j*dx)%N+N)%N+N*((y+j|0)%N))
   for(let l=0;l<3;l++)data[k+l]+=v*(1-.45*j/len)
  }
 }
 execFileSync('ffmpeg',['-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','512x512','-i','-','-quality','83','dist/garden/'+name+'.webp'],{input:new Uint8ClampedArray(data)})
}
