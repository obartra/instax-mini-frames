// Build the actual bath with blank maps. No WebGL context is needed.
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
const path=fileURLToPath(new URL('../public',import.meta.url))
const {bath,columnBearings}=await import(path+'/greco/bath.mjs')
const {Group,Mesh,Box,Texture,Standard}=await import(path+'/island-engine.js')
globalThis.document={createElement:()=>({getContext:()=>({createImageData:(n)=>({data:new Uint8ClampedArray(n*n*4)}),putImageData(image){this.image=image}})})}
const {cloudMap}=await import(path+'/greco/sky.mjs')
let pixels
const canvas=document.createElement('canvas')
const context=canvas.getContext('2d')
context.putImageData=image=>{pixels=image.data}
const create=document.createElement
document.createElement=()=>({getContext:()=>context})
cloudMap()
document.createElement=create
assert.ok(pixels?.some((v,i)=>i%4===0&&v>175)&&pixels.some((v,i)=>i%4===0&&v<80),'clouds need both clear and dense regions')
const cube=new Group(),room=new Group(),map=new Texture(),mid=new Standard()
const add=(p,o,x=0,y=0,z=0)=>{p.add(o);o.position.set(x,y,z);return o}
const group=(p,...args)=>add(p,new Group(),...args)
const solid=(p,m,x,y,z,w,h,d,g=new Box())=>{const o=add(p,new Mesh(g,m),x,y,z);o.scale.set(w,h,d);return o}
const b=await bath({cube,room,solid,add,group,texture:async()=>new Texture(),light:mid,mid,dark:mid,white:mid,map})
await b.load([group(room),group(room),group(room)],mid,()=>{})
const feet=room.children.filter(o=>o.material?.uniforms?.halfSize?.value[0]===.464)
assert.equal(feet.length,columnBearings.length)
assert.equal(b.ocean.uniforms.columns.value.length,22)
for(const [i,foot] of feet.entries()){
 const angle=columnBearings[i]*Math.PI/180
 assert.ok(Math.abs(foot.rotation.y+angle)<1e-6,'contact must turn with the plinth')
 const {x,z}=foot.position
 assert.ok(Math.abs(x-7.55*Math.sin(angle))<1e-5)
 assert.ok(Math.abs(z+7.55*Math.cos(angle))<1e-5)
 const local=angle-2*Math.PI/3
 const gap=Math.hypot(Math.abs(Math.sin(local))*7.55-3.72,7.55*Math.cos(local)-6.61)
 assert.ok(gap>(.926+.83)/Math.sqrt(2),'allow clearance between square footings')
}
room.traverse(o=>{
 if(!o.isMesh)return
 o.geometry.computeBoundingSphere()
 assert.ok(Number.isFinite(o.geometry.boundingSphere.radius),'invalid pavilion geometry')
})
console.log('Pavilion geometry and column contacts passed')
