import assert from 'node:assert/strict'
import {downloadDialog} from './downloads.js'

class Control {
 children=[]
 dataset={}
 append(el){this.children.push(el)}
 insertAdjacentHTML(_,html){this.html=(this.html||'')+html}
 querySelectorAll(){return []}
 showModal(){this.open=true}
 close(){this.open=false;this.onclose?.()}
 setAttribute(){}
 addEventListener(){}
 removeEventListener(){}
 remove(){}
}
globalThis.matchMedia=()=>({matches:true})
globalThis.window=new Control()
globalThis.document={body:new Control(),createElement:()=>new Control(),getElementById:()=>null}
document.body.classList={contains:()=>false}
globalThis.requestAnimationFrame=fn=>fn()
function open(collectionOnly,printer,language){
 const calls=[]
 downloadDialog({t:(...a)=>a[language],count:15,collectionOnly,printer,
  run:async all=>calls.push(all?'all':'frame'),switchTo:p=>calls.push(p?'printer':'gallery')})
 const box=document.body.children.at(-1),keys=box.children.at(-1).children
 return {box,keys,calls}
}
for(const grid of [true,false])for(let lang=0;lang<3;lang++){
 const expected=grid?['all']:['frame','all']
 for(const [index,scope] of expected.entries()){
  const {box,keys,calls}=open(grid,false,lang)
  assert.equal(keys.length,expected.length)
  assert.ok(keys[index].children[0].textContent)
  assert.match(keys[index].html,/stroke-width/)
  await keys[index].onclick()
  assert.deepEqual(calls,[scope]);assert.equal(box.open,false)
 }
}
console.log('Per-frame and collection downloads in all three languages passed')
// A full-resolution export should never land on the interactive path.
const {readFileSync,statSync}=await import('node:fs')
const shell=readFileSync('dist/receiver-housing.bin')
const vertices=shell.readUInt32LE(0),start=4+16*vertices
const faces=(shell.length-start)/6
assert.ok(Number.isInteger(faces)&&faces>0&&faces<=7000)
for(let offset=start;offset<shell.length;offset+=2)assert.ok(shell.readUInt16LE(offset)<vertices)
const total=shell.length+['enamel','polish'].reduce((n,k)=>n+statSync('dist/receiver-'+k+'.webp').size,0)
assert.ok(total<400*1024)
console.log({vertices,faces,total})
