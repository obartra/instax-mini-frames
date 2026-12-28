import assert from 'node:assert/strict'
import fs from 'node:fs'
import vm from 'node:vm'
const counter=fs.readFileSync('dist/study/counter.js','utf8')
const view=fs.readFileSync('dist/study/view.js','utf8')
const fragment=view.slice(view.indexOf('let openSalon,'),view.indexOf('function arriveSalon()'))
let irisKeys=[],active=null,draws=0,timers=new Set()
function element(tag){
 return {tag,classList:{add(){},remove(){}},after(){},style:{},append(el){if(tag==='dialog')this.child=el;else if(tag==='body'){active=el;draws++}},prepend(el){this.top=el},querySelectorAll(){return [element("path")]},querySelector(){return element("i")},remove(){if(tag==='dialog')active=null},
 showModal(){this.open=true},close(){this.open=false;this.onclose()},focus(){this.focused=true},animate(keys){if(tag==="dialog")irisKeys.push(keys);return {finished:Promise.resolve(),cancel(){}}}}
}
const env=vm.createContext({document:{body:element('body'),createElement:element,querySelector:()=>null},window:{addEventListener(){},removeEventListener(){}},
 navigator:{connection:{}},matchMedia:()=>({matches:false}),setTimeout:f=>{timers.add(f);return f},clearTimeout:f=>timers.delete(f),
 innerWidth:390,innerHeight:844,entry:null,mode:0,arc:(a,b)=>a-b,dark:0,destination:180,yaw:260})
vm.runInContext(counter.slice(0,counter.indexOf(',Zu='))+';'+fs.readFileSync('louvre/orb.js','utf8')+fs.readFileSync('louvre/veil.js','utf8')+fragment+';openSalon=Dm;',env)
env.cancelAnimationFrame=()=>{}
env.requestAnimationFrame=()=>1
vm.runInContext(fs.readFileSync('dist/orb-motion.js','utf8'),env)
const motion=env.window.OrbMotion
const update=()=>vm.runInContext('stageOnShelf()',env)
update();update()
assert.equal(draws,1)
env.dark=1;update()
assert.equal(active.child.src,undefined)
env.destination=undefined;env.yaw=180;update()
const frame=active.child
let loads=0,url
Object.defineProperty(frame,'src',{get:()=>url,set:v=>{loads++;url=v}})
const preload=vm.runInContext('pendingSalon.preload',env)
preload()
assert.equal(loads,1)
const reveal=frame.revealCourtyard()
env.Dm(true,()=>{},element('canvas'))
assert.equal(loads,1)
assert(active.child.src.endsWith('&night'))
await reveal
assert(active.open&&active.child===frame&&frame.focused&&!frame.inert)
active.close();assert(!active);assert.equal(timers.size,0)
env.yaw=100;update()
env.navigator.connection.saveData=true;env.yaw=180;update();assert(!active)
env.Dm(false,()=>{},element('canvas'))
await active.child.revealCourtyard()
assert(active.open&&active.child.focused&&!active.child.src.endsWith('&night'))
console.log('Orb preloading, frame reuse, theme switch, cleanup and data-saving launch passed')

// Exercise the generated page itself. Testing only the parent would miss a
// stale variable in the child's launch condition and leave the orb waiting.
const html=fs.readFileSync('dist/rococo.html','utf8')
const launch=html.slice(html.indexOf('const workshopLink='),html.indexOf('try{await arrive()')).replaceAll('import(','loadModule(')
for(const clicked of [false,true])for(const search of ['','?cold','?night','?workshop=casting','?workshop=gilding','?view=hall','?skipFlight']){
 const calls=[]
 const image={decode:async()=>{}}
 const body={classList:{contains:()=>search==='?night',add(){},remove(){}}}
 const context={
  URLSearchParams,location:{search},document:{body},reduced:{matches:false},console,
  window:{dismissPalace:search==='?cold'?()=>{}:undefined,frameElement:clicked?{revealCourtyard(){calls.push('reveal')}}:null},
  frames:[{source:image,shade:image}],all:()=>[image,image],$:()=>image,
  setTimeout:()=>0,clearTimeout(){},sleep:()=>new Promise(()=>{}),
  fetch:async()=>({ok:true,json:async()=>({})}),previews(){},refresh(){},
  gallery:null,colors(){},palette:null,defaults:null,overrides:{},pose(){},goal:0,velocity:0,current:0,
  loadModule:async url=>{
   assert(fs.existsSync('dist/'+url.split('?')[0]))
   return {flightStage:()=>({}),createGallery:async()=>({arrival:{},hangFrames(){}}),
    prepareArrival:async dark=>{assert.equal(dark,search==='?night');calls.push('outside')
     return async({arrival},reveal)=>{await reveal();await arrival.ready}
    }}
  }}
 await vm.runInNewContext(launch+';arrive()',context)
 assert.deepEqual(calls,!clicked?(search==='?cold'?['outside']:[]):search===''||search==='?night'||search==='?cold'?['outside','reveal']:['reveal'])
}
console.log('Generated entry works for normal, night, direct workshop, hall and skip routes')

