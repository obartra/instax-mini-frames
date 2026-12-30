import fs from 'node:fs'
import assert from 'node:assert/strict'
import {unzipSync,strFromU8} from 'three/addons/libs/fflate.module.js'
const frames=JSON.parse(fs.readFileSync('dist/frames.json'))
globalThis.self={}
globalThis.fetch=async url=>({ok:true,arrayBuffer:async()=>fs.readFileSync('dist/'+url)})
await import('./dist/kit-worker.js')
for(const format of ['3mf','stl']){
 for(const list of [[frames[1]],frames]){
  let count=0,passed=false
  self.postMessage=({bytes,key,error})=>{
   if(key){count++;return}
   if(error)return
   const files=unzipSync(bytes)
   assert.equal(Object.keys(files).length,list.length*2+2)
   for(const frame of list){
    const path=(list.length>1?frame.key+'/':'')+'Front.'
    const source=unzipSync(fs.readFileSync('dist/kits/'+frame.key+'-kit.zip'))
    for(const [id,prefix] of [['Front',path],['Back','Back.']]){
     const raw=source[id+'.3mf'],file=files[prefix+format]
     if(format==='3mf')assert.deepEqual(Buffer.from(raw),Buffer.from(file))
     else{
      const xml=strFromU8(unzipSync(raw)['3D/3dmodel.model'])
      assert.equal(file.length,84+50*xml.match(/<triangle /g).length)
     }
    }
   }
   passed=true
  }
  await self.onmessage({data:{jobs:list.map(f=>({key:f.key,notes:f.title})),index:'Test',format}})
  assert.equal(count,list.length);assert(passed)
  console.log(format,count,'passed')
 }
}
