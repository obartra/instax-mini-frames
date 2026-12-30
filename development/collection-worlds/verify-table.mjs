import assert from 'node:assert/strict'
import {tableMotion,wrapSeat} from './traverse.mjs'
const noop=()=>{}
for(const width of [320,390,844,1440,1920]){
 const ev={},reduce={matches:false},timers=new Map()
 let now=0,raf,station=0,pos=0,ready=true,changes=0
 Object.assign(globalThis,{innerWidth:width,performance:{now:()=>now},window:{addEventListener:(k,v)=>ev[k]=v},
  requestAnimationFrame:fn=>{raf=fn;return 1},cancelAnimationFrame:()=>raf=null,
  setTimeout:fn=>{timers.set(fn,fn);return fn},clearTimeout:id=>timers.delete(id),PointerEvent:class{}})
 const motion=tableMotion({current:()=>station,reduce,allowed:()=>true,paint:x=>{pos=x;return ready},settled:n=>{station=n;changes++}})
 const step=()=>{now+=16;const fn=raf;raf=null;fn?.(now)}
 const run=()=>{for(let i=0;i<100&&raf;i++)step();assert(!raf)}
 function send(type,x,y=0,extra={}){
  now+=18
  ev[type]({type,clientX:x*width*.86,clientY:y*width,pointerId:1,button:0,isPrimary:true,isTrusted:true,timeStamp:now,target:{dispatchEvent:noop},stopImmediatePropagation:noop,...extra})
 }
 const down=()=>send('pointerdown',0),move=x=>send('pointermove',x),up=()=>send('pointerup',0)
 down();send('pointermove',.01,.4);up();run();assert.equal(changes,0)
 down();move(.06);step();assert(Math.abs(pos-.06)<.001);now+=200;up();run();assert.equal(station,0)
 down();move(.31);now+=160;up();run();assert.equal(station,1)
 motion.go(0);run();assert.equal(station,0)
 down();move(.32);up();step();step();const half=pos;down();step();assert.equal(pos,half)
 move(-half);up();run();assert.equal(station,0)
 for(const dir of [1,-1])for(let j=0;j<6;j++){
  const start=station
  down();move(dir*.33);up();run();assert.equal(station,wrapSeat(start+dir))
 }
 down();move(-.8);send('pointercancel',-.8);run();assert.equal(station,-1)
 motion.go(1);run();assert.equal(station,1);assert.equal(pos,-2)
 ready=false;motion.go(0);run();assert.equal(station,1)
 ready=true;motion.refresh();run();assert.equal(station,0)
 send('wheel',0,0,{deltaX:-width*.77,deltaY:1});step();for(const fn of timers.values())fn()
 run();assert.equal(station,-1)
 reduce.matches=true;motion.go(0);step();assert.equal(station,0)
}
console.log('Loop, interrupted drag, vertical isolation, momentum, delayed models, wheel and reduced motion passed at five widths')
