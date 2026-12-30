import {drift} from './drift.mjs'
import {gallery} from './gallery'
import {mechanismSound} from './sound'
import {cinema} from './cinema'
import {meters,q,footprint} from './meters'
import * as T from 'three'
import {machine} from './machine'
const $=s=>document.querySelector(s),el=s=>$('#'+s),dialog=$('dialog'),canvas=$('canvas'),names=['Cinema I'],now=()=>performance.now(),sleep=n=>new Promise(r=>setTimeout(r,n)),tick=()=>new Promise(r=>requestAnimationFrame(r))
const hint=el('hint'),stats=el('stats'),slider=el('scrub'),run=el('run'),watch=el('watch'),focusBtn=el('focus')
window.addEventListener('unhandledrejection',e=>{el('status').textContent='Unable to load · '+e.reason.message})
async function init(){
 const gpu=new T.WebGLRenderer({canvas,antialias:devicePixelRatio<=1.3,alpha:false})
 const ctx=gpu.getContext(),debug=ctx.getExtension('WEBGL_debug_renderer_info')
 const software=debug&&/swiftshader|llvmpipe|software/i.test(ctx.getParameter(debug.UNMASKED_RENDERER_WEBGL))
 gpu.localClippingEnabled=true;gpu.autoClear=false;gpu.info.autoReset=false
 const cam=new T.PerspectiveCamera(42,1,.1,80),scene=new T.Scene(),load=new T.TextureLoader()
 const timer=meters(ctx)
 const params=new URLSearchParams(location.search)
 const mode=0
 const direct=location.hash!=='#diner'&&!window.rev
 if(direct)document.body.classList.add('starting')
 const filmPromise=cinema(direct)
 let moving=null,watching=false;const firstMode=[],boot={};let ready=false,firstAction=false,native=false,baseline=0,ceiling=0,sustain=false,counts=null,burst=1,filmPeak=0
 const [plate,wide,tall,frames]=await Promise.all(['booth.webp','coast.webp','holiday.webp'].map(async path=>{let t=await load.loadAsync(path+window.rev);t.colorSpace=T.SRGBColorSpace;return t}).concat(fetch('frames.json'+window.rev).then(r=>r.json())))
 const film=await filmPromise;const env=plate.clone();env.mapping=T.EquirectangularReflectionMapping;env.needsUpdate=true
 scene.environment=env;scene.environmentIntensity=1.85
 const fillLight=new T.HemisphereLight(0xffe9ce,0xeca478,1.2)
 scene.add(fillLight)
 const strip=new T.DirectionalLight(0x76caff,1.2)
 scene.add(strip)
 const lights=[]
 for(const [x,y,z,c,p] of [[-4,5,4,0xffe6c7,2.1],[4,1,3,0xffc996,1.2],[1,4,-3,0xfff2cf,3]]){
 const l=new T.DirectionalLight(c,p);l.position.set(x,y,z);scene.add(l);lights.push(l)}
 const m=machine(scene,frames,[wide,tall]),assets=[]
 function get(i){return assets[i]??=fetch(String(i+1).padStart(2,'0')+'.bin'+window.rev).then(r=>r.arrayBuffer()).then(b=>m.parse(b,i))}
 let chosenFinish=false,punch=0,beam=0,index=Math.max(0,Math.min(14,(parseInt(params.get("frame"))||8)-1)),color=0,t=0,angle=0,spin=0,anim=0,busy=false,testing=false,revision=0,pressed=0,results=[],benchmark='',size='',fps=0
 await get(index);m.show(index);m.tint(color)
 function resize(){
 const w=innerWidth,h=innerHeight
 const limit=Math.min(ctx.getParameter(ctx.MAX_RENDERBUFFER_SIZE),ctx.getParameter(ctx.MAX_TEXTURE_SIZE))
 gpu.setPixelRatio(native?Math.min(devicePixelRatio,limit/w,limit/h,Math.sqrt(12582912/(w*h))):Math.min(2,devicePixelRatio,Math.sqrt((software?460000:1800000)/(w*h))))
 gpu.setSize(w,h,false);cam.aspect=w/h
 size=w+' × '+h+' CSS px · '+canvas.width+' × '+canvas.height+' rendered · '+devicePixelRatio.toFixed(2)+'× device pixel ratio · '+(native?(Math.abs(canvas.width-w*devicePixelRatio)<1?'Native':'Size limited'):'Auto')+(software?' · Software rendering':'')
 }
 let shelf
 const motion=drift()
 let driftFrame=0,inside=false
 function nudge(speed,arrival=false){
  if(reduced.matches||testing||document.hidden)return
  if(arrival)motion.arrive(Math.sign(speed))
  else motion.push(speed)
  if(!driftFrame)driftFrame=requestAnimationFrame(settle)
 }
 function settle(){
  driftFrame=0
  if(testing||document.hidden||reduced.matches){motion.reset();if(!testing&&!document.hidden)draw();return}
  if(!busy&&moving===null)draw()
  if(motion.active)driftFrame=requestAnimationFrame(settle)
 }
 function draw(){
 if(shelf?.notes.open)return
 if(shelf?.book.open){shelf.wake();return}
 const asp=cam.aspect,narrow=innerWidth<=800,short=innerHeight<=540&&asp>1
 const edge=short?61:narrow?90:92,available=Math.max(.3,1-edge*2/innerHeight)
 const fill=Math.max(3.65/available,Math.max(3.14,3.14+(.53-asp)*3)/asp)
 const r=film
 const position=r.update(cam,t,fill,()=>{if(!testing)draw()},1+punch)
 if(counts)counts.add(r.index)
 filmPeak=Math.max(filmPeak,film.decoded)
 strip.position.set(4.5-position*8+beam*5,1.75,-2.8)
 strip.intensity=Math.abs(beam)*2.4
 m.update(position,now(),spin,angle,true,motion.sample(now()))
 gpu.info.reset();timer.begin()
 for(let pass=0;pass<burst;pass++){gpu.clear();gpu.render(r.scene,cam);gpu.clearDepth();gpu.render(scene,cam)}
 timer.end()
 slider.value=Math.round(t*1000)
 }
 shelf=gallery(frames,async(i,close)=>{
  cancelMotion()
  try{await get(i)}catch{assets[i]=null;await close();hint.textContent='Frame unavailable · Try again';return}
  await close()
  if(direct){
   slider.disabled=true
   film.ready.then(()=>{if(!busy&&!testing)slider.disabled=false}).catch(()=>{})
  }
  index=i;t=1;angle=0;spin=0
  m.show(i);m.tint(color);draw();describe()
 },()=>index,()=>cancelMotion(),()=>sound.click(),{gpu,env,draw,resize,cam,scene,film,m,
  getPosition:()=>t,finish:()=>color?m.colors[color]:null,exit:()=>{if(t>0)move(0)},
  restore:()=>{m.disc.visible=true;m.show(index);m.tint(color)},
  color:()=>press(2),
  fetchModel:async i=>{try{await get(i);return m.exhibit(i)}catch(err){assets[i]=null;throw err}}})


 function describe(){
 const close=t===1&&!testing&&!watching&&moving===null
 document.body.classList.toggle('detail',close)
 watch.hidden=close
 hint.textContent=testing?'Testing '+names[mode]:t<.01?'Press OPEN to browse the frames':t>.99?frames[index].title+'  ·  '+m.colors[color][0]+' PLA  ·  Drag to turn':'Tap to '+(t>.5?'return':'enter')
 stats.textContent=fps?fps+' fps  ›':'Metrics  ›';stats.setAttribute('aria-label','Open metrics'+(fps?', '+fps+' fps':''))
 ;[...el('sr').children].forEach((b,i)=>b.hidden=i===0?t>.5:i===4?t<=.5:t!==1)
 }
 function select(i){

 const start=now();fps=0;draw();describe()
 if(!firstMode[i])firstMode[i]=Math.max(.1,now()-start)
 }
 resize();if(!direct)select(mode);boot.first=now();boot.mode=mode
 el('status').textContent='';hint.textContent=direct?'':'Preparing the camera move…'
 function lockUI(v){[shelf.trigger,stats,slider,el('replay'),run,watch].forEach(b=>b.disabled=v)}
 lockUI(true);if(!direct)await film.ready;ready=true;boot.ready=now();lockUI(false)
 if(direct){
  t=1
  shelf.open(true)
  document.body.classList.remove('starting')
  boot.first=now()
 }else describe()
 if(!direct)el('rescue').hidden=true
 function action(){
  if(firstAction||testing)return
  firstAction=true;const start=now()
  requestAnimationFrame(()=>requestAnimationFrame(()=>boot.action=now()-start))
 }
 function summary(d){
 const sorted=d.slice().sort((a,b)=>a-b)
 return {fps:Math.round(1000*d.length/d.reduce((a,b)=>a+b,0)),p95:Math.round(sorted[Math.ceil(d.length*.95)-1]),worst:Math.round(sorted.at(-1))}
 }
 async function move(end,token=++anim){
 moving=end
 if(!watching&&!testing)describe()
 if(!testing&&!watching)document.body.classList.add('rolling')
 const start=t,duration=Math.max(35,2000*Math.abs(end-start)),times=[]
 if(end===start){m.keys.forEach(k=>k.pressed=-1e5);draw();moving=null;document.body.classList.remove('rolling');describe();return []}
 let first=await tick(),last=first,arrived=false
 for(;;){
 const time=await tick()
 if(token!==anim)return
 const u=Math.min(1,(time-first)/duration)
 times.push(time-last);last=time
 t=u===1?end:start+(end-start)*u
 if(end===1&&!testing&&!arrived&&duration*(1-u)<=450){arrived=true;nudge(index%2?1:-1,true)}
 draw()
 if(u===1){moving=null;document.body.classList.remove('rolling');fps=summary(times).fps;describe();return times}
 }
 }
 function cancelMotion(){
  anim++;moving=null;watching=false;watch.textContent='Play demo';watch.classList.remove('playing');document.body.classList.remove('rolling');describe()
 }
 focusBtn.onclick=()=>{
  const clean=document.body.classList.toggle('clean')
  focusBtn.title=clean?'Show interface':'Hide interface'
  focusBtn.setAttribute('aria-label',focusBtn.title)
  focusBtn.querySelector('path').setAttribute('d',clean?'M2 7h5V2m6 0v5h5m0 6h-5v5m-6 0v-5H2':'M2 8V2h6m4 0h6v6m0 4v6h-6m-4 0H2v-6')
 }
 watch.onclick=async()=>{
  if(testing){revision++;anim++;return}
  if(watching){cancelMotion();return}
  if(busy||!ready)return
  cancelMotion();action()
  const token=anim;watching=true;describe();watch.textContent='Stop';watch.classList.add('playing')
  try{
   await move(1,token);if(token!==anim)return
   for(const id of [3,2,1]){
    await sleep(480);if(token!==anim)return
    await press(id,false,true);if(token!==anim)return
   }
   await sleep(600);if(token!==anim)return
   await move(0,token)
  }finally{if(token===anim)cancelMotion()}
 }
 async function replay(){
 if(testing||!ready||busy)return
 cancelMotion();const token=anim
 const dest=t>.5?0:1
 await move(dest,token);await sleep(480);if(token===anim)await move(1-dest,token)
 }
 const sound=mechanismSound(el('sound'))
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const queue=[]
 let drag
 function hitAt(x,y){
  if(moving!==null)return moving?4:0
  if(t<1)return t>.5?4:0
  const ray=new T.Raycaster()
  ray.setFromCamera({x:2*x/innerWidth-1,y:1-2*y/innerHeight},cam)
  let best=Infinity,id=4
  for(const k of m.keys.slice(1)){
   const v=k.hit.getWorldPosition(new T.Vector3()).project(cam)
   const r=Math.hypot((v.x+1)*innerWidth/2-x,(1-v.y)*innerHeight/2-y)
   if(ray.intersectObject(k.hit).length)return k.id
   if(r<best){best=r;id=k.id}
  }
  if(best<28)return id
  return ray.intersectObject(m.rig,true).length?-1:4
 }
 async function press(id,held=false,demo=false,destination=null){
  if(!ready||testing||(id>0&&id<4&&(t!==1||moving!==null)))return
  if(busy){
   if(id===4)queue.splice(0,queue.length,4)
   else if(queue.length<4&&!queue.includes(4))queue.push(id)
   return
  }
  action();if(!demo&&(watching||moving===null))cancelMotion()
  if(id===0||id===4)queue.length=0
  const k=m.keys[id];k.pressed=now()-(held?70:0)
  if(!held)sound.click()
  draw()
  if(id===0||id===4){
   if(moving===null)sound.run(id,380)
   if(id===0&&!demo&&moving===null&&t===0){shelf.open();return}
   if(id===4&&!demo&&moving===null&&t===1){shelf.open();return}
   move(id===0?1:0);return
  }
  busy=true;document.body.classList.add("selecting");lockUI(true);if(demo)watch.disabled=false
  const sign=id===1?-1:1,isColor=id===2
  const next=destination??(isColor?(color+1)%m.colors.length:(index+sign+frames.length)%frames.length)
  let started=false
  try{
   motion.reset()
   if(!isColor)await get(next)
   m.cue(id,isColor?color:index,next,sign);started=true
   const duration=reduced.matches?95:queue.length?560:isColor?1260:1060
   sound.run(id,duration,true,!isColor&&!reduced.matches)
   const start=now()
   let switched=false,kicked=false
   for(;;){
    const u=Math.max(0,Math.min(1,((await tick())-start)/duration))
    if(u>=.5&&!switched){
     if(isColor){color=next;if(!demo)chosenFinish=color!==0}
     else {
      index=next
      if(destination!==null&&!chosenFinish){color=0;m.tint(color)}
     }
     switched=true;describe()
    }
    const envelope=T.MathUtils.smoothstep(u,0,.43)*(1-T.MathUtils.smoothstep(u,.52,1))
    punch=0
    beam=isColor||reduced.matches?0:sign*envelope*.32
    if(!isColor&&!kicked&&u>=.55){kicked=true;nudge(sign,true)}
    m.advance(reduced.matches&&u<1?0:u)
    if(u===1){k.pressed=-1e5;if(!isColor)angle=0}
    draw()
    if(u===1)break
   }
   if(!isColor)for(const delta of [-1,1])get((index+delta+frames.length)%frames.length).catch(()=>{})
  }catch(err){
   queue.length=0
   if(!started)assets[next]=null
   hint.textContent='Frame unavailable · Tap again to retry'
   console.error(err)
  }finally{
   busy=false;document.body.classList.remove("selecting");lockUI(false)
   if(queue.length)press(queue.shift())
  }
 }
 function release(){
  if(!drag)return
  if(drag.held){
   const key=m.keys[drag.id]
   key.held=false;key.pressed=now()-325
  }
  drag=null
 }
 canvas.onpointerdown=e=>{
  if(!ready||testing||drag||shelf.notes.open)return
  if(watching){cancelMotion();return}
  canvas.setPointerCapture(e.pointerId)
  const id=hitAt(e.clientX,e.clientY)
  const held=!busy&&moving===null&&id>=0&&(t<.01||t>.99)
  drag={pointer:e.pointerId,x:e.clientX,y:e.clientY,angle,id,held}
  if(held){action();m.keys[id].held=true;sound.click();draw()}
 }
 canvas.onpointerleave=()=>inside=false
 canvas.onpointermove=e=>{
  if(shelf.notes.open)return
  if(!drag&&e.pointerType==='mouse'&&t===1&&!busy&&moving===null&&!testing){
   const over=hitAt(e.clientX,e.clientY)===-1
   if(over&&!inside)nudge(e.clientX<innerWidth/2?1.35:-1.35)
   inside=over
  }
  if(!drag||drag.pointer!==e.pointerId||busy||drag.id!==-1||moving!==null)return
  motion.reset()
  angle=T.MathUtils.clamp(drag.angle+(e.clientX-drag.x)*.009,-1.04,1.04);draw()
 }
 canvas.onpointercancel=()=>{release();draw()}
 canvas.onpointerup=e=>{
  if(!drag||drag.pointer!==e.pointerId)return
  const d=drag;release()
  if(testing||Math.hypot(e.clientX-d.x,e.clientY-d.y)>(d.held?18:7)){draw();return}
  if(d.id===-1){action();nudge(e.clientX<innerWidth/2?2.95:-2.95);return}
  press(d.id,d.held)
 }

 slider.oninput=()=>{if(testing)return;action();cancelMotion();t=slider.value/1000;draw();describe()}
 el('replay').onclick=()=>{action();replay()}
 ;[...el('sr').children].forEach((b,i)=>b.onclick=()=>press(i))
 window.onkeydown=e=>{if(!ready||dialog.open||shelf.notes.open||shelf.book.open||testing)return
 if(e.key==="g")shelf.open()
 if(e.target===slider&&['ArrowRight','ArrowLeft','ArrowUp','ArrowDown'].includes(e.key))return

 if(e.key==='Escape'){if(document.body.classList.contains('clean'))focusBtn.click();else if(watching)cancelMotion();else press(4)}
 if(e.key==='Enter'&&e.target===document.body)press(moving===null?(t>.5?4:0):(moving?4:0))
 if(e.key==='h')focusBtn.click()
 if(t===1&&moving===null&&['ArrowLeft','ArrowRight','c'].includes(e.key))press(e.key==='c'?2:e.key==='ArrowLeft'?1:3)}
 const mb=n=>(n/1048576).toFixed(1)+' MiB'
 const ms=n=>n==null?'—':Math.round(n)+' ms'
 const rate=data=>data.length?summary(data).fps:'—'
 function report(){
 timer.poll()
 const resources=performance.getEntriesByType('resource').filter(r=>r.name.startsWith(location.origin+'/'))
 const total=k=>resources.reduce((a,r)=>a+(r[k]||0),0)
 const nav=performance.getEntriesByType('navigation')[0]
 const table=(columns,values)=>'<table><thead><tr><th>Scene</th>'+columns.map(v=>'<th>'+v+'</th>').join('')+'</tr></thead><tbody>'+names.map((n,i)=>'<tr><td>'+n+'</td>'+(results[i]?values(results[i],i):columns.map(()=>'—')).map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table>'
 const any=results.length>0
 el('results').innerHTML='<p>'+(benchmark||size)+'</p>'+
 (any?'<p>Idle callbacks averaged <b>'+baseline+' fps</b>. Fastest 0.5 s averaged '+ceiling+' fps. '+(results.every(r=>Math.abs(r.a-baseline)<=2&&Math.abs(r.b-baseline)<=2)?'Cinema I tracked the browser cadence. A frame cap may be limiting the measured rate.':'')+'</p>':'')+
 table(['In fps','Out fps','p95 ms','Max ms'],r=>[r.a,r.b,r.p,r.w])+
 (results.some(r=>r.count<40)?'<p class="warning">Low sample count. Treat timings as approximate.</p>':'')+
 (any?'<p>Frame intervals include the live controls. Lower p95 and maximum times mean fewer visible stalls.</p><h3>Rendering cost</h3>'+
 table(['GPU ms','4× fps','Setup ms','Buffers'],(r,i)=>[r.gpu.length?q(r.gpu).toFixed(2):'—',r.stress,firstMode[i].toFixed(1),mb(r.bytes)])+
 '<p>'+(timer.supported?'GPU time is the median of valid WebGL timer samples. Missing samples appear as —.':'GPU timer queries unavailable on this browser.')+' The 4× test submits each scene four times per callback for 1.5 seconds. Higher fps suggests more headroom. Setup measures the first draw submission after loading.</p>'+
 '<p>Buffers estimate visible mesh data and texture pixels including mipmaps where used. Driver allocations, environment processing and render targets are excluded. Cinema decoded image cache peaked at approximately '+mb(filmPeak)+'.</p>'+
 (sustain?'<h3>30 seconds per scene</h3>'+table(['First 10 s','Last 10 s','Frames'],r=>[r.early+' fps',r.late+' fps',r.count]):'')+
 '<h3>Distinct camera positions</h3>'+table(['Entry','Exit','Total'],(r,i)=>[r.shown,r.returned,61])+'<p>First round trip, including the starting view. Cinema I is rendered at 30 fps. Browser callbacks can repeat the same film frame.</p>':'')+
 '<h3>Page load · '+names[boot.mode]+'</h3><p>First scene submitted '+ms(boot.first)+' · Controls ready '+ms(boot.ready)+' · First input to second animation callback '+ms(boot.action)+'.</p><p>Same-origin resources so far '+mb(total('encodedBodySize'))+' · transferred '+mb(total('transferSize'))+' including headers · starting film '+mb(film.bytes)+'. '+(window.rev?'Fresh asset URLs. ':nav?.type==='reload'?'Reload. ':'')+'Cached resources may show zero transfer. This is the current navigation.</p>'+
 '<details><summary>Jukebox controls</summary><p>Press OPEN to enter. Use the arrows and C to edit. Escape returns to the wide view.</p></details>'
 el('copy').textContent='Copy results';el('copy').disabled=!any
 dialog.showModal();dialog.scrollTop=0
 }
 el('copy').onclick=async()=>{const s=el('results').innerText;try{await navigator.clipboard.writeText(s);el('copy').textContent='Copied'}catch{prompt('Copy results',s)}}
 el('fresh').onclick=()=>location.assign('?fresh='+Date.now())
 el('close').onclick=()=>dialog.close()
 stats.onclick=()=>{if(!testing&&ready){cancelMotion();report()}}
 function lock(v){shelf.trigger.disabled=v;testing=v;if(v){watch.hidden=false}[stats,slider,el('replay')].forEach(b=>b.disabled=v);watch.disabled=false;focusBtn.disabled=v;watch.textContent=v?'Stop test':'Play demo'}
 async function test(){
 if(testing){revision++;anim++;return}
 if(busy||!ready)return
 dialog.close();cancelMotion();lock(true);release()
 const old=[t,angle],id=++revision,token=++anim
 native=el('native').checked;sustain=el('long').checked
 results=[];resize();benchmark=size+(sustain?' · Endurance':' · Quick');angle=0
 try{

 hint.textContent='Measuring idle cadence…'
 let last=await tick(),start=last,dt=[]
 while(last-start<1560){let n=await tick();dt.push(n-last);last=n;if(id!==revision)return}
 baseline=rate(dt);ceiling=Math.max(...[0,1,2].map(k=>rate(dt.slice(Math.floor(dt.length*k/3),Math.floor(dt.length*(k+1)/3)))||0))
 for(let i=0;i<1;i++){
 if(id!==revision)return
 t=0;select(i);await tick();draw();await sleep(440)
 if(id!==revision)return
 const gpuTimes=[],a=[],b=[],early=[],late=[]
 let shown=0,returned=0,cycles=0
 timer.set(gpuTimes);start=now()
 do{
 if(id!==revision)return
 counts=new Set([0])
 const incoming=await move(1,token);if(!incoming)return
 if(!cycles)shown=counts.size
 counts=null;a.push(...incoming)
 if(!sustain)await sleep(270)
 counts=new Set([60])
 const outgoing=await move(0,token);if(!outgoing)return
 if(!cycles)returned=counts.size
 counts=null
 b.push(...outgoing)
 const elapsed=now()-start
 early.push(...incoming,...outgoing)
 cycles++
 if(sustain)hint.textContent=names[i]+' · '+Math.max(0,Math.ceil((30000-elapsed)/1000))+' s left'
 }while(sustain&&now()-start<30000)
 timer.set(null)
 let totalMs=0;const head=[],tail=[]
 for(const dt of early){totalMs+=dt;if(totalMs<=10000)head.push(dt)}
 totalMs=0;for(let k=early.length-1;k>=0&&totalMs<10000;k--){totalMs+=early[k];tail.push(early[k])}
 const bytes=footprint(scene,film.scene)
 hint.textContent=names[i]+' · 4× draw load'
 burst=4;let stress=[];start=last=await tick()
 while(last-start<1500){
 if(id!==revision)return
 t=(last-start)/1500;draw()
 const n=await tick();stress.push(n-last);last=n
 }
 burst=1;timer.poll()
 const s=summary([...a,...b]);results.push({a:rate(a),b:rate(b),p:s.p95,w:s.worst,count:a.length+b.length,gpu:gpuTimes,early:rate(head),late:rate(tail),shown,returned,stress:rate(stress),bytes})
 }
 }finally{
 moving=null;counts=null;burst=1;timer.set(null);lock(false);[t,angle]=old;native=false;resize();select(mode)
 if(id===revision&&results.length===1)report();else{results=[];benchmark='';hint.textContent='Test stopped · Run again for a complete result'}
 }
 }
 run.onclick=test
 window.onresize=()=>{if(testing){revision++;anim++}if(!shelf.notes.open){resize();draw();}}
 canvas.addEventListener('webglcontextrestored',()=>{draw()});document.onvisibilitychange=()=>{if(document.hidden){release();queue.length=0;if(testing){revision++;anim++}else cancelMotion()}}
 if(window.rev)report()
}
init()
