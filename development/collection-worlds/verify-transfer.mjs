import {build} from 'esbuild'
import assert from 'node:assert/strict'
import * as T from 'three'
import {stage} from './float-path.mjs'
import {readFileSync} from 'node:fs'
const result=await build({entryPoints:['orbit.js'],format:'esm',bundle:true,define:{ULTRA:'false',HALO:'true'},write:false})
const {orbit}=await import('data:text/javascript;base64,'+Buffer.from(result.outputFiles[0].contents).toString('base64'))
const noop=()=>{}
let draw,now=1000
Object.assign(globalThis,{window:{addEventListener:noop,landCabinet:noop},document:{body:{classList:{contains:()=>false,toggle:noop,remove:noop}},querySelector:()=>({getBoundingClientRect:()=>({bottom:62})}),createElement:()=>({}),documentElement:{style:{setProperty:noop}}},ResizeObserver:class{observe(){}},performance:{now:()=>now},requestAnimationFrame:f=>{draw=f;return 1}})
const shapes=Array.from({length:15},(_,i)=>{
 const buf=readFileSync('dist/'+String(i+1).padStart(2,'0')+'.bin'),n=buf.readUInt32LE(0)
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.BufferAttribute(Float32Array.from(new Int16Array(buf.buffer,buf.byteOffset+4,n*3),x=>x*.01),3))
 g.computeBoundingBox()
 const size=g.boundingBox.getSize(new T.Vector3()),group=new T.Group(),face=new T.Mesh(g)
 face.position.copy(g.boundingBox.getCenter(new T.Vector3())).negate()
 group.scale.setScalar(Math.min(1.55/size.x,1.39/size.y));group.add(face)
 return group
})
for(const [w,h] of [[402,662],[390,844],[1280,720],[820,1180]]){
 Object.assign(globalThis,{innerWidth:w,innerHeight:h})
 const cam=new T.PerspectiveCamera(42,w/h,.1,80),buttons=shapes.map(()=>({style:{},firstChild:{style:{}},append:noop}))
 const film={progress:1,arrive:()=>false,update(c,t,b,f,k,x,l,y){
  c.position.z=6.4;c.fov=2*Math.atan(l/2)*180/Math.PI;c.setViewOffset(w/h,1,-x*w/h,y,w/h,1);c.updateProjectionMatrix();return 1
 },shadow:noop,compose:noop,yaw:noop,gate:noop}
 const scanned=[]
 const m={scan:(id,u)=>{assert.ok(u>=0&&u<=1);if(u<1)scanned[id]=u},show:noop,update:noop,frameColor:()=>0,keys:Array.from({length:5},()=>({})),rig:new T.Group(),disc:new T.Group(),body:new T.Group(),name:{},jewels:{tube:{color:new T.Color()},pin:{color:new T.Color()}}}
 const gpu={getDrawingBufferSize:v=>v.set(w,h),setRenderTarget:noop,clear:noop,clearDepth:noop,render(scene){scene.updateMatrixWorld()}}
 const surface={addEventListener(k,f){this[k]=f},setPointerCapture:noop}
 let command=0
 const ring=orbit({gpu,cam,scene:new T.Scene(),film,m,getPosition:()=>1,fetchModel:async i=>shapes[i],game:{gallery:noop,backing:new Promise(noop)}},surface,buttons,noop,{matches:false},k=>command=k)
 // First mesh arrives before the sweep, midway through it, or after the scene.
 film.arrive=()=>film.progress<1
 for(const [j,readyAt] of [[7,.1],[8,.46],[9,1]]){
  let announced=-1;m.show=i=>announced=i
  film.progress=.05;ring.start(j,true,true);draw(now)
  assert(!m.disc.visible&&!m.name.visible)
  film.progress=readyAt;await ring.load(j);draw(now+=20)
  assert.equal(announced,j)
  if(readyAt<.24){
   film.progress=.48;draw(now+=200)
   assert(m.disc.visible&&!shapes[j].parent.visible)
  }else assert(!m.disc.visible)
  film.progress=Math.max(readyAt,.64);draw(now+=20)
  const frame=shapes[j].parent
  assert(!m.disc.visible)
  assert.equal(frame.scale.x,1)
  // A late print now resolves at full size behind the socket scan.
  if(readyAt>=.24)assert(scanned[j]>=0&&scanned[j]<.07)
  for(let t=0;t<400;t+=20){
   draw(now+=20)
   if(readyAt>=.24&&t===140)assert(Math.abs(scanned[j]-T.MathUtils.smoothstep(readyAt===1?180:160,0,310))<.001)
   assert(Math.abs(frame.position.x)<.5&&Math.abs(frame.position.y-.24)<.04)
  }
  assert.equal(frame.scale.x,1)
  film.progress=1;draw(now+=30)
 }
 m.show=noop
 await Promise.all(shapes.map((_,i)=>ring.load(i)))
 // A collection preview must keep the wheel live and restore its original selection.
 let guideAmount=0
 film.reframe=(_,a)=>guideAmount=a
 ring.start(7,true,true);draw(now)
 ring.guide(2,1)
 for(let tick=0;tick<55;tick++)draw(now+=20)
 assert.equal(guideAmount,1)
 assert.equal(ring.exhibit,shapes[2])
 ring.guide(7,0);ring.endGuide()
 for(let tick=0;tick<55;tick++)draw(now+=20)
 assert.equal(ring.exhibit,shapes[7])
 const {cut}=stage(w,h)
 function above(i){
  const group=shapes[i]
  if(!group.parent.visible)return false
  const box=group.children[0].geometry.boundingBox.clone().applyMatrix4(group.children[0].matrixWorld)
  return box.max.y+(cut/h-.5+cam.projectionMatrix.elements[9]/2)*2*Math.tan(cam.fov*Math.PI/360)*(6.4-box.min.z)>0
 }
 for(let i=0;i<15;i++){
  const small=[1,2,3].map(n=>(i+n)%15)
  const rear=[5,6].map(n=>(i+n)%15)
  const previews=[...small]
  ring.start(i,true,true);draw(now)
  assert(above(i)&&previews.every(above))
  // Check the actual projected outlines, including each design's tilt.
  const ranges=small.map(index=>{
   const face=shapes[index].children[0],attr=face.geometry.attributes.position
   let lo=Infinity,hi=-Infinity
   const v=new T.Vector3()
   for(let j=0;j<attr.count;j++){
    const y=v.fromBufferAttribute(attr,j).applyMatrix4(face.matrixWorld).project(cam).y
    lo=Math.min(lo,y);hi=Math.max(hi,y)
   }
   return [lo,hi]
  })
  for(let n=1;n<3;n++){
   const gap=(ranges[n][0]-ranges[n-1][1])*h/2
   assert(gap>=4,JSON.stringify({w,h,i,n,gap}))
  }
  for(const j of rear){
   assert(shapes[j].parent.position.z<0)
   if(j===rear[1])assert.equal(buttons[j].style.pointerEvents,'none')
   const projected=shapes[j].parent.position.clone().project(cam)
   assert(Math.abs(projected.x+cam.projectionMatrix.elements[8])<.02)
   if(j===rear[1]){
    assert(projected.y<.1&&projected.y>-.2)
   }
   assert.equal(buttons[j].style.zIndex,'1')
   const r=shapes[j].parent.rotation
   assert(Math.abs(r.x)>.17&&Math.abs(r.z)>.12)
  }
  const printExit=ring.leave(true)
  const socketCenter=shapes[i].parent.position.clone().project(cam)
  let lastScale=1
  for(let t=0;t<=600;t+=20){
   draw(now+t)
   const obj=shapes[i].parent
   const center=obj.position.clone().project(cam)
   assert(center.distanceTo(socketCenter)<.075,'Print must leave the display in its socket')
   assert(obj.scale.x<=lastScale+.0001,'No return from the desk')
   lastScale=obj.scale.x
   if(t>320)assert(!obj.visible&&!m.disc.visible)
  }
  await printExit
  now+=700
  ring.start(i,true,true);draw(now)
  const end=ring.leave()
  for(let t=0;t<=1160;t+=20){
   draw(now+t)
   if(t<=380)assert(small.every(above))
   if(t>=395&&t<=900)assert(!above(i))
   if(t===900)assert(small.every(j=>!above(j)))
  }
  await end
  now+=1300
  for(const dir of [-1,1]){
   ring.start(i,true,true);draw(now)
   let selected=i;m.show=j=>selected=j
   const e={pointerId:1,button:0,target:{closest:()=>null},clientX:20,clientY:h/2,timeStamp:now}
   surface.onpointerdown(e)
   e.clientY+=dir*h*.15;e.timeStamp+=150
   surface.onpointermove(e);draw(now+150)
   e.timeStamp+=120;surface.onpointerup(e)
   for(let t=170;t<=850;t+=20)draw(now+t)
   assert.equal(selected,(i+dir+15)%15);assert(above(selected))
   now+=1200
  }
  const point=j=>shapes[j].parent.position.clone().project(cam)
  if(i===0){
   ring.start(i,true,true);draw(now)
   const matrices=()=>shapes.map(s=>s.parent.matrixWorld.clone())
   const advance=ms=>{for(let t=0;t<ms;t+=10){now+=10;draw(now)}}
   for(const [open,ms] of [[true,130],[false,90],[true,860],[false,140],[true,100],[false,950]]){
    const before=matrices()
    ring.arrange(open);draw(now)
    matrices().forEach((matrix,j)=>assert(matrix.equals(before[j]),'Model jumped on toggle '+j))
    advance(ms)
    if(open&&ms>800){
     assert(shapes.every((_,j)=>shapes[j].parent.visible))
     for(let j=0;j<15;j++){
      const p=point(j)
      assert(Math.abs(p.x)<1&&Math.abs(p.y)<1)
     }
    }
   }
   assert(above(i)&&small.every(above))
  }
  ring.start(i,true,true);draw(now)
  const swipe={pointerId:6,button:0,target:{closest:()=>null},clientX:w*.25,clientY:h*.48,timeStamp:now}
  command=0;surface.onpointerdown(swipe);swipe.clientX+=w*.3
  surface.onpointermove(swipe);surface.onpointerup(swipe)
  assert.equal(command,4)
  ring.start(i,true,true);draw(now)
  command=0;surface.onpointerdown(swipe);swipe.clientX-=w*.3
  surface.onpointermove(swipe);surface.onpointerup(swipe)
  assert.equal(command,5)
  const wheel=deltaY=>surface.wheel({deltaY,deltaX:0,deltaMode:0,preventDefault:noop})
  ring.start(i,true,true);draw(now)
  for(const next of [...previews,...rear.filter(j=>buttons[j].style.pointerEvents==='auto')]){
   for(const mode of ['drop','miss','cancel']){
    ring.start(i,true,true);draw(now)
    let selected=i;m.show=j=>selected=j
    const center=j=>({clientX:(1+point(j).x)*w/2,clientY:(1-point(j).y)*h/2})
    const start=center(next),end=center(i)
    const e={pointerId:5,button:0,target:{closest:()=>buttons[next]},...start,timeStamp:now}
    surface.onpointerdown(e)
    for(let t=20;t<=320;t+=20){
     const a=Math.min(t/185,1)*(mode==='miss'?.22:1)
     e.clientX=start.clientX+a*(end.clientX-start.clientX)
     e.clientY=start.clientY+a*(end.clientY-start.clientY)
     e.timeStamp=now+t
     surface.onpointermove(e);draw(now+t)
     assert(above(next))
     assert.equal(selected,i)
    }
    if(mode!=='miss'){
     assert(Math.abs(center(next).clientX-end.clientX)<1,JSON.stringify({w,i,next,start,end,pos:center(next)}))
     assert(scanned[i]<.04);assert.equal(shapes[i].parent.scale.x,1)
     assert(shapes[next].parent.position.z>2)
    }
    now+=320
    if(mode==='cancel')surface.onpointercancel(e)
    else surface.onpointerup(e)
    for(let t=20;t<=500;t+=20){
     draw(now+t);assert(above(next))
     if(mode==='drop')assert(Math.abs(center(next).clientX-end.clientX)<w*.06)
    }
    assert.equal(selected,mode==='drop'?next:i,JSON.stringify({w,h,next,mode,start,end}))
    assert(Math.abs(center(selected).clientX-end.clientX)<2)
    assert.equal(shapes[selected].parent.scale.x,1)
    if(mode!=='drop')assert(Math.abs(center(next).clientX-start.clientX)<2)
    now+=650
   }
  }
  for(const next of previews){
   ring.start(i,true,true);draw(now)
   let selected=i;m.show=j=>selected=j
   ring.exchange(next)
   const seat=point(i),startY=point(next).y
   let crossed=false
   for(let t=0;t<=600;t+=10){
    scanned.length=0;draw(now+t)
    if(next===small[0]){
     const top=shapes[(i+4)%15].parent
     const projectedWidth=1.55*top.scale.x*h/((6.4-top.position.z)*2*Math.tan(cam.fov*Math.PI/360))
     assert(projectedWidth>=stage(w,h).span*.73)
    }
    if(t===140){
     assert(point(next).y<startY)
     assert.equal(shapes[i].parent.scale.x,1)
     assert(Math.abs(scanned[i]-T.MathUtils.smoothstep(120,0,260))<.001)
    }
    if(t===500)assert.equal(scanned[next],.5)
    if(t<260)assert(Math.abs(point(i).x-seat.x)<.06)
    if(t>=260)assert(!above(i))
    if(t<=340&&Math.abs((1-point(next).y)*h/2-cut)<.22*stage(w,h).span){
     assert(Math.abs((1+point(next).x)*w/2-stage(w,h).gate)<.05*stage(w,h).span)
     crossed=true
    }
    if(t>=340&&t<=400)assert(!above(next))
    if(t>400)assert(above(next)&&Math.abs(point(next).x-seat.x)<.06)
   }
   assert(crossed);assert.equal(selected,next)
   now+=800
   if(next===small[0]){
    ring.exchange(i)
    for(let t=0;t<=600;t+=10){
     scanned.length=0;draw(now+t)
     if(t>0&&t<200)assert(Math.abs(point(next).x-seat.x)<.06)
     if(t>=200&&t<=260)assert(!above(next))
     if(t<=340)assert(!above(i))
     if(t>340)assert(Math.abs(point(i).x-seat.x)<.06)
     if(t>470)assert(above(next)&&point(next).x<0)
    }
    assert.equal(selected,i);assert(above(i))
    now+=800
    wheel(100);for(let t=0;t<=800;t+=10)draw(now+t)
    assert.equal(selected,(i+1)%15);now+=900
    wheel(-100);for(let t=0;t<=800;t+=10)draw(now+t)
    assert.equal(selected,i);now+=900
    wheel(330);wheel(165);wheel(45)
    for(let t=0;t<=800;t+=10)draw(now+t)
    assert.equal(selected,(i+3)%15);assert(above(selected))
    now+=900;wheel(-540)
    for(let t=0;t<=800;t+=10)draw(now+t)
    assert.equal(selected,i);assert(above(i))
    now+=900
    wheel(100);for(let t=0;t<=180;t+=10)draw(now+t)
    now+=180;wheel(-100)
    for(let t=10;t<=700;t+=10)draw(now+t)
    assert.equal(selected,i);assert(above(i)&&above(next))
    now+=600
   }
  }
 }
}
console.log('Verified centered rear arc and cabinet occlusion, depth order, grid reversals, upper arc size, direct drops, misses, cancellation, concurrent socket and desk motion, reversed wheel, interrupted scroll, taps, swipes and Make on 15 designs at 4 sizes')
