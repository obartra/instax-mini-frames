import assert from 'node:assert/strict'
import vm from 'node:vm'
import {readFileSync} from 'node:fs'
import {Color,Group,V} from '../dist/island-engine.js?v=222'
import {paletteStore} from '../dist/study/materials.mjs'
import {rack} from '../dist/garden/reels.mjs'
const file=name=>readFileSync('dist/'+name,'utf8')
globalThis.fetch=async url=>new Response(readFileSync('dist/'+url))
const bytes=readFileSync('dist/garden/reels.bin'),n=bytes.readUInt32LE()
const roles=bytes.subarray(8+9*n,8+10*n)
const piece=()=>({material:{color:new Color()}})
const noOp=()=>{}
for(const [cedar,tide] of [[true,false],[false,false],[false,true]]){
 const reel=await rack()
 const frames=['first','second'].map(name=>({name,key:name,children:[piece(),piece(),piece()],front:piece(),back:piece()}))
 const kit={userData:{design:0},children:[{children:[piece(),piece()]},piece()]}
 const env={tide,paletteStore,frames,kit,printer:reel,reelRack:reel,index:0,galleryGain:1.38,detail:false,
  inspect:false,hanging:null,tintSample:noOp,sampleBox:null,request:noOp,sample:noOp,$:noOp,draw:noOp}
 const code=file(cedar?'island.js':'cast/world.mjs')
 const key=cedar?'materials':'store'
 const callback=code.slice(code.indexOf('const '+key+'=paletteStore'),code.indexOf(cedar?'const chooseMaterials':'const colors='))
 const store=vm.runInNewContext(callback+';'+key,env)
 const attr=reel.geometry.attributes.color
 const fixed=attr.array.slice()
 function verify(pair){
  for(let i=0;i<n;i++){
   if(roles[i]<4){
    for(let k=0;k<3;k++)assert.equal(attr.array[i*3+k],fixed[i*3+k])
   }else assert.equal('#'+new Color().fromBufferAttribute(attr,i).getHexString(),pair[roles[i]-4])
  }
  const front=kit.children[0].children
  const check=(p,c)=>assert.equal('#'+p.material.color.getHexString(),c)
  check(front[0],pair[cedar?1:0])
  if(cedar)check(front[1],pair[0])
  check(kit.children[1],pair[cedar?0:1])
 }
 const base=['#623a2a','#b9d1db'],custom=['#ac472c','#e4dfd4']
 let session=store.begin(null);session.select(base);session.apply();verify(base)
 session=store.begin('first');session.select(custom);verify(custom);session.cancel();verify(base)
 session=store.begin('first');session.select(custom);session.apply()
 for(const i of [1,0]){
  env.index=kit.userData.design=i;store.paint();verify(i?base:custom)
 }
 session=store.begin('first');session.reset();verify(base);session.undo();verify(custom)
}
const salon=file('study/atelier.js'),station=file('study/counter.js')
assert(salon.includes('k.machine.userData.setPair(t(ue))')&&salon.includes('s.thread.color.set(pair[i])'))
assert(station.includes('colors:q=>t[q].palette')&&station.includes('pt.thread.color.set(Zt.colors[$t])'))

// Sample the actual rack, including a rotated station and a moving head.
for(const single of [false,true]){
 const rackMesh=await rack(),head=new Group()
 const [support,left,right,wire]=rackMesh.children
 const angles=()=>[left,right].map(g=>Math.abs(g.children[0].rotation.z))
 const pose=(step,p)=>rackMesh.userData.feed(step,p,head,single)
 rackMesh.rotation.y=.45;rackMesh.scale.setScalar(.42)
 rackMesh.userData.setPair(['#601122','#cdbbe2'])
 pose(1,.1);const start=angles()
 pose(1,.3);const mid=angles()
 const i=single?0:1
 assert(mid[i]>start[i]);assert.equal(mid[1-i],0)
 pose(1,.3);assert.deepEqual(angles(),mid)
 pose(1,.5);const change=angles()
 pose(1,.9);assert.equal(angles()[1],change[1]);assert(angles()[0]>change[0])
 pose(1,1);const front=angles()
 pose(0,1);assert.deepEqual(angles(),front)
 head.position.x=.6
 pose(2,.5);assert.equal(angles()[i],front[i]);assert(angles()[1-i]>front[1-i])
 const attr=wire.geometry.attributes.position
 const tip=new V().fromBufferAttribute(attr,56).lerp(new V().fromBufferAttribute(attr,57),.5)
 assert(wire.localToWorld(tip).distanceTo(head.localToWorld(new V(0,.45,0)))<1e-6)
 rackMesh.userData.setPair(['#601122','#601122'])
 assert(!right.visible&&!support.visible);assert.equal(left.position.x+rackMesh.position.x,0)
 pose(1,1);pose(2,0);const continuous=angles()
 pose(2,.4);assert(angles()[0]>continuous[0]);assert.equal(angles()[1],0)
 rackMesh.userData.setPair(['#601122','#cdbbe2'])
 assert(right.visible&&support.visible);assert.equal(rackMesh.position.x,0)
 pose(1,.1);assert.deepEqual(angles(),start)
}
