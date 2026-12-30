import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {loop,others,slot,stationShelf} from '../dist/study/room-plan.mjs'
const worlds=JSON.parse(readFileSync('dist/worlds.json'))
for(const w of worlds){
 const plan=loop(w.stops)
 assert.equal(plan.name(plan.target(-14.55,'picker')),'picker')
 for(const dir of [-1,1]){
  let t=0
  for(let i=0;i<2*w.stops.length;i++)t=plan.next(t,dir)
  assert.equal(t,dir*2*w.stops.length)
 }
 for(const v of [w.id,...w.aliases||[]]){
  const html=readFileSync('dist/'+v+'.html','utf8')
  assert(html.includes('<title>'+w.name))
  assert.equal(others(worlds,v).length,worlds.length-1)
  assert(!others(worlds,v).includes(w))
 }
 for(const [a,b] of [[320,568],[402,662],[1366,768],[844,390]]){
  const [x,y,d]=slot(w.id,a,b)
  assert(Math.min(x,a-x,y,b-y)>=d/2&&d>=44)
 }
}

// Check the hit boxes as well as the four rendered silhouettes. Reserve
// the full width below the hatch lintel, including the tube to its left.
for(const [w,h] of [[320,568],[390,780],[402,662],[430,932],[768,1024],[1024,768],[844,390],[1360,830],[1920,1080]]){
 const a=w/h,{radius,offset,y}=stationShelf(a)
 const [cx,cy,d]=slot('study',w,h)
 const [tx,ty,td]=slot("study",w,h,"greco-roman")
 const orbs=[[cx,cy,d/2],[tx,ty,td/2],...[1,-1].map(sign=>[w/2+sign*offset*h,y*h,radius*h])]
 for(const [i,[x,t,r]] of orbs.entries()){
  assert(t+r<h*.51 && t-r>48 && x-r>=0 && x+r<=w,'Space Age interactive clearance '+w)
  for(const [xx,yy,rr] of orbs.slice(i+1))assert(Math.max(Math.abs(xx-x),Math.abs(yy-t))>r+rr,'separate targets '+w)
 }
 const [u,v,size]=slot('island',w,h)
 assert(v+size/2<=h*.24 || u+size/2<w*.235,'Kumiko opening '+w)
 const [left,,width]=slot('rococo',w,h)
 assert(left+width/2<w*.5,'Rococo window '+w)
}

// Project the actual mesh anchors, including the camera's downward tilt.
// Checking each casting button independently missed overlaps on phones.
import vm from 'node:vm'
import {Camera,V} from '../dist/island-engine.js'
const island=readFileSync('dist/island.js','utf8')
const anchor=vm.runInNewContext(island.slice(island.indexOf('function shelfAnchor'),island.indexOf('function placeOrbs'))+';shelfAnchor',{pi:Math.PI,z0:-.62})
for(const [w,h] of [[320,568],[375,667],[390,844],[430,932],[768,1024],[1024,768],[844,390],[667,375],[1440,900],[1920,1080]]){
 const cam=new Camera(Math.min(78,Math.max(42,Math.atan(.405*h/w)*360/Math.PI)),w/h,.12,450)
 cam.position.set(1.28,3.44,-.62-1.17)
 cam.rotation.set(-.038,-Math.PI,0,'YXZ')
 cam.updateMatrixWorld()
 const boxes=[]
 for(const id of ['study','brutalist','greco-roman','rococo']){
  const [x,y,d]=slot('island',w,h,id)
  if(id==='study'||id==='rococo'){
   const [u,v]=anchor(x,y,w,h)
   const point=new V(1.28-u,3.38+v,.27).project(cam)
   assert(Math.hypot((point.x+1)*w/2-x,(1-point.y)*h/2-y)<.01,'projection '+id)
  }
  assert(d>=44&&Math.min(x,w-x,y-60,h-y)>=d/2,'header clearance '+w)
  for(const [a,b,r] of boxes)assert(Math.max(Math.abs(a-x),Math.abs(b-y))>=1.1*(r+d/2),'hover separation '+w)
  boxes.push([x,y,d/2])
 }
}
