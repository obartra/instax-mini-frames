import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {printSample,contourDriver} from '../dist/study/workshop.mjs'
import {V,Box} from '../dist/island-engine.js?v=222'
const read=path=>readFileSync('dist/'+path,'utf8')
for(const file of ['study/counter.js','study/atelier.js','cedar-bench.js']){
 const source=read(file)
 assert(source.includes(file==='study/counter.js'?'SharedBench.printSample(':'contourDriver('),file)
 for(const call of ['toolhead(','drive('])assert(source.includes(call),file)
}
assert(!read('study/atelier.js').includes('Using plain housing'))
assert(!read('study/counter.js').includes('Lt(k,p,2.81,.23'))
for(const path of ['island.js','cast/world.mjs'])assert(read(path).includes('cedar-bench.js?v=280'))
const ends=[1,4,10]
for(const p of [0,.1,.23,.4,.8,1,.52,.1,0]){
 const a=printSample(p,3,ends),start=ends[a.layer-1]||0
 assert(Math.abs(start+a.fraction*(ends[a.layer]-start)-p*10)<1e-9)
 assert.equal(a.parked,p===1)
 assert.deepEqual(printSample(p,3),printSample(p,3,[1,2,3]))
}
const follow=contourDriver(V),box=new Box(1,1,1)
for(const p of [0,.15,.48,.92,1,.48,0]){
 const {tip,z}=follow(box,-.5,.5,p)
 if(p===1){assert.equal(tip,null);assert(z>.5)}
 else {assert(Math.abs(tip.z-z)<1e-6);assert(Math.abs(Math.max(Math.abs(tip.x),Math.abs(tip.y))-.5)<1e-6)}
}
