import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import {runInNewContext as run} from 'node:vm'
const base=new URL('../public/',import.meta.url)
const src=readFileSync(new URL('cast/world.mjs',base),'utf8')
function part(a,b){const start=src.indexOf(a),end=src.indexOf(b,start);assert(start>=0&&end>start);return src.slice(start,end)}
const engine=await import(new URL('island-engine.js',base))
const {loop}=await import(new URL('study/room-plan.mjs',base))
const plan=loop(['gallery','workshop','picker'])
const {smooth,clamp}=await import(new URL('cast/path.mjs',base))
const noop=()=>{}
function context(){
 const controls={}
 return {revealAt:undefined,handheld:false,cancelAnimationFrame:noop,document:{activeElement:{closest:noop},body:{}},...engine,plan,smooth,clamp,window:{kumikoSlot:noop},canvas:{dataset:{view:'workshop'},style:{}},$:id=>controls[id]??={append(x){(this.children??=[]).push(x)},replaceChildren(){this.children=[]}},store:{paint:noop},reduce:true,time:5,detail:false,turning:false,zoom:0,animation:0,printing:1,focus:0,goal:1,t:1,draw:noop,look:noop,requestAnimationFrame:f=>f(1000),inspect:noop,runStep:noop,progress:.47,playing:false}
}
let failures=0,total=0
async function test(label,func){total++;try{await func();console.log('pass',label)}catch(e){failures++;console.log('FAIL',label,e.message)}}
const {mount:backMount,flatBack}=await import(new URL('cast/mount.mjs',base))
const {tools}=await import(new URL('cedar-bench.js',base))
const benchTest=readFileSync(new URL('../island/check-bench.mjs',import.meta.url),'utf8')
const supported=run('('+benchTest.slice(benchTest.indexOf('function supported('),benchTest.indexOf('for(const [index,frame]'))+')')
const artwork=part('let dayWall','const foot=')
function fixture(){
 const c=context()
 Object.assign(c,{map:{},skin:{},shade:{},patch:noop,faces:[],tide:true,lighting:noop,baths:{load:async()=>{}},texture:async()=>new engine.Texture()})
 run(artwork,c)
 return c
}
await test('bath loading recovers after a transient image failure',async()=>{
 const c=fixture()
 let calls=0
 c.baths.load=async()=>{if(++calls===1)throw Error('offline')}
 await assert.rejects(c.finishRoom(),/offline/)
 await c.finishRoom()
 await c.finishRoom()
 assert.equal(calls,2)
})
await test('contact error uses shadow fallback',async()=>{
 const c=fixture()
 c.tide=false
 c.texture=async()=>{throw Error('missing contact')}
 await c.finishRoom()
 assert.equal(run('contact',c),c.map)
})
for(const [name,n] of [['greco',8],['cast',10]])await test(name+' retry has exactly '+n+' frames and both back methods register to their meshes',async()=>{
 const c=fixture()
 const file=s=>readFileSync(new URL(s,base))
 const data=file(name+'/frames.bin')
 let broken=true
 Object.assign(c,{tide:name==='greco',folder:name+'/',fetch:async url=>({json:async()=>JSON.parse(file(url)),arrayBuffer:async()=>data.buffer.slice(data.byteOffset,data.byteOffset+(broken?Math.floor(data.length*.78):data.length))}),wall:new engine.Group(),group:p=>{let o=new engine.Group();p.add(o);return o},add:(p,o,x=0,y=0,z=0)=>{p.add(o);o.position.set(x,y,z);return o},backing:noop,document:{createElement:tag=>tag==='canvas'?{getContext:()=>({
  beginPath:noop,rect(x,y,w,h){assert(w>0&&w<128&&y>=0&&y<128);this.lines=(this.lines||0)+1},
  fill(){assert(this.lines>=90);assert.equal(this.shadowOffsetX,128)}
 })}:{}},frames:[],ready:false,layout:noop,shelf:noop})
 Object.assign(c,{box:new engine.Box(),paperStock:new engine.Standard(),reverse:new engine.Standard(),group:p=>c.add(p,new engine.Group()),mid:new engine.Standard(),backMount,flatBack,bench:new engine.Group(),kit:null,mould:null,reelRack:{userData:{setPair:noop}},galleryGain:1})
 c.store.get=noop
 run(src.split('\n').find(l=>l.startsWith('const solid=')),c)
 run(part('function backing(', 'async function load'),c)
 run(part('function resetKit()', 'function applyPose('),c)
 run(part('async function load','let zoom='),c)
 await assert.rejects(c.load(),/bounds|offset|length|outside/i)
 assert(c.$('targets').children?.length>0)
 broken=false
 await c.load()
 assert.equal(c.wall.children.length,n)
 assert.equal(c.$('targets').children.length,n)
 const tableY=c.tide?0:-.0015
 const pose=tools(c.bench,{single:true,tableY}),glue=c.bench.children.at(-1)
 for(c.index=0;c.index<n;c.index++)for(c.castMode of [false,true]){
  c.resetKit()
  const kit=c.kit,back=kit.children[1],discs=kit.children[3]
  pose(kit,3,1)
  const label=name+' '+c.index+' cast='+c.castMode
  for(const disc of discs.children){
   const q=back.worldToLocal(disc.getWorldPosition(new engine.V()))
   const pos=back.geometry.attributes.position
   assert(Math.abs(q.z-(c.castMode?-.00625:-.0048125))<.000001)
   let points=0
   for(let j=0;j<pos.count;j++){
    if(Math.abs(pos.getZ(j)-(c.castMode?-.0047:-.0033))>.000002)continue
    const r=Math.hypot(pos.getX(j)-q.x,pos.getY(j)-q.y)
    if(r<.006){assert(Math.abs(r-.00315)<.00005,label+' pocket radius '+r);points++}
   }
   assert(points>10,label+' missing pocket at '+q.toArray())
  }
  pose(kit,4,1)
  for(const bead of glue.children.slice(0,4))for(let i=0;i<=24;i++){
   const q=back.worldToLocal(bead.localToWorld(new engine.V(i*.5,0,0)))
   assert(supported(back.geometry,q.x,q.y,q.z),label+' unsupported bead '+q.toArray())
  }
  pose(kit,6,0)
  const floor=c.bench.worldToLocal(back.localToWorld(new engine.V(0,0,back.geometry.boundingBox.min.z)))
  assert(Math.abs(floor.y-tableY)<.00004,label+' contact')
  assert.equal(kit.children[2].position.y>0,kit.userData.loading==='top')
 }
})
await test('resize reapplies paused pose at new scale',()=>{
 const c=context(),calls=[]
 Object.assign(c,{a:0,W:0,H:0,innerWidth:844,innerHeight:390,host:null,cam:new engine.Camera(),render:{setSize:noop,setPixelRatio:noop},ready:true,arrange:noop,place:noop,layout(){c.scale=Math.min(3.22,3.92*c.a)},devicePixelRatio:3,budgets:{pixelCount:1550000},kit:{},mould:null,program:[{id:1}],step:0,applyPose:(k,m,ch,p)=>calls.push([c.scale,ch.id,p])})
 run(part('function resize()','let reelRack')+';resize()',c)
 assert.deepEqual(calls,[[3.22,1,.47]])
})
await test('Greco mobile drag shares a frame and restores resolution on release',()=>{
 const c=context(),queue=new Map(),ratios=[]
 let id=0,now=0
 Object.assign(c,{tide:true,handheld:true,reduce:false,W:390,H:844,lake:null,
  render:{getPixelRatio:()=>ratios.at(-1)??1.6,setPixelRatio:x=>ratios.push(x)},
  requestAnimationFrame:f=>{queue.set(++id,f);return id},cancelAnimationFrame:i=>queue.delete(i),
  showBench:noop,drag:{id:1,start:1,target:c.canvas,x:100,y:200,spin:false},
  e:{type:'pointerup',pointerId:1,clientX:88,clientY:200}})
 run(part('const galleryLabel=','function inspect(')+part('let panRatio=','function navigate(')+part('function pan(','for(const area')+';pan(e);pan(e)',c)
 assert.equal(queue.size,1)
 assert.ok(ratios[0]**2*c.W*c.H<=440001)
 assert.equal(c.$('info').hidden,true)
 run('release(e)',c)
 while(queue.size&&now<2000){const [i,f]=queue.entries().next().value;queue.delete(i);f(now+=16)}
 assert.equal(queue.size,0)
 assert.equal(ratios.at(-1),1.6)
 assert.equal(c.$('info').hidden,false)
})
function gesture({detail=false,playing=false,dx=-12,type='pointerup',reduce=true}={}){
 const c=context(),calls=[]
 let now=0
 Object.assign(c,{tide:false,detail,playing,reduce,requestAnimationFrame:f=>f(now+=16),W:390,lake:null,showBench:(at=reduce?1:0,play=!reduce)=>calls.push([at,play]),inspect:()=>{c.detail=false;calls.push('dismissed')},drag:{id:1,start:detail?0:1,target:c.canvas,x:100,y:200,spin:false},e:{type,pointerId:1,clientX:100+dx,clientY:200}})
 run(part('const galleryLabel=','function inspect(')+part('let panRatio=','function navigate(')+part('function pan(','for(const area')+';pan(e);release(e)',c)
 return {calls,goal:c.goal}
}
await test('paused 12px workshop snapback',()=>assert.deepEqual(gesture().calls,[[.47,false]]))
await test('playing workshop pointer cancellation',()=>assert.deepEqual(gesture({playing:true,dx:-120,type:'pointercancel'}).calls,[[.47,true]]))
await test('off-frame cancellation retains inspection',()=>assert.deepEqual(gesture({detail:true,type:'pointercancel'}).calls,[]))
await test('off-frame swipe reaches workshop',()=>assert.deepEqual(gesture({detail:true,dx:-80}).calls,['dismissed',[1,false]]))
await test('off-frame tap dismisses only',()=>assert.deepEqual(gesture({detail:true,dx:0}).calls,['dismissed']))
await test('standard motion workshop pause retained',()=>assert.deepEqual(gesture({reduce:false}).calls,[[.47,false]]))
await test('standard motion interrupted playback resumed',()=>assert.deepEqual(gesture({reduce:false,playing:true,dx:-100,type:'pointercancel'}).calls,[[.47,true]]))
await test('standard motion off-frame swipe reaches workshop',()=>assert.deepEqual(gesture({detail:true,dx:-80,reduce:false}).calls,['dismissed',[0,true]]))
await test('Stalled gallery provides a way back before coverage',()=>{
 const c=context()
 let timer,control,returned=false
 Object.assign(c,{ready:false,started:false,host:'study',resize:noop,load:()=>new Promise(()=>{}),
  requestAnimationFrame:noop,frameElement:{cancelCast(){returned=true}},
  setTimeout(fn,ms){assert.equal(ms,6500);timer=fn},
  document:{createElement:()=>({style:{}}),body:{append(el){control=el}}}})
 run(part('function enter(){','collectionTheme.bind(')+';enter()',c)
 assert.equal(control,undefined)
 timer()
 assert.equal(control.textContent,'Return')
 control.onclick()
 assert(returned)
})
await test('tooling has a closed top at the nozzle, even on backward seeks',async()=>{
 const {deposit}=await import(new URL('cedar-bench.js',base))
 const {tooling}=await import(new URL('cast/foundry.mjs',base))
 for(const kind of ['base','wall','cavity']){
  const sample=new engine.Box(.09,.1,.01);sample.computeBoundingBox()
  const g=tooling(sample,kind)
  const pos=g.attributes.position,original=pos.clone()
  g.userData.source={attributes:{position:original}}
  for(const f of [.1,.5,1,.2,1]){
   const z=g.boundingBox.max.z*f
   deposit(g,z)
   for(let i=0;i<pos.count;i++)assert(Math.abs(pos.getZ(i)-Math.min(z,original.getZ(i)))<1e-8)
   assert(g.index.array.some(i=>Math.abs(pos.getZ(i)-z)<1e-8))
  }
 }
})
console.log(total-failures+'/'+total)
process.exitCode=failures?1:0
