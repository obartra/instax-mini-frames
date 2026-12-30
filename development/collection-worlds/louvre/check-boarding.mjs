import assert from 'node:assert/strict'
import fs from 'node:fs'
import vm from 'node:vm'

// Run the actual panorama handoff, including local bindings in boarding().
// Testing the station spline alone misses failures when it returns a pose.
const page=fs.readFileSync('dist/index.html','utf8')
const modulePath=page.match(/study\/view-[\da-f]+\.js/)[0]
const source=fs.readFileSync('dist/'+modulePath,'utf8')
const slice=(from,to)=>source.slice(source.indexOf(from),source.indexOf(to,source.indexOf(from)))
const code=[
 slice('const wrap=x','const degreesPerPixel'),
 slice('function smooth(x)','// Angular radius'),
 source.match(/function overviewYaw\(\).*}/)[0],
 slice('function boarding()', 'let shelfPose')
].join('\n')
for(const flightRadius of [0,1.3])for(const blend of [0,1]){
 let progress,ended
 const fly=Object.assign(t=>t<.74?null:{},{progress:()=>progress})
 const entry={elapsed:3077,start:0,frame:1,fly,fromSalon:true,anchor:{flightRadius},previous:{style:{}}}
 const context=vm.createContext({entry,innerWidth:402,innerHeight:662,devicePixelRatio:3,
  performance:{now:()=>3077},blend,rad:Math.PI/180,yaw:180,still:{matches:false},
  track:()=>[0,0,1,1,0],gl:{uniform1f(){},uniform2f(){},uniform3f(){},uniform4f(){}},
  formation:0,star:0,sources:0,spin:0,endEntry:y=>{ended=y}})
 const board=vm.runInContext(code+'\nboarding',context)
 let prev=0
 for(let i=74;i<100;i++){
  progress=i/100
  assert.equal(board(),false)
  const {yaw,zoom,tilt}=entry.arrival.sky
  assert(yaw<prev && zoom>0 && Number.isFinite(tilt))
  prev=yaw
 }
 assert(Math.abs(prev*180/Math.PI+92)<.5)
 progress=1
 board()
 assert.equal(ended,268)
}

// Use the same camera and vector operations as the rendered flight. Check
// the direction of travel independently from where the lens is pointing.
import {Camera,V} from '../dist/island-engine.js'
const counter=fs.readFileSync('dist/study/'+source.match(/counter-[\da-f]+\.js/)?.[0],'utf8')
const spiral=vm.runInNewContext(counter.slice(counter.indexOf('function stationSpiral('),
 counter.indexOf('function fp('))+';stationSpiral',{
 dn:Camera,z:V,up:x=>x*180/Math.PI,yu:(a,b,t)=>a+(b-a)*t,
 Jn:(x,a,b)=>{const u=Math.max(0,Math.min(1,(x-a)/(b-a)));return u*u*(3-2*u)}
})
for(const aspect of [402/662,390/844,1,16/9,844/390])for(const live of [false,true]){
 const flightRadius=.77*Math.hypot(aspect,1)
 const eye=live?new V().setFromSphericalCoords(1,.89,.45).toArray():null
 const camera=spiral({flightRadius,eye})
 const landing={h:Math.min(.52,.91/aspect)}
 let prev,rate=0
 for(let j=0;j<=480;j++){
  const t=j/480,c=camera(t,aspect,landing)
  const {x,y,z}=c.position,r=Math.hypot(x,z)
  const azimuth=Math.atan2(x,z)
  const zoom=Math.tan(c.fov*Math.PI/360)
  const yaw=c.rotation.y
  const projected=r*zoom/Math.cos(c.rotation.x)
  assert(c.near>0 && c.near<c.far)
  if(!j)assert(Math.abs(8.63/(2*projected)-flightRadius)<1e-6)
  if(prev){
   assert(r<prev.r && yaw>prev.yaw && (j===480||azimuth>prev.azimuth),'Orbit reversed')
   assert(projected<prev.projected,'Hull pulled away')
   const speed=(yaw-prev.yaw)*480
   if(j>1)assert(Math.abs(speed-rate)<.08,'Sudden change of turn speed')
   rate=speed
  }
  prev={yaw,r,azimuth,projected}
  if(j===480){
   assert(r<1e-6&&Math.abs(y-1.71)<1e-6)
   assert(Math.abs(yaw*180/Math.PI-186)<1e-6&&Math.abs(zoom-landing.h)<1e-6)
  }
 }
}
console.log('Station spiral, lens match and continuous bearing passed')

// No incoming picker overlay should survive the first station frame.
{
 const events=[]
 const enter=vm.runInNewContext(slice('function enterWorld(source)','function endEntry(dest)')+';enterWorld',{
  entry:null,foreground:{ready:()=>true,canvas:{},stationFlight:()=>({})},
  interrupt(){},pauseAssets(){},still:{matches:false},innerWidth:390,sizeFlight(){},
  document:{createElement:()=>({style:{}}),body:{classList:{add:value=>events.push(value)}}},
  window:{castSlot:v=>events.push(['cube',v]),kumikoSlot:v=>events.push(['gate',v])},
  performance:{now:()=>0},draw:()=>events.push('draw')
 })
 enter({anchor:{flightRadius:1.1}})
 assert.deepEqual(events,['boarding',['cube',null],['gate',null],'draw'])
}
