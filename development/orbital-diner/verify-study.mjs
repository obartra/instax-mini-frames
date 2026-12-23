import {packWorlds} from './world-layout.js'
import {landing,cruiseAt} from './inertia.mjs'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import vm from 'node:vm'
const source=fs.readFileSync('dist/study/view.js','utf8').replace(/^import .*\n/,'')
const markup=fs.readFileSync('dist/lab.html','utf8')
for(const name of ['day.webp','night.webp','clouds.webp','counter.js','hatch.webp','cafe.webp','rings.png','day.svg','night.svg','layout.jpg','layout-night.jpg','room.jpg','room-night.jpg','plan.jpg','passenger.mp4','avian.mp4','heavyweight.mp4']){
 assert(fs.statSync('dist/study/'+name).size>1000)
}
const boot=markup.split('<script id="initialTheme">')[1].split('</script>')[0]
for(const [search,saved,system,expected] of [['?sky=day','night',true,'day'],['?night','day',false,'night'],['','day',true,'day'],['',null,true,'night'],['',null,false,'day']]){
 const dataset={}
 vm.runInNewContext(boot,{URLSearchParams,location:{search},document:{documentElement:{dataset}},localStorage:{getItem:()=>saved},matchMedia:()=>({matches:system})})
 assert.equal(dataset.theme,expected)
}
for(const supported of [false,true]){
 const queue=new Map(),timers=new Map(),noop=()=>{}
 let clock=0,id=0,reduced=false
 const schedule=(map,f)=>{map.set(++id,f);return id}
 const tick=dt=>{
  clock+=dt
  for(const [key,f] of [...queue])if(queue.delete(key))f(clock)
 }
 const gl=new Proxy({getShaderParameter:()=>true,createTexture:()=>({})},{get:(o,k)=>o[k]||noop})
 const el=()=>({setAttribute(k,v){this[k]=v},style:{},setPointerCapture:noop})
 const doc={},find=k=>doc[k]??=el()
 find('canvas').getContext=type=>supported||type==='2d'?gl:null
 for(const name of ['modes','sun']){
  const html=markup.split('id="'+name+'"')[1].split('</nav>')[0]
  find('#'+name).children=Array.from(html.matchAll(/<button[^>]*>/g),el)
 }
 const descriptions=[el(),el(),el()]
 const meters=[el(),el(),el()]
 find('#lights').querySelectorAll=k=>k==='meter'?meters:descriptions
 const env=vm.createContext({URLSearchParams,landing,cruiseAt,document:{hidden:true,querySelector:find,documentElement:{dataset:{}}},window:{},location:{search:'',hash:'#lights',pathname:'/study'},history:{replaceState:noop},performance:{now:()=>clock},innerWidth:390,innerHeight:844,devicePixelRatio:3,Image:class{set src(v){this.onload()}},matchMedia:()=>({get matches(){return reduced}}),requestAnimationFrame:f=>schedule(queue,f),cancelAnimationFrame:i=>queue.delete(i),setTimeout:f=>schedule(timers,f),clearTimeout:i=>timers.delete(i)})
 const cold=vm.createContext({...env,window:{},innerWidth:0,innerHeight:0,location:{...env.location,hash:'#stations',search:'?sky=night'}})
 vm.runInContext(source,cold)
 find('#guide').style.setProperty=noop
 vm.runInContext('foreground={ready:()=>true,canvas:{},render(){}};innerWidth=402;innerHeight=671;resize();draw()',cold)
 assert(vm.runInContext('yaw===341&&projection===0&&Number.isFinite(h)',cold))
 assert(find('#guide').hidden)
 queue.clear();timers.clear()
 vm.runInContext(source,env)
 for(const [query,saved,expected] of [['?night','day',1],['?sky=day','night',0],['','night',1],['?day','night',0]]){
  env.location.search=query
  env.localStorage={getItem:()=>saved}
  assert.equal(vm.runInContext('initialLighting()',env),expected)
 }
 env.location.search=''
 delete env.localStorage
 const finish=()=>{for(const [key,f] of timers){timers.delete(key);f()}tick(3000);assert.equal(queue.size,0)}
 const click=(name,i)=>{find('#'+name).children[i].onclick();finish()}
 finish()
 assert.equal(find('#lights').hidden,false)
 const theme=env.document.documentElement.dataset
 assert.equal(theme.theme,'day')
 env.history.replaceState=()=>{throw Error('Embedded history unavailable')}
 find('#sun').children[1].onclick()
 tick(80)
 assert(meters[1].value<1,'First touch must begin changing the scene')
 env.history.replaceState=noop
 tick(380)
 assert.equal(theme.theme,'night')
 const partial=meters.map(m=>m.value)
 assert(partial[0]<1&&partial[0]>0&&partial[1]<1&&partial[2]>.21)
 find('#sun').children[0].onclick()
 assert.deepEqual(meters.map(m=>m.value),partial)
 finish()
 assert.equal(meters[0].value,1)
 click('sun',1);assert.match(descriptions[0].textContent,/planet/)
 click('modes',0)
 const canvas=find('canvas'),angleNow=()=>vm.runInContext('yaw',env)
 const start={isPrimary:true,pointerId:1,button:0,clientX:300,clientY:10}
 canvas.onpointerdown(start)
 canvas.onpointermove({...start,clientY:560})
 assert.equal(angleNow(),341)
 canvas.onpointermove({...start,clientX:120})
 assert.equal(angleNow(),11)
 canvas.onlostpointercapture(start);finish()
 assert.equal(angleNow(),11) // Free between stations.
 const wheel=dx=>canvas.onwheel({deltaX:dx,deltaY:0,preventDefault:noop})
 const key=(dir='Right')=>env.window.onkeydown({key:'Arrow'+dir,preventDefault:noop})
 wheel(-180);finish();assert.equal(angleNow(),341)
 wheel(12);finish();assert.equal(angleNow(),343)
 wheel(36);finish();assert.equal(angleNow(),344) // Clamp to the near edge of the gallery.
 wheel(58*6+2160*3)
 canvas.onwheel({deltaX:3,deltaY:70,preventDefault:noop})
 assert.equal(angleNow(),42)
 finish();assert.equal(angleNow(),52)
 wheel(128*6);finish();assert.equal(angleNow(),180)
 key('Left');finish();assert.equal(angleNow(),55)
 assert(Math.tan((82.3-angleNow())*Math.PI/180)<.59)
 key();tick(500);assert(angleNow()>55&&angleNow()<180);finish();assert.equal(angleNow(),341)
 key('Left');tick(500);assert(angleNow()<341&&angleNow()>180);finish();assert.equal(angleNow(),55)
 assert(Math.tan((82.3-angleNow())*Math.PI/180)<.59)
 for(const bearing of [341,55]){key();finish();assert.equal(angleNow(),bearing)}
 env.innerWidth=1440;env.innerHeight=900;env.window.onresize()
 const position=az=>.5+Math.tan((az-angleNow())*Math.PI/180)/(2*.59*1.6)
 assert(Math.abs(position(49)-.34)<.001)
 key('Left');finish()
 assert(Math.abs(position(-6)-.595)<.001)
 const centered=angleNow()
 wheel(5*900/65);finish()
 assert(Math.abs(angleNow()-centered-5)<.001)
 wheel(6*900/65);finish()
 assert(Math.abs(angleNow()-centered-7)<.001)
 key();tick(150)
 env.innerWidth=390;env.innerHeight=844;env.window.onresize()
 finish();assert.equal(angleNow(),55)
 assert(Math.tan((82.3-angleNow())*Math.PI/180)<.59)
 key('Left');tick(240)
 const mid=angleNow()
 canvas.onpointerdown(start);finish();assert.equal(angleNow(),mid)
 canvas.onpointerup(start);finish()
 wheel(180);const angle=angleNow()
 click('modes',1);assert.equal(angleNow(),angle)
 wheel(120);finish();assert.equal(angleNow(),(angle+20)%360)
 reduced=true
 find('#sun').children[0].onclick()
 assert.equal(theme.theme,'day')
 assert.equal(meters[0].value,1)
 assert.equal(queue.size,0)
 if(supported){
  const tap={...start,type:'pointerup',clientX:195,clientY:422}
  vm.runInContext('yaw=77;pitch=2.1',env)
  const press=()=>{canvas.onpointerdown(tap);canvas.onpointerup(tap)}
  const pos=()=>vm.runInContext('hatchPosition(performance.now())',env)
  press()
  assert.equal(pos(),1)
  press()
  assert.equal(pos(),0)
  reduced=false
  press()
  tick(575)
  assert.equal(pos(),.5)
  press()
  assert.equal(pos(),.5)
  tick(575)
  assert.equal(pos(),0)
  press()
  tick(1650)
  assert.equal(pos(),1)
  reduced=true
  press()
  vm.runInContext('pitch=-6',env)
  for(const [bearing,key] of [[131,'camera'],[164,'tube']]){
   vm.runInContext('yaw='+bearing,env)
   canvas.onpointerdown(tap);canvas.onpointerup(tap)
   assert.equal(vm.runInContext('triggers.'+key,env),clock)
  }
  canvas.onpointerdown(tap);canvas.onpointerup(tap)
  assert(vm.runInContext("triggers.tube",env)<0)
  vm.runInContext('yaw=180',env)
  reduced=false
  const due=vm.runInContext('nextVisit',env)
  canvas.onpointerdown(tap);canvas.onpointerup(tap)
  assert.equal(vm.runInContext('nextVisit',env),due)
  env.document.createElement=()=>({readyState:2,play:()=>Promise.resolve(),pause:noop})
  env.document.hidden=false
  assert.equal(vm.runInContext("passerby(nextVisit,false)",env),0)
  assert.equal(vm.runInContext("passerby(nextVisit,true)",env),1)
  assert.equal(vm.runInContext("passenger.muted && passenger.playsInline",env),true)
  assert.match(vm.runInContext('passenger.src',env),/heavyweight.mp4/)
  vm.runInContext('passenger.onended();passerby(nextVisit,true)',env)
  assert.match(vm.runInContext('passenger.src',env),/avian\.mp4/)
  vm.runInContext("passenger.onended()",env)
  const gap=vm.runInContext("nextVisit",env)-clock
  assert.ok(gap>=43000&&gap<=73000)
  vm.runInContext("passerby(nextVisit,true)",env)
  assert.match(vm.runInContext("passenger.src",env),/passenger\.mp4/)
  vm.runInContext("passenger.onended()",env)
  env.document.hidden=true
  vm.runInContext('yaw=131',env)
  tick(100)
  canvas.onpointerdown(tap)
  canvas.onpointermove({...tap,clientX:206})
  canvas.onpointerup(tap)
  finish()
  assert.ok(vm.runInContext('triggers.camera',env)<clock)
  env.document.hidden=false
  vm.runInContext("yaw=354;draw()",env)
  assert.equal(queue.size,1)
  tick(55)
  assert.equal(queue.size,1)
  env.document.hidden=true
  tick(55)
  assert.equal(queue.size,0)
 }
 click('modes',0)
 vm.runInContext('yaw=stops[0];globalThis.delta=0;foreground={ready:()=>true,canvas:{},render(){},step(n){delta+=n},wheel(px){delta+=px},scrub(x,v){if(v!==undefined)delta=Math.round(x)}}',env)
 for(let i=0;i<16;i++)canvas.onwheel({deltaX:0,deltaY:92,preventDefault:noop})
 assert.equal(env.delta,16*92)
 finish()
 canvas.onwheel({deltaX:0,deltaY:-105,preventDefault:noop});finish()
 assert.equal(env.delta,16*92-105)
 canvas.onpointerdown(start)
 canvas.onpointermove({...start,clientY:150})
 canvas.onpointerup({...start,type:'pointerup',clientY:150})
 assert.equal(env.delta,1)
 env.delta=0
 assert.equal(angleNow(),341)
 vm.runInContext(`foreground.hit=()=>'pick:1'
 foreground.motion=(action)=>action==='release'?1:undefined
 foreground.pick=n=>delta+=n`,env)
 canvas.onpointerdown({...start,clientX:90})
 canvas.onpointermove({...start,clientX:250})
 canvas.onpointerup({...start,type:'pointerup',clientX:250})
 assert.equal(env.delta,1)
 assert.equal(angleNow(),341)
 if(supported){
  vm.runInContext('foreground.open=route=>globalThis.opened=route',env)
  vm.runInContext("foreground.hit=()=>'color';interact({})",env)
  finish()
  assert.equal(env.opened,undefined)
  assert.equal(angleNow(),341)
  vm.runInContext('turn(stops[0])',env)
  finish()
  env.document.createElement=()=>({getContext:()=>gl})
  reduced=false
  vm.runInContext(`foreground.hit=()=>'tube'
   foreground.print=()=>({photo:{image:{},repeat:{x:1,y:1}},frame:{}})
   triggers.tube=-1e6;interact({})`,env)
  assert(vm.runInContext('!!printTexture',env))
  clock+=2600
  vm.runInContext('interact({});interact({})',env)
  assert(vm.runInContext('releasedAt!==null&&triggers.tube<0',env))
  clock+=1080
  vm.runInContext('draw()',env)
  assert(vm.runInContext('releasedAt!==null&&!!printTexture',env))
  clock+=30
  vm.runInContext('draw()',env)
  assert(vm.runInContext('releasedAt===null&&!printTexture',env))
  reduced=true
  vm.runInContext('interact({});interact({})',env)
  assert(vm.runInContext('releasedAt===null&&!printTexture',env))
  reduced=false
 }
 if(supported){
  const events=[]
  Object.assign(find('#startup'),{classList:{add:x=>events.push(x)},style:{setProperty:noop},addEventListener:noop,removeEventListener:noop,remove:noop})
  // Delay the clouds and the booth independently of the other textures.
  vm.runInContext('readyShown=false;const cloudsLate=textures[2],cafeLate=textures[4];textures[2]=textures[4]=null;draw()',env)
  assert.deepEqual(events,[])
  vm.runInContext('textures[2]=cloudsLate;draw()',env)
  assert.deepEqual(events,['orbit'])
  vm.runInContext('textures[4]=cafeLate',env)
  for(const action of ['finish','skip','reduce']){
   reduced=action==='reduce'
   events.length=0
   vm.runInContext('readyShown=false;orbitStart=performance.now();draw()',env)
   if(!reduced){
    assert.deepEqual(events,['forming'])
    tick(760)
    assert(vm.runInContext('assembly!==null&&!readyShown',env))
    if(action==='skip')vm.runInContext('skipAssembly()',env)
    else tick(850)
   }
   assert(vm.runInContext('assembly===null&&readyShown',env))
   assert.deepEqual(events,reduced?['ready']:['forming','ready'])
  }
  find('#guide').style.setProperty=noop
  reduced=true
  vm.runInContext('yaw=stops[1];readyShown=false;projection=0;document.querySelector("#guide").hidden=true;draw()',env)
  assert.equal(find('#guide').hidden,false,'Reduced-motion printer must reveal guide on first complete draw')
  reduced=false
  for(const [w,h] of [[390,844],[402,671],[1400,850]]){
   env.innerWidth=w;env.innerHeight=h
   vm.runInContext('yaw=stops[1];foreground.render=s=>globalThis.view=s;resize()',env)
   vm.runInContext('foreground.gallery=amount=>({mix:amount,zoom:.46,tilt:.05});yaw=collectionYaw();draw()',env)
   assert.equal(env.view.yaw,angleNow())
   assert.equal(env.view.gridMix,1)
   assert(!env.view.focused)
   const center=angleNow()
   for(const offset of [-14,-52,-149,-42,0,20,15,0]){
    env.angle=center+offset
    vm.runInContext('yaw=angle;draw()',env)
    assert.equal(env.view.yaw,center+offset)
    if(offset===-149)assert.equal(env.view.gridMix,0)
   }
   vm.runInContext('foreground.station=()=>{};foreground.hit=()=>null;yaw=collectionYaw();draw()',env)
   const stops=vm.runInContext('stationStops()',env)
   assert.equal(stops.length,4)
   for(const i of [1,2,3,0]){
    key();for(let n=0;n<90;n++)tick(40)
    assert(Math.abs(angleNow()-stops[i])<.001,'Station '+i+' '+angleNow())
   }
   // Project the tube at the back using the raised lens, then hit-test its upper end.
   const tube=vm.runInContext(`(()=>{
    yaw=180;draw()
    const {zoom,tilt}=renderedLens
    const x=Math.tan(-16.6*rad),y=Math.tan(10*rad)*Math.hypot(1,x)
    const c=Math.cos(tilt*rad),s=Math.sin(tilt*rad),z=c+s*y
    const hit=target({clientX:innerWidth/2+x*innerHeight/(2*z*zoom),clientY:innerHeight/2-(c*y-s)*innerHeight/(2*z*zoom)})
    yaw=collectionYaw();draw()
    return hit
   })()`,env)
   assert.equal(tube,'tube')
   // Pause over the sleeping cat and tap the scenery on both aisle crossings.
   for(const dir of ['Left','Right']){
    key(dir);tick(dir==='Left'?(w<h?647:795):(w<h?340:425))
    assert(Math.abs(angleNow()-216)<25,'Cross the booth '+angleNow())
    canvas.onpointerdown(start)
    canvas.onpointerup({...start,type:'pointerup'})
    for(let n=0;n<90;n++)tick(40)
    assert.equal(angleNow(),stops[dir==='Left'?3:0])
   }
   key();tick(120)
   canvas.onpointerdown(start)
   const hold=angleNow()
   tick(220)
   assert.equal(angleNow(),hold)
   canvas.onpointerup({...start,type:'pointercancel'})
   for(let n=0;n<90;n++)tick(40)
   vm.runInContext('delete foreground.station;delete foreground.gallery;yaw=stops[0];draw()',env)
   assert.equal(env.view.gridMix,0)
   vm.runInContext('yaw=stops[1];draw()',env)
   for(const aim of [1,0]){
    env.aim=aim
    vm.runInContext('foreground.assembling=()=>aim;draw()',env)
    for(let n=0;n<45;n++){
     tick(40)
     assert(env.view.focused)
    }
    assert.equal(vm.runInContext('pan',env),aim)
    if(aim){
     const screenX=.5+.5*Math.tan((132-env.view.yaw)*Math.PI/180)/(env.view.h*w/h)
     assert(Math.abs(screenX-(w>h?.74:.5))<.001)
     assert(Math.abs(vm.runInContext('stationStops()[2]',env)-env.view.yaw)<1e-6)
     for(const fraction of [0,.25,.5,.75,1]){
      env.fraction=fraction
      vm.runInContext('yaw=printerYaw+(stops[1]-printerYaw)*fraction;draw()',env)
      assert.equal(env.view.projection,1)
      assert(!find('#guide').hidden)
      if(fraction===.5)assert(!env.view.focused)
     }
     vm.runInContext('yaw=printerYaw;draw()',env)
     for(let j=0;j<15;j++)tick(40)
     assert(!find('#guide').hidden)
     vm.runInContext('yaw=stops[1];draw()',env)
    }
   }
  }
 }
 vm.runInContext('foreground=undefined',env)
 click('modes',2);assert.equal(find('#plan').hidden,false)
 click('modes',3);assert.equal(find('#lights').hidden,false)
}
console.log('Study lighting, station bearings, fixed camera and fallback passed')

