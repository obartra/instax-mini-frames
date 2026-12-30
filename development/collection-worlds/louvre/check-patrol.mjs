import fs from 'node:fs'
import assert from 'node:assert/strict'
import vm from 'node:vm'
const read=f=>fs.readFileSync('dist/'+f,'utf8')
const code=read('study/atelier.js').split('\n').slice(1).join('\n').split('export{pm as castSteps')[0]
import {MeshoptDecoder} from '../dist/study/decoder.js'
const T=vm.runInNewContext(code.replaceAll('import.meta.url',JSON.stringify(import.meta.url))+';({kc,na,mn,N,wt,ve,Ze,rt,Un})',{URL,URLSearchParams,console,performance,TextDecoder,Blob,self:{URL},navigator,createImageBitmap:async()=>({width:4,height:4}),setTimeout,AbortController,Request,Response,fetch,ArrayBuffer,Uint8Array,Float32Array})
for(const key of ['guard','cats']){
 const buffer=fs.readFileSync('dist/study/'+key+'.glb')
 const {scene,animations}=await new T.kc().setMeshoptDecoder(MeshoptDecoder).parseAsync(buffer.buffer.slice(buffer.byteOffset,buffer.byteOffset+buffer.byteLength),'')
 const {copyRig,crossing}=await import('../dist/study/visitors.js')
 const clone=copyRig(scene)
 const mesh=key==='guard'?'Guard':'CatLow'
 assert.notEqual(clone.getObjectByName(mesh).skeleton.bones[0],scene.getObjectByName(mesh).skeleton.bones[0])
 const mixer=new T.na(clone)
 for(const name of key==='guard'?['Walk','Suspicious']:['Walk','Sit','Sleep']){
  const clip=animations.find(c=>c.name===name)
  mixer.stopAllAction();mixer.clipAction(clip).play()
  for(const f of [0,.45,.99]){
   mixer.setTime(clip.duration*f);clone.updateMatrixWorld()
   const b=new T.mn().setFromObject(clone,true)
   assert(Math.abs(b.min.y)<.06)
   if(key==='guard')assert(clone.getObjectByName('LampTip').getWorldPosition(new T.N()).y>1)
  }
 }
 assert(crossing(2,true).cat>1&&crossing(2,true).guard<0)
 assert(crossing(5,true).guard<0&&crossing(5,true).cat>3.88)
 assert(crossing(4.65,true).guard===-1.83)
 for(const dark of [true,false]){
  let last=-2
  for(let i=0;i<1200;i++){
   const {guard,cat,started}=crossing(i/60,dark)
   assert(guard>=last&&(!i||guard-last<.026))
   if(dark&&started)assert(cat>=3.88)
   last=guard
  }
 }
 assert(crossing(2,false).cat<0&&crossing(2,false).guard>1)
 assert(crossing(20,true).done&&crossing(6,false).done)
 console.log(key,'poses, rig independence and patrol sequence passed')
}
import {catController,clipsFor} from '../dist/study/cat.js'
const engine=vm.runInNewContext(code.replaceAll('import.meta.url',JSON.stringify(import.meta.url))+';({MathUtils:dt,Quaternion:Ft,AnimationMixer:na,Group:rt,Vector3:N,Color:Ze,Vector4:wt,Vector2:ve,NoColorSpace:""})',{URL,URLSearchParams,console,performance})
const {Cat,CATS}=catController(engine)
const data=fs.readFileSync('dist/study/cats.glb')
const glb=await new T.kc().setMeshoptDecoder(MeshoptDecoder).parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'')
const {copyRig}=await import('../dist/study/visitors.js')
for(const name of Object.keys(CATS)){
 const model=copyRig(glb.scene)
 model.getObjectByName('CatMesh').material.emissiveMap={colorSpace:''}
 const cat=new Cat(model,clipsFor(name,glb.animations)).setLook(CATS[name])
 assert.deepEqual(Object.keys(cat.actions).filter(k=>['Trot','Walk','Run'].includes(k)),[name==='squash'?'Trot':'Walk'])
 cat.setPosition(2.54,0,-4.88).moveTo({x:3.2,z:-3.6})
 for(let i=0;i<150;i++)cat.update(.04)
 assert(Math.abs(cat.object.position.x-3.2)<.15)
 assert(!cat.arrive.active)
 cat.play('ScratchEar')
 for(let i=0;i<96;i++)cat.update(.04)
 assert.equal(cat.pose,'Sit')
 assert(cat.touched.every(b=>b.quaternion.toArray().every(Number.isFinite)))
 console.log(name,cat.gaits[0][0],'scratch and sit passed')
}
const room=read('rococo.html')
assert(room.includes('gallery=await api.createGallery(frames,await geometry,colors,null,stage)'))
const buttons={}
vm.runInNewContext(room.slice(room.indexOf("$('#word').onclick"),room.indexOf("const main=$('main')")),{ document:{getElementById:()=>null},window:{addEventListener:(name,fn)=>buttons[name]=fn}, $:id=>buttons[id]??={},go:id=>buttons.target=id})
buttons['#word'].onclick()
assert.equal(buttons.target,3)
buttons["resume-salon"]()
assert.equal(buttons.target,0)
// Confirm that diagonal pairs lift together using the actual skinned skeleton.
const trot=clipsFor('squash',glb.animations).find(c=>c.name==='Trot')
const model=copyRig(glb.scene),mixer=new T.na(model)
mixer.clipAction(trot).play()
const stride=[]
for(let j=0;j<32;j++){
 mixer.setTime(j*trot.duration/32)
 stride.push(['front_leg_foot_l','front_leg_foot_r','back_leg_foot_l','back_leg_foot_r'].map(n=>model.getObjectByName(n).getWorldPosition(new T.N()).y))
}
const agreement=stride.filter(([fl,fr,hl,hr])=>(fl-fr)*(hr-hl)>0).length
console.log('Diagonal pair samples',agreement)
assert(agreement>=24)
// Sweep the full projection at 60 Hz. Neither the lens nor the leading
// edge of its pool may appear suddenly at the start of the offstage walk.
const {crossing}=await import('../dist/study/visitors.js')
const guardData=fs.readFileSync('dist/study/guard.glb')
const guardModel=await new T.kc().parseAsync(guardData.buffer.slice(guardData.byteOffset,guardData.byteOffset+guardData.byteLength),'')
const rig=guardModel.scene,lamp=rig.getObjectByName('LampTip')
const player=new T.na(rig)
player.clipAction(guardModel.animations.find(c=>c.name==='Suspicious')).play()
for(const sign of [-1,1]){
 let firstLight,firstLens,prev,worst=0,slip=0,count=0,feet
 for(let i=279;i<1200;i++){
  const t=i/60,{clipTime,guard,done}=crossing(t,true)
  if(done)break
  rig.position.x=2.54+sign*(guard-1.85)
  rig.rotation.y=sign*Math.PI/2
  player.setTime(clipTime)
  rig.updateMatrixWorld(true)
  const tip=lamp.getWorldPosition(new T.N())
  const edge=sign*(tip.x-2.54)+.87+.065*Math.sin(clipTime*1.52)+.46
  if(prev!==undefined)worst=Math.max(worst,Math.abs(edge-prev))
  prev=edge
  if(edge>-1)firstLight??=t
  if(sign*(tip.x-2.54)>-1)firstLens??=t
  const p=['L','R'].map(side=>rig.getObjectByName('Bip01_'+side+'_Foot').getWorldPosition(new T.N()))
  if(feet)for(const [j,f] of p.entries())if(f.y<.119&&p[1-j].y>.15){
   slip+=Math.abs(f.x-feet[j].x);count++
  }
  feet=p
 }
 console.log({sign,firstLight,firstLens,worst,meanFootSlip:slip/count})
 assert(firstLight>5.6&&firstLens>firstLight+2&&worst<.05)
 assert(count>100&&slip/count<.002)
}

