// Run with esbuild --bundle --platform=node --format=esm --define:HALO=true --outfile=/tmp/verify-bay.mjs verify-bay.mjs, then node /tmp/verify-bay.mjs.
global.Path2D=class{}
import * as T from 'three'
import {fabrication} from './fabrication.js'
import {loadPaths} from './toolhead.js'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const noop=()=>{},ctx=new Proxy({createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop})},{get:(o,k)=>o[k]||noop})
global.document={createElement:()=>({getContext:()=>ctx})}
T.TextureLoader.prototype.loadAsync=async()=>new T.Texture();global.fetch=async f=>({ok:true,arrayBuffer:async()=>{const b=fs.readFileSync('dist/'+f);return b.buffer.slice(b.byteOffset,b.byteOffset+b.length)}})
const frames=JSON.parse(fs.readFileSync('dist/frames.json'))
function geometry(n){
 const b=fs.readFileSync('dist/'+n+'.bin'),g=new T.BufferGeometry()
 g.setAttribute('position',new T.BufferAttribute(Float32Array.from(new Int16Array(b.buffer,b.byteOffset+4,3*b.readUInt32LE()),v=>v/100),3))
 g.computeBoundingBox();return g
}
const scene=new T.Scene(),m={keys:Array.from({length:5},()=>({pressed:-500})),heightLimit:{},exhibit:i=>({children:[new T.Mesh(geometry(String(i+1).padStart(2,'0'))),new T.Mesh(new T.PlaneGeometry(46,62))]})}
const api={frames,side:()=>"",t:x=>x,fmt:String,name:String,spools:String,caption:noop,colors:j=>frames[j].palette}
const exhibit=m.exhibit
m.exhibit=i=>{const obj=exhibit(i),center=obj.children[0].geometry.boundingBox.getCenter(new T.Vector3());obj.children[1].position.copy(center).negate();obj.children[1].position.z+=frames[i].photoZ-.02;return obj}
const station=fabrication(scene,m,api,Promise.resolve(geometry('back')),noop,loadPaths)
await Promise.all(['back',...frames.keys()].map(loadPaths))
for(const j of frames.keys()){
 station.root.visible=true;station.update(j,1,0,false,true)
 await Promise.resolve()
 for(const p of [1,1.1,1.51,1.88,2,2.05,2.11,2.17,2.41,2.71,2.78,2.89,3.04,2.82,2.37,2.1,2.04,1.01,3.12,3.28,3.4,3.61,3.8,4,4.2,4.48,4.67,5,5.27,5.46,5.65,5.99,6,7,5.43,3.33,2.22,1.1]){
  station.update(j,p,500,false,p>1.5,false,new T.Object3D(),true,1)
  if(p>5)assert(station.shot.payload.children[1].children[1].isMesh)
  scene.updateMatrixWorld(true)
  assert.equal(station.targets.filter(([id])=>id>=30).length,new Set(frames[j].palette).size)
  for(const [id] of station.targets){if(id<30)continue;const next=station.seekSpool(id,p);assert(next>=1&&next<=2)}
  scene.traverseVisible(o=>{assert(o.matrixWorld.elements.every(Number.isFinite));if(o.geometry?.attributes.position.usage===T.DynamicDrawUsage)assert(o.geometry.attributes.position.array.every(Number.isFinite))})
 }
}
console.log('15 printer assemblies and 570 forward/reverse poses passed')

// Include the worst case of four distinct filaments, independently of presets.
const palette=api.colors
api.colors=j=>['#ff4521','#edd491','#2186aa','#254634'].slice(0,frames[j].palette.length)
const camera=new T.PerspectiveCamera(54,402/662,.1,80)
camera.position.set(5.9,0,6.4);camera.updateMatrixWorld()
const world=new T.Vector3()
for(const j of frames.keys()){
 for(const p of [2.41,2.18,2.12,2.08,2.045,2.02,1.98,1.94,1.89,1.86,1.8]){
  await Promise.resolve()
  station.update(j,p,375,false,true,false,null,true,1)
  scene.updateMatrixWorld(true)
  const {bank,projection}=station.shot
  const reels=bank.filter(r=>r.pivot.visible).map(r=>r.pivot)
  if(p>=2.045)assert.equal(projection.visible,false)
  for(const [k,reel] of reels.entries()){
   const center=reel.getWorldPosition(world).project(camera)
   if(p>=2.045)assert.ok(Math.abs(center.x)>.62,'Keep the lift path clear')
   for(const other of reels.slice(k+1)){
    assert.ok(reel.position.distanceTo(other.position)>.51*(reel.scale.x+other.scale.x),'Reel overlap '+[j,p,k])
   }
  }
 }
}
api.colors=palette
console.log('Reel spacing, projection handoff and center clearance passed')

for(const narrow of [true,false]){
 let anchor
 for(const p of [1,1.3,1.9,2.4,3,5,7,1]){
  station.update(0,p,500,false,narrow,false,null,true,0)
  const machine=station.root.children[0],keys=station.keys
  const contact=machine.localToWorld(new T.Vector3(0,-1.58,0))
  anchor??=contact
  assert.ok(contact.distanceTo(anchor)<1e-6)
  assert.equal(keys[1][1].userData.disabled,p===1)
  assert.equal(keys[2][1].userData.disabled,p===7)
  assert.equal(keys[0][1].userData.disabled,false)
 }
}
console.log('Printer table anchor and step boundaries passed')
for(const j of frames.keys()){
 let start,half
 for(const p of [3.28,3.54,3.72,4.55,5.46,5.92,6.42]){
  station.update(j,p,500,false,true,false,null,true,1)
  await Promise.resolve()
  const [back,film]=station.shot.payload.children
  const seat=back.children[0]
  if(p<4){
   const discs=[0,2,4].map(k=>seat.children[k])
   assert(discs.every(x=>x.visible&&x.position.z===discs[0].position.z))
   if(p===3.72)assert.equal(discs[0].position.z,1.5)
  }
  if(p===4.55)assert([6,8,10,12].every(k=>seat.children[k].visible))
  if(p===5.46)start=film.position.clone()
  if(p===5.92)half=film.position.clone()
  if(p===6.42){
   assert(film.visible)
   const f=frames[j],lip=f.wideRight?8:-8
   const ref=film.worldToLocal(seat.localToWorld(new T.Vector3()))
   const expected=f.loading==='left'?[lip,0]:[0,lip]
   const card=film.children[0].position
   assert(Math.hypot(card.x-expected[0],card.y-expected[1])<.001)
   assert(Math.hypot(ref.x-card.x,ref.y-card.y)<.001, f.title+' '+ref.toArray())
   assert(start.distanceTo(half)>.25&&half.distanceTo(film.position)>.25)
  }
 }
}
console.log('Simultaneous magnets, glue lands and intermediate film travel passed')
