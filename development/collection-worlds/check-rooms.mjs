// Test the geometry and asset paths actually shipped to both pages.
import fs from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {contact,finish,lightProfile} from './dist/study/surfaces.mjs'
const read=name=>fs.readFileSync('dist/'+name,'utf8')
const digest=s=>createHash('sha256').update(s).digest('hex')
// Verify the mounted image and actual paper separately for every casting design.
{
 const src=read('cast/world.mjs')
 const backing=vm.runInNewContext(src.slice(src.indexOf('function backing('),src.indexOf('async function loadPhotos('))+';backing',{
  paperStock:{},reverse:{},solid:(film,material,x,y,z,w,h)=>{film.push([x,y,w,h]);return {}}
 })
 for(const folder of ['cast','greco']){
  for(const {key,photo,stock} of JSON.parse(read(folder+'/catalogue.json'))){
   const [w,h]=photo.slice(3),wide=w>h,film=[]
   assert(Math.abs(Math.max(w,h)-62)<1e-6&&Math.abs(Math.min(w,h)-46)<1e-6,key)
   backing(film,wide,stock)
   const [x,y,pw,ph]=film[0]
   assert.deepEqual([pw,ph],wide?[.086,.054]:[.054,.086],key)
   assert(Math.abs(Math.abs(wide?x:y)-.00705)<1e-8&&(wide?y:x)===0,key)
  }
 }
 assert(!read('brutalist.html').includes('loosePrint'))
}
// A single long decode should not stop the world picker from animating.
{
 const source=read('island-orb.js')
 const sample=source.slice(source.indexOf('window.slowShelf='),source.indexOf('window.warmKumiko='))
 const slow=(ms,phone=false)=>vm.runInNewContext(sample+';window.slowShelf()',{window:{},cadence:ms,narrow:()=>phone})
 assert(!slow([16,1200,17,16]))
 assert(!slow([160,180,220]))
 assert(slow([160,180,220],true))
 assert(slow([480,1170,900]))
}
// Match the visible collection name, allowing decorative separators.
for(const item of JSON.parse(read('worlds.json'))){
 const page=read(item.id+'.html')
 const title=page.match(new RegExp('<button[^>]*id="'+item.title.slice(1)+'"[^>]*>([\\s\\S]*?)</button>'))?.[1]
 if(!title)continue
 const visible=title.replace(/<svg[\s\S]*?<\/svg>/g,'').replace(/<[^>]*>/g,'').replace(/[^a-z]/gi,'').toLowerCase()
 if(visible)assert.equal(visible,item.name.replace(/[^a-z]/gi,'').toLowerCase(),item.id+' title must be the name alone')
}
const view=read('study/view.js'),counter=read('study/counter.js'),salon=read('study/atelier.js')
for(const page of ['index.html','study.html']){
 const html=read(page)
 assert(html.includes('id="worlds" inert aria-label="Space Age" aria-description="Choose another collection"'))
 for(const [name,bytes] of [['view',view],['counter',counter]]){
  const filename=name+'-'+digest(bytes).slice(0,16)+'.js'
  assert(html.includes(filename))
  assert.equal(read('study/'+filename),bytes)
  if(name==='counter')assert(view.includes(filename))
 }
}
// A second activation must leave the visitor at the same collection picker.
const titleBlock=view.slice(view.indexOf('const sign=document'),view.indexOf('function stationStops'))
const kumiko=read('island.js')
const islandBlock=kumiko.slice(kumiko.indexOf("$('#worldTitle').onclick"),kumiko.indexOf('const entrances='))
const salonBlock=read('rococo.html').split('\n').find(line=>line.includes("$('#word').onclick"))
for(const [id,code,route,expected] of [
 ['#worlds',titleBlock,'turn',180],['#worldTitle',islandBlock,'faceRoom',2],['#word',salonBlock,'go',3]
]){
 const title={},calls=[]
 const select=selector=>{assert.equal(selector,id);return title}
 const env={document:{querySelector:select},$:select,modes:false,flight:1,inspect:false,closeUp:0,
  heading:0,yaw:0,arc:(a,b)=>a-b,stops:[0],[route]:v=>calls.push(v)}
 vm.runInNewContext(code,env)
 title.onclick()
 env.heading=2
 env.yaw=180
 title.onclick()
 assert.deepEqual(calls,[expected,expected],id)
}
assert(read('rococo.html').includes('atelier.js?v='+digest(salon)))
assert(counter.includes('rococo.html?v='+digest(read('rococo.html'))))
for(const source of [view,salon,counter])assert(source.includes('surfaces.mjs?v='))
assert(lightProfile.includes('float band('))
assert(finish.chrome<finish.gilt&&finish.gilt<finish.satin)
assert.equal(contact(0,.1,.6),.4)
assert.equal(contact(.1,.1,.6),1)
// Both edges must finish at the same opening, including on mobile.
const code=counter.slice(counter.indexOf('function ia(i,e,t,n,s,r,a,o=1.68)'),counter.indexOf('function B1(i)'))
const contours=[]
for(const innerWidth of [402,1280]){
 const points=[]
 const ia=vm.runInNewContext(code+';ia',{innerWidth,
  Fi:class{moveTo(x,y){points.push([x,y])}lineTo(x,y){points.push([x,y])}closePath(){}},
  $i:class{rotateX(){}},Ze:class{position={}}
 })
 ia({add(){}},2.7,7.6,-1.94,.19,.065,{})
 const half=points.length/2
 assert.equal(half,innerWidth<=720?145:257)
 contours.push([points[0],points[half-1],points[half],points.at(-1)])
 for(const [i,[x,y]] of points.entries()){
  const radius=i<half?7.535:2.765
  assert(Math.abs(Math.hypot(x,y)-radius)<1e-6)
  // Maximum chord error below two millimetres at this radius.
  if(i%half){
   const [u,v]=points[i-1]
   assert(radius-Math.hypot((u+x)/2,(v+y)/2)<.002)
  }
 }
}
assert.deepEqual(...contours)
console.log('Pinned room bundles, shared finishes, counter shape and aisle endpoints passed')

