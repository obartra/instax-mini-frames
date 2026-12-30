import {directTouch} from './photo-touch.js'
import * as T from 'three'
import assert from 'node:assert/strict'
const events={},canvas={setPointerCapture(){}}
globalThis.window={addEventListener:(type,fn)=>events[type]=fn}
const texture=new T.Mesh(new T.PlaneGeometry(1,1))
const rim=new T.Mesh(new T.RingGeometry(.34,.75,48))
rim.position.z=.02;rim.updateMatrixWorld()
for(const [w,h] of [[402,662],[1363,936]]){
 Object.assign(globalThis,{innerWidth:w,innerHeight:h,requestAnimationFrame:cb=>queueMicrotask(cb)})
 const cam=new T.PerspectiveCamera(45,w/h,.05,30)
 cam.position.z=4;cam.updateMatrixWorld()
 let crop=[1,0,0],picked=0,uploaded=0,restore=0
 const api={frames:[{levels:[-.01]}],initial:()=>0,crop:()=>crop,setCrop:(...v)=>crop=v,upload:()=>uploaded++,hasPhoto:()=>true,clearPhoto:()=>restore++}
 directTouch({cam,api,subject:()=>[rim,texture],enabled:()=>true,canvas,surface:{},pickBand:n=>picked=n,wake(){}})
 const event=(type,id,x,y=0)=>events['pointer'+type]({type:'pointer'+type,pointerId:id,clientX:w/2+x,clientY:h/2+y,button:0,target:canvas,stopImmediatePropagation(){}})
 event('down',1,h*.14);assert.equal(picked,1)
 event('down',1,0);event('up',1,0);assert.equal(uploaded,1)
 event('down',1,-10);event('down',2,10);event('move',2,30);event('up',2,30)
 assert.equal(crop[0],2);event('move',1,5,9);event('up',1,5,9)
 assert(crop[1]<0&&crop[2]<0)
 event('down',1,0);event('cancel',1,0);assert.equal(uploaded,1)
 event('down',1,0);await new Promise(r=>setTimeout(r,900));event('up',1,0)
 assert.equal(restore,1);assert.equal(uploaded,1)
}
console.log('Photo taps, rim selection, pinch, pan, cancellation and hold passed at both sizes')
