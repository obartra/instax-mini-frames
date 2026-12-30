import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import assert from 'node:assert/strict'
import * as api from './dist/study/atelier.js'
const html=readFileSync('dist/rococo.html','utf8')
const handlers=html.slice(html.indexOf('function swipeStops('),html.indexOf("main.addEventListener('click',e=>{if(block)"))
function room(width,height) {
 const main={setPointerCapture(){},closest(){return null}}
 const c={api,main,innerWidth:width,innerHeight:height,activeSide:1,angle:90,goal:90,
  changeFrame:0,tilt:0,spinY:0,roll:0,flight:0,gesture:null,detail:{open:false},
  browseReady:()=>c.activeSide===1,gallery:{onArtwork:()=>c.hit},hit:true,
  rotateTo:(x,y,z)=>{c.tilt=x;c.spinY=y;c.roll=z},pose:a=>c.angle=a,turn:a=>c.goal=a,
  cancelAnimationFrame(){},setTimeout:f=>f()}
 runInNewContext(handlers,c)
 const child={closest:q=>q==='#easel'?child:null}
 c.send=(type,x=0,y=0,target=main)=>main['on'+type]({type,target,pointerId:4,pointerType:'touch',isPrimary:true,button:0,clientX:width/2+x,clientY:height/2+y,timeStamp:50+x+y})
 c.begin=()=>{
  c.send('pointerdown',0,0,child)
  c.send('pointermove',4,0,child)
  c.send('lostpointercapture',4,0,child)
  assert.ok(c.gesture,'lost capture from the child interrupted the drag')
 }
 return c
}
for(const [w,h] of [[320,568],[390,844],[430,932],[844,390],[768,1024]]){
 const distance=Math.min(w,h)*.42
 for(const sign of [-1,1]){
  const c=room(w,h)
  c.begin()
  for(let i=1;i<=4;i++){
   c.send('pointermove',sign*i*distance/4)
   assert.ok(Math.abs(Math.cos(c.spinY)-Math.cos(i*Math.PI/2))<.001)
   assert.ok(Math.abs(Math.sin(c.spinY)-sign*Math.sin(i*Math.PI/2))<.001)
  }
  c.send('pointerup',sign*distance)
  assert.equal(c.goal,90)
  c.begin();c.send('pointerup',sign*distance/4)
  c.begin();c.send('pointerup',sign*distance/4)
  assert.ok(Math.cos(c.spinY)<-.999)
  c.begin();c.send('pointercancel');assert.equal(c.gesture,null)
  c.begin();c.send('lostpointercapture');assert.equal(c.gesture,null)
 }
 for(const wall of [0,1]){
  const c=room(w,h);c.activeSide=wall;c.hit=wall===0
  c.begin();c.send('pointermove',0,200);c.send('pointerup',0,200)
  assert.equal(c.spinY,0);assert.notEqual(c.goal,90)
 }
 console.log(w,h,'passed')
}
// Run the inspection canvas handlers too, with a stub for its renderer.
const bundle=readFileSync('dist/study/atelier.js','utf8')
const start=bundle.lastIndexOf('s.onpointerdown=I')
const inspect=bundle.slice(start,bundle.indexOf('function tt()',start))
for(const [w,h] of [[390,844],[844,390]]){
 const rotation={x:0,y:0,z:0,set(x,y,z){Object.assign(this,{x,y,z})}}
 const s={setPointerCapture(){}}
 runInNewContext(inspect,{s,h:{rotation},$: 'view',Ee:null,Ke:1,Wp:api.framePose,innerWidth:w,innerHeight:h})
 const event={pointerType:'touch',pointerId:1,button:0,isPrimary:true,clientX:0,clientY:0}
 s.onpointerdown(event)
 for(let i=1;i<=4;i++){
  event.clientX=Math.min(w,h)*.105*i
  s.onpointermove(event)
  assert.ok(Math.abs(Math.cos(rotation.y)-Math.cos(i*Math.PI/2))<.001)
 }
 s.onpointerup(event)
 assert.ok(Math.cos(rotation.y)>.999)
 console.log('Inspect',w,h,'passed')
}
// The door remains on the camera path, never a swipe destination.
assert.deepEqual([...room(390,844).swipeStops(90)],[-90,0,90,180,270,360,450])
// Short and long station arcs should feel identical, with no overshoot or snap-back.
for(const [start,left,right] of [[0,-90,90],[90,0,180],[180,90,270],[270,180,360],[360,270,450],[-90,-180,0]]){
 for(const sign of [-1,1]){
  const c=room(390,844)
  c.hit=false;c.angle=c.goal=start
  c.send('pointerdown')
  let previous=start
  for(const n of [10,38,86,151,204,293,360,600]){
   c.send('pointermove',sign*n)
   assert((c.angle-previous)*sign<=.0001)
   assert(c.angle>=left&&c.angle<=right)
   previous=c.angle
  }
  c.send('pointerup',sign*600)
  assert.equal(c.angle,c.goal)
  assert.equal(c.goal,sign<0?right:left)
 }
}