// Compare the submitted index range against the unculled triangles.
// Every omitted triangle must face away or lie wholly behind the eye.
const {Camera,V,Extrude,Shape,Mesh,Basic}=await import('./dist/island-engine.js')
for(const innerWidth of [402,1280]){
 const cam=new Camera()
 const build=vm.runInNewContext(counter.slice(counter.indexOf('function counterRange('),counter.indexOf('function B1(i)'))+';ia',
  {innerWidth,z:V,Dt:cam.matrix.constructor,Fi:Shape,$i:Extrude,Ze:Mesh})
 let band
 build({add(m){band=m}},2.7,7.6,-1.94,.19,.065,new Basic())
 band.updateMatrixWorld()
 const geo=band.geometry,idx=geo.index.array,points=geo.attributes.position
 assert.equal(new Set(idx).size,points.count)
 const a=new V,b=new V,c=new V,n=new V,dir=new V
 for(const yaw of [0,.5,1.2,2.7,Math.PI,4,5.9]){
  cam.rotation.set(.13,yaw,0,'YXZ')
  cam.getWorldDirection(dir)
  band.onBeforeRender(null,null,cam)
  const {start,count}=geo.drawRange
  assert(count>0&&count<idx.length)
  for(let i=0;i<idx.length;i+=3){
   if(i>=start&&i<start+count)continue
   for(const [j,v] of [a,b,c].entries())v.fromBufferAttribute(points,idx[i+j]).add(band.position)
   if(Math.max(dir.dot(a),dir.dot(b),dir.dot(c))<=0)continue
   assert(n.crossVectors(b.sub(a),c.sub(a)).dot(a)>0)
  }
 }
 cam.position.z=2
 cam.updateMatrixWorld()
 band.onBeforeRender(null,null,cam)
 assert.equal(geo.drawRange.count,points.count)
}
console.log('Counter visibility and arrival geometry passed')
