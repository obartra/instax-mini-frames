import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
const read=name=>readFileSync('dist/'+name,'utf8')
const window={}
runInNewContext(read('study/room-controls.js'),{window})
const events=[]
function press(key,shiftKey=false,options={}){
 let prevented=false
 const used=window.RoomControls.inspect({key,shiftKey,preventDefault(){prevented=true},...options},
  (x,y)=>events.push([x,y]),()=>events.push('front'))
 assert.equal(prevented,used)
 return used
}
for(const key of ['ArrowLeft','ArrowRight','ArrowUp','ArrowDown']){
 assert(!press(key))
 assert(press(key,true))
 assert(!press(key,true,{ctrlKey:true}))
 assert(!press(key,true,{defaultPrevented:true}))
}
assert(press('Home'))
assert(!press('Home',false,{target:{matches:()=>true}}))
assert.deepEqual(events,[[-.23,0],[.23,0],[0,-.23],[0,.23],'front'])
for(const page of ['index','study','rococo','island'])assert(read(page+'.html').includes('room-controls.js?v='))
for(const page of ['study/view.js','rococo.html','island.js'])assert.match(read(page),/RoomControls\??\.inspect/)
const source=read('island.js')
const button={},dest=[]
const env={$:()=>button,heading:0,flight:1,inspect:false,closeUp:.9,faceRoom:t=>dest.push(t)}
runInNewContext(source.slice(source.indexOf("$('#worldTitle').onclick"),source.indexOf('const entrances=')),env)
button.onclick()
assert.deepEqual(dest,[2],'The first tap during scroll dismissal must reach the picker')
const salon=read('rococo.html')
const frame={},other={}
const test={detail:{open:true,classList:{contains:()=>true}},current:0,frames:[frame,other],
 step:3,progress:.63,casting:true,playing:false,sequence:[1],version:0,chapter:0,timer:1,
 cancelAnimationFrame(){},api:null,model:{}}
runInNewContext(salon.slice(salon.indexOf('const benchPositions'),salon.indexOf('function close(){gallery'))+'\nstop();this.saved=benchPositions',test)
assert.deepEqual({...test.saved.get(frame)},{step:3,progress:.63,casting:true,playing:false})
assert.equal(test.saved.get(other),undefined)

// Picker feedback must settle without a perpetual animation loop.
{
 const listeners={},frames=[]
 const window={addEventListener(type,fn){listeners[type]=fn}}
 let now=0,reduced=false,pose
 runInNewContext(read('orb-motion.js'),{window,document:window,
  matchMedia:()=>({matches:reduced}),performance:{now:()=>now},
  requestAnimationFrame(fn){frames.push(fn);return 1}})
 const button={isConnected:true,closest:()=>null,matches:()=>true,
  getBoundingClientRect:()=>({left:0,top:0,width:100,height:100})}
 window.OrbMotion.watch(button,r=>{pose={...r}})
 function settle(){
  for(let i=0;frames.length&&i<55;i++){now+=16;frames.shift()()}
  assert.equal(frames.length,0)
 }
 function point(type,pointerType='mouse',clientX=90){
  listeners[type]({type,isPrimary:true,pointerType,clientX,clientY:50})
  settle()
 }
 point('pointermove')
 assert.equal(pose.lift,1)
 assert.equal(pose.x,.8)
 point('pointermove','mouse',110)
 assert.equal(pose.lift,0)
 listeners.focusin({target:button});settle()
 assert.equal(pose.lift,1)
 assert.equal(pose.x,0)
 listeners.focusout();settle()
 assert.equal(pose.lift,0)
 point('pointerdown','touch')
 assert.equal(pose.lift,.65)
 listeners.pointercancel();settle()
 assert.equal(pose.lift,0)
 reduced=true
 point('pointermove')
 assert.equal(pose.still,true)
 assert.equal(pose.x,0)
 assert.equal(pose.lift,1)
}
