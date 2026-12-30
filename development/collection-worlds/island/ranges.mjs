// Bake six receding ridges and the mist between them into a single
// periodic depth field. Run from the checkout root with Node and ImageMagick.
import {execFileSync} from 'node:child_process'
const W=4096,H=144,out=Buffer.alloc(W*H),tau=Math.PI*2
const sat=x=>Math.min(1,Math.max(0,x)),ease=x=>sat(x)**2*(3-2*sat(x))
function hash(x){
 let n=Math.imul(x^0x7af013,0x45d9f3b)
 n=Math.imul(n^(n>>>16),0x45d9f3b)
 return ((n^(n>>>16))>>>0)/4294967296
}
function band(u,n,k){
 const x=u*n,a=Math.floor(x)
 const pick=j=>hash(((j%n+n)%n)+k*12289)
 return pick(a)+(pick(a+1)-pick(a))*ease(x-a)
}
function ridge(u,k){
 let h=0
 for(let f=0;f<8;f++)h+=(band(u,(13+k*4)*2**f,k*11+f)-.5)*.57**f
 return h
}
for(let x=0;x<W;x++){
 const u=(x+.5)/W
 for(let k=0;k<6;k++){
  const peak=[.165,.137,.108,.073,.043,.018][k]
  const forest=(k>=3?(.002+hash(x+k*W)*.006):.001*hash(x))
  const top=peak*(1+.79*ridge(u,k)+.18*Math.cos(tau*4*u+k*1.8)) + forest
  const toe=peak*.36*(.5+band(u,22,44+k))
  for(let j=0;j<H;j++){
   const h=(j+.5)/H*.29
   if(h>=top)break
   const mist=.23*Math.exp(-(((h-toe)/(.006+peak*.093))**2))*(.2+.8*band(u,43,k+100))
   const fold=band(u+.09*h,112,k+77)*.062+band(u-.12*h,293,k+43)*.048
   const fog=ease(1-h/top)
   const light=.76-k*.135+mist+fog*.105+fold-.062+(hash(j*W+x)-.5)*(.012+.006*k)
   out[(H-1-j)*W+x]=Math.round(255*Math.max(.024,Math.min(.924,light)))
  }
 }
}
for(let i=0;i<out.length;i++)if(out[i]===0)out[i]=255
execFileSync('convert',['-size',W+'x'+H,'-depth','8','gray:-','-quality','87','dist/garden/ranges.webp'],{input:out})
