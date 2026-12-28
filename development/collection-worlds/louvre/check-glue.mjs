import * as SharedBench from '../dist/study/workshop.mjs'
import fs from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
const src=fs.readFileSync('dist/study/atelier.js','utf8')
assert(src.includes('K=Bh(pe,true)'))
const code=src.split('\n').slice(1).join('\n').split('export{pm as castSteps')[0]
const {Bh,rt}=vm.runInNewContext(code.replaceAll('import.meta.url',JSON.stringify(import.meta.url))+';({Bh,rt})',{SharedBench,URL,URLSearchParams,console,performance})
const root=new rt(),pose=Bh(root,true)
const tip=root.getObjectByName('adhesive-applicator')
for(const i of [0,1,2,3,2,1,0]){
 pose(4.18+.085*(i+.31))
 const bead=root.children[i]
 assert(bead.visible&&tip.visible)
 assert(Math.abs(tip.position.x-bead.position.x-12*bead.scale.x)<1e-5)
 assert.equal(tip.position.y,bead.position.y)
 assert(Math.abs(tip.position.z-bead.position.z-.78)<1e-5)
 if(i<3){pose(4.18+.085*(i+.81));assert(tip.position.z>5)}
}
pose(4.55)
assert(!tip.visible)
const frames=JSON.parse(fs.readFileSync('dist/study/salon/7377ac0271db5f04.json','utf8'))
for(const [key,parts] of Object.entries(frames)){
 const [,v,f]=parts.find(p=>p[0]===2)
 const coords=Buffer.from(v,'base64'),indices=Buffer.from(f,'base64')
 const point=i=>[0,2,4].map(d=>coords.readInt16LE(i*6+d)/320)
 const triangles=[]
 for(let j=0;j<indices.length;j+=6)triangles.push([0,2,4].map(d=>point(indices.readUInt16LE(j+d))))
 for(const bead of root.children.slice(0,4)){
  assert(bead.visible)
  for(let n=0;n<=24;n++){
   const {x,y,z}=bead.position
   const a=x+n*.5,b=y
   const [X,Y]=key.endsWith('portrait-oval')?[-b,a]:key.endsWith('segmental-arch')?[b,-a]:[a,b]
   assert(triangles.some(([[u,v,w],[r,s,t],[l,m,h]])=>{
    const d=(r-u)*(m-v)-(l-u)*(s-v)
    if(Math.abs(d)<1e-8)return false
    const p=((X-u)*(m-v)-(Y-v)*(l-u))/d,q=((Y-v)*(r-u)-(X-u)*(s-v))/d
    return Math.min(p,q,1-p-q)>=-1e-6&&Math.abs(z-w-p*(t-w)-q*(h-w))<.025
   }),key+' unsupported at '+[X,Y,z])
  }
 }
}
