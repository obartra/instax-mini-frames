import {readFileSync as file} from 'node:fs'
import assert from 'node:assert/strict'
import {Geometry,Attribute,Mesh,Group,Standard} from '../dist/island-engine.js?v=222'
import {casting,chapters,tooling,directMold,impression,gantry} from '../dist/cast/foundry.mjs'
const bin=file('dist/cast/frames.bin')
const parent=new Group(),base=Array.from({length:7},()=>['','',1])
assert.equal(chapters(base,true).length,12)
assert.equal(chapters(base,false).length,7)
globalThis.fetch=async path=>new Response(file("dist/"+path.split("?")[0]))
globalThis.Image=class{async decode(){}}
const {asset}=await import("../dist/garden/asset.mjs")
const shell=await asset("cast-printer")
const printer=gantry(parent,shell)
assert(printer.children.includes(shell))
assert.equal(shell.geometry.index.count,3*JSON.parse(file("island/printers.json")).brutalist.packed_triangles)
const p=shell.geometry.attributes.position
let top=-Infinity
for(let i=0;i<p.count;i++){
 const y=p.getY(i)*shell.scale.y+shell.position.y
 if(Math.abs(p.getX(i))<.39 && Math.abs(p.getZ(i))<.45 && y<.4)top=Math.max(top,y)
}
assert(top<=.178 && top>.16,"Platen must support the live bed without hiding the print")
assert(printer.children.length<=12)
assert(printer.children.some(o=>o.isPointLight))
let off=0
for(const frame of JSON.parse(file('dist/cast/catalogue.json'))){
 for(const front of [true,false]){
  const n=bin.readUInt32LE(off),k=bin.readUInt32LE(off+4),start=bin.byteOffset+off+8
  off+=8+n*6+k*2
  if(!front)continue
  const g=new Geometry()
  g.setAttribute('position',new Attribute(Float32Array.from(new Int16Array(bin.buffer,start,n*3),x=>x/250000),3))
  g.setIndex(new Attribute(new Uint16Array(bin.buffer,start+n*6,k),1));g.computeBoundingBox()
  const steps=chapters(base,true,directMold(frame.key))
  assert.equal(steps[0].tool,directMold(frame.key)?"cavity":"base")
  assert(steps.findIndex(s=>s.id==="pour")<steps.findIndex(s=>s.id===2))
  for(const {tool} of steps.filter(s=>s.tool)){
   const shape=tooling(g,tool);assert(shape.boundingBox.max.z>0);shape.dispose()
  }
  const {depth,span,c,n:grid}=impression(g)
  const [x,y]=frame.photo
  const cell=p=>Math.round(grid*(p/span+.5))
  assert.equal(depth[cell(x/1000-c.x)+(grid+1)*cell(y/1000-c.y)],0)
  assert(depth.filter(d=>d>0).length>300)
  const insert=casting(parent,new Mesh(g,new Standard()),null)
  for(const name of ['mould','pour','cure','release'])for(const t of [0,.5,1]){
   insert.play(name,t);parent.updateMatrixWorld()
   insert.root.traverse(o=>{
    assert(o.matrixWorld.elements.every(Number.isFinite))
    if(o.geometry?.attributes.arrival){
     const front=o.geometry.attributes.arrival.array
     assert(front.every(v=>v>=0&&v<=1)&&front.some(v=>v===0)&&front.some(v=>v>0&&v<1))
     assert.equal(o.geometry.drawRange.count,Infinity,'Do not reveal the pour in whole grid squares')
    }
   })
  }
  insert.dispose();assert.equal(parent.children.length,1)
 }
}
console.log('All ten moulds retain their apertures and support casting playback.')

// The atlas is addressed by index. Verify dimensions and the extra transfer cost.
const maps=[['relief',960,384],['contact',128,128],['finish-day',512,512],['finish-night',512,512]]
let transferred=0
for(const [name,width,height] of maps){
 const b=file('dist/cast/'+name+'.webp')
 assert.equal(b.toString('ascii',8,12),'WEBP')
 const ext=b.toString('ascii',12,16)==='VP8X'
 assert.deepEqual(ext?[1+b.readUIntLE(24,3),1+b.readUIntLE(27,3)]:[b.readUInt16LE(26),b.readUInt16LE(28)],[width,height])
 if(name==='contact')assert(ext&&(b[20]&16))
 transferred+=b.length
}
assert(transferred<160*1024)
console.log('Brutalist finish textures',transferred,'bytes')
