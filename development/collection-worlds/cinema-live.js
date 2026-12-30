import {route} from './table-route'
import {cameraKey} from './camera-key'
import {instantFilm} from './instant-film.mjs'
import {directTouch} from './photo-touch'
import {printCache} from './print-cache'
import {fabrication,prepareHousing} from './fabrication'
import {loadPaths} from './toolhead'
import {lounge,lightBox} from './halo'
import {studio} from './ultra'
import {dockLens,workLens} from './framing.mjs'

import * as T from 'three'
import {cinema} from './cinema'
import {orbit} from './orbit'
import {machine} from './machine'

import {mechanism} from "./mechanism"

window.startDiner=async function(api,photos){
 const {frames,select,sound,colors,initial,getPage,getBase}=api
 const $=s=>document.querySelector(s),canvas=$('#scene'),panel=$('#notes')
 const reduced=matchMedia('(prefers-reduced-motion:reduce)')
 const gpu=new T.WebGLRenderer({canvas,alpha:HALO,antialias:!HALO&&devicePixelRatio<=1.3})
 gpu.autoClear=false;gpu.localClippingEnabled=true
 const gl=gpu.getContext(),debug=gl.getExtension('WEBGL_debug_renderer_info')
 const soft=debug&&/swiftshader|llvmpipe|software/i.test(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL))
 const cam=new T.PerspectiveCamera(42,1,.1,80),scene=new T.Scene()
 const [film,env]=HALO?[await lounge(),lightBox()]:await Promise.all([ULTRA?studio():cinema(true),new T.TextureLoader().loadAsync('booth.webp')])
 env.mapping=T.EquirectangularReflectionMapping;if(!HALO)env.colorSpace=T.SRGBColorSpace
 scene.environment=env;scene.environmentIntensity=HALO?.75:1.85
 scene.add(new T.HemisphereLight(0xffe9ce,0xeca478,HALO?.72:1.2))
 for(const [x,y,z,c,p] of [[-4,5,4,0xffe6c7,2.1],[4,1,3,0xffc996,1.2],[1,4,-3,0xfff2cf,3]]){
  const l=new T.DirectionalLight(c,p);l.position.set(x,y,z);if(HALO)l.intensity*=.44;scene.add(l)
 }
 const bounce=new T.DirectionalLight(0xff9554,HALO?.31:.66)
 bounce.position.set(-3,-1,1);scene.add(bounce)
 // The photo material is shared by the cabinet, orbit, grid and assembly
 // clones. Keep only the active prints resident and reuse identical crops.
 const textures=new Map()
 function textureFor(j){
  const c=photos.photo(j)
  if(!textures.has(c)){
   const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace
   textures.set(c,t)
  }
  return textures.get(c)
 }
 const m=machine(scene,frames,textureFor,api.lang(),wake),cache=[]
 function replacePhotos(){
  const used=new Set()
  frames.forEach((f,j)=>{
   if(!m.models.has(j))return
   const map=textureFor(j);used.add(map)
   m.models.get(j).children[1].material.map=map
  })
  for(const [canvas,map] of textures)if(!used.has(map)){map.dispose();textures.delete(canvas)}
  film.invalidate?.();wake()
 }
 let serial=0,base='',index=initial(),drag,raf=0
 async function get(i){
  if(!cache[i])cache[i]=Promise.all([photos.develop(i),fetch(String(i+1).padStart(2,'0')+'.bin').then(r=>{
   if(!r.ok)throw Error('mesh')
   return r.arrayBuffer()
  })]).then(([,buf])=>{m.parse(buf,i);m.recolor(i,colors(i))}).catch(e=>{cache[i]=null;throw e})
  await cache[i]
  return m.exhibit(i)
 }
 const surface=$('.stack')
 const tiles=frames.map((f,j)=>{
  const b=document.createElement('button')
  b.ariaLabel=f.title;b.tabIndex=j===initial()?0:-1;b.onclick=e=>{
   // Orbit routes pointer releases itself. A native follow-up click on the
   // tile after tapping its photo must not also enter the color drawer.
   if(e.detail&&!api.overview())return
   if(api.overview()){sound.click();api.arrange(false,j);return}if(j===initial()){
   if(surface.dataset.band!=null)api.setBand(+surface.dataset.band)
   api.openFrame()
  }else step(j)}
  surface.append(b);return b
 })
 function resize(){
  gpu.setPixelRatio(ULTRA?devicePixelRatio:Math.min(2,devicePixelRatio,Math.sqrt((soft?450000:1800000)/(innerWidth*innerHeight))))
  const height=innerHeight
  gpu.setSize(innerWidth,height,false)
  cam.aspect=innerWidth/height
 }
 let p=0,goal=0,last=0,pressEnd=0,docking=false,arrive=0,loaded=false
 const {clamp,lerp,smoothstep:s}=T.MathUtils
 const game=mechanism(m,api,wake)

 const quality=new URLSearchParams(location.search).get('quality')
 let resumeAt=0
 let bay,pan=0,slow=0,priorDraw=0,plates,usingCache=false,failedCache=false,accelerate=quality==='cached'||(soft&&quality!=='ultra')
 if(accelerate)film.reduceSamples()
 function resetShot(){plates?.clear();usingCache=false;priorDraw=0}
 function station(v,ms,dt,u,doc,retreat){
  const a=cam.aspect
  const travel=retreat??(doc?Number(doc.page==='files'):s(v,.54,1))
  usingCache=accelerate&&!skyRAF&&travel===1&&v>=1
  pan=travel
  const active=game.update(retreat==null?v:Math.min(v,retreat*.59),dt,reduced.matches,u,doc)
  if(bay)bay.root.visible=travel>0
  if(HALO){film.traverse(travel);m.rig.visible=travel<.999}
  if(!travel)return active
  if(!bay)bay=fabrication(scene,m,api,game.backing,wake,loadPaths)
  bay.root.visible=true
  const narrow=a<1.25
  // Keep the table horizon and lens fixed across live and cached playback.
  const breadth=narrow?Math.max(.94,.674/a):Math.max(.81,1.16/a)
  const shift=narrow?0:Math.min(.147, .26/a)
  const start=lerp(dockLens(a),workLens(a,0),u)
  film.update(cam,1,1,wake,1,shift*travel,lerp(start,breadth,travel)+.051*Math.sin(Math.PI*travel),lerp(.012*u,narrow?-.045:0,travel))
  cam.position.x=5.9*travel;cam.updateMatrixWorld()
  const moving=bay.update(index,v,ms,reduced.matches,narrow,!!doc,game.backTarget,usingCache,accelerate?travel:0,doc?api.feed.step:v)
  if(HALO)film.supports(bay.root)
  return active||moving
 }
 function leaveStation(){
  if(!HALO)return
  pan=0;film.traverse(0);m.rig.visible=true
  if(bay)bay.root.visible=false
 }
 // A native click on the projected key is independent of canvas drag
 // thresholds and finishes before the mixer takes focus.
 const addButton=document.createElement('button')
 addButton.id='add-ink';addButton.type='button';addButton.hidden=true
 addButton.setAttribute('aria-haspopup','dialog')
 addButton.onclick=()=>action(8)
 if(HALO)document.body.append(addButton)
 const keyPoint=new T.Vector3(),keyEdge=new T.Vector3()
 function placeAddButton(){
  const key=game.addKey
  if(!key||pan>0||docking||reading||getPage()||base!=='detail'){
   addButton.hidden=true;return
  }
  keyPoint.set(0,0,.044).applyMatrix4(key.matrixWorld).project(cam)
  keyEdge.set(.17,0,.044).applyMatrix4(key.matrixWorld).project(cam)
  const radius=Math.max(24,Math.ceil(Math.abs(keyEdge.x-keyPoint.x)*innerWidth/2)+2)
  const x=(1+keyPoint.x)*innerWidth/2,y=(1-keyPoint.y)*innerHeight/2
  const placement=[Math.round(x-radius),Math.round(y-radius),radius*2].join('/')
  if(addButton.dataset.at!==placement){
   addButton.dataset.at=placement
   addButton.style.width=addButton.style.height=radius*2+'px'
   addButton.style.transform='translate('+Math.round(x-radius)+'px,'+Math.round(y-radius)+'px)'
  }
  if(addButton.hidden){
   addButton.setAttribute('aria-label',api.t('Add color','Añadir color','Afegeix un color'))
   addButton.hidden=false
  }
 }
 const screen=new T.Vector3()
 function extraHit(list,x,y){
  if(pan>.5&&bay)list=reading?bay.keys:[...bay.keys,...bay.targets.filter(([id])=>id!==9)]
  let best=Infinity,id=0
  for(const [key,obj,w,h] of list){

   obj.getWorldPosition(screen)
   const height=innerHeight
   const unit=height/((6.4-screen.z)*2*Math.tan(cam.fov*Math.PI/360))
   screen.project(cam)
   const dx=Math.abs((screen.x+1)*innerWidth*.5-x),dy=Math.abs((1-screen.y)*height*.5-y)
   const d=dx*dx+dy*dy
   if(dx<Math.max(21,w*unit)&&dy<Math.max(21,h*unit)&&d<best){best=d;id=obj.userData.disabled?0:key}
  }
  return id
 }

 const instant=instantFilm(cam,wake)
 function photoSubject(){
  if(base==='gallery')return ring.exhibit?.children.slice(0,2)
  if(pan>.5)return bay?.subject
  return p<.44?game.exhibit?.children.slice(0,2):null
 }
 function expose(eject=false,wide,sourceRight){
  const photo=photoSubject()?.[1]
  if(!photo?.visible||reading||docking||getPage()||api.overview()||reduced.matches||!loaded)return
  instant.start(photo,frames[initial()].loading==='left',base==='gallery'?'gallery':pan>.5?'printer':'drawer',eject,wide,frames[initial()].wideRight,sourceRight)
  return true
 }
 for(const event of ['pointerdown','wheel','keydown','pagehide']){
  window.addEventListener(event,()=>{if(!document.getElementById("darkroom"))instant.finish()},{capture:true,passive:true})
 }
 reduced.addEventListener('change',instant.finish)
 const camera=cameraKey(cam,api,wake)
 function badge(show,world){
  const image=show&&!instant.active&&!docking&&base==='gallery'&&photoSubject()?.[1]
  camera(image,world)
 }
 const ring=orbit({gpu,env,cam,instant,badge,scene,m,film,fetchModel:get,getPosition:()=>1,game,extraHit},surface,tiles,(j,quiet)=>{if(!quiet)sound.click();select(j);streamArc(j,api.overview())},reduced,action)
 // Keep only the visible arc and one reverse step in the initial queue.
 // Reprioritize pending work when a flick changes the selection.
 const loadedTiles=new Set(),loadingTiles=new Set()
 let queue=[]
 function streamArc(j,all=false){
  const ranks=all?frames.map((_,i)=>i):[0,1,2,3,5,6,-1,4]
  queue=ranks.map(rank=>(j+rank+frames.length)%frames.length)
   .filter(i=>!loadedTiles.has(i)&&!loadingTiles.has(i))
  pump()
 }
 function pump(){
  while(base==='gallery'&&queue.length&&loadingTiles.size<3){
   const j=queue.shift()
   loadingTiles.add(j)
   ring.load(j).then(()=>loadedTiles.add(j)).catch(e=>{
    console.warn('Frame unavailable',j,e)
    if(base==='gallery'&&initial()===j)api.fail()
   }).finally(()=>{loadingTiles.delete(j);pump()})
  }
 }
 function arrange(open,j=initial()){
  ring.arrange(open,j)
  streamArc(j,open)
 }
 const bookmarks=new Map()
 let swap=null
 let touchBand=null,requested=-1,frameSwitch=0
 window.addEventListener('pointerdown',()=>{touchBand=null;delete surface.dataset.band;delete surface.dataset.photo},true)
 directTouch({cam,canvas,surface,api:{...api,hasPhoto:()=>false,routePhotoTap(){
   if(base!=='gallery')return false
   surface.dataset.photo='1';return true
  }},wake,
  enabled:()=>loaded&&!docking&&!reading&&!getPage()&&!api.overview()&&!drag,
  subject:photoSubject,
  pickBand(n,e){
   if(pan>.5)return
   touchBand={id:e.pointerId,n}
   if(base==='gallery')surface.dataset.band=String(n)
  }
 })
 let amount=0,fromAmount=0,guideStart=0,closing=null
 function moveGuide(end){
  fromAmount=amount;guideStart=performance.now()
  closing=end
  panel.classList.toggle('leaving',!!end)
  refreshPaper()
 }
 let readSerial=0,readRAF=0,reading=false,guidePose=null,guideTime=0
 function paceAt(v){
  if(v>=5)return .71
  if(v>=3)return .82
  if(v>=2.67||v>=1.97&&v<2.2)return .48
  return .93
 }
 function refreshPaper(){
  if(reading&&!readRAF)readRAF=requestAnimationFrame(renderPaper)
 }
 function renderPaper(ms){
  readRAF=0
  if(!reading||!getPage()||document.body.classList.contains('at-downloads'))return
  const state=api.paperState(),{page,progress}=state
  const t=reduced.matches?1:s(ms-guideStart,0,closing?350:460)
  amount=lerp(fromAmount,closing?0:1,t)
  if(t<1)refreshPaper()
  state.arrive=1
  state.amount=.5
  game.before(ms);m.update(1,ms,0,0,true)
  film.update(cam,1,1,refreshPaper,1,0,Math.max(.705,.515/cam.aspect),.012)
  const target=page==='files'?Math.max(1,progress):progress
  const delta=target-(guidePose??target)
  const limit=paceAt(guidePose)*clamp((ms-guideTime)/1000,.001,.052)
  // Follow fine scrolling exactly. Ease over jumps from the chapter buttons.
  guidePose=guidePose===null||reduced.matches||page!=='files'||Math.abs(delta)>1.65?target:
   guidePose+clamp(delta,-limit,limit)
  guideTime=ms
  if(Math.abs(guidePose-target)>.0001)refreshPaper()
  const moving=station(guidePose,ms,.025,1,state)
  film.reframe(cam,amount)
  if(t<1)usingCache=false
  paintStation(ms)
  window.landCabinet()
  if(moving||ms<pressEnd)refreshPaper()
  if(closing&&t===1){const done=closing;closing=null;done()}
 }
 function retractPaper(done){if(!reading||reduced.matches)return done();if(!closing)moveGuide(done)}
 async function read(){
  swap=null;requested=-1;++frameSwitch;clearTimeout(snap)
  if(!getPage()||!loaded||docking)return
  const id=++readSerial
  addButton.hidden=true
  guidePose=null;resetShot();reading=true;drag=null;game.finishChange();m.stop()
  ring.stop()
  closing=null;panel.classList.remove('leaving')
  cancelAnimationFrame(raf);raf=0
  const obj=await get(initial())
  if(id!==readSerial||!getPage())return
  index=initial()
  m.recolor(index,colors(index));m.show(index);game.set(index,obj)
  if(getPage()==='casting')game.loadCasting().then(refreshPaper).catch(console.error)
  if(landed){amount=1;landed=false}
  moveGuide(null)
 }
 function stopReading(){
  if(!reading)return
  closing=null;amount=0
  feedDrag=null;++readSerial;reading=false;resetShot();cancelAnimationFrame(readRAF);readRAF=0
  game.endRead();m.heightLimit.value=999
 }
 function pageAction(k){
  if(k===5)return api.download()
  if(k===4)return api.back()
  if(k===2)return api.navigate('color')
  if(k===1||k===3){
   if(getPage()==='files'){
    const steps=[0,.5,1,1.3,2.24,3.72,4.55,5.92,6.42,7],cur=api.feed.step
    api.feed.seek(k===1?steps.findLast(n=>n<cur-.02)??0:steps.find(n=>n>cur+.02)??7)
   }else panel.scrollBy({top:(k===1?-1:1)*panel.clientHeight*.65,behavior:reduced.matches?'instant':'smooth'})
  }
 }
 canvas.addEventListener('wheel',e=>{
  if(!reading||e.ctrlKey)return
  e.preventDefault();panel.scrollTop+=e.deltaY*(e.deltaMode===1?18:1)
 },{passive:false})
 let feedDrag
 canvas.addEventListener('pointerdown',e=>{
  if(!reading||e.button!==0)return
  const keys=m.keys.slice(1).map(k=>[k.id,k.hit,k.id===2?.31:.22,.2])

  const id=api.feed.view.amount>=.82?0:extraHit(keys,e.clientX,e.clientY)
  feedDrag={id,x:e.clientX,y:e.clientY,top:panel.scrollTop}
  canvas.setPointerCapture(e.pointerId)
  if(id&&m.keys[id]){m.keys[id].pressed=performance.now();pressEnd=performance.now()+350;refreshPaper()}
 })
 canvas.addEventListener('pointermove',e=>{
  if(!reading||!feedDrag)return
  const dy=feedDrag.y-e.clientY
  if(Math.abs(dy)>5&&Math.abs(dy)>Math.abs(e.clientX-feedDrag.x)){feedDrag.id=0;panel.scrollTop=feedDrag.top+dy}
 })
 canvas.addEventListener('pointerup',e=>{
  const dx=e.clientX-feedDrag?.x,dy=e.clientY-feedDrag?.y
  const k=Math.abs(dx)>Math.min(110,innerWidth*.22)&&Math.abs(dx)>Math.abs(dy)*1.25?(dx<0?4:5):feedDrag?.id
  feedDrag=null
  if(reading&&k){sound.click();pageAction(k)}
 })
 canvas.addEventListener('pointercancel',()=>feedDrag=null)

 function wake(){
  if(reading)return refreshPaper()
  if(docking||getPage())return
  if(base==='gallery'){ring.wake();return}
  if(loaded&&!raf)raf=requestAnimationFrame(draw)
 }
 function draw(now){
  raf=0
  if(base!=='detail'||getPage()||docking||reading||document.body.classList.contains('at-downloads'))return
  // Sample consecutive active printer frames only. Opening the paper,
  // loading assets or returning from idle must not trigger adaptation.
  if(HALO&&!accelerate&&!failedCache&&priorDraw&&pan===1&&!document.hidden){
   slow=now-priorDraw>38?slow+1:0
   if((slow>=4||slow>=2&&now-priorDraw>110)&&quality!=='ultra'){film.reduceSamples();accelerate=true}
  }else slow=0
  const dt=clamp((now-last)/1000,.001,.14);last=now
  const u=reduced.matches?1:s(now-arrive,0,460)
  const crossing=HALO&&((p<1&&goal>=1)||(p>2&&goal<=2)||(p>=.54&&p<1&&goal<.54)||(p<=3.05&&p>2.73&&goal>3.05))
  const rate=drag?38:crossing?5.6:p>1.92&&p<3.1?5:p>=3?6.4:11
  const old=p
  // Bound travel as well as easing. Short handoffs and film seating need
  // enough frames even on a large wheel tick or a delayed animation frame.
  const pace=paceAt(p)
  const limit=Math.min(dt,.052)*pace*(drag?2.2:1)
  p=reduced.matches||Math.abs(goal-p)<.001?goal:p+clamp((goal-p)*(1-Math.exp(-rate*dt)),-limit,limit)
  if(Math.floor(old)!==Math.floor(p)||[3.64,4.55,5.92,6.42].some(v=>(old<v)!==(p<v)))sound.click()
  if(resumeAt&&p>=1){p=goal=resumeAt;resumeAt=0}
  if(swap){
   const elapsed=now-swap.start
   if(elapsed>=190&&swap.obj){
    index=swap.j;api.select(index);m.show(index);game.set(index,swap.obj)
    swap.obj=null;resetShot()
   }
   if(elapsed>=445)swap=null
  }
  api.report(p)
  const a=cam.aspect,finish=s(p,6.1,7)
  film.update(cam,1,1,wake,1,0,lerp(dockLens(a),workLens(a,finish),u),u*(.012+.046*finish))
  game.before(now)
  m.update(1,now,0,0,true,undefined,false,p<.54?api.band():undefined)
  const active=resumeAt&&p<1?station(resumeAt,now,dt,u,null,s(p,.54,1)):station(p,now,dt,u)
  instant.tick(now)
  if(swap){
   const elapsed=now-swap.start
   m.scan(index,swap.obj?1-s(elapsed,0,190):s(elapsed,210,445))
   wake()
  }
  paintStation(now)
  if(swap)m.scan(index,1)
  if(HALO)placeAddButton()
  window.landCabinet()
  priorDraw=pan===1&&(p!==goal||active)?now:0
  if(p!==goal||u<1||active||now<pressEnd)wake()
 }
 function paintStation(now){
  if(HALO&&usingCache&&bay.shot&&!skyRAF){
   try{
    plates??=printCache(gpu,scene,cam,film)
    plates.paint(bay.shot)
   }catch(error){
    console.warn('Printer cache unavailable',error)
    failedCache=true;accelerate=false;resetShot()
    film.compose(gpu,cam,scene)
   }
  }else if(HALO){plates?.hide();film.compose(gpu,cam,scene)}else{if(ULTRA)film.draw(gpu,cam);else{gpu.clear();gpu.render(film.scene,cam);gpu.clearDepth()}gpu.render(scene,cam)}
  window.landCabinet()
  const backend=usingCache&&bay.shot?'cached':'live'
  if(canvas.dataset.printer!==backend)canvas.dataset.printer=backend
 }
 function step(j){if(base==='gallery')ring.exchange(j)}
 function seek(v){
  goal=clamp(v,pan>.5?1:0,7);wake()
 }
 function action(k){
  if(getPage()||docking||!loaded)return
  if(resumeAt){goal=p=resumeAt;resumeAt=0}
  if(pan>.5&&(k===1&&goal<=1.015||k===3&&goal>=6.985))return
  const key=m.keys[k]

  if(key){key.pressed=performance.now();pressEnd=key.pressed+320;wake()}
  sound.click()
  if(k===90)return api.clearPhoto()
  if(k===9)return api.upload()
  if(k===5||k===6)return api.download()
  if(k===7)return
  if(base==='gallery'){
   if(k===4)return table.travel(1)
   if(k===2)return api.openFrame()
   if(k===1||k===3)step((initial()+(k===1?-1:1)+15)%15)
   return
  }
  if(pan>.5){
   if(k===4){bookmarks.set(index,Math.max(1,p));return table.travel(0)}
   if(k>=30&&k<34)return seek(bay.seekSpool(k,p))
   const stops=[1,...frames[index].levels.map((_,n)=>1+(n+1)/colors(index).length),2,2.17,2.71,3.12,3.72,4.24,4.55,5,5.46,5.92,6.42,7]
   if(k===1)return seek(stops.findLast(v=>v<goal-.015)??1)
   if(k===3)return seek(stops.find(v=>v>goal+.015)??7)
   return
  }
  if(k===4)return api.navigate('front')
  if(k===2)return api.navigate('gallery')
  if(k===8){
   // Keep an outstanding mesh load from replacing the frame under the mixer.
   if(requested>=0){requested=-1;++frameSwitch}
   return api.addInk()
  }
  if(k>=10){game.finishChange();game.choose(k);return}
  if(k===1||k===3){
   const j=((requested<0?(swap?.j??initial()):requested)+(k===1?-1:1)+15)%15
   requested=j
   const token=++frameSwitch
   get(j).then(obj=>{
    if(token!==frameSwitch||base!=='detail'||reading||docking)return
    requested=-1
    if(reduced.matches){api.select(j);index=j;m.show(j);game.set(j,obj)}
    else swap={start:performance.now(),j,obj}
    resetShot();wake()
   }).catch(()=>{requested=-1;api.fail()})
  }
 }
 api.action=action
 // Retract the same drawer before releasing this frame back to its orbit.
 async function panAcross(id,reverse){
   const sweep=film.beginPan(reverse),size=[innerWidth,innerHeight]
   try{
    if(reverse){
     leaveStation();game.gallery();m.disc.visible=false
     film.update(cam,1,1,wake,1,0,dockLens(cam.aspect),0)
     cam.updateMatrixWorld();m.update(1,performance.now(),0,0,true)
    }else station(p,performance.now(),.016,1)
    // The first pass compiles and captures the destination behind the lens.
    sweep.paint(gpu,cam,scene,0)
    let prev,elapsed=0
    for(;;){
     const ms=await new Promise(requestAnimationFrame)
     if(serial!==id)return
     if(innerWidth!==size[0]||innerHeight!==size[1])break
     elapsed+=Math.min(48,ms-(prev??ms));prev=ms
     const t=clamp(elapsed/760,0,1)
     sweep.paint(gpu,cam,scene,t*t*t*(10+t*(6*t-15)))
     window.landCabinet()
     if(t===1)break
    }
   }finally{sweep.end()}
 }
 async function retract(id){
  if(HALO&&pan>.5)return panAcross(id,true)
  const start=performance.now()
  while(serial===id){
   const now=await new Promise(requestAnimationFrame)
   if(serial!==id)return
   const u=1-s(now-start,0,340),a=cam.aspect,finish=s(p,6.1,7)
   film.update(cam,1,1,wake,1,0,lerp(dockLens(a),workLens(a,finish),u),u*(.012+.046*finish))
   game.before(now);m.update(1,now,0,0,true);station(p,now,.016,u,null,s(p,.54,1)*u)
   if(HALO)film.compose(gpu,cam,scene);else{if(ULTRA)film.draw(gpu,cam);else{gpu.clear();gpu.render(film.scene,cam);gpu.clearDepth()}gpu.render(scene,cam)}
   if(!u)break
  }
 }
 // The print command owns one move. Finish the socket effect at the
 // current lens and yaw, then reveal the already prepared print station.
 async function toPrinter(j,id,obj){
  const destination=base==='gallery'?bookmarks.get(j)||1:1
  const ready=Promise.all([prepareHousing(),game.backing,loadPaths(j),loadPaths('back')]).catch(()=>null)
  if(!bay)bay=fabrication(scene,m,api,game.backing,wake,loadPaths)
  bay.root.visible=false
  if(!reduced.matches){
   if(base==='gallery')await ring.leave(true)
   else{
    const start=performance.now()
    for(;;){
     const ms=await new Promise(requestAnimationFrame)
     if(id!==serial)return
     const u=clamp((ms-start)/360,0,1)
     game.before(ms);m.update(1,ms,0,0,true)
     station(0,ms,.016,1);game.releaseFrame(u)
     film.compose(gpu,cam,scene)
     if(u===1)break
    }
   }
  }
  await ready
  if(id!==serial)return
  ring.stop();index=j;base='detail';loaded=true
  m.show(j);game.set(j,obj);m.update(1,performance.now(),0,0,true)
  goal=p=destination
  if(!reduced.matches){
   await panAcross(id,false)
  }
  if(id!==serial)return
  docking=false;last=performance.now();arrive=last-500
  api.report(p)
  if(getPage())read()
  else if(HALO)api.navigate('files',p===1?0:p)
  else {api.feed.layout();wake()}
 }
 async function place(next,j,from){
  instant.finish();badge(false)
  addButton.hidden=true
  swap=null;resumeAt=0;requested=-1;++frameSwitch;clearTimeout(snap)
  const covered=from==='covered'
  landed=covered&&next==='detail'
  const printMove=!covered&&!reading&&loaded&&next==='detail'&&api.position()===1&&!!from&&pan<.5
  stopReading();resetShot()
  const id=++serial
  cancelAnimationFrame(raf);raf=0;drag=null;docking=true
  game.finishChange();m.stop();if(!printMove)ring.stop();m.heightLimit.value=999
  try{
   const streaming=HALO&&!base&&next==='gallery'&&!getPage()&&!api.overview()
   const obj=streaming?null:await get(j);if(id!==serial)return
   if(printMove)return await toPrinter(j,id,obj)
   if(!covered&&base==='detail'&&(from==='detail'||pan>.5)&&next==='gallery'&&j===index&&!reduced.matches){
    await retract(id);if(id!==serial)return
   }
   leaveStation();resize();index=j
   frames.forEach((f,k)=>m.recolor(k,colors(k)))
   if(!streaming)m.show(j)
   m.tint(0);m.disc.visible=!streaming;game.gallery()
   if(next==='detail'&&base==='gallery'&&from==='gallery'){
    ring.start(j,true,true);await ring.leave();if(id!==serial)return
   }
   base=next;loaded=true;docking=false
   if(base==='gallery'){
    if(HALO&&!streaming){
     await ring.load(j)
     if(id!==serial)return
    }
    game.gallery();api.restoreCaption();ring.start(j,from!=='detail',covered||!from||from==='gallery')
    if(getPage())read()
    if(api.overview())arrange(true,j)
    else streamArc(j)
    return
   }
   goal=api.position()
   if(covered&&goal===1)goal=bookmarks.get(j)||1
   if(from==='gallery'&&goal===1)resumeAt=bookmarks.get(j)||0
   p=from==='gallery'&&goal===1&&!reduced.matches?0:goal;game.set(j,obj);last=performance.now();arrive=last
   await game.backing
   if(id===serial){
    if(getPage())read()
    else if(HALO&&goal>=1)api.navigate('files',goal===1?0:goal)
    else wake()
   }
  }catch(err){console.error(err);api.fail()}
 }
 function resume(){
  const restore=reading
  stopReading()
  if(restore&&base==='detail'&&getBase()==='detail'&&index===initial()){
   frames.forEach((f,k)=>m.recolor(k,colors(k)))
   p=goal=api.position();last=performance.now();arrive=last-500
   get(index).then(obj=>{if(!reading&&base==='detail'){game.set(index,obj);wake()}})
   return
  }
  if(restore){place(getBase(),initial(),'');return}
  frames.forEach((f,k)=>m.recolor(k,colors(k)))
  m.translate(api.lang());wake()
 }
 canvas.onpointerleave=()=>game.hover(-1)
 canvas.onpointerdown=e=>{
  game.hover(-1)
  if(drag||e.button!==0||base!=='detail'||getPage()||docking)return
  if(resumeAt){goal=p=resumeAt;resumeAt=0}
  const keys=m.keys.slice(1).map(k=>[k.id,k.hit,.207,.191])
  const id=touchBand?.id===e.pointerId?30+touchBand.n:extraHit([...keys,...game.hitList()],e.clientX,e.clientY)
  drag={pointer:e.pointerId,x:e.clientX,y:e.clientY,id,crop:api.crop(),start:p,spin:game.choice,angle:game.angle}
  canvas.setPointerCapture(e.pointerId);goal=p

  if(m.keys[id]&&id){m.keys[id].held=true;wake()}
 }
 canvas.onpointermove=e=>{
  const d=drag
  if(!d&&e.pointerType==='mouse'&&base==='detail'&&!docking&&!reading){
   const hit=extraHit(game.hitList(),e.clientX,e.clientY)
   canvas.style.cursor=hit?'pointer':'grab'
   game.hover(hit>=100?hit-100:-1)
  }
  if(!d||e.pointerId!==d.pointer)return
  const dx=e.clientX-d.x,dy=d.y-e.clientY
  if(!d.axis&&Math.hypot(dx,dy)>6)d.axis=Math.abs(dx)>Math.abs(dy)?'x':'y'
  if(!d.axis)return
  if(m.keys[d.id])m.keys[d.id].held=false
  if(d.axis==='y'&&d.start>=1)seek(d.start+dy/clamp(innerHeight*.29,128,270))
  else if(game.drawer&&d.id>=100)game.spin(d.spin-dx/Math.min(102,innerWidth*.14))
  else game.turn(d.angle+dx*.009)
 }
 function release(e){
  if(!drag||e.pointerId!==drag.pointer)return
  const d=drag;drag=null
  if(m.keys[d.id])m.keys[d.id].held=false
  if(d.axis==='y'&&d.id>=100&&d.y-e.clientY<-54&&p<.55){api.navigate('gallery');return}
  if(!d.axis&&e.type==='pointerup'){
   if(d.id)action(d.id)
   else if(p<.54)api.navigate('gallery')
  }
  if(d.axis==='x'&&pan>.5&&e.type==='pointerup'&&Math.abs(e.clientX-d.x)>Math.min(110,innerWidth*.22))return action(e.clientX<d.x?4:5)
  if(d.axis==='x'){game.spin(Math.round(game.choice));game.turn(0)}
  if(d.axis==='y'&&(goal<1||Math.abs(Math.round(goal)-goal)<.065))seek(Math.round(goal))
  wake()
 }
 canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=release
 let snap
 canvas.addEventListener('wheel',e=>{
  if(docking||e.ctrlKey||getPage()||base!=='detail')return
  if(resumeAt){goal=p=resumeAt;resumeAt=0}
  e.preventDefault()
  game.hover(-1)
  if(goal<1){if(game.drawer)game.spin(game.choice+(Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY)/92);return}
  seek(goal+clamp(e.deltaY*(e.deltaMode===1?17:e.deltaMode===2?innerHeight:1)/clamp(innerHeight*.57,320,610),-.32,.32))
  clearTimeout(snap)
  if(goal<1)snap=setTimeout(()=>{if(!drag&&!reading&&base==='detail'&&goal<1)seek(Math.round(goal))},155)
 },{passive:false})
 window.addEventListener('resize',()=>{resetShot();resize();wake()})
 canvas.addEventListener('webglcontextlost',api.fail)
 if(HALO&&getBase()==='gallery'&&!getPage()&&!api.overview())get(index).catch(()=>{})
 else {await get(index);m.show(index)}
 resize()
 function preferences(repaint){
  if(repaint){
   frames.forEach((f,k)=>m.recolor(k,colors(k),base==='gallery'?'fade':false))
   if(base==='detail'&&pan<.5&&loaded)game.refreshInks()
   resetShot()
  }
  if(base==='gallery'&&loaded)game.gallery()
  m.translate(api.lang());film.invalidate?.()
  if(reading)refreshPaper();else wake()
 }
 let landed=false,preparing,prepared
 const table=route({api,scene,cam,film,gpu,m,ring,tiles,reduced,resize,wake,
  freeze(){
   plates?.hide();resetShot();prepared=null
   if(pan>.5){
    m.update(1,performance.now(),0,0,true,null,true)
    game.gallery()
    m.rig.rotation.y=-(.29+.095*s(cam.aspect,.83,1.65))
    m.disc.visible=!ring.exhibit
   }
   film.arrive(cam,performance.now(),true)
  },
  resume(){
   if(bay){bay.root.position.x=5.9;bay.root.visible=pan>.5}
   m.rig.visible=pan<.5;film.traverse(pan)
  },
  printer(now,request,warm=false){
   const j=initial()
   if(!bay)bay=fabrication(scene,m,api,game.backing,wake,loadPaths)
   if(warm)return null
   if(!m.models.has(j)||!bay.ready){
    if(preparing!==j){
     preparing=j
     Promise.all([prepareHousing(),game.backing,get(j)]).then(()=>{preparing=null;request()}).catch(e=>{console.error(e);api.fail()})
    }
    return null
   }
   const value=reading?guidePose??Math.max(1,api.feed.step):bookmarks.get(j)||1
   const key=[j,value,cam.aspect].join('/')
   if(prepared!==key){
    bay.root.position.x=5.9
    bay.update(j,value,now,reduced.matches,cam.aspect<1.25,true,game.backTarget,false,0,reading?api.feed.step:value)
    prepared=key
   }
   return bay.root
  }
 })
 // Maintain one lighting state for live and cached shots.
 const lightRig=scene.children.filter(o=>o.isLight&&o!==bounce)
 const lightLevels=lightRig.map(l=>l.intensity)
 let darkness=Number(api.night()),skyRAF=0
 function shade(k){
  darkness=k
  film.lighting(k)
  scene.environmentIntensity=.75-.24*k
  lightRig.forEach((l,i)=>{l.intensity=lightLevels[i]*(1-k*(i===2?.04:.32))})
  bounce.intensity=.31+.1*k
 }
 function redrawRoom(){
  resetShot();table.redrawTable();wake()
 }
 function setSky(dark){
  cancelAnimationFrame(skyRAF)
  const from=darkness,start=performance.now()
  function drawLight(now){
   const u=reduced.matches?1:s(now-start,0,600)
   shade(lerp(from,Number(dark),u))
   if(u<1)skyRAF=requestAnimationFrame(drawLight)
   else skyRAF=0
   redrawRoom()
  }
  drawLight(start)
 }
 shade(darkness)
 film.onWall(redrawRoom)
 return {...table,setSky,wake,bookmark(step){p=goal=Math.max(1,step);bookmarks.set(index,p)},preferences,expose,stopFilm:instant.finish,previewInk:game.previewInk,refreshInks:game.refreshInks,read,retractPaper,refreshPaper,isReading:()=>reading,place,action,resume,arrange,get columns(){return ring.columns},resetView(){goal=p=0;game.turn(0);wake()},translate:m.translate,paint:refreshPaper,light(hex){film.invalidate?.();bounce.color.set(hex);wake()},photos:replacePhotos}
}