for(const dark of [true,false]){
 const start=dark?4.65:0,speed=dark?.56:.92
 const duration=(dark?1.966:1.098)/speed
 const delta=crossing(start+duration,dark).guard-crossing(start,dark).guard
 assert(Math.abs(delta/duration-speed)<1e-6)
}

// Exercise the actual resident steering and clipping with the supplied rigs.
const src=read('study/visitors.js')
const routes=vm.runInNewContext(src.slice(src.indexOf('of [',src.indexOf('for(const [name,delay'))+3,src.indexOf('){',src.indexOf('for(const [name,delay'))))
for(const [name,delay,side,x,z,rest] of routes){
 const model=copyRig(glb.scene)
 model.getObjectByName('CatMesh').material.emissiveMap={colorSpace:''}
 const pet=new Cat(model,clipsFor(name,glb.animations)).setLook(CATS[name])
 pet.object.scale.multiplyScalar(1.34);pet.detail=1;pet.object.visible=false
 const ctx={clock:0,anchors:{other:new T.rt()},smooth:v=>engine.MathUtils.smoothstep(v,0,1),jambs:[{constant:-1.54},{constant:3.54}]}
 const settle=vm.runInNewContext('('+src.slice(src.indexOf('function settle('),src.indexOf('// Wake sleeping'))+')',ctx)
 const r={pet,start:0,x,z,side,rest,mask:[{},{}],contact:new T.rt(),tight:new T.rt(),feet:[]}
 r.contact.material={};r.tight.material={}
 for(let i=0;i<1200&&!r.done;i++){
  ctx.clock=i*.04;settle(r,.04)
  const p=pet.object.position
  if(!i)assert(Math.abs(p.x-2.54)>1.6)
  if(p.y>.03)assert(p.z< -3.8)
  assert(p.z>=-5&&(p.z< -4.55||p.x<3.36))
 }
 const pos=pet.object.position
 console.log(name,ctx.clock,pos.toArray(),pet.pose)
 assert(r.done&&pet.pose===rest&&Math.hypot(pos.x-x,pos.z-z)<.19&&pos.y===0)
}

