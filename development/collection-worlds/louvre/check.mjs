import fs from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
const raw=fs.readFileSync('louvre/view.html','utf8')
const path=vm.runInNewContext(raw.match(/function path\(f\)[\s\S]*?\n}/)[0]+';path',{Math})
const {groups,textures,uv}=vm.runInNewContext(fs.readFileSync('louvre/world.js','utf8')+';palace()')
let last,peakRoll=0,pass=0
for(let n=0;n<=1440;n++){
 let [p,q,r,l]=path(n/1440)
 let d=q.map((v,i)=>v-p[i])
 assert([...p,...q,r,l].every(Number.isFinite))
 if(last){
  assert(Math.hypot(...p.map((v,i)=>v-last.p[i]))<1)
  assert(Math.hypot(...d.map((v,i)=>v-last.d[i]))<.025)
 }
 if(p[2]>=106.8&&p[2]<=107.8){assert(Math.abs(p[0])<1.46&&p[1]>20&&p[1]<23.9);pass++}
 if(p[2]>107.7)assert(Math.abs(p[0])<6.1&&p[2]<119.55)
 if(p[1]<21)assert(Math.max(Math.abs(p[0]),Math.abs(p[2]))>17.5*(21-p[1])/20.7+.3)
 peakRoll=Math.max(peakRoll,Math.abs(r));last={p,d}
}
assert(pass>0&&peakRoll>.38&&last.d[0]>.99&&Math.abs(last.d[2])<.001)
for(let [n,g] of Object.entries(groups))for(let [k,v] of Object.entries(g)){
 assert(v.length%9===0&&v.every(Number.isFinite))
 if(textures[k])assert(uv[n][k].length===v.length*2/3&&uv[n][k].every(v=>v>=0&&v<=1))
}
let html=fs.readFileSync('dist/louvre.html','utf8')
assert(!html.match(/\/\*[A-Z]+\*\//g)?.some(k=>raw.includes(k)))
for(let [,url] of html.matchAll(/'\.\/(study\/[^']+?\.(?:png|jpg))'/g))assert(fs.existsSync('dist/'+url))
console.log('1441 camera samples, window clearance, texture coordinates and asset references passed')

// Measure the four window returns independently of the camera path.
const frame=groups['Salon · proposed bay'].frame
const depths=frame.slice(0,4*18).filter((_,i)=>i%3===2)
assert(Math.abs(Math.max(...depths)-Math.min(...depths)-.70)<1e-6)
function atDepth(z){
 let lo=0,hi=1
 for(let i=0;i<32;i++){
  const t=(lo+hi)/2
  if(path(t)[0][2]<z)lo=t
  else hi=t
 }
 return hi*9.2
}
const duration=atDepth(107.7)-atDepth(107)
assert(duration>0&&duration<.075)
console.log('Window crossing',Math.round(duration*1000),'ms',(.7/duration).toFixed(2),'m/s')

// No roof plane can intersect the salon ceiling or project the dormer
// window onto the inclined slate beside it.
const east=Object.keys(groups).find(name=>name.startsWith('Sully ·'))
const roof=groups[east].slate
for(let i=0;i<roof.length;i+=3)assert(roof[i+1]>24.5)
const front=groups[east].facade
let slope=0
for(let i=0;i<front.length;i+=9){
 const tri=front.slice(i,i+9)
 if(tri[1]<25.47||Math.abs(tri[0])>10||Math.abs(tri[2]-tri[8])<.1)continue
 const coords=uv[east].facade.slice(i*2/3,i*2/3+6)
 for(let j=0;j<6;j+=2){
  const u=coords[j]*840,v=(1-coords[j+1])*450
  assert(u>55&&u<73&&v>83&&v<110,'Roof must use the slate-only sample')
 }
 slope++
}
assert(slope===64)
