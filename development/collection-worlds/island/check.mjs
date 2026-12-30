import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {Group} from '../dist/island-engine.js'
import {collection,hang} from '../dist/kumiko.js'
const file=p=>read(new URL('../dist/'+p,import.meta.url))
globalThis.Image=class {decode(){return new Promise(()=>{})}}
globalThis.requestAnimationFrame=f=>f()
globalThis.fetch=async p=>new Response(file(p))
const root=new Group()
const catalogue=JSON.parse(file('atlas/six.json')).find(row=>row.id==='kumiko')
assert.deepEqual(collection.map(([title,photo])=>[title,photo]),catalogue.items.map(({title,photo})=>[title,photo]))
const models=await hang(root,()=>{})
assert.equal(models.length,8)
assert.equal(new Set(models.map(m=>m.name)).size,8)
for(const [i,m] of models.entries()){
 const [title,[x,y,z,w,h],picture]=collection[i]
 assert.equal(m.name,title)
 assert.ok(file(picture).length)
 const photo=m.children.at(-1)
 assert.deepEqual(photo.position.toArray(),[x*.001,y*.001,z*.001])
 assert.deepEqual([photo.geometry.parameters.width,photo.geometry.parameters.height],[w*.001,h*.001])
 for(const mesh of m.children){
  const g=mesh.geometry
  assert.ok(g.attributes.position.array.every(Number.isFinite))
  assert.ok(g.index.array.every(v=>v<g.attributes.position.count))
 }
}
for(const page of ['index','study','rococo'])assert.match(file(page+'.html').toString(),/island-orb.js/)
for(const sky of ['day','night'])assert.equal(file('kumiko-'+sky+'.webp').toString('ascii',8,12),'WEBP')
// Confirm that seven decoded photographs cannot open the doors.
for(const rejectLast of [false,true]){
 const pending=[]
 globalThis.Image=class {
  naturalWidth=600
  naturalHeight=400
  decode(){return new Promise((ok,fail)=>pending.push({ok,fail}))}
 }
 const wall=await hang(new Group(),()=>{})
 assert.equal(pending.length,8)
 let settled=false
 wall.painted.then(()=>{settled=true})
 for(const photo of pending.slice(0,7))photo.ok()
 await new Promise(resolve=>setImmediate(resolve))
 assert.equal(settled,false)
 if(rejectLast)pending[7].fail()
 else pending[7].ok()
 assert.equal(await wall.painted,!rejectLast)
}
console.log('Delayed and missing eighth photo passed')
globalThis.fetch=async()=>new Response(null,{status:404})
await assert.rejects(hang(new Group(),()=>{}),/Missing Kumiko/)
console.log('Eight Kumiko frames, local portraits, index bounds, shelf links, posters and missing packet passed')
const {gunzipSync}=await import('node:zlib')
assert.deepEqual(gunzipSync(file('kumiko-packed.bin')),file('kumiko.bin'))
const koi=file('kohaku.bin')
const vertices=koi.readUInt32LE(0),indices=koi.readUInt32LE(4)
assert(koi.length<100000&&indices/3<4000&&indices%3===0)
assert.equal(koi.toString('ascii',8+vertices*16+indices*2,12+vertices*16+indices*2),'RIFF')
for(let i=0;i<indices;i++)assert(koi.readUInt16LE(8+vertices*16+i*2)<vertices)