{
 const events={},els={},element=id=>els[id]??={querySelector:element,showModal(){this.open=true},close(){this.open=false}}
 const window={addEventListener:(k,fn)=>events[k]=fn}
 let copied
 const context=vm.createContext({window,document:{getElementById:element,querySelector:element,addEventListener:window.addEventListener},
  innerWidth:402,innerHeight:671,devicePixelRatio:3,performance:{now:()=>123},URL,
  location:{origin:'https://example.test',href:'https://example.test/study?secret=1234'},
  navigator:{clipboard:{writeText:async str=>{copied=str}}},setTimeout:()=>1,clearTimeout(){}})
 vm.runInContext(markup.split('<script>')[1].split('</script>')[0],context)
 events.error({target:window,filename:'https://example.test/study/view.js?secret=xxx',message:'sensitive',error:new TypeError('sensitive'),lineno:2,colno:44})
 assert(element('report').open)
 await element('copyReport').onclick({target:element('copyReport')})
 assert.equal(JSON.parse(copied).events[0].reason,'TypeError in view.js 2:44')
 assert.doesNotMatch(copied,/secret|sensitive|example.test/)
 element('dismissReport').onclick()
 assert(!element('report').open)
 window.dinerReady()
 element('diagnostics').onclick()
 assert(JSON.parse(element('textarea').value).ready)
}

