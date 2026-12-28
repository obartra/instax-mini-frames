import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const dir=new URL('../public/',import.meta.url)
const worlds=JSON.parse(readFileSync(new URL('worlds.json',dir)))
const entered=[],timers=new Map(),events=new EventTarget()
let id=0,resets=0,skies=0
function tick(ms){for(const [i,t] of [...timers])if(t.ms<=ms&&timers.delete(i))t.fn()}
class El extends EventTarget{
 constructor(tag){super();this.tag=tag;this.style={};this.children=[];this.contentWindow={collectionTheme:{apply(){}},enterCast:()=>entered.push(this.title)}}
 append(e){e.remove();e.parent=this;this.children.push(e);e.isConnected=true}
 remove(){if(this.parent)this.parent.children=this.parent.children.filter(e=>e!==this);this.isConnected=false}
 focus(){document.activeElement=this}
 setAttribute(k,v){this[k]=v}
 removeAttribute(k){delete this[k]}
 click(){if(this.disabled)return;events.dispatchEvent(new Event('click'));this.onclick?.()}
}
const body=new El('body'),source=new El('button')
Object.assign(globalThis,{window:globalThis,HTMLElement:El,Image:El,MutationObserver:class{observe(){} disconnect(){}},
 location:{origin:'http://localhost'},innerWidth:390,innerHeight:844,collectionTheme:{night:false},
 document:{body,documentElement:{dataset:{theme:'day'}},querySelector:q=>q==='#word'||q.includes('data-wall')||q.startsWith('button[')?source:null,createElement:t=>new El(t)},
 fetch:async()=>({json:()=>worlds}),addEventListener:events.addEventListener.bind(events),removeEventListener:events.removeEventListener.bind(events),
 setTimeout:(fn,ms)=>{timers.set(++id,{fn,ms});return id},clearTimeout:i=>timers.delete(i),
 OrbMotion:{watch(){},start:()=>({presented:Promise.resolve(),stop(){},resetSiblings(){}}),sky(){skies++}}
})
const {directVisit}=await import(new URL('study/visit.mjs?v=277',dir))
const target=id=>body.children.find(e=>e.id===id)
const test=async(name,fn)=>{try{await fn();console.log('PASS',name)}catch(e){console.log('FAIL',name,e.message.slice(0,120));process.exitCode=1}}
const visit=name=>directVisit(name,()=>{},{quiet:{matches:false},dark:false,resetDeparture:()=>resets++})
await test('Escape aborts flight, ignores stale commit and restores picker focus',()=>{
 visit('space')
 const f=target('space-flight'),late=f.departure()
 events.dispatchEvent(Object.assign(new Event('keydown',{cancelable:true}),{key:'Escape'}))
 late.commit()
 assert.equal(f.isConnected,false);assert.equal(skies,0);assert.equal(document.activeElement===source,true)
})
await test('Only matching Rococo failure returns to picker',()=>{
 visit('rococo')
 const f=target('courtyard-flight'),send=(source,origin)=>events.dispatchEvent(Object.assign(new Event('message'),{source,origin,data:'rococo:failed'}))
 send({},location.origin);send(f.contentWindow,'https://elsewhere');assert.equal(f.isConnected,true)
 send(f.contentWindow,location.origin);assert.equal(f.isConnected,false)
})
tick(45000)
await test('Delayed return button cancels touch journey',()=>{
 visit('space');tick(6500)
 const back=body.children.find(e=>e.textContent==='Return')
 assert.ok(back);back.click();assert.equal(!!target('space-flight'),false)
})
tick(45000)
await test('Successful commit survives timeout and Escape',()=>{
 visit('space')
 const f=body.children.at(-1),before=resets
 f.departure().commit();tick(45000);events.dispatchEvent(Object.assign(new Event('keydown'),{key:'Escape'}))
 assert.equal(f.isConnected,true);assert.equal(f.inert,false);assert.equal(before,resets)
})
await import(new URL('study/portals.mjs',dir))
const greek=target('tide-orb'),brut=target('cast-orb')
await test('Failed preview detached, subsequent click mounts again',()=>{
 greek.click();tick(45000);assert.equal(greek.portalLayer.isConnected,false)
 greek.click();assert.equal(greek.portalLayer.isConnected,true)
})
await test('Competing pending portals enter latest destination only',()=>{
 greek.click();brut.click();brut.portalLayer.ready();greek.portalLayer.ready()
 assert.deepEqual(entered,['Brutalist'])
})
await test('Leave a stalled gallery and enter a different collection',()=>{
 brut.portalLayer.cancelCast()
 assert.equal(brut.isConnected,true)
 assert.equal(brut.portalLayer.inert,true)
 assert.equal(document.activeElement,brut)
 greek.click()
 assert.deepEqual(entered,['Brutalist','Greco-Roman'])
 greek.portalLayer.covered()
 greek.portalLayer.cancelCast()
 assert.equal(greek.portalLayer.inert,false)
})

await test('A slow renderer can present the departure before the watchdog without skipping the approach', async()=>{
 const {runInNewContext}=await import('node:vm')
 const window={},document={hidden:false}
 let next
 runInNewContext(readFileSync(new URL('orb-motion.js',dir),'utf8'),{
  window,document,requestAnimationFrame:fn=>{next=fn},cancelAnimationFrame(){}
 })
 for(const interval of [16,40,100,2000]){
  const samples=[]
  const flight=window.OrbMotion.start(step=>{samples.push(step.ms)},false)
  next(0)
  for(let now=interval;now<45000&&samples.at(-1)<1080;now+=interval)next(now)
  assert.ok(samples.at(-1)>=1080,'Timed out at '+interval+' ms/frame, progress '+samples.at(-1))
  assert.ok(samples.length>=10)
  if(interval<=40)assert.equal(samples.at(-1),interval*Math.ceil(1080/interval))
  flight.stop()
 }
 const samples=[]
 window.OrbMotion.start(step=>{samples.push(step.ms)},false)
 next(0);next(16);next(5016)
 assert.equal(samples.at(-1),56,'A single long stall should advance at most 40 ms')
})

await test('All picker modules follow their shared motion scripts',()=>{
 for(const world of worlds){
  const page=readFileSync(new URL(world.id+'.html',dir),'utf8')
  const watch=page.indexOf('orb-motion.js?'),portals=page.indexOf('study/portals.mjs?')
  assert.ok(watch>=0&&portals>=0,world.id)
  if(page.slice(page.lastIndexOf('<script',watch),watch).includes('defer'))assert.ok(watch<portals,world.id)
 }
})
