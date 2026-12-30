import assert from 'node:assert/strict'
import {Group,V} from '../public/island-engine.js'
import {cutters} from '../public/greco/water.mjs'

const room=new Group(),level=-2.535
const nearShip={value:new V()},farShip={value:new V()},t={value:0}
const sail=cutters(room,{uniforms:{nearShip,farShip,t}},level)
assert.equal(room.children.length,2)
const heights=room.children.map(boat=>{
 assert.equal(boat.children.length,3,'Keep each vessel to three material batches')
 const cloth=boat.children[2]
 assert.equal(cloth.material.uniforms.t,t)
 const {position,uv}=cloth.geometry.attributes
 let height=0
 for(let i=0;i<position.count;i++){
  height=Math.max(height,position.getY(i))
  if(uv.getY(i)===1)assert.ok(Math.abs(position.getZ(i)-.025)<1e-5,'Sail must meet yard')
 }
 return height
})
assert.ok(heights[0]>heights[1])
const previous=[]
for(let step=0;step<=5200;step++){
 const time=step/20
 sail(time)
 assert.equal(t.value,time)
 room.children.forEach((boat,i)=>{
  const {x,y,z}=boat.position,track=(i?farShip:nearShip).value
  assert.ok(Math.abs(Math.hypot(x,z)-(i?31:21))<1e-6)
  assert.equal(track.x,x)
  assert.equal(track.y,-z)
  let crest=level
  for(const [h,k,l,s,p] of [[.105,.56,.67,1.64,.35],[.058,1.39,.54,2.13,1.76],[.034,-.48,1.95,2.48,3.54],[.022,2.14,1.8,2.88,2.69]]){
   const u=Math.sin(k*x-l*z-s*time+p)
   crest+=.74*h*(u+.19*u*u)
  }
  assert.ok(Math.abs(y-crest)<.09)
  const bow=new V(1,0,0).applyQuaternion(boat.quaternion)
  if(previous[i]){
   const motion=boat.position.clone().sub(previous[i])
   assert.ok(motion.dot(bow)>.03,'Boat moving stern first')
   assert.ok(motion.length()<.064,'Discontinuous course')
  }
  previous[i]=boat.position.clone()
  if(step%100===0){
   const hull=boat.children[0].geometry.attributes.position
   const bounds=[]
   for(let j=0;j<hull.count;j++){
    const p=new V().fromBufferAttribute(hull,j).applyQuaternion(boat.quaternion)
    if(Math.abs(p.x)<.12)bounds.push(p.y+y)
   }
   assert.ok(Math.min(...bounds)<crest && Math.max(...bounds)>crest)
  }
 })
}
console.log('Both cutters straddle the swell, point forward and keep their wake coordinates through a complete crossing.')
