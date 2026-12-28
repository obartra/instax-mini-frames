import fs from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'

// Run the deployed carousel paint function with its real slot assignment.
const source=fs.readFileSync('dist/study/counter.js','utf8')
const code=source.slice(source.indexOf('function Ae(ae,T){let B=I.models.get(T)'),source.indexOf('async function Le(ae){if((Y.state.count'))
assert(code.includes('function de(ae)'))
function setup(reduced=false){
 const rows=Array.from({length:15},(_,i)=>i),scans=rows.map(()=>[])
 const fe=rows.slice(1).reverse().map(offset=>({offset,k:3-offset,group:{
  children:[],scale:{multiplyScalar(){}},clear(){this.children=[]},add(mesh){this.children.push(mesh)}
 }}))
 const ctx={fe,Ne:0,Oe:null,O:-1,Re:null,we:null,Z:{matches:reduced},M:n=>(n+15)%15,os:0,
  E(x,a,b){let v=Math.min(1,Math.max(0,(x-a)/(b-a)));return v*v*(3-2*v)},
  ie:ms=>ms<340?1-ctx.E(ms,0,260):ctx.E(ms,400,600),xe:{begin(){},faceFront(){},visibility:()=>1,pose(slot,now,f){slot.inPortal=f<1}},
  I:{models:new Map(rows.map(i=>[i,{}])),show(){},disc:{rotation:{x:0,y:0,set(){}},scale:{setScalar(){}},children:[],position:{z:0}},
   scan(id,amount,plane,grid){scans[id].push([amount,!!grid])}}}
 vm.runInNewContext(code+';this.paint=de;this.reset=finishReturns;this.pending=()=>orbitReturns.size',ctx)
 ctx.paint(0)
 assert.equal(ctx.pending(),0)
 return {ctx,scans}
}
for(const by of [1,2,3]){
 const {ctx,scans}=setup()
 ctx.Re={start:0,by,duration:550}
 ctx.paint(510)
 ctx.Re=null;ctx.Ne=by
 ctx.paint(600)
 for(let i=0;i<by;i++)assert.deepEqual(scans[i].at(-1),[0,true])
 assert.deepEqual(scans[by].at(-1),[1,false])
 ctx.paint(1630)
 assert(scans[0].at(-1)[0]<.02)
 for(let t=1646;t<2400;t+=16)ctx.paint(t)
 assert.equal(ctx.pending(),0)
 for(let i=0;i<by;i++){
  assert(scans[i].some(([v,grid])=>grid&&v>.25&&v<.75))
  assert.deepEqual(scans[i].at(-1),[1,false])
 }
}
{
 const {ctx,scans}=setup()
 for(const ms of [345,380,400,416,430,480,555,599]){
  ctx.Ne=ms/600;ctx.paint(ms)
  assert.equal(scans[0].at(-1)[0]>0,ms>400)
  assert.equal(scans[1].at(-1)[0]>0,ms>400)
  assert(ctx.fe.at(-1).group.visible&&ctx.fe.at(-1).index===0)
 }
 const midway=scans[0].at(-1)[0]
 ctx.Ne=1;ctx.paint(600)
 assert(scans[0].at(-1)[0]>=midway)
 ctx.Ne=2;ctx.paint(625)
 assert(scans[0].at(-1)[0]>0)
 assert.deepEqual(scans[1].at(-1),[0,true])
 ctx.Ne=1;ctx.paint(660)
 assert.deepEqual(scans[1].at(-1),[1,false])
 ctx.reset();assert.equal(ctx.pending(),0)
 assert.deepEqual(scans[0].at(-1),[1,false])
}
{
 const {ctx,scans}=setup()
 ctx.we={elapsed:345};ctx.Ne=1;ctx.paint(345)
 assert.deepEqual(scans[0].at(-1),[0,true])
 for(let t=360;t<=600;t+=16){ctx.we.elapsed=t;ctx.paint(t);assert.equal(scans[0].at(-1)[0]>0,t>400);assert.equal(scans[1].at(-1)[0]>0,t>400)}
 ctx.we=null;ctx.paint(610)
 assert(scans[0].at(-1)[0]<.5&&scans[0].at(-1)[1])
 for(let t=626;t<=1100;t+=16)ctx.paint(t)
 assert.deepEqual(scans[0].at(-1),[1,false])
}
{
 const {ctx,scans}=setup(true)
 ctx.Ne=1;ctx.paint(1)
 assert.deepEqual(scans[0].at(-1),[1,false])
 assert.equal(ctx.pending(),0)
}
console.log('Lower ring teleport, multi-slot drops, stalls, reversal, grid exit and reduced motion passed')
