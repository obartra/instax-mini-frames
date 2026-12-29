import assert from 'node:assert/strict'
import {Group,V} from '../public/island-engine.js'
import {cutters} from '../public/greco/water.mjs'

const room=new Group(),level=-2.535
const nearShip={value:new V()},farShip={value:new V()},t={value:0}
const sail=cutters(room,{uniforms:{nearShip,farShip,t}},level)
assert.equal(room.children.length,2)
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
  const crest=level+.038*Math.sin(.84*x-1.51*z-1.42*time)+.019*Math.sin(-1.65*x-2.1*z+1.94*time)
  assert.ok(Math.abs(y-crest)<1e-6)
  const bow=new V(1,0,0).applyQuaternion(boat.quaternion)
  if(previous[i]){
   const motion=boat.position.clone().sub(previous[i])
   assert.ok(motion.dot(bow)>.03,'Boat moving stern first')
   assert.ok(motion.length()<.05,'Discontinuous course')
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
