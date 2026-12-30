import fs from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
const bundle=fs.readFileSync('dist/study/atelier.js','utf8').split('\n').slice(1).join('\n').split('export{pm as castSteps')[0]
const T=vm.runInNewContext(bundle.replaceAll('import.meta.url',JSON.stringify(import.meta.url))+';({Scene:Ai,Group:rt,Vector3:N,Quaternion:Ft,Euler:En,MathUtils:dt})',{URL,URLSearchParams,console,performance})
const source=fs.readFileSync('dist/study/counter.js','utf8')
const start=source.indexOf('function y(g,m,b){let A=matchMedia')
const code=source.slice(start,source.indexOf('return p}function U1()',start))
for(const reduced of [false,true]){
 let now=0,refresh=0;const loads=[]
 const scans=[[],[],[],[]],models=new Map([[0,new T.Group()]])
 const scene=new T.Scene(),bases=[new T.Group()]
 const ctx={t:scans.map((_,i)=>({title:String(i)})),performance:{now:()=>now},matchMedia:()=>({matches:reduced}),
  bt:T.Group,z:T.Vector3,wt:T.Quaternion,Fn:T.Euler,qe:T.MathUtils,
  n:{models,scan:(id,amount)=>{scans[id].push(amount)}},
  s:id=>new Promise(r=>loads[id]=r),U1:()=>({show(){},dispose(){}}),Sc(){},
  e:{scene,bases,refresh(){refresh++},takeOrbit:()=>[...ctx.t].map(()=>({position:new T.Vector3(),rotation:new T.Quaternion(),scale:1})),returnOrbit(){}}}
 const grid=vm.runInNewContext(code+';y',ctx)
 const draw=grid({clientWidth:390,clientHeight:844,remove(){}},()=>({setAttribute(){},matches:()=>false,style:{}}),0)
 draw(1,0,0,1,0,true)
 // Simultaneous arrivals with a long decode stall before the next paint.
 for(let id of [1,2,3]){models.set(id,new T.Group());loads[id]()}
 await Promise.resolve()
 now=930;draw(1,0,0,1,0,true)
 assert.equal(models.get(1).visible,reduced)
 const first=[]
 for(;now<2100;now+=16){
  draw(1,0,0,1,0,true)
  for(let i=1;i<4;i++)if(models.get(i).visible)first[i]??=now
 }
 for(let track of scans.slice(1)){
  assert.equal(track.at(-1),1)
  assert.equal(track.some(v=>v>0&&v<1),!reduced)
  assert(track.every((v,i)=>!i||v>=track[i-1]&&v-track[i-1]<.065))
 }
 if(!reduced)assert(first[2]>first[1]&&first[3]>first[2]&&refresh>0)
 draw(0,0,0,0,0,false)
 assert(!scene.children.length)
 console.log(reduced?'Reduced motion':'Teleport',first.slice(1),'first visible times, cleanup passed')
}
