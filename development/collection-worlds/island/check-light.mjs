import {readFileSync as read} from 'node:fs'
import {strict as assert} from 'node:assert'
import vm from 'node:vm'
import {V} from '../dist/island-engine.js'
import {finish,contact} from '../dist/study/surfaces.mjs'
const source=read('dist/island.js','utf8')
const solar=new V(),lunar=new V(),sun={position:new V()}
const ease=x=>{x=Math.max(0,Math.min(x,1));return x*x*(3-2*x)}
const from=source.indexOf('solar.set(')
const move=vm.runInNewContext('f=>{'+source.slice(from,source.indexOf('\n',source.indexOf('sun.position.copy(',from)))+'}',{solar,lunar,sun,ease})
const previous=new V()
for(let i=0;i<=200;i++){
 move(i/200)
 const direction=sun.position.clone().normalize()
 assert(Math.abs(sun.position.length()-24)<1e-6)
 if(i===0)assert(direction.distanceTo(solar)<1e-6)
 if(i===200)assert(direction.distanceTo(lunar)<1e-6)
 if(i>0)assert(direction.distanceTo(previous)<.025)
 previous.copy(direction)
}
assert(source.includes('vec3 moonDir(){return lunar;}')&&source.includes('vec3 starDir(){return solar;}'))
assert.equal(new Set([finish.paper,finish.granite,finish.cedar,finish.firedTile]).size,4)
assert.equal(contact(0,1,.75),.25)
assert.equal(contact(1,1,.75),1)
for(const name of ['study/counter.js','study/atelier.js','cedar-bench.js']){
 assert(read('dist/'+name,'utf8').includes('workshop.mjs?v='+(name==='cedar-bench.js'?280:263)))
}
console.log('Sun, moon, dusk continuity, surface response and shared workshop imports passed')