// Compare the approach to the reach in the supplied clip at salon scale.
const {tease}=await import('../dist/study/visitors.js')
const bowRig=copyRig(glb.scene)
bowRig.scale.multiplyScalar(1.34)
const bowMixer=new T.na(bowRig)
bowMixer.clipAction(glb.animations.find(c=>c.name==='PlayBow')).play()
const nose=bowRig.getObjectByName('nose'),paw=bowRig.getObjectByName('front_leg_foot_l')
bowMixer.setTime(0)
const standing=nose.getWorldPosition(new T.N()).y
bowMixer.setTime(.8)
assert(nose.getWorldPosition(new T.N()).y<standing*.65)
const pause=tease(3.2)
assert(pause.bow===1&&pause.stand===1&&pause.tap===1)
assert(tease(3.4).glance>.99)
let prior=tease(0)
for(let i=1;i<=540;i++){
 const current=tease(i/60)
 for(const k of ['suede','squash']){
  assert(current[k]>=prior[k]-1e-8&&current[k]-prior[k]<.018)
 }
 if(current.suede>1.36)assert(current.squash-current.suede>.54)
 if(current.suede<3.88)assert(crossing(i/60-4.5,true).guard<0)
 prior=current
}
assert(prior.suede>3.88&&prior.squash>3.88)
console.log('Play bow, approach, passing clearance and delayed guard passed')

const {copyRig:cloneCat}=await import('../dist/study/visitors.js')
const script=read('study/visitors.js')
const fn=script.slice(script.indexOf('function hallwayCat'),script.indexOf('runner=hallwayCat'))
for(const dir of [1,-1]){
 const cats={}
 const cat=name=>{
 const rig=cloneCat(glb.scene)
 rig.getObjectByName('CatMesh').material.emissiveMap={colorSpace:''}
 const pet=new Cat(rig,clipsFor(name,glb.animations)).setLook(CATS[name])
 pet.object.scale.multiplyScalar(1.52);cats[name]=pet;return pet}
 const ctx=vm.createContext({cat,dir,N:T.N,group:new T.rt(),jambs:[],soft:()=>Object.assign(new T.rt(),{material:{}}),trotSpeed:.84,smooth:x=>engine.MathUtils.smoothstep(x,0,1)})
 vm.runInContext(fn+';runner=hallwayCat("squash");friend=hallwayCat("suede")',ctx)
 const pos=(n,b)=>cats[n].object.getObjectByName(b).getWorldPosition(new T.N())
 let hits=0
 for(let i=0;i<248;i++){
 const t=i/60,p=tease(t)
 ctx.runner.show(p.squash,1/60,t,p)
 ctx.friend.show(p.suede,1/60,t,p)
 const tip=pos('squash','tail_tip')
 const foot=pos('suede',dir>0?'front_leg_foot_r':'front_leg_foot_l')
 const gap=tip.distanceTo(foot)
 if(gap<.03)hits++
 if(t>=3.1&&t<=3.2)assert(gap<.03)
 if(t>=3.4&&t<3.49)assert(gap>.18)
 }
 assert(hits>=6)
 console.log('Paw contact samples at 60 Hz',dir,hits)
}
const {doorPlanes}=await import('../dist/study/visitors.js')
const planes=doorPlanes(T.N,T.Un)
for(const [i,edge] of [1.53,3.545].entries()){
 for(const z of [-4.98,-4.73,-4.64,-4.42]){
  const x=2.5+(edge-2.5)*(-.38-z)/4.62
  const p=new T.N(x,.31,z)
  assert(Math.abs(planes[i].distanceToPoint(p))<1e-6)
  p.x+=i?.01:-.01
  assert(planes[i].distanceToPoint(p)<0)
 }
}
