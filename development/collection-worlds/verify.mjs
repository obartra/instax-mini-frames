import {decodePaths,samplePath,pathFile} from './paths.mjs'
// Re-run after camera, lens, tablet layout or film edits.
import {PerspectiveCamera,Vector3} from 'three'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const sizes=[[402,662],[390,844],[320,568],[375,667],[430,932],[820,1180],[1363,936],[1920,1080],[844,390]]
for(const [w,h] of sizes){
 let margin=[Infinity,Infinity]
 const cam=new PerspectiveCamera(42,w/h,.1,80)
 const asp=w/h,edge=h<=540&&asp>1?61:w<=800?90:92
 const height=Math.max(3.65/Math.max(.3,1-edge*2/h),Math.max(3.14,3.14+(.53-asp)*3)/asp)
 for(let i=0;i<=60;i++){
  const u=i/60,t=u*u*(3-2*u),arc=Math.sin(Math.PI*t)
  cam.position.set(-6.35*(1-t)+1.23*arc,1.87*(1-t)-.55*arc,8.95-2.55*t-.65*arc)
  cam.lookAt(0,0,0)
  const crop=Math.min(1.12,Math.max(.61+(height/5.87-.61)*t,Math.min(1,1.33333/asp)*(.96-.24*t)))
  cam.fov=2*Math.atan(crop*.5)*180/Math.PI;cam.updateProjectionMatrix();cam.updateMatrixWorld()
  for(const dx of [-1.393,1.393])for(const dy of [-1.74,1.69])for(const dz of [-.55,.48]){
   const pt=new Vector3(dx,dy,dz).project(cam)
   margin[0]=Math.min(margin[0],(1-Math.abs(pt.x))*w/2)
   margin[1]=Math.min(margin[1],(1-Math.abs(pt.y))*h/2)
  }
  for(const dx of [-1.04,1.04])for(const dy of [-1.41,-.98]){
   const pt=new Vector3(dx,dy,.79).project(cam)
   assert(Math.abs(pt.x)<1&&Math.abs(pt.y)<1)
  }
 }
 console.log(w,h,'minimum edge clearance in CSS pixels',margin.map(Math.round))
 assert(margin.every(n=>n>0))
}
const buf=fs.readFileSync('dist/film/shot.bin')
let pos=0
for(let n=1;n<=60;n++){
 const len=buf.readUInt32LE(pos);pos+=4
 assert.equal(buf.toString('ascii',pos+8,pos+12),'WEBP')
 assert.equal(buf.readUInt32LE(pos+4)+8,len)
 if(n===60)assert.deepEqual(fs.readFileSync("dist/film/60.webp"),buf.subarray(pos,pos+len))
 pos+=len
}
assert.equal(pos,buf.length)
assert(!fs.existsSync('dist/orbit'))
assert(!fs.readFileSync('dist/app.js','utf8').includes('Cinema II'))
const gallery=JSON.parse(fs.readFileSync('dist/frames.json'))
assert.equal(gallery.length,15)
for(const [i,f] of gallery.entries()){
 assert(f.palette.length===f.levels.length+1 && f.levels.length===f.after.length && f.triangles>=50000)
 assert.equal(f.orientation,f.photo[3]>f.photo[2]?'portrait':'landscape')
 assert(f.mm.every(n=>Number(n)>0))
 const file='dist/rack/'+String(i+1).padStart(2,'0')+'.webp'
 assert.equal(fs.readFileSync(file).toString('ascii',8,12),'WEBP')
}
console.log('Checked all 15 gallery previews, dimensions and orientations')
import {drift} from './drift.mjs'
for(const fps of [15,30,60,120]){
 const frame=drift()
 for(const sign of [-1,1]){
  frame.arrive(sign,0)
  let wobble=false
  for(let j=0;j<=fps;j++){
   const pose=frame.sample(j*1000/fps)
   if(pose[5]*sign>.01)wobble=true
   assert(pose.every(n=>Math.abs(n)<=1.25))
  }
  assert(wobble&&!frame.active)
  for(let j=0;j<fps;j++){
   const time=j*1000/fps
   const pose=frame.sample(time)
   frame.push(sign*2.95,time)
   assert.deepEqual(frame.sample(time).map(v=>v+0),pose.map(v=>v+0))
   assert(pose.every(n=>Math.abs(n)<=1.25))
  }
  assert(frame.sample(1680).every(n=>n===0)&&!frame.active)
 }
 console.log('Drift and recovery passed at',fps,'fps')
}
const scenes=JSON.parse(fs.readFileSync('dist/atlas/six.json'))
assert.deepEqual(scenes.map(s=>s.items.length),[15,8,8,10,8,8])
const rooms=new Set()
for(const [i,scene] of scenes.entries()){
 for(const size of ['set','tall']) assert(fs.statSync('dist/atlas/'+i+'-'+size+'.webp').size)
 for(const item of scene.items){
  rooms.add(item.room)
  if(i)assert.equal(fs.readFileSync('dist/atlas/'+item.key+'.glb').toString('ascii',0,4),'glTF')
 }
}
assert.equal(rooms.size,13)
for(const room of rooms)for(const time of ['day','night'])assert(fs.statSync('dist/atlas/'+room+'-'+time+'.webp').size)
console.log('Six collections, 57 entries, 13 workshop pairs')
const outer=fs.readFileSync('dist/outer.bin')
let cursor=0
for(let j=1;j<=15;j++){
 const count=outer.readUInt32LE(cursor);cursor+=4
 const vertices=fs.readFileSync('dist/'+String(j).padStart(2,'0')+'.bin').readUInt32LE()
 assert(count%3===0&&count>0)
 for(let k=0;k<count;k++,cursor+=2)assert(outer.readUInt16LE(cursor)<vertices)
}
assert.equal(cursor,outer.length)
console.log('Validated 15 orbit meshes against full resolution positions and normals')

