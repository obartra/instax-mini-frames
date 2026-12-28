import {standardSteps} from '../dist/study/workshop.mjs'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import vm from 'node:vm'
const read=f=>fs.readFileSync(f,'utf8')
const source=read('louvre/twilight.js')
const atelier=read('dist/study/atelier.js')
assert(atelier.includes(source)&&atelier.includes(read('louvre/bench.js')))
let next=0,pending=new Map(),times=[]
const context=vm.createContext({
 skyFrame:0,skySerial:0,closed:false,phase:{value:0},quiet:{matches:false},
 prepareSky:async()=>true,illuminate(t){context.phase.value=t;times.push(t)},Ee(){},O:0,
 requestAnimationFrame(fn){pending.set(++next,fn);return next},
 cancelAnimationFrame(key){pending.delete(key)}
})
vm.runInContext(source.slice(source.indexOf('async function Oe')),context)
function advance(now){for(const [id,fn] of [...pending]){pending.delete(id);fn(now)}}
const toggle=night=>context.Oe(night,()=>{})
await toggle(true)
advance(0);advance(650);assert(times.at(-1)<=.018)
for(let i=1;i<=27;i++)advance(650+50*i)
assert.equal(times.at(-1),.5)
await toggle(false)
for(let i=0;i<=28;i++)advance(2000+50*i)
assert.equal(times.at(-15),.25);assert.equal(times.at(-1),0)
await toggle(true)
for(let i=0;i<=56;i++)advance(3600+50*i)
assert.equal(times.at(-1),1)
context.quiet.matches=true
await toggle(false);advance(5900)
assert.equal(times.at(-1),0)
assert.equal(pending.size,0)
const mesh=fs.readFileSync('dist/study/label.bin')
const count=mesh.readUInt32LE(0)
assert.equal((mesh.length-4-count*6)/6,2160)
for(let i=4+count*6;i<mesh.length;i+=2)assert(mesh.readUInt16LE(i)<count)
const page=read('dist/rococo.html')
for(const casting of [false,true]){
 const modes=vm.runInNewContext(page.slice(page.indexOf('function steps()'),page.indexOf('const finishSteps='))+';steps().map(row=>row[0])',{standardSteps,casting,frames:[{entry:'left'}],current:0,api:{castSteps:[['a','b',3]]}})
 assert.deepEqual([...modes.slice(-11)],['mask','prep','size','lay','sweep','seal','unmask','magnets','glue','join','insert'])
}
console.log('Sunset, interrupted sunrise, reduced motion, museum mesh and both finishing paths passed')

// Exercise the real method buttons, including an outstanding mold download.
const buttons={},calls=[],pendingMolds=[]
const element=key=>buttons[key]??={classList:{toggle(){}},style:{setProperty(){}},setAttribute(){}}
const castingTest=vm.createContext({standardSteps,
 $:element,canvas:{},detail:element('detail'),casting:false,step:0,current:1,
 frames:[{}, {entry:'right'}],angle:180,casts:['mold.webp'],reduced:{matches:false},
 api:{castSteps:vm.runInNewContext(atelier.match(/pm=(\[\["Print the tools".*?\]\])/)[1])},
 model:{stage(mode){calls.push(mode)},prepareCast(){return new Promise(resolve=>pendingMolds.push(resolve))}},
 gallery:{workAtBench(){},render(){},press:{machine:{userData:{}}}},
 cancelAnimationFrame(){},requestAnimationFrame(){},timer:0,playing:false,progress:0
})
vm.runInContext(page.slice(page.indexOf('function steps()'),page.indexOf('function seekBuild('))+
 page.slice(page.indexOf("$('#print').onclick"),page.indexOf("$('#timeline').oninput")),castingTest)
element('#cast').onclick()
assert.equal(element('#operation').textContent,'Prepare the casting molds')
assert.equal(element('#diagram').src,'mold.webp')
assert.equal(calls.length,0)
element('#print').onclick()
pendingMolds.shift()()
await Promise.resolve()
assert.deepEqual(calls,['base'])
element('#cast').onclick()
pendingMolds.shift()()
await Promise.resolve()
assert.equal(calls.at(-1),0)
element('#after').onclick()
pendingMolds.shift()()
await Promise.resolve()
assert.equal(calls.at(-1),1)
assert.equal(castingTest.current,1)
console.log('Casting opens the mold, advances to pour, and ignores stale loads')
const direct=vm.createContext({
 ...castingTest,location:{search:'?workshop=casting&frame=second'},URLSearchParams,
 frames:[{key:'first'},{key:'second',entry:'right'}],refresh(){},palette:null,defaults:null,
 overrides:{},pose(n){assert.equal(n,180)},show(i,build,orientation,step){
  assert.equal(i,1);assert(build);assert.equal(step,2);calls.push('direct')
 }
})
vm.runInNewContext(page.slice(page.indexOf('const workshopLink='),page.indexOf('async function arrive()'))+
 page.slice(page.indexOf('function steps()'),page.indexOf('const finishSteps='))+
 page.slice(page.indexOf('function firstCastingStep()'),page.indexOf("$('#cast').onclick"))+
 page.slice(page.indexOf(' if(directWorkshop&&gallery){'),page.indexOf(' await reveal()\n}'))+
 page.slice(page.lastIndexOf('if(directWorkshop&&gallery){'),page.lastIndexOf('</script>')),direct)
assert.equal(calls.at(-1),'direct')

context.quiet.matches=false
await context.Oe(true,()=>{},true)
assert.equal(times.at(-1),1)
assert.equal(pending.size,0,'A covered shelf must be relit before it is revealed')
