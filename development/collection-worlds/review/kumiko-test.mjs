import {readFileSync} from 'node:fs'
import {runInNewContext as vm} from 'node:vm'
import assert from 'node:assert/strict'
{
 const dir=new URL('../public/',import.meta.url)
 const {V,Color,Attribute}=await import(new URL('island-engine.js',dir))
 const read=name=>readFileSync(new URL(name,dir),'utf8')
 const code=read('island.js'),portal=read('island-orb.js')
 function cut(a,b,s=code){
  const i=s.indexOf(a),j=s.indexOf(b,i)
  assert(i>=0&&j>i,a)
  return s.slice(i,j)
 }
 const title={},env={flight:1,cruise:false,buffered:false,inspect:true,heading:0,closeUp:1,index:4,selection:4,working:false,
   photoButton:{},canvas:{dataset:{}},frames:[],hint:{},updateSamples(){},$:()=>title,faceRoom(t){env.stop=t}}
 vm(cut('function refresh(){','function prepare(){')+cut("$('#worldTitle').onclick=",'const entrances=')+';refresh()',env)
 if(!title.disabled)title.onclick()
 const picker=env.stop===2&&!env.inspect&&env.index===4
 assert.equal(picker,true)
 if(picker){
  Object.assign(env,{dragRoom:null,quiet:{matches:false},request(){},destination:env.stop})
  vm(cut('function drawRoom(dt){','const t=wrapRoom(heading)')+'}',env)
  env.drawRoom(.05);assert.equal(env.heading,0)
  env.closeUp=0
  for(let i=0;i<40;i++)env.drawRoom(.05)
  assert.equal(env.heading,2)
 }
 const garden={tau:2*Math.PI,V,Color,Attribute,sakura:null,anchors:null,budRoots:[],buds:[],petals:[],petalColors:[],height:()=>0,branch(){},shadeCloud:{},groundFlowers(){},bloom:{geometry:{attributes:{}}},opening:{},twig:{position:new V(),scale:new V()}}
 vm(cut('let seed=','let dark=')+code.match(/^const (?:root|wood)=.*$/gm).join('\n')+'\n'+cut('const trunk=[','\n}\nfunction bouquet').replace('if(buffered)await breathe()','')+
 '\nbloom.geometry.attributes.position=new Attribute(new Float32Array(petals.length),3);'+cut('let twigBatch,lastGrowth=','const exteriorBatches=')+';twigBatch=twig',garden)
 const errors=[]
 for(const s of [.82,1.02,1.20]){
  garden.growGarden(s)
  const positions=garden.bloom.geometry.attributes.position
  let max=0
  for(let i=0;i<positions.count;i++){
   const bud=garden.buds[Math.floor(i/13)].clone().multiply(garden.twig.scale).add(garden.twig.position)
   max=Math.max(max,bud.distanceTo(new V().fromBufferAttribute(positions,i)))
  }
  errors.push(max)
 }
 assert.equal(errors.every(e=>e<1e-5),true)
 garden.growGarden(4.48)
 assert(garden.petals.every((n,i)=>Math.abs(garden.bloom.geometry.attributes.position.array[i]-n)<1e-5))
 console.log({picker,buds:garden.buds.length,earlyMaxOffset:errors,finalPose:true})
 for(const kind of ['startup','stall','error','rejected','end','door','hidden']){
  let now=0,watch,plays=0,mounted=false
  const clip={currentTime:0,isConnected:true,style:{},pause(){},play(){return ++plays===2&&kind==='rejected'?Promise.reject():Promise.resolve()},animate(){return {cancel(){}}},remove(){},removeAttribute(){},load(){},playbackRate:1}
  const e={clip,liveOnly:false,frame:{failIsland(){e.failed=true}},performance:{now:()=>now},watch:null,alarm:null,closing:false,failed:false,done:false,mark(){},mount(){mounted=true},arrival:null,
   enterWater:()=>({finished:Promise.resolve()}),roomDelay:()=>0,document:{hidden:false,addEventListener(_,f){this.toggle=f}},clearInterval(){watch=null},setInterval(f){watch=f},setTimeout(){},clearTimeout(){},began:0}
  vm(cut('let painted=false,drift','const stop=()=>',portal)+';completed.then(()=>{ended=true})',e)
  if(kind==='startup'){
   clip.onerror()
   assert.equal(await e.frame.playback,false)
   assert(mounted&&!e.failed)
   continue
  }
  clip.currentTime=.1;clip.onplaying()
  assert.equal(await e.frame.playback,true)
  assert(mounted)
  if(kind==='error')clip.onerror()
  if(kind==='end'){clip.ended=true;clip.onended()}
  if(kind==='stall'){now=2600;watch()}
  if(kind==='hidden'){e.document.hidden=true;e.document.toggle?.();now=5000;e.document.hidden=false;e.document.toggle?.();now+=80;watch()}
  if(kind==='door'){clip.currentTime=6.3;clip.ontimeupdate();now=4000;watch()}
  await Promise.resolve()
  if(['stall','error','rejected'].includes(kind)){
   assert.equal(e.failed&&e.liveOnly,true)
   assert.equal(!!e.ended,false)
  }else if(kind==='end')assert(e.ended&&!e.failed)
  else assert(!e.ended&&!e.failed)
  console.log(kind,e.failed?'retry via live':e.ended?'complete':'waiting')
 }
}
