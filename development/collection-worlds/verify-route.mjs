import {tableMotion,wrapSeat} from './traverse.mjs'
import assert from 'node:assert/strict'
import * as T from 'three'
import fs from 'node:fs'
import {route} from './table-route.js'
globalThis.matchMedia=()=>({matches:false});globalThis.location={search:''};const {lounge}=await import('./halo.js')
const noop=()=>{},ctx=new Proxy({measureText:()=>({width:60})},{get:(o,k)=>o[k]||noop})
class Node {
 constructor(text=''){this.textContent=text;this.dataset={};this.style={};this.classList={add:noop,remove:noop}}
 matches(){return false}
 querySelector(q){return q==='input'?this.input:new Node('Download')}
 querySelectorAll(q){return q==='label'?[new Node('Manual'),new Node('Automatic')]:q==='fieldset'?[new Node(),new Node()]:[]}
 getContext(){return ctx}
 getAttribute(){return ''}
 addEventListener(){}
 removeEventListener(){}
 close(){this.open=false}
 showModal(){this.open=true}
 remove(){}
}
const families=[[320,568],[390,844],[844,390],[1024,768],[1920,1080]]
T.TextureLoader.prototype.loadAsync=async()=>new T.Texture()
for(const [w,h] of families){
 let time=0,frame=0,station=0,box,exit,paints=0
 const queue=new Map()
 Object.assign(globalThis,{innerWidth:w,innerHeight:h,devicePixelRatio:2,performance:{now:()=>time},
 window:{addEventListener:noop,landCabinet:noop},document:{body:new Node(),createElement:()=>new Node()},
 Path2D:class{},matchMedia:q=>({matches:q.includes('520')&&h<=520,addEventListener:noop,removeEventListener:noop}),
 fetch:async path=>({ok:true,arrayBuffer:async()=>{const b=fs.readFileSync('dist/'+path.split('?')[0]);return b.buffer.slice(b.byteOffset,b.byteOffset+b.length)}}),
 requestAnimationFrame:f=>{queue.set(++frame,f);return frame},cancelAnimationFrame:k=>queue.delete(k)})
 const cam=new T.PerspectiveCamera(42,w/h,.1,80),scene=new T.Scene(),rig=new T.Group(),bay=new T.Group()
 scene.add(rig,bay);bay.visible=false
 const film=await lounge()
 const samples=[]
 const gpu={getRenderTarget:()=>null,getDrawingBufferSize:v=>v.set(w,h),setRenderTarget:noop,setClearColor:noop,clear:noop,clearDepth:noop,
 render(root,camera){
  if(root!==scene){
   const u=root.children[0].material.uniforms
   samples.push([u.dolly.value,...u.lens.value.toArray().slice(1)])
  }
  root.updateMatrixWorld();paints++;assert(camera.projectionMatrix.elements.every(Number.isFinite))}}
 const api={attachTable:tableMotion,initial:()=>1,lang:()=>'en',overview:()=>false,getPage:()=>station?'files':'',getBase:()=>station?'detail':'gallery',switchTo:p=>station=+p,
 makeReceiver(cb){
  exit=cb;box=new Node()
  const keys=[new Node('This frame only'),new Node('All 15 frames')]
  const fields=[new Node(),new Node()]
  const cells=fields.map(()=>[new Node('A'),new Node('B')])
  fields.forEach((f,i)=>f.querySelectorAll=()=>cells[i])
  const close=new Node()
  box.querySelector=q=>q.includes('button')?close:new Node('Download')
  box.querySelectorAll=q=>q==='fieldset'?fields:keys
  box.controls=[close,...cells.flat(),...keys]
  return box
 }}
 let baseline,travelSamples=0
 function travel(){
  assert.equal(cam.position.x,0)
  assert.equal(rig.position.x,0)
  // All points along one ray remain registered at every yaw. Check
  // against the wall bearing rather than expecting a flat translation.
  const yaw=cam.rotation.y,turn=cam.matrixWorld.elements
  assert(Math.abs(turn[8]-Math.sin(yaw))<1e-6)
  const xs=[-1.8,.85,2.5].map(z=>new T.Vector3((6.4-z)*.13,.0,z).project(cam).x)
  if(Math.abs(Math.cos(yaw)-.13*Math.sin(yaw))>.01){
   const ray=(xs[0]+cam.projectionMatrix.elements[8])/cam.projectionMatrix.elements[0]
   assert(Math.abs(ray-Math.tan(yaw+Math.atan(.13)))<1e-6)
   xs.forEach(x=>assert(Math.abs(x-xs[0])<1e-7))
  }
  if(Math.abs(yaw)>.35)baseline=true
  travelSamples++
 }
 const table=route({api,scene,cam,film,gpu,m:{rig},ring:{travel,tableGate:noop},tiles:[],reduced:{matches:false},resize:noop,wake:noop,printer:()=>bay,freeze:noop,resume:noop})
 async function finish(){
  samples.length=0
  for(let i=0;i<110;i++){
   time+=16
   const fns=[...queue.values()];queue.clear()
   fns.forEach(fn=>fn(time));await Promise.resolve()
  }
  assert.equal(queue.size,0)
  assert(samples.length>30)
  // The lens must never pull back past either station. Include the
  // off-axis offsets so the counter cannot dip and recover mid-turn.
  for(let j=1;j<4;j++){
   const sign=Math.sign(samples.at(-1)[j]-samples[0][j])
   for(let k=1;k<samples.length;k++){
    const step=samples[k][j]-samples[k-1][j]
    assert(sign?step*sign>=-1e-7:Math.abs(step)<1e-7)
   }
  }
  for(let k=1;k<samples.length;k++){
   const speed=Math.abs(wrapSeat(samples[k][0]-samples[k-1][0]))*120/.016
   assert(speed<180,'Excessive turn speed '+speed)
  }
 }
 table.travel(-1);await finish();assert(box.open)
 assert(!bay.visible)
 for(const el of box.controls){
  const {left,top,width,height}=el.style
  const x=parseFloat(left),y=parseFloat(top),dx=parseFloat(width)/2,dy=parseFloat(height)/2
  assert(x>dx&&x+dx<100&&y>dy&&y+dy<100,JSON.stringify([w,h,el.style]))
 }
 exit();await finish();assert(!box.open);assert.equal(station,0)
 table.travel(1);await finish();assert.equal(station,1)
 table.travel(-1);await finish();assert(box.open)
 exit();await finish();assert.equal(station,1)
 table.travel(0);await finish();assert.equal(station,0)
 assert(paints>10&&baseline&&travelSamples>40)
}
console.log('Three.js camera, receiver housing, seven key projections and return routes passed at five sizes')