// The old arrival link and a restored iframe must both behave like ordinary
// visits. Only a live departure from the other world can begin a flight.
const startup=view.slice(view.indexOf('const fromRococo='),view.indexOf('function failed(reason)'))
const heading=view.slice(view.indexOf('if(!modes||location.hash==='),view.indexOf('const roomPreviews='))
for(const search of ['','?view=arrival&v=190','?night&v=191']){
 for(const clicked of [false,true]){
  let flights=0,commits=0
  const context={window:{frameElement:clicked?{id:'space-flight',departure:()=>({commit(){commits++}})}:null},
   location:{search,hash:'#stations'},splash:{classList:{add(){}},remove(){}},readyShown:false,mode:0,modes:null,
   overviewYaw:()=>55,yaw:0,drag:null,entry:null,foreground:{stationAnchor:()=>true},
   requestAnimationFrame:cb=>cb(),setTimeout(){},enterWorld(){flights++}}
  vm.runInNewContext(startup+heading+';reveal();reveal()',context)
  assert.equal(context.yaw,clicked?180:55)
  assert.equal(flights,Number(clicked))
  assert.equal(commits,Number(clicked))
 }
}
console.log('Direct visits and legacy links skip flight, orb handoffs fly once')

// Exercise the real Space Age link with a paused zoom. Turning to the orbs
// must not spend any station bandwidth, and the tap must beat the handoff.
const click=html.slice(html.indexOf("$('#space').onclick=e=>"),html.indexOf("for(const [id,index,name]"))
const events=[],link={},surface=element('canvas')
let finish
link.getBoundingClientRect=()=>({left:140,top:370,width:110,height:110})
const frameElement={id:'salon-room',prepareSpace(){events.push('fetch')}}
const home={inert:false}
vm.runInNewContext(click,{
 $:id=>id==='#space'?link:surface,main:home,window:{frameElement,OrbMotion:motion},gallery:{},
 requestAnimationFrame:f=>{finish=f},flight:0,cancelAnimationFrame(){},reduced:{matches:false},location:{origin:'test'},
 parent:{postMessage(msg){events.push(msg)}},document:{getElementById:()=>null,body:{classList:{add(){}}}},
 setTimeout(){},innerWidth:390,innerHeight:844
})
assert.deepEqual(events,[])
const tap={preventDefault(){}}
link.onclick(tap)
link.onclick(tap)
await Promise.resolve()
assert.deepEqual(events,['fetch','rococo:return'])
assert(counter.includes('N.flight.prepare=()=>w()'))
assert(view.includes('foreground.stationFlight?.prepare?.()'))
console.log('Space Age tap starts one station load before the Rococo handoff')
assert(!click.includes('gallery.capture')&&!click.includes('drawImage('))
assert(!html.includes('<nav>')&&!html.includes("$('#desk')"))
assert(click.includes("gallery.trackStation(step)"))
assert(frameElement.departure().anchor.radius>0)
for(const reverse of [false,true]){
 let frame
 env.requestAnimationFrame=f=>{frame=f;return 1}
 const source=frameElement.departure(),layer={style:{}}
 const hull=[],miniature=[]
 source.anchor.push=t=>miniature.push(t)
 source.anchor.paintHull=t=>hull.push(t)
 const ready=source.openSky(layer,reverse)
 assert(source.anchor.waiting)
 // The old room must be completely covered for at least one submitted
 // frame before the ship camera takes over, even on a stalled renderer.
 for(let i=0;i<=20;i++){
  frame(i*450)
  assert.equal(layer.style.opacity,reverse?'1':'0')
  assert(!layer.style.maskImage&&!layer.style.clipPath)
  assert.equal(hull.length,0)
 }
 assert.equal(miniature.at(-1),1)
 assert(miniature.every((v,i)=>!i||v>miniature[i-1]))
 // The final hull frame must still be moving into the counter.
 // Even a cold station must continue to advance past the first second.
 for(const lag of [0,300,1200,3200,6500,12000]){
  const atWait=motion.stationPath(motion.lead+lag)
  const later=motion.stationPath(motion.lead+lag+250)
  assert(later.span-atWait.span>.004&&later.phase>atWait.phase)
  const start=motion.lead+lag
  const at=motion.stationPath(start),before=motion.stationPath(start-.632)
  const next=motion.stationPath(start,.001,4)
  const axes=['span','phase','sway','lift','bank']
  for(const k of axes)assert(Math.abs(next[k]-2*at[k]+before[k])<.0001,k)
  let prev=at
  for(let i=1;i<=20;i++){
   const cur=motion.stationPath(start,i/20,4)
   assert(Math.hypot(...axes.map(k=>cur[k]-prev[k]))>.002)
   assert(cur.phase>=prev.phase&&cur.span>prev.span)
   assert(cur.sway<=prev.sway,"No second sideways kick while closing on the hull")
   prev=cur
  }
  assert.equal(prev.phase,1)
 }
 assert(view.includes('active.elapsed=Math.max(active.elapsed,14)'))

 frame(21*450)
 await ready
 assert(!source.anchor.waiting)
 assert(!source.anchor.paintHull&&!source.anchor.push)
 assert.deepEqual(hull,[1])
 assert.equal(+layer.style.opacity,reverse?0:1)
 assert(!layer.style.maskImage)
 assert(!layer.style.transform&&!layer.style.clipPath)
}
assert(view.includes('if(e.fromSalon&&e.fly)'))
console.log('Space Age can start while the salon zoom is still running, without a WebGL readback')

