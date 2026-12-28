import {readFileSync as file} from 'node:fs'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {contact} from '../dist/study/surfaces.mjs'
const scene=file('dist/island.js','utf8')
function part(a,b){
 const start=scene.indexOf(a),end=scene.indexOf(b,start)
 assert(start>=0&&end>start)
 return scene.slice(start,end)
}
const context={tau:Math.PI*2,ease:t=>{const u=Math.max(0,Math.min(1,t));return u*u*(3-2*u)},contact}
const {land,idx,color,uv,segments,rings,height}=vm.runInNewContext(
 part('const height=(x,z)=>','function geometry(')+part('const beds=[','const terrain=geometry')+
 ';({land,idx,color,uv,segments,rings,height})',context)
assert(land.every(Number.isFinite)&&color.every(v=>Number.isFinite(v)&&v>=0))
assert.equal(land.length,color.length)
assert.equal(uv.length*3,land.length*2)
assert.equal(idx.length,3*segments*(rings*2-1))
assert(Math.max(...idx)<land.length/3)
for(let i=0;i<idx.length;i+=3){
 const a=idx[i]*3,b=idx[i+1]*3,c=idx[i+2]*3
 const winding=(land[b+2]-land[a+2])*(land[c]-land[a])-(land[c+2]-land[a+2])*(land[b]-land[a])
 assert(winding>0,'Reversed or degenerate bank triangle')
}
for(let i=0;i<segments;i++)assert(land[3*(rings*segments+i)+1]<0,'Exposed edge')
for(const x of [-1.42,.38,2.18,3.98])for(const z of [-2.42,-.62,1.18]){
 const h=height(x,z)
 assert(h>=1.44&&h<=1.87,'Unsupported post')
}
assert(file('dist/garden/ranges.webp').length<file('dist/garden/peak.bin').length+file('dist/garden/isle.bin').length)
assert(!scene.includes("optional('isle')")&&!scene.includes("optional('peak')"))
console.log('Closed shoreline, positive winding, post foundations, finite UVs and relief byte budget passed')

// The bank starts in flower even before the torii disassembles. Only
// loose petals should accumulate or rewind as the cherry opens.
const florets=324,petalCount=1350
let visible
const fallen={geometry:{setDrawRange(start,count){assert.equal(start,0);visible=count}}}
const setFlowers=vm.runInNewContext(part('function groundFlowers(', '// Azalea florets')+
 ';groundFlowers',{florets,petalCount,fallen,ease:context.ease})
assert.equal(visible,florets)
for(let i=1;i<=200;i++){
 const before=visible
 setFlowers(i/100)
 assert(visible>=before&&visible-before<20)
}
assert.equal(visible,florets+petalCount)
setFlowers(0)
assert.equal(visible,florets)
assert(scene.includes('groundFlowers(opening.value)'))
assert(scene.includes('turf.visible=true;fallen.visible=true'))
assert(file('island/orb-views.py','utf8').includes('groundFlowers(0)'))
console.log('Persistent azaleas, progressive petal cover and garden rewind passed')

// UV seams duplicate vertices. Check connected triangles after welding
// quantized positions, including fragments too small to see at full bloom.
const tree=file('dist/garden/tree.bin')
const n=tree.readUInt32LE(0),count=tree.readUInt32LE(4),idxStart=8+n*13+n%2
const roots=new Map(),nodes=[]
for(let i=0;i<n;i++){
 const key=[0,2,4].map(d=>Math.round(tree.readInt16LE(8+i*6+d)*1000/32767)).join(',')
 if(!roots.has(key))roots.set(key,{size:0})
 nodes.push(roots.get(key))
}
function root(node){while(node.parent)node=node.parent;return node}
for(let i=0;i<count;i+=3){
 const [a,b,c]=[0,2,4].map(d=>nodes[tree.readUInt16LE(idxStart+i*2+d)])
 for(const other of [b,c])if(root(a)!==root(other))root(other).parent=root(a)
 a.size++
}
const totals=new Map()
for(const node of roots.values())if(node.size)totals.set(root(node),(totals.get(root(node))||0)+node.size)
assert(totals.size&&[...totals.values()].every(size=>size>10),'Detached blossom cards in cherry mesh')
