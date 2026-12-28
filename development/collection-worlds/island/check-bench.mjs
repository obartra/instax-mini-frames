import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
import * as T from '../dist/island-engine.js?v=222'
import {hang} from '../dist/kumiko.js'
import {tools,lessons} from '../dist/cedar-bench.js'
import {standardSteps} from '../dist/study/workshop.mjs'
const read=f=>readFileSync('dist/'+f)
globalThis.Image=class {async decode(){this.naturalWidth=54;this.naturalHeight=86}}
globalThis.requestAnimationFrame=f=>f()
globalThis.fetch=async path=>new Response(read(path))
const frames=await hang(new T.Group(),()=>{})
const station=new T.Group(),pose=tools(station),fixture=station.children.at(-1)
const tip=station.getObjectByName('adhesive-applicator')
const head=station.getObjectByName('printhead')
const src=read('island.js').toString()
const {nextBay}=vm.runInNewContext(src.slice(src.indexOf('const wrapRoom='),src.indexOf('function faceRoom('))+';({nextBay})')
for(const sign of [1,-1]){
 let heading=0
 for(let i=0;i<12;i++){
  heading=nextBay(heading,sign)
  assert.notEqual((heading%4+4)%4,3)
 }
 assert.equal(heading,sign*16)
}
const counter=read('study/counter.js').toString()
assert(!counter.includes('station-preview'))
assert(!read('study/view.js').toString().includes('station-preview'))
for(const name of ['study/atelier.js','study/counter.js','cedar-bench.js']){
 const s=read(name).toString()
 for(const token of ['workshop.mjs','toolhead','drive','applicator'])assert(s.includes(token),name+token)
}
function supported(g,x,y,z){
 const v=g.attributes.position,idx=g.index.array
 for(let i=0;i<idx.length;i+=3){
  const a=idx[i],b=idx[i+1],c=idx[i+2]
  const u=v.getX(a),w=v.getY(a),r=v.getX(b)-u,s=v.getY(b)-w,l=v.getX(c)-u,m=v.getY(c)-w
  const d=r*m-l*s
  if(Math.abs(d)<1e-12)continue
  const p=((x-u)*m-(y-w)*l)/d,q=((y-w)*r-(x-u)*s)/d
  if(Math.min(p,q,1-p-q)>=-1e-6&&Math.abs(z-v.getZ(a)*(1-p-q)-v.getZ(b)*p-v.getZ(c)*q)<.000001)return true
 }
 return false
}
for(const [index,frame] of frames.entries()){
 const kit=new T.Group(),magnets=new T.Group()
 station.add(kit)
 const env={kit,magnets,frames,index,Group:T.Group,poseKit:pose,printer:null}
 vm.runInNewContext(src.slice(src.indexOf('function prepareKit('),src.indexOf('function workshop('))+';prepareKit()',env)
 const [front,back,photo]=kit.children
 const portrait=photo.geometry.parameters.width<.05
 assert.equal(front.children.length,2)
 for(let i=0;i<4;i++){
  pose(kit,4,.22+.78*(.06+.085*(i+.31))/.43)
  const bead=fixture.children[i]
  assert(tip.visible&&bead.visible)
  assert(Math.abs(tip.position.x-bead.position.x-12*bead.scale.x)<1e-6)
  assert(Math.abs(tip.position.z-bead.position.z-.78)<1e-6)
  for(let n=0;n<=24;n++){
   const {x,y,z}=bead.position
   const [a,b]=portrait?[-y,x+n*.5]:[x+n*.5,y]
   assert(supported(back.geometry,a/1000,b/1000,z/1000),'K'+(index+1)+' unsupported glue '+[a,b,z])
   assert(supported(front.children[0].geometry,a/1000,b/1000,0),'No mating face')
  }
 }
 for(const step of [1,2,5,4,5,6,3,0,1]){
  for(const p of [0,.21,.5,.81,1]){
   pose(kit,step,p)
   assert(front.children.every(child=>child.position.z===0&&child.scale.z===1))
   if(step===5)assert(front.visible&&back.visible&&(p===1?front.position.z===0:front.position.z>0))
   if((step===1||step===2)&&p<1){
    const nozzle=station.worldToLocal(head.getWorldPosition(new T.V()))
    const material=step===2?back.material:front.children[0].material
    assert(Math.abs(nozzle.y+2.92-material.clippingPlanes[0].constant)<1e-6,'Nozzle misses cut')
   }
   assert.equal(photo.visible,step===6)
   if(photo.visible){
    const axis=portrait?'y':'x'
    const center=photo.position[axis]+photo.children[0].position[axis]
    assert(p===1?Math.abs(center)<1e-8:center<0)
    assert(center+.043<.04334)
   }
  }
 }
 station.remove(kit)
}
assert.equal(lessons[4][1],standardSteps.glue[1])
console.log('8 kits, 800 paired contact samples, nozzle heights, reverse stepping and 8 room laps passed')