// A cached v180/181 parent invokes paint before assigning entry.
// Use the same dimensions and effective render target as the phone report.
let cleared
const legacy=frameElement.departure()
legacy.paint({canvas:{width:505,height:842},clearRect(...args){cleared=args}},true)
assert.deepEqual(cleared,[0,0,505,842])
assert.doesNotThrow(()=>legacy.paint(null,false))
assert(!view.includes('source.paint('))
for(const file of ['index.html','study.html']){
 const shell=fs.readFileSync('dist/'+file,'utf8')
 const module=shell.match(/id="roomCode"[^>]+src="(study\/view-[a-f0-9]+\.js)"/)[1]
 const bundle=shell.match(/href="(study\/counter-[a-f0-9]+\.js)"/)[1]
 assert(shell.includes('href="'+module+'"'))
 assert(view.includes("import('./"+bundle.slice(6)+"')"))
 assert.equal(fs.readFileSync('dist/'+module,'utf8'),view)
 assert.equal(fs.readFileSync('dist/'+bundle,'utf8'),counter)
 assert.equal(shell.match(/build:(\d+),initial/)[1],shell.match(/projection\.css\?v=(\d+)/)[1])
}
console.log('Legacy departure and pinned launch modules passed')

// The same off-axis miniature must stay under the camera through fast
// and slow handoffs. No title screen or WebGL snapshot on this route.
active.close()
assert(!counter.includes('palaceVeil')&&html.includes('window.dismissPalace=palaceVeil'))
const main=element('main'),classes=new Set()
env.document.body.classList=classes
classes.remove=classes.delete
env.document.querySelector=selector=>selector==='#palace-orb'?{
 getBoundingClientRect:()=>({left:8,top:201,width:144,height:144})
}:selector==='main canvas + canvas'?main:selector==='main canvas'?element('canvas'):null
env.navigator.connection.saveData=false
for(const elapsed of [750,950,1200,2600,6400,30000,126150]){
 let returns=0,callback,stopped=false,step
 main.animate=()=>assert.fail('The room must stay still')
 env.requestAnimationFrame=fn=>{callback=fn;return 12}
 env.cancelAnimationFrame=()=>{stopped=true}
 env.Dm(false,(fly,source)=>{assert(fly);source.commit();returns++},null,()=>p=>{step=p})
 const modal=active,child=modal.child
 assert(classes.has('boarding')&&classes.has('salon-approach'))
 child.animate=()=>assert.fail('The window must follow rendered frames')
 for(let t=0;t<=Math.max(elapsed,1200);t+=42)callback(t)
 assert.equal(step.p,1)
 assert(step.span>.74&&step.span<.78)
 const sample=await child.revealCourtyard()
 assert.equal(sample(),0)
 assert(stopped)
 callback(0)
 assert(step.magnify>1.01)
 for(let j=1;j<=19;j++)callback(j*200)
 assert.equal(sample(),14+19*32)
 assert.equal(child.style.opacity,'1')
 assert(child.style.clipPath.startsWith('polygon('))
 assert(step.dive>0&&step.magnify>1)
 assert(classes.has('salon-approach'))
 for(let j=20;j<=30;j++)callback(j*200)
 await Promise.resolve()
 assert(!classes.has('salon-approach')&&!child.style.clipPath)
 let finishWave
 child.departure=()=>({commit(){delete child.departure},openSky(el,reverse){
  assert.equal(el,modal);assert(reverse)
  return new Promise(resolve=>{finishWave=resolve})
 }})
 assert(child.returnToSpace())
 assert(modal.open&&child.inert)
 assert(!child.returnToSpace())
 finishWave();await Promise.resolve()
 assert(!modal.open&&child.inert)
 assert(!child.returnToSpace()&&returns===1)
 for(const timer of timers){timers.delete(timer);timer()}
 assert(!active&&!classes.has('boarding'))
}
env.Dm(false,()=>{})
active.close()
assert(!classes.has('boarding')&&!classes.has('salon-approach')&&!timers.size)
console.log('Continuous miniature approach, slow links and interrupted return passed')

