import assert from 'node:assert/strict'
import fs from 'node:fs'
import vm from 'node:vm'
const read=name=>fs.readFileSync('dist/'+name,'utf8')
const room=read('rococo.html'),js=read('study/atelier.js')
const data=fs.readFileSync('dist/study/press.bin'),vertices=data.readUInt32LE(0)
const triangles=(data.length-4-10*vertices)/6
assert(triangles>0&&triangles<20000&&Number.isInteger(triangles))
for(let offset=4+10*vertices;offset<data.length;offset+=2)assert(data.readUInt16LE(offset)<vertices)
assert(data.length+fs.statSync('dist/study/press.webp').size<500000)
assert(js.includes(fs.readFileSync('louvre/press.js','utf8')))
for(const [,file] of room.matchAll(/\.\/(study\/salon\/[a-f0-9]+\.\w+)/g))assert(fs.existsSync('dist/'+file))
const code=room.slice(room.indexOf('const defaults='),room.indexOf('function create(src'))+
room.slice(room.indexOf('function change(c)'),room.indexOf('for(const [name,c]'))+
';this.get=colors;this.set=(i,c)=>{current=i;perFrame=i>=0;change(c)};this.reset=i=>this.set(i,defaults)'
let saved
function init(){
 const context={frames:Array(8).fill(0),localStorage:{getItem:()=>saved},redraw:()=>{saved=vm.runInContext('JSON.stringify({palette,overrides})',context)}}
 vm.createContext(context);vm.runInContext(code,context);return context
}
let editor=init()
const pair=['#654321','#abcdef','#abcdef']
editor.set(3,pair)
editor.set(-1,['#112233','#556677'])
editor=init()
assert.deepEqual([...editor.get(3)],pair)
assert.deepEqual([...editor.get(4)],['#112233','#556677','#556677'])
editor.reset(3)
assert.equal(editor.get(3),editor.get(4))
console.log(triangles,'triangles, two-slot defaults, per-frame override, reload and reset passed')
assert(!room.includes('id="loadPair"')&&!room.includes('id="inspect"'))
const path=fs.readFileSync('louvre/bench.js','utf8').split('const tableStage')[0]
const samples=[]
let callback
const motion={quiet:{matches:false},dt:{lerp:(x,y,u)=>x+(y-x)*u,clamp:(x,a,b)=>Math.max(a,Math.min(x,b))},
 requestAnimationFrame:fn=>{callback=fn;return 1},cancelAnimationFrame:()=>{callback=null},O:0,Ee:()=>samples.push(motion.position())}
vm.runInNewContext(path+';this.position=()=>benchMix',motion)
let stamp=0
function frame(ms=50){const fn=callback;callback=null;fn(stamp+=ms)}
const travel=motion.workAtBench(true)
frame();frame(1500)
assert(samples[1]<.02)
while(callback)frame()
await travel
assert.equal(samples.at(-1),1)
assert(samples.every((v,i)=>!i||v>=samples[i-1]))
const back=motion.workAtBench(false)
frame();frame();frame()
const midway=samples.at(-1)
const reversed=motion.workAtBench(true)
frame()
assert.equal(samples.at(-1),midway)
while(callback)frame()
await Promise.all([back,reversed])
assert.equal(samples.at(-1),1)
console.log('Workshop controls, slow frames and interrupted camera transitions passed')