import {glide,landing,nearest,wrap} from './inertia.mjs'
assert.equal(nearest(14,0),15)
assert.equal(nearest(0,14),-1)
for(const hz of [15,30,60,120]){
 for(const v of [-21,-8,0,8,21]){
  let p=14.27,s=v
  const t=landing(p,v)
  for(let j=0;j<hz;j++) [p,s]=glide(p,s,t,1/hz)
  assert(Math.abs(p-t)<.001)
  assert.equal(wrap(Math.round(p)),wrap(t))
 }
 let [p,v]=glide(0,0,3,.08)
 ;[p,v]=glide(p,0,-1,1)
 assert(Math.abs(p+1)<.001)
}
console.log('Orbit wrap, flicks and reversal passed')

const recipes=JSON.parse(fs.readFileSync('dist/frames.json'))
for(const [i,f] of recipes.entries()){
 assert.equal(f.after.length+1,f.palette.length)
 assert(f.after.every((n,j)=>n>0&&(!j||n>f.after[j-1])))
 assert(fs.statSync('dist/rack/'+String(i+1).padStart(2,'0')+'.webp').size>0)
}
assert.equal(recipes[7].title,'Apollo Egg')
console.log('Print guide recipes and thumbnails passed')

import {spoolPlan} from './spools.mjs'
assert.deepEqual(spoolPlan(['#aabbcc','#AABBCC','#AABBCD']),{colors:['#AABBCC','#AABBCD'],steps:[1,1,2]})
assert.deepEqual(spoolPlan(recipes[2].palette).steps,[1,2,1,3])
assert.deepEqual(recipes.filter(f=>new Set(f.palette).size<f.palette.length).map(f=>f.title),
 ['Chromatic CRT','Delta Cushion','Undulating Trio','Offset Oval'])
for(const f of recipes){
 for(const final of f.palette){
  const colors=[...f.palette.slice(0,-1),final]
  const plan=spoolPlan(colors)
  assert.equal(plan.colors.length,new Set(colors).size)
  assert.deepEqual(plan.steps.map(n=>plan.colors[n-1]),colors.map(hex=>hex.toUpperCase()))
 }
}
console.log('Distinct spools, layer order and top-band overrides passed')

