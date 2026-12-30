import {standardSteps} from '../dist/study/workshop.mjs'
import fs from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
const read=name=>fs.readFileSync(name,'utf8')
const room=read('dist/rococo.html')
const src=read('dist/study/atelier.js')
assert(!room.includes('gilding.webp')&&!room.includes('id="metal"'))
assert(src.includes(read('louvre/gilding.js')))
const code=src.split('\n').slice(1).join('\n').split('export{pm as castSteps')[0]
const document={createElement(){return {getContext(){return {createRadialGradient(){return {addColorStop(){}}},fillRect(){}}}}}}
const T=vm.runInNewContext(code.replaceAll('import.meta.url',JSON.stringify(import.meta.url))+';({rt,Qe,Mt,tn,lt,nt,makeGilding,leafPath,fitInsert,finishSupport,tapeBoundary})',{URL,URLSearchParams,console,performance,document})
const first=JSON.parse(read('dist/study/salon/first177.json'))
assert.deepEqual(Object.keys(first),['rococo-acanthus-gallery'])
const frames={...first,...JSON.parse(read('dist/study/salon/remaining177.json'))}
assert.deepEqual(frames,JSON.parse(read('dist/study/salon/7377ac0271db5f04.json')))
assert.equal(Object.keys(frames).length,8)
for(const [key,parts] of Object.entries(frames)){
 const raw=Buffer.from(parts.find(x=>x[0]===0)[1],'base64')
 const vertices=Float32Array.from(new Int16Array(raw.buffer,raw.byteOffset,raw.length/2),x=>x/320000)
 const geo=new T.lt();geo.setAttribute('position',new T.nt(vertices,3))
 const mat=new T.lt()
 const rawMat=Buffer.from(parts.find(x=>x[0]===1)[1],'base64')
 mat.setAttribute('position',new T.nt(Float32Array.from(new Int16Array(rawMat.buffer,rawMat.byteOffset,rawMat.length/2),x=>x/320000),3))
 for(const [slot,mesh] of [geo,mat].entries()){
  const idx=Buffer.from(parts.find(p=>p[0]===slot)[2],'base64')
  mesh.setIndex(new T.nt(new Uint16Array(idx.buffer,idx.byteOffset,idx.length/2),1))
 }
 geo.computeBoundingBox();mat.computeBoundingBox()
 const box=geo.boundingBox.clone().union(mat.boundingBox)
 const vertical=box.max.y-box.min.y>box.max.x-box.min.x
 const stage=new T.rt(),paper=new T.rt()
 assert(T.tapeBoundary(geo).every(Number.isFinite))
 for(const aspect of [.52,1,1.88,2.4])for(const dir of [-1,1])for(let f=0;f<=100;f++){
  const axis=vertical?'y':'x'
  paper.position[axis]=dir*.122*(1-f/100)
  T.fitInsert(stage,paper,box,vertical,aspect)
  for(const a of ['x','y']){
   const half=.095*Math.max(1,a==='x'?aspect:1/aspect)
   const size=a===axis?.043:.027
   for(const p of [box.min[a],box.max[a],paper.position[a]-size,paper.position[a]+size])
    assert(Math.abs(stage.position[a]+p*stage.scale.x)<half-.002,key+' clips '+a)
  }
  if(f===100)assert.equal(stage.position.length(),0)
 }
 const line=T.leafPath(geo.attributes.position)
 assert(line(0).distanceTo(line(1))<.00001)
 for(let j=0;j<360;j++){
  const p=line(j/360)
  assert(p.length()>.025&&p.length()<.13&&p.z>=0,key)
 }
 const front=new T.rt(),original=new T.Mt(),relief=new T.Qe(geo,original),base=new T.Qe(mat,new T.Mt())
 front.add(base,relief)
 const gild=T.makeGilding(relief,front,{environment:null},base)
 gild.pose(2,.05)
 const shader={uniforms:{},vertexShader:'#include <begin_vertex>',fragmentShader:'#include <color_fragment>'}
 relief.material.onBeforeCompile(shader)
 assert(!shader.fragmentShader.includes('atan('))
 const {data,width}=shader.uniforms.contacts.value.image
 const counts=new Set()
 let missed=0
 for(let v=0;v<vertices.length;v+=3){
  const x=Math.floor(width/2+vertices[v]*1000),y=Math.floor(width/2+vertices[v+1]*1000)
  const hit=data[(y*width+x)*4+2]
  if(hit===254)missed++
  counts.add(Math.floor(hit/25.5))
 }
 assert(counts.size>=9)
 assert.equal(missed,0,key+' has uncovered relief')
 const [brush,foil]=front.children.at(-1).children
 const [gold,tissue]=foil.children
 assert.notEqual(gold.geometry,tissue.geometry)
 gild.pose(2,.079)
 assert(!gold.visible&&tissue.material.opacity>0)
 gild.pose(3,.25)
 const angle=brush.rotation.x
 gild.pose(3,.28)
 assert.notEqual(angle,brush.rotation.x)
 const strips=front.children.at(-1).children.filter(m=>m.name.startsWith('Mat tape'))
 assert.equal(strips.length,4)
 for(const stage of [5,0,1,2,3,4,6,2,1,0]){
  for(let j=0;j<=20;j++){
   gild.pose(stage,j/20)
   const visible=strips.filter(m=>m.visible)
   assert.equal(visible.length,stage===5?Math.ceil(j/5):stage===6?Math.ceil((20-j)/5):4)
   for(const strip of visible)assert(strip.geometry.attributes.position.array.every(Number.isFinite))
   if(stage===5||stage===6)assert(!foil.visible&&!brush.visible)
   assert.notEqual(relief.material,original)
   front.updateMatrixWorld(true)
   front.traverse(child=>assert(child.matrixWorld.elements.every(Number.isFinite)))
  }
 }
 gild.reset('join');assert.notEqual(relief.material,original)
 gild.reset('base');assert.equal(relief.material,original)
 gild.dispose();assert.equal(front.children.length,2)
 const ctx={standardSteps,URLSearchParams,location:{search:'?workshop=gilding&frame='+key},gallery:{},frames:Object.keys(frames).map(key=>({key})),refresh(){},redraw(){},defaults:null,palette:null,overrides:{},pose(x){assert.equal(x,180)},casting:false,show(index,build,orientation,step){assert.equal(thisFrame(index),key);assert(build);assert.equal(step,4)}}
 const thisFrame=i=>ctx.frames[i].key
 vm.runInNewContext(room.slice(room.indexOf('const workshopLink='),room.indexOf('async function arrive()'))+room.slice(room.indexOf('function steps()'),room.indexOf('const finishSteps='))+room.slice(room.indexOf(' if(directWorkshop&&gallery){'),room.indexOf(' await reveal()\n}'))+room.slice(room.lastIndexOf('if(directWorkshop&&gallery){'),room.lastIndexOf('</script>')),ctx)
}
console.log('Eight carvings, 2,880 path samples, seven finishing steps, rewind, cleanup and direct entry passed')