// Both shelves must retain an embedded image even on a failed mesh request.
const atelier=fs.readFileSync('dist/study/atelier.js','utf8')
for(const [code,key,num] of [[counter,'Zu=',1],[counter,'var gp=',2],[atelier,'var Lm=',2],[html,'id="easel"',1]]){
 const part=code.slice(code.indexOf(key)).split(key.includes('easel')?'</button>':';var ')[0]
 const urls=Array.from(part.matchAll(/data:image\/webp;base64,([A-Za-z0-9+/=]+)/g)).slice(0,num)
 assert.equal(urls.length,num)
 for(const [,url] of urls){
  const image=Buffer.from(url,'base64')
  assert.equal(image.toString('ascii',8,12),'WEBP')
  assert(image.length<10000)
 }
}
const data=fs.readFileSync('dist/study/salon-mini.bin')
assert(data.length<160000)
const n=data.readUInt32LE(0),count=data.readUInt32LE(4),index=8+n*10
assert.equal(count,18000)
for(let i=index;i<index+2*count;i+=2)assert(data.readUInt16LE(i)<n)
assert.equal(data.toString('ascii',index+2*count+8,index+2*count+12),'WEBP')
const code=fs.readFileSync('louvre/salon-orb.js','utf8')
assert(counter.includes(code))
let requests=0
const shelf=vm.runInNewContext(code+';portraitSalon',{navigator:{},qe:{smoothstep:()=>1},console:{warn(){}},fetch:async()=>{requests++;throw Error('offline')}})
const plane={userData:{},material:{color:{setRGB(){}},colorWrite:true}}
const updateOrb=shelf(plane,()=>{})
updateOrb(0,1,1)
assert.equal(requests,0)
updateOrb(1,1,2)
await new Promise(resolve=>setImmediate(resolve))
updateOrb(1,1,3)
assert.equal(requests,1)
assert(plane.material.colorWrite)
const {gunzipSync}=await import('node:zlib')
for(const key of ['first','remaining']){
 const base='dist/study/salon/'+key
 assert.deepEqual(gunzipSync(fs.readFileSync(base+'185.bin')),fs.readFileSync(base+'177.json'))
}
console.log('Embedded previews, offline shelf, miniature geometry and compressed frame payloads passed')