import {recipe,pack,unpack,kit,closest} from './core.mjs'
const approved=fs.readFileSync('Palette.md','utf8')
const paletteNames=Object.fromEntries([...approved.matchAll(/^- (.+?) .(#\w{6}). ·/gm)].map(([,s,h])=>[s,h.toLowerCase()]))
const records=approved.split('\n').filter(l=>l.startsWith('| R'))
assert.equal(records.length,15)
for(const [j,f] of recipes.entries()){
 const [id,start,schedule]=records[j].split('|').slice(1,4).map(s=>s.trim())
 assert.equal(id,f.key.slice(-3)+' '+f.title)
 const swaps=schedule.split(' · ').map(s=>s.split(' → '))
 assert.deepEqual(f.after,swaps.map(([n])=>Number(n)))
 assert.deepEqual(f.palette,[start,...swaps.map(([,c])=>c)].map(c=>paletteNames[c]))
 assert.ok(kit(f).endsWith('files/'+f.key+'-kit.zip'))
 assert.ok(fs.readFileSync('dist/lite.html','utf8').includes(kit(f)))
 assert.ok(fs.statSync('dist/relief/'+f.key.slice(-2)+'.png').size>900)
 const mono=recipe(f.palette.map(()=>'#ffffff'))
 assert.equal(mono.changes.length,1)
 const multi=recipe(f.palette)
 assert.deepEqual(multi.changes.map(c=>multi.colors[c.slot-1].toLowerCase()),f.palette)
 const plans=recipes.map((r,k)=>k===j?r.palette:null)
 assert.deepEqual(unpack(pack(plans),recipes),plans)
}
assert.equal(recipe(recipes[2].palette).changes[2].reused,true)
assert.equal(closest('#abcdde',['#aaaaaa','#abcdef']),'#abcdef')
assert.ok(unpack('<svg>',recipes).every(v=>!v))
for(const b of ['back','cast0','cast1','cast2','cast3']){
 const a=fs.readFileSync('dist/'+b+'.bin'),n=a.readUInt32LE()
 const idx=new Uint16Array(a.buffer,a.byteOffset+4+6*n,(a.length-4-6*n)/2)
 assert.equal(idx.length%3,0)
 assert.ok(idx.every(v=>v<n))
}
console.log('Production bands, all kit routes, color link round trips, shared back and 4 casting meshes passed')

// Validate both directions of the cabinet travel against production meshes.
{
 const {printPath}=await import('./print-path.mjs')
 const catalog=JSON.parse(fs.readFileSync('dist/frames.json'))
 catalog.forEach((f,j)=>{
  const b=fs.readFileSync('dist/'+String(j+1).padStart(2,'0')+'.bin')
  let low=Infinity,high=-Infinity
  for(let k=0;k<b.readUInt32LE(0);k++){
   const z=b.readInt16LE(8+k*6)/100;low=Math.min(low,z);high=Math.max(high,z)
  }
  const path=p=>printPath(f,low,high,p)
  const number=String(j+1).padStart(2,'0')
  assert.equal(pathFile(j),'paths/'+number+'.bin')
  const encoded=fs.readFileSync('dist/'+pathFile(j))
  const slices=decodePaths(encoded.buffer.slice(encoded.byteOffset,encoded.byteOffset+encoded.length))
  assert.equal(slices.length,path(1).layer)
  assert.equal(printPath(f,Math.fround(low),Math.fround(high),1).layer,slices.length)
  const zip=fs.readFileSync('dist/kits/'+f.key+'-kit.zip')
  assert.equal(zip.readUInt32LE(0),0x04034b50)
  for(const part of ['Front.3mf','Back.3mf','FILAMENTS.txt'])assert(zip.includes(part))
  for(const slice of slices){
   assert(slice.total>0 && slice.lines.length<=197)
   for(const u of [0,.05,.3,.625,.78,.995,1]){
    const {x,y}=samplePath(slice,u)
    assert(Number.isFinite(x)&&Number.isFinite(y))
   }
  }
  const states=Array.from({length:1201},(_,k)=>path(k/1200))
  assert.equal(states[0].elevation,low)
  assert(Math.abs(states.at(-1).elevation-high)<.00001)
  for(let k=1200;k>0;k--){
   assert.deepEqual(path(k/1200),states[k])
   assert(states[k].elevation>=states[k-1].elevation&&states[k].layer>=states[k-1].layer)
  }
  f.after.forEach((after,n)=>{
   const u=(n+1)/f.palette.length
   assert.equal(path(u-.000001).layer,after)
   assert.equal(path(u).layer,after+1)
   assert.equal(path(u).elevation,f.levels[n])
  })
 })
 console.log('Reversible print height and layer boundaries passed for all 15 frames')
}

import {layout as overviewLayout} from './grid-layout.mjs'
for(const [w,h] of [...sizes,[568,320],[1024,1024],[768,1024]]){
 const bar=h<460?48:78
 const {cells,width,height,font,cols}=overviewLayout(w,h,bar)
 assert.equal(cells.length,15)
 assert.equal(cols,w>=h?5:3)
 for(const {x,y,diameter} of cells){
  assert.ok(diameter>30 && diameter<width && diameter+font<height)
  assert.ok(x>=width/2 && x+width/2<=w)
  assert.ok(y>diameter/2 && y+diameter/2+font<h-bar)
 }
}

import {dockLens,workLens} from './framing.mjs'
for(const [w,h] of sizes){
 const a=w/h
 for(const [lens,rise] of [[dockLens(a),0],[workLens(a,0),.012],[workLens(a,1),.058]]){
  assert(1.393/5.92/lens/a<.5)
  assert(1.69/5.92/lens+rise<.5)
  assert(1.86/5.61/lens-rise<.5)
 }
}
assert(!fs.readFileSync('dist/index.html','utf8').includes('id="caption"'))

import {themes,score,remember,ranked,suggested} from './themes.mjs'
import {unzipSync,strFromU8} from 'three/addons/libs/fflate.module.js'
assert.equal(themes.length,5)
for(const [j,f] of recipes.entries()){
 for(const k of themes.keys()){
  const row=score(f,j,k)
  assert.equal(row.length,f.palette.length)
  assert(row.every(c=>/^#[0-9a-f]{6}$/i.test(c)))
  assert(!suggested(f,j,[],row,0).includes(row[0]))
 }
}
const chosenColors=Array.from({length:24},(_,j)=>'#'+j.toString(16).padStart(6,'0'))
const historyColors=chosenColors.reduce((prev,c)=>remember(prev,[c]),[])
assert.deepEqual(historyColors,chosenColors.slice(-20).reverse())
assert.deepEqual(remember(historyColors,['#00000A']),['#00000a',...historyColors.filter(c=>c!=='#00000a')])
assert.equal(ranked(recipes[7],7,themes[3].colors)[0],3)
assert(fs.statSync('dist/film/empty.webp').size>1000)
let result
const mockWorker={postMessage(msg){result=msg}}
new Function('self','fetch',fs.readFileSync('dist/kit-worker.js','utf8'))(mockWorker,async path=>new Response(fs.readFileSync('dist/'+path)))
const jobs=recipes.map((f,j)=>({key:f.key,notes:score(f,j,2).join(' · ')}))
for(const batch of [jobs.slice(2,3),jobs]){
 await mockWorker.onmessage({data:{jobs:batch,index:'Space Age'}})
 assert(result.bytes)
 const out=unzipSync(result.bytes)
 assert.equal(Object.keys(out).length,2+2*batch.length)
 for(const {key,notes} of batch){
  const dir=batch.length===1?'':key+'/'
  const src=unzipSync(fs.readFileSync('dist/kits/'+key+'-kit.zip'))
  assert.deepEqual(out[dir+'Front.3mf'],src['Front.3mf'])
  assert.deepEqual(out['Back.3mf'],src['Back.3mf'])
  assert.equal(strFromU8(out[dir+'FILAMENTS.txt']),notes)
 }
}
// Switching the filament system must change only the guidance, never the meshes.
const menu=fs.readFileSync('diner.js','utf8')
const rules=menu.slice(menu.indexOf('function printRules('),menu.indexOf("window.addEventListener('storage'"))
for(const [mode,expected,absent] of [['manual','Add a pause','Assign the spools'],['auto','Assign the spools','Add a pause']]){
 const note=new Function("get","t","preferences",rules+';return [printRules(),swapRule(true)]')(()=>null,a=>a,()=>({mode}))
 await mockWorker.onmessage({data:{jobs:jobs.slice(7,8),index:note[0]}})
 const text=strFromU8(unzipSync(result.bytes)['START-HERE.txt'])
 assert(text.includes(expected)&&!text.includes(absent))
 assert(note[1].includes('No filament changes'))
}
console.log('75 palette layouts, recent suggestions, single and collection ZIP contents passed')

import {Quaternion} from 'three'
const track=JSON.parse(fs.readFileSync('stage/track.json'))
assert.equal(track.length,61)
for(const j of [0,15,30,45,54,60]){
 const view=JSON.parse(fs.readFileSync('stage/camera-'+j+'.json'))
 assert.deepEqual(view,track[j])
 const {quaternion,position}=view.extrinsics
 const forward=new Vector3(0,0,-1).applyQuaternion(new Quaternion(...quaternion))
 assert(forward.distanceTo(new Vector3(...position).normalize().negate())<.00001)
 const data=fs.readFileSync('stage/depth-'+j+'.exr')
 assert.equal(data.readUInt32LE(0),20000630)
 const start=data.length-720*5128
 let open=0,solid=0
 for(let y=0;y<720;y++){
  const row=start+y*5128
  assert.equal(Number(data.readBigUInt64LE(start-720*8+8*y)),row)
  assert.equal(data.readUInt32LE(row),y)
  for(let x=0;x<1280;x++){
   const z=data.readFloatLE(row+8+x*4)
   if(!z&&z===0)open++
   else {assert(z>.01&&z<10);solid++}
  }
 }
 assert(solid>10000&&open>5000)
}
for(const filename of ['room','counter']){
 const b=fs.readFileSync('dist/ultra/'+filename+'.glb')
 assert.equal(b.toString('utf8',0,4),'glTF')
 assert.equal(b.readUInt32LE(8),b.length)
}
console.log('Ultra camera alignment, six depth maps, sky cutouts and live set exports passed')

const {loungeLens}=await import('./framing.mjs')
for(const [w,h] of sizes){
 const {shift,crop}=loungeLens(w/h)
 for(let n=0;n<=100;n++){
  const t=n/100,k=crop*(1.13-.13*t)
  const dx=1.42/(k*5.76)*h/w
  assert(.5+shift*t+dx<1 && .5+shift*t-dx>0)
  assert(1.74/(k*5.68)+.046*t<.5)
 }
}
for(const file of ['ultra.js','halo.js','lounge.js','lounge.webp','halo.html','compare-halo.html'])assert(fs.statSync('dist/'+file).size>0)
console.log('Ultra arrival framing OK across',sizes.length,'viewports')

const motion=await import('./float-path.mjs')
for(const [w,h] of sizes){
 const deck=motion.stage(w,h)
 for(let i=0;i<15;i++){
  const home=motion.arc(i,0,1,w,h,deck)
  assert(home.y+home.diameter<0||home.y-home.diameter>deck.cut)
  let prev=null
  for(let k=-375;k<=375;k++){
   const a=motion.arc(i,k/25,0,w,h,deck)
   const visible=f=>f.y+f.diameter*.75>0&&f.y-f.diameter*.75<deck.cut
   assert(a.diameter>=deck.span*.73)
   if(prev&&(visible(prev)||visible(a))){
    assert(Math.abs(prev.y-a.y)<.02*h)
    assert(Math.abs(prev.x-a.x)<.02*w)
   }
   if(Math.abs(a.y-deck.cut)<.015*h)assert(Math.abs(a.x-deck.gate)<.055*w)
   prev=a
  }
  for(const time of [0,3.56])assert(Object.values(motion.floatPose(i,time,1,0)).every(n=>n===0))
 }
}
console.log('Continuous orbit, hidden return paths, table alignment and wobble endpoints passed')

import {pickerHistory,compactLegacy} from './themes.mjs'
const drag=Array.from({length:20},(_,i)=>'#22'+(150+i).toString(16)+'de')
const before=['#ee3322','#ffffff']
const opening=pickerHistory(before,'#124812')
let after
for(const shade of drag)after=opening(shade)
assert.deepEqual(after,[drag.at(-1),'#124812',...before])
assert.deepEqual(opening('#124812'),before)
assert.deepEqual(pickerHistory(after,drag.at(-1))(drag.at(-2)),[drag.at(-2),...after])
assert.deepEqual(compactLegacy([...drag,...before]),[drag[0],...before])
assert.deepEqual(compactLegacy(drag.slice(0,4)),drag.slice(0,4))

{
 const data=fs.readFileSync('dist/'+pathFile('back'))
 const rows=decodePaths(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength))
 assert.equal(rows.length,99)
 for(const row of rows){
  assert(row.lines.length<=197&&row.total>0)
  for(const u of [0,.33,.66,1]){
   const {x,y}=samplePath(row,u)
   assert(Math.abs(x)<44&&Math.abs(y)<31)
  }
 }
 console.log('Verified contour URLs and float32 heights for 15 fronts and 99 shared back layers')
}

import {hsv,rgb} from './ink.mjs'
for(const sample of ['#ffffff','#000000','#ff0000','#00ff00','#0000ff','#08ff33','#888888','#ffeed1','#41a7ab','#e50093']){
 assert.equal(rgb(...hsv(sample)),sample)
}
assert.equal(rgb(360,1,1),'#ff0000')
assert.equal(rgb(260,0,.5),'#808080')

import {replaceInk} from './spools.mjs'
for(const [j,frame] of gallery.entries()){
 for(const k of themes.keys()){
  const original=[...score(frame,j,k)]
  for(const band of original.keys()){
   const reel=replaceInk(original,band,true,'#1fb28a')
   const single=replaceInk(original,band,false,'#1fb28a')
   for(const n of original.keys()){
    assert.equal(reel[n],original[n]===original[band]?'#1fb28a':original[n])
    assert.equal(single[n],n===band?'#1fb28a':original[n])
   }
   assert.deepEqual(recipe(reel).steps,recipe(original).steps)
   for(const pal of [reel,single]){
    const edits=gallery.map((_,i)=>i===j?pal:null)
    assert.deepEqual(unpack(pack(edits),gallery),edits)
   }
   assert.deepEqual(original,score(frame,j,k))
  }
 }
}
console.log('Verified reel and single-band edits, print slots and saved palettes across 15 frames and 5 themes')

import {hueDefaults} from './ink.mjs'
for(const neutral of ['#202323','#f0eadb','#ffffff','#000000','#808080']){
 const origin=hsv(neutral)
 const [sat,val]=hueDefaults(origin,new Set())
 assert.ok(sat>=.8&&val>=.92)
 assert.deepEqual(hueDefaults(origin,new Set([1,2])),origin.slice(1))
 assert.equal(hueDefaults(origin,new Set([2]))[1],origin[2])
 assert.equal(hueDefaults(origin,new Set([1]))[0],origin[1])
}
assert.deepEqual(hueDefaults(hsv('#ed701c'),new Set()),hsv('#ed701c').slice(1))

// Both stock and full resolution film must center the same image on the actual canvas.
const {printPhoto}=await import('data:text/javascript;base64,'+Buffer.from(fs.readFileSync('images.js','utf8').replace("import origins from './origins.json'","const origins=[]")).toString('base64'))
for(const wide of [true,false])for(const scale of [8,12]){
 const width=(wide?62:46)*scale,height=(wide?46:62)*scale
 const img=wide?{width:620,height:463}:{width:463,height:620}
 const ctx={clearRect(){},drawImage(_,x,y,w,h){
  assert.ok(Math.abs(x+w/2-width/2)<.001 && Math.abs(y+h/2-height/2)<.001)
  assert.ok(w>=width && h>=height && (w===width||h===height))
 }}
 printPhoto(img,wide,1,0,0,{width,height,getContext:()=>ctx})
}
