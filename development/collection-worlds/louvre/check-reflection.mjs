import vm from 'node:vm'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const source=readFileSync('dist/study/atelier.js','utf8')
const code=source.split('\n').slice(1).join('\n').split('export{pm as castSteps')[0]
const day={complete:true,naturalWidth:512}
let loaded
const night={complete:false,addEventListener(type,fn){assert.equal(type,'load');loaded=fn}}
const window={kumikoImage:dark=>dark?night:day}
const {hA,rt,Zt}=vm.runInNewContext(code.replaceAll('import.meta.url',JSON.stringify(import.meta.url))+
 ';Dm=()=>()=>new rt();({hA,rt,Zt})',{window,URL,URLSearchParams,console,performance})
let paints=0
const {group:L,basin:basinMesh,reflectIsland}=hA(new rt(),null,null,()=>paints++)
assert.equal(L.children.length,2,'Leftover glow on parquet')
const camera=new rt()
camera.rotation.y=1.1
reflectIsland(camera,false)
const first=basinMesh.material.map
assert.equal(first.image,day)
assert.equal(first.colorSpace,'srgb')
assert.equal(basinMesh.material.color.getHex(),0xffffff)
assert(basinMesh.quaternion.equals(camera.quaternion))
const v={onBeforeRender(){assert(basinMesh.visible);assert.equal(basinMesh.material.map.image,day)}}
const l=new Zt(40,.6,.025,50)
const context={l,c:[],d:{},u:[],v,L,basinMesh,mobile:true,approaching:null,stage:null,H:new rt(),B:new rt(),labelBody:new rt(),R:[]}
vm.createContext(context)
vm.runInContext(source.slice(source.indexOf('const mirror=v.onBeforeRender'),source.indexOf(' const quiet=matchMedia',source.indexOf('const mirror=v.onBeforeRender'))),context)
for(const moving of [false,true]){
 vm.runInContext('cruising='+moving,context)
 v.onBeforeRender()
 assert(!basinMesh.visible)
 assert(context.H.visible)
}
reflectIsland(camera,true)
assert.equal(basinMesh.material.map,null)
loaded()
reflectIsland(camera,true)
assert.equal(basinMesh.material.map.image,night)
reflectIsland(camera,false)
assert.equal(basinMesh.material.map,first)
assert.equal(paints,2)
assert(!source.includes('13391722'))
console.log('Real basin materials, day/night loading, reuse and mirror-only visibility passed')
// Check all four corners against the actual projection at each turn.
const vertex=new rt().position
let visible=0
for(const fov of [24,48,70])for(const offset of [0,.16])for(let i=0;i<36;i++){
 l.position.set(.5,2.5,-.4)
 l.rotation.set((i%3-1)*.15,i*Math.PI/18,0,'YXZ')
 l.fov=fov
 l.updateProjectionMatrix()
 l.projectionMatrix.elements[9]=offset
 const inside=context.floorInView(l)
 let hits=false
 for(const x of [-6,6])for(const z of [-5,5]){
  vertex.set(x,0,z).applyMatrix4(l.matrixWorldInverse)
  if(vertex.z<0&&vertex.applyMatrix4(l.projectionMatrix).y>=-1)hits=true
 }
 if(hits)assert(inside,'A visible floor corner was culled')
 if(inside)visible++
}
assert(visible>0&&visible<216)
console.log('Floor culling passed across 216 camera projections')
