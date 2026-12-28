import fs from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
const code=fs.readFileSync('dist/study/atelier.js','utf8').split('\n').slice(1).join('\n').split('export{pm as castSteps')[0]
const T=vm.runInNewContext(code.replaceAll('import.meta.url',JSON.stringify(import.meta.url))+';({lt,nt,tapeBoundary})',{URL,URLSearchParams,console,performance})
const match=code.match(/prepared\?\.pos\|\|Float32Array\.from\(new Int16Array\(Wc\(f\)\),g=>g\/([0-9.e]+)\)/)
assert.ok(match,'Locate the synchronous Rococo position decoder before comparing paths')
const divisor=Number(match[1])
assert.equal(divisor,320000,'Rococo gallery units changed. Recheck photo and mat dimensions.')
const self={postMessage(value){this.result=value}}
vm.runInNewContext(fs.readFileSync('dist/study/frame-worker.js','utf8'),{self})
const rows=JSON.parse(fs.readFileSync('dist/study/salon/7377ac0271db5f04.json'))
const raw=b=>Uint8Array.from(Buffer.from(b,'base64')).buffer
for(const parts of Object.values(rows))for(const row of parts){
 row[1]=raw(row[1]);row[2]=raw(row[2])
}
self.onmessage({data:rows})
let count=0
for(const parts of Object.values(self.result))for(const [slot,p,f,prepared] of parts){
 const g=new T.lt()
 g.setAttribute('position',new T.nt(Float32Array.from(new Int16Array(p),v=>v/divisor),3))
 assert.deepEqual(Array.from(prepared.pos),Array.from(g.attributes.position.array),"Rococo worker changed gallery coordinates")
 g.setIndex(new T.nt(new Uint16Array(f),1));g.computeVertexNormals()
 if(slot===0)assert.deepEqual([...prepared.edge],[...T.tapeBoundary(g)])
 const normals=g.attributes.normal.array
 assert.equal(normals.length,prepared.normal.length)
 for(let i=0;i<normals.length;i++)assert(Math.abs(normals[i]-prepared.normal[i])<.00001)
 count+=normals.length/3
}
console.log(count,'vertices match the original gallery positions, normals and all mat contours')
