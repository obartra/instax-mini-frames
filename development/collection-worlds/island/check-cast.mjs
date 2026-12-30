import {readFileSync as file} from 'node:fs'
import assert from 'node:assert/strict'
import {mountDepth,count,pier} from '../dist/cast/path.mjs'
import {budgets} from '../dist/study/room-plan.mjs'
const worlds=JSON.parse(file('dist/worlds.json'))
for(const w of worlds)for(const id of [w.id,...w.aliases||[]]){
 const html=file('dist/'+id+'.html','utf8')
 assert(html.includes(id==='brutalist'?'cast/world.mjs':'study/portals.mjs'),id)
}
const frames=JSON.parse(file('dist/cast/catalogue.json'))
const raw=file('dist/cast/frames.bin')
let pos=0,triangles=0
assert.equal(frames.length,10)
for(const [i,f] of frames.entries()){
 assert(file('dist/cast/'+i+'.webp').length>1024)
 assert.equal(f.room,'brutalist')
 const bounds=[]
 for(const part of ['front','back']){
  const n=raw.readUInt32LE(pos),k=raw.readUInt32LE(pos+4)
  assert(n>0&&k>0&&k%3===0,part)
  const xyz=[0,1,2].map(axis=>Array.from({length:n},(_,j)=>raw.readInt16LE(pos+8+6*j+2*axis)/250000))
  bounds.push(xyz.map(v=>[Math.min(...v),Math.max(...v)]))
  pos+=8+n*6
  for(let j=0;j<k;j++,pos+=2)assert(raw.readUInt16LE(pos)<n)
  triangles+=k/3
 }
 const [[x,y,z],back]=bounds,center=(z[0]+z[1])/2,rear=Math.min(z[0],back[2][0])-center
 for(const a of [.45,.77,.78,1,1.6,2.4]){
  const cols=a<.78?2:5
  const scale=(cols===2?.895:.82)*Math.min(Math.min(5.5*a,7.1)/cols/(x[1]-x[0]),4.12*cols/10/(y[1]-y[0]))
  const mount=mountDepth(rear,scale)
  assert(mount+rear*scale>-.115,f.title+' backing intersects wall')
  assert(mount+(f.photo[2]/1000-center)*scale>-.115,f.title+' print buried in wall')
 }
}
assert.equal(pos,raw.length)
assert(triangles<=budgets.wallTriangles)
for(const a of [.4,402/662,1,1.01,1366/768,2.4,3.55]){
 const ids=Array.from({length:count(a)},(_,i)=>i)
 for(const i of ids){
  const at=-pier(i,a,0)[8],land=pier(i,a,at)
  assert(land[7]===0)
  assert(land[1]<pier(i,a,at-.04)[1])
  assert.deepEqual(land.slice(0,8),pier(i,a,2.23).slice(0,8))
  for(let f=0;f<=135;f++)assert(pier(i,a,f/30).every(Number.isFinite))
  assert(Math.abs(pier(i,a,4.5)[0])>=4)
 }
 // Sweep all discontinuities of the inset projected core rectangles.
 for(let ms=2220;ms<=2350;ms++){
  const rects=ids.slice(6).map(i=>{
   const [x,y,z,w,h,,yaw,tilt]=pier(i,a,ms/1000)
   assert(!yaw&&!tilt)
   return [(x-.48*w)/-z,(x+.48*w)/-z,(y-.48*h)/-z,(y+.48*h)/-z]
  }).sort((u,v)=>u[0]-v[0])
  const levels=[-.5,.5,...rects.flatMap(r=>r.slice(2)).filter(y=>Math.abs(y)<.5)].sort((x,y)=>x-y)
  for(let j=1;j<levels.length;j++){
   let edge=-a/2
   for(const [l,r,lo,hi] of rects)if(lo<=levels[j-1]&&hi>=levels[j]&&l<=edge)edge=Math.max(edge,r)
   assert(edge>=a/2,[ms,a,j,edge].join(' '))
  }
 }
}
console.log(triangles,'triangles. Full concrete coverage through handoff at seven aspect ratios.')
const stops=worlds.find(w=>w.id==='brutalist').stops
assert.deepEqual(stops,['gallery','workshop','picker'])
const {loop}=await import('../dist/study/room-plan.mjs')
const plan=loop(stops)
for(let i=-6;i<=6;i++){
 assert.equal(plan.name(i),plan.name(i+3))
 assert(Math.abs(plan.bearing(i+1)-plan.bearing(i)-2*Math.PI/3)<1e-8)
 assert.equal(plan.target(i,'picker'),i+((2-i+10)%3)-1)
}

// Product rules also apply to controls generated at runtime.
for(const page of ['study.html','index.html','rococo.html','island.html','brutalist.html','cast/world.mjs','island.js','study/counter.js']){
 const src=file('dist/'+page,'utf8')
 assert(!/["'>]Replay(?: this step| entrance)?["'<]|<button[^>]*>\s*(?:‹\s*)?Gallery\s*(?:›)?<\/button>/i.test(src),page)
}
assert(!/id="(?:bar|bay|repeat|replay)"/.test(file('dist/brutalist.html','utf8')))
for(const host of ['study','island','rococo'])for(const mode of ['day','night']){
 const preview=file('dist/cast/entry-'+host+'-'+mode+'.webp')
 assert(preview.length<100*1024 && preview.toString('ascii',8,12)==='WEBP')
}
for(let i=0;i<10;i++)assert(file('dist/cast/detail-'+i+'.webp').length<120*1024)

// The workshop can change its materials, but the controls and preload state are shared.
const workshop=file('dist/brutalist.html','utf8'),controller=file('dist/cast/world.mjs','utf8')
const panel=workshop.slice(workshop.indexOf('<section id="info"'),workshop.indexOf('</section>',workshop.indexOf('<section id="info"')))
for(const id of ['chapter','operation','copy','completion','steps','before','pause','after','molds','direct'])
 assert(panel.includes('id="'+id+'"'),id+' missing from workshop panel')
assert(!workshop.includes('Switch to molds'))
const preload=controller.slice(controller.indexOf('function prepare()'),controller.indexOf('function resetKit()'))
assert(/kit\.visible=false;pose\(kit,1,0\)/.test(preload),'Preload with a clear bench and parked head')
assert(!preload.includes('pose(kit,0,1)'),'Never preload a finished assembly')