// Bound the actual spherical silhouettes, including perspective and drift.
{
 const T=await import('three'),scene=new T.Scene(),rad=Math.PI/180
 const counter=fs.readFileSync('study-counter.js','utf8')
 const env=vm.createContext({T,scene,rad,packWorlds})
 const layout=vm.runInContext(source.slice(source.indexOf('function rearLens('),source.indexOf('function stationLens('))+
  counter.slice(counter.indexOf('function worldShelf('),counter.indexOf('export function install('))+
  'worldShelf(scene,rearLens)',env)
 const rear=vm.runInContext('rearLens',env)
 for(const [w,h] of [[320,568],[375,812],[402,671],[430,932],[768,1024],[820,810],[1024,768],[844,390],[932,430],[1440,900],[2560,1080],[1920,1080],[390,844],[3440,1440],[740,360]]){
  env.innerHeight=h;env.innerWidth=w
  const a=w/h,{zoom,tilt}=rear(a)
  const rects=[[0,0,Math.min(w*.55,312),63],[w-69,0,w,65],[0,h-80,w,h]]
  env.document={querySelectorAll:()=>rects.map(([left,top,right,bottom])=>({getBoundingClientRect:()=>({left,top,right,bottom})}))}
  const hatch=[w/2-.222*h/zoom,h*(.5+Math.tan((tilt-16)*rad)/(2*zoom)),w/2+.096*h/zoom,h]

  for(let ms=0;ms<6400;ms+=100){
   layout({yaw:132,a,h:zoom},ms)
   assert(!scene.children[0].visible)
   layout({yaw:180,a,h:zoom},ms)
   assert(scene.children[0].visible)
   const bounds=scene.children[0].children.map(g=>{
    const {x,y,z}=g.position,r=g.scale.x
    const extent=(q,mid)=>{
     const k=h/(2*zoom),center=mid-k*q/z
     const radius=k*r/Math.sqrt(z*z-r*r)
     return [center-radius,center+radius]
    }
    return [...extent(x,w/2),...extent(-y,h/2)]
   })
   assert.equal(bounds.length,6)
   for(const [i,[l,r,t,b]] of bounds.entries()){
    const info=JSON.stringify({w,h,ms,i,l,r,t,b})
    const x=(l+r)/2,y=(b+t)/2,radius=(r-l)/2
    assert(l>0&&r<w&&t>0&&b<h*(.5+Math.tan(tilt*rad)/(2*zoom)),info)
    for(const [left,top,right,bottom] of [...rects,hatch])
     assert(Math.hypot(Math.max(left-x,0,x-right),Math.max(top-y,0,y-bottom))>radius,info)
    assert(r-l>.57*Math.max(...bounds.map(([l,r])=>r-l)),info)
    for(const [left,right,top,bottom] of bounds.slice(0,i))
     assert(Math.hypot(x-(left+right)/2,y-(top+bottom)/2)>radius+(right-left)/2,info)
   }
  }
 }
}
