// Radial optical depth and color of a ring of ice and mineral dust.
// 2048 samples across the annulus. Mip filtering integrates narrow gaps at a distance.
import {execFileSync} from 'node:child_process'
const n=2048, rgb=Buffer.alloc(n*3)
let seed=1967
function random(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
const clamp=x=>Math.min(1,Math.max(0,x))
const smooth=x=>clamp(x)**2*(3-2*clamp(x))
const grains=Array.from({length:n+1},()=>random()-.5)
function noise(x){
 const i=Math.floor(x)
 return grains[i]+(grains[i+1]-grains[i])*smooth(x-i)
}
const gaps=[[.155,.008],[.214,.003],[.307,.014],[.39,.002],[.461,.004],[.616,.006],[.668,.027],[.758,.001],[.814,.008],[.902,.003]]
for(let i=0;i<n;i++){
 const x=i/n
 const belt=(a,b,r)=>smooth((x-a)/r)*smooth((b-x)/r)
 let density=.16*belt(0,.99,.13)+.22*belt(.086,.31,.07)+.49*belt(.29,.647,.023)+.34*belt(.69,.885,.025)+.36*belt(.918,.942,.008)
 density*=1+.4*noise(i/53)+.49*noise(i/9)+.7*noise(i/2)+.5*noise(i)
 for(const [c,w] of gaps)density*=1-.94*belt(c-w,c+w,.002)
 rgb.set([clamp(density),clamp(.48+.5*noise(i/151)+.25*noise(i/19)),clamp(.58+.4*noise(i/35)+.34*noise(i/4))].map(x=>Math.round(x*255)),i*3)
}
execFileSync('convert',['-size',n+'x1','-depth','8','rgb:-','PNG24:dist/study/rings.png'],{input:rgb})