const unpack=vm.runInNewContext(html.slice(html.indexOf('function unpackFrames'),html.indexOf(' const original=(file'))+';unpackFrames',{TextDecoder})
for(const key of ['first','remaining']){
 const base='dist/study/salon/'+key
 const compressed=fs.readFileSync(base+'187.bin')
 assert(compressed.length<fs.statSync(base+'185.bin').size)
 const models=unpack(Uint8Array.from(gunzipSync(compressed)).buffer)
 for(const rows of Object.values(models))for(const row of rows)
  for(const i of [1,2])row[i]=Buffer.from(row[i]).toString('base64')
 assert.deepEqual(JSON.parse(JSON.stringify(models)),JSON.parse(fs.readFileSync(base+'177.json')))
}
const restore=vm.runInNewContext(counter.slice(counter.indexOf('function restoreStation('),counter.indexOf('var r1="study/station187.bin"'))+';restoreStation',{TextDecoder})
const bytes=gunzipSync(fs.readFileSync('dist/study/station187.bin'))
assert.deepEqual(Buffer.from(restore(Uint8Array.from(bytes).buffer)),gunzipSync(fs.readFileSync('dist/study/station.bin')))
assert(counter.includes('return a1(restoreStation(r))'))

assert(!counter.includes('beginCourtyard')&&!counter.includes('lendRenderer'))
assert(!html.includes('courtPreview')&&!counter.includes('study/approach'))
for(const night of [true,false]){
 const host=element('dialog')
 const dismiss=env.palaceVeil(host,night,false)
 assert(host.top.innerHTML.includes('Loading Rococo')&&!host.top.innerHTML.includes('Louvre'))
 assert(host.top.style.cssText.includes(night?'#192d48':'#1c483c'))
 let removed=0
 host.top.remove=()=>removed++
 host.top.animate=()=>({finished:new Promise(()=>{})})
 dismiss(true);dismiss(true)
 for(const timer of timers){timers.delete(timer);timer()}
 assert.equal(removed,1)
}
// Reject a shader-key collision even when two finishes share every other
// material setting. Every reused program must produce identical GLSL.
const compiled=new Map()
const customize=vm.runInNewContext(counter.slice(counter.indexOf('function o1(i,e){'),counter.indexOf('async function bp('))+';o1')
const station=gunzipSync(fs.readFileSync('dist/study/station.bin'))
const source=JSON.parse(station.subarray(4,4+station.readUInt32LE(0)))
for(const [,,metalness,,,,name] of source.materials){
 const mat={name,metalness,color:{setHex(){}}}
 customize(mat,[null,null])
 const shader={uniforms:{},vertexShader:'#include <begin_vertex>',fragmentShader:'#include <color_fragment>\n#include <opaque_fragment>'}
 mat.onBeforeCompile(shader)
 const key=mat.customProgramCacheKey()
 if(compiled.has(key))assert.deepEqual(compiled.get(key),shader)
 compiled.set(key,shader)
}
assert(compiled.size<source.materials.length)
console.log(source.materials.length,'station materials use',compiled.size,'custom shader keys')

// A cold courtyard launch from Kumiko must never animate the diner.
const island=fs.readFileSync('dist/island-orb.js','utf8')
const visit=island.slice(island.indexOf('  frame.visitWorld='),island.indexOf('  back.onclick=close;'))
for(const still of [false,true]){
 let closed=false,resolveWave
 const modal={},frame=element('iframe')
 env.document.querySelector=sel=>sel==='#island-portal'?modal:null
 main.animate=()=>assert.fail('Unrelated shelf in handoff')
 frame.animate=()=>assert.fail("Never magnify the iframe")
 const window={dispatchEvent(e){
  assert.equal(e.type,'visit-salon')
  env.Dm(false,()=>{},null,()=>assert.fail('Diner orbit'))
 }}
 vm.runInNewContext(visit,{frame,modal,window,Event,document:env.document,still,motion,matchMedia:()=>({matches:still}),
  innerWidth:402,innerHeight:671,closing:false,failed:false,close(){closed=true}})
 await frame.visitWorld('rococo',325,390)
 assert(modal.trip.claimed&&!closed)
 const child=active.child
 let next
 env.requestAnimationFrame=f=>{next=f;return 1}
 assert(!closed)
 const clock=await child.revealCourtyard()
 if(!still){
  assert.equal(clock(),0)
  assert.equal(child.style.opacity,'0')
  for(let i=0;i<=29;i++)next(i*500)
  await new Promise(resolve=>setImmediate(resolve))
 }
 assert.equal(child.style.opacity,'1')
 assert(closed)
 active.close()
}
console.log('Kumiko stays opaque through courtyard readiness and window dive, including reduced motion')
