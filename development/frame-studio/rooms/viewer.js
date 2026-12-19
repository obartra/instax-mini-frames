import {createLathe} from './lathe.mjs';
import {mountWorkshop} from './workshop.mjs';
let lathe;
window.showReels=()=>{(lathe??=createLathe())()};
window.mountWorkshop=mountWorkshop;
import {lessonStage,printCourse} from './lesson-stage.mjs';
import {printFinish} from './repaint.mjs';
import {shadePlanes} from './planes.mjs';
import {fitBench} from './bench.mjs';
import {mountRail} from './reels.mjs';
window.mountRail=mountRail;
import {setStage} from './scenery.mjs';
let stage3;
const plates=new Map();
function plate(url){
 if(!plates.has(url)){
 const img=new Image();img.src=url;
 plates.set(url,img.decode().then(()=>img).catch(()=>{plates.delete(url);return null}))
 }
 return plates.get(url)
}
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {DRACOLoader} from 'three/addons/loaders/DRACOLoader.js';
import wrapper from './draco_wasm_wrapper.txt';
import binary from './draco_decoder.wasm';
class EmbeddedDecoder extends DRACOLoader {
 _loadLibrary(name){
 if(name.endsWith('.wasm'))return Promise.resolve(Uint8Array.from(atob(binary),x=>x.charCodeAt(0)).buffer);
 if(name==='draco_wasm_wrapper.js')return Promise.resolve(wrapper);
 return Promise.reject(Error('WebAssembly required'));
 }
}
// Keep only compressed bytes. Draco transfers its input buffer to a worker.
const recent=new Map();
async function modelData(file,signal){
 if(file.startsWith('gallery/')){
  const res=await fetch(file,{signal});if(!res.ok)throw Error(res.status);
  return res.arrayBuffer()
 }
 let bytes=recent.get(file);
 if(!bytes){
  const res=await fetch(file,{signal});if(!res.ok)throw Error(res.status);
  bytes=await res.arrayBuffer()
 }
 recent.delete(file);recent.set(file,bytes);
 while(recent.size>3)recent.delete(recent.keys().next().value);
 return bytes.slice(0)
}
let pending,renderer,epoch=0,current,controller,raf;
const small=()=>matchMedia('(pointer:coarse),(max-width:760px)').matches;
const decoder=new EmbeddedDecoder().setWorkerLimit(small()?1:2);
const loader=new GLTFLoader().setDRACOLoader(decoder);
// The decoded template and its mounted copies share immutable geometry.
// Swapping the template during a hover must leave the displayed mesh usable.
const owners=new WeakMap();
function retainGeometry(g){owners.set(g,(owners.get(g)||0)+1)}
function releaseGeometry(g){
 const count=owners.get(g)||0;
 if(count>1){owners.set(g,count-1);return}
 owners.delete(g);g.dispose()
}
function dispose(group){if(!group)return;group.traverse(o=>{if(o.isMesh){if(o.isInstancedMesh)o.dispose();releaseGeometry(o.geometry);o.material.map?.dispose();o.material.dispose()}})}
// Keep one immutable source hierarchy. A workshop visit changes the camera,
// materials and transforms, but need not run Draco or repair normals again.
let template;
const shaded=new WeakSet();
function instance(source){
 const model=source.clone();
 model.traverse(o=>{
  if(!o.isMesh)return;
  o.material=o.material.clone();
  retainGeometry(o.geometry)
 });
 return model
}
async function sceneModel(file,signal,key){
 if(file&&template?.file===file)return instance(template.source);
 const bytes=file?await modelData(file,signal):await window.modelBytes(key);
 if(pending)await pending.catch(()=>{});
 signal.throwIfAborted();
 const parsing=pending=loader.parseAsync(bytes,'');
 try{
  const source=(await parsing).scene;
  signal.throwIfAborted();
  if(!file)return source;
  source.traverse(o=>{
   if(o.isMesh&&!shaded.has(o.geometry)){shadePlanes(o.geometry,key);shaded.add(o.geometry)}
  });
  source.traverse(o=>{if(o.isMesh)retainGeometry(o.geometry)});
  if(template)dispose(template.source);
  template={file,source};
  return instance(source)
 }finally{if(pending===parsing)pending=null}
}
function assemble(group,model,meta,colors,photo,photos){
 // Older Greco-Roman exports still position the standard back as if
 // it were the retired thin insert. Only correct those legacy assemblies.
 if(meta.key.startsWith('greco-roman-')){
  const back=model.getObjectByName('Back');
  const error=new T.Box3().setFromObject(back).min.z-(meta.sheet[2]-6.4)/1000;
  if(Math.abs(error-.0028)<.00002)back.position.z-=error
 }
 const box=new T.Box3().setFromObject(model),center=box.getCenter(new T.Vector3()),size=box.getSize(new T.Vector3());
 model.position.sub(center);group.add(model);
 const materials=new Set();
 model.traverse(o=>{if(o.isMesh){
  // A shared color can span multiple independent print orientations.
  if(materials.has(o.material))o.material=o.material.clone();
  materials.add(o.material);
  if(!shaded.has(o.geometry)){shadePlanes(o.geometry,meta.key);shaded.add(o.geometry)}
  if(meta.key.startsWith('rococo-')&&o.material.name==='Warm ivory'&&colors.White)o.material.name='White';
  if(meta.key.startsWith('rococo-')&&o.material.name==='back:Charcoal'&&colors['back:White'])o.material.name='back:White';
  o.material.name=meta.aliases?.[o.material.name]??o.material.name;
  const color=colors[o.material.name];
  if(!color)throw Error('Unmapped part '+o.material.name);
  o.material.color.set(color);o.material.roughness=.5;
  // Round Signal’s almost vertical inner lip can win a multisample depth
  // test behind the film. Bias steep faces only, leaving flat depths intact.
  if(meta.key==="space-age-R14"&&!o.material.name.startsWith("back:")){
   o.material.polygonOffset=true;o.material.polygonOffsetFactor=.7
  }
 }});
 for(const [rect,picture] of [[meta.sheet,false],[meta.photo,true]]){
  const [x,y,z,w,h]=rect;
  const map=picture?(photos?.get(photo)??new T.CanvasTexture(photo)):null;
  if(map)photos?.set(photo,map);
  if(map)map.colorSpace=T.SRGBColorSpace;
  const sheet=new T.Mesh(new T.PlaneGeometry(w/1000,h/1000),new T.MeshBasicMaterial({color:picture?0xffffff:0xfffcf4,map,side:picture?T.FrontSide:T.DoubleSide}));
  // Seat the film inside the slot, clear of coplanar rims and back rails.
  const inset=/^(space-age|brutalist|greco-roman)-/.test(meta.key) ? .15 : 0;
  sheet.position.set(x/1000,y/1000,(z-inset-(picture?0:.05))/1000).sub(center);group.add(sheet)
 }
 return size
}
// Poll without blocking the main thread while the GPU finishes the world
// and links the workshop shaders. A synchronous resize would wait for both.
async function waitForGPU(gl,signal){
 const fence=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);
 if(!fence)return;
 gl.flush();
 const until=performance.now()+1200;
 try{
  while(!signal.aborted&&performance.now()<until){
   await new Promise(requestAnimationFrame);
   if(gl.clientWaitSync(fence,0,0)!==gl.TIMEOUT_EXPIRED)break
  }
 }finally{gl.deleteSync(fence)}
}
let clearSwap;
window.dropFrame=()=>{epoch++;
 clearSwap?.();clearSwap=null;
 if(renderer){const c=renderer.domElement;for(const name of ['onpointerdown','onpointermove','onpointerup','onpointercancel','onlostpointercapture','onkeydown','onclick','ondblclick'])c[name]=null}
controller?.abort();cancelAnimationFrame(raf);stage3?.clear();stage3=null;dispose(current);current=null;renderer?.renderLists.dispose()};
window.turnFrame=async(host,meta,colors,photo,opts={})=>{
 window.dropFrame();const id=epoch;
 renderer??=new T.WebGLRenderer({alpha:true,antialias:true});renderer.shadowMap.enabled=false;
 controller=new AbortController();
 const source=()=>opts.chapter===0&&!opts.original?window.orbitImage(host.clientWidth/host.clientHeight>=1.15):null;
 let selected=source();
 const images=opts.chapter===0&&!opts.original?plate(selected):null;
 const model=await sceneModel(opts.file,controller.signal,meta.key);
 if(images){
 opts.plate=await images;
 while(id===epoch&&selected!==source()){selected=source();opts.plate=await plate(selected)}
 if(!opts.plate){dispose(model);throw Error("Plate unavailable")}
 }
 if(id!==epoch||!host.isConnected){dispose(model);return}
 const group=current=new T.Group(),scene=new T.Scene();
 const body=new T.Group();group.add(body);scene.add(group);
 const size=assemble(body,model,meta,colors,photo);
 scene.add(new T.HemisphereLight(0xfffaff,0xd5c9bc,1.48));
 for(const [x,y,z,p] of [[-3,4,4,2.1],[3,-1,2,.8],[-2,2,-4,1.6]]){
 const l=new T.DirectionalLight(0xffffff,p);l.position.set(x,y,z);scene.add(l)}
 const w=Math.max(size.x,size.y)*.59;let cam=new T.OrthographicCamera(-w,w,w,-w,.01,2);cam.position.z=.6;
 if(opts.bench){cam.near=.28;cam.far=.92;cam.updateProjectionMatrix()}
 const benchPose=opts.bench?fitBench(scene,body,model,meta,size):null;
 const ratio=opts.bench||opts.chapter!=null?host.clientHeight/host.clientWidth:1;
 if(opts.chapter!=null){
  current=scene;
  stage3=setStage(scene,group,size,opts,host,renderer);cam=stage3.camera
 }
 let pixels=opts.proof?host.clientWidth:Math.min(opts.rich?1320:small()?700:900,Math.round(Math.max(300,host.clientWidth)*Math.min(opts.chapter!=null?Math.max(1.5,devicePixelRatio):devicePixelRatio,opts.rich?2.4:1.65)));
 if(!opts.proof&&opts.chapter!=null&&!opts.original)pixels=Math.min(pixels,Math.floor(Math.sqrt((small()?900000:1750000)/ratio)));
 const recolor=opts.bench?null:printFinish(model,meta.key,request,()=>id===epoch);
 const stillPixels=pixels;
 let idleTimer,restored=false;
 if(!opts.bench)renderer.setSize(pixels,Math.round(pixels*ratio),false);
 const el=renderer.domElement;el.style.cssText='touch-action:none;cursor:grab;width:100%;height:100%;display:block';el.tabIndex=0;el.setAttribute('aria-label',meta.title+' in 3D. Arrow keys rotate. Home resets.');
 let phase=1,x=0,y=0,start,slow=0,prev=0,queued=false;
 function request(){if(queued||id!==epoch)return;queued=true;prev=performance.now();raf=requestAnimationFrame(t=>{
 queued=false;if(id!==epoch)return;
 if(restored){renderer.setSize(pixels,Math.round(pixels*ratio),false);restored=false}
 const delay=performance.now()-prev;if(!document.hidden){slow+=delay>34?1:-1;slow=Math.max(0,slow)}
 if(!opts.bench&&slow>=3&&pixels>380&&(opts.chapter==null||pixels===stillPixels)){pixels=Math.round(pixels*(opts.chapter==null?.75:.67));renderer.setSize(pixels,Math.round(pixels*ratio),false);slow=0;opts.slow?.()}
 draw();
 if(opts.chapter!=null&&pixels<stillPixels){
 clearTimeout(idleTimer);
 idleTimer=setTimeout(()=>{
 if(id!==epoch||document.hidden||queued)return;
 renderer.setSize(stillPixels,Math.round(stillPixels*ratio),false);restored=true;draw()
 },240)
 }
 })}
 el.addEventListener('webglcontextlost',e=>{
  e.preventDefault();
  if(id!==epoch)return;
  window.dropFrame();renderer.dispose();renderer=null;opts.failed?.()
 },{signal:controller.signal});
 el.ondblclick=()=>{x=y=0;cam.zoom=1;cam.updateProjectionMatrix();request()};
 el.onclick=e=>{
 if(!opts.pick||!startTap||Math.hypot(e.clientX-startTap[0],e.clientY-startTap[1])>6)return;
 const b=el.getBoundingClientRect(),ray=new T.Raycaster();
 ray.setFromCamera(new T.Vector2(2*(e.clientX-b.left)/b.width-1,1-2*(e.clientY-b.top)/b.height),cam);
 const o=ray.intersectObject(group,true)[0]?.object;if(o?.material.name)opts.pick(o.material.name)
 };
 let startTap;
 const restingScale=group.scale.x;
 let painted=false,dissolve,reveal=0,travel,pan=0,tilt=0,magnify=1,align=0,flightPose;
 function draw(){
  if(id!==epoch)return;
  if(stage3){
   const u=travel?.amount||0;
   stage3.pose(x,y,Math.max(0,phase-1.1*u*(1-u)));
   if(align){
    const face=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().lookAt(cam.position,group.position,cam.up));
    group.quaternion.slerp(face,Math.min(1,align))
   }
   if(pan||tilt){group.rotateY(pan*(1-u));group.rotateX(tilt*(1-u))}
   group.scale.setScalar(restingScale*magnify);
   if(u){
    // Project onto the panel at the object's current depth, including camera shift.
    const at=group.position.clone().project(cam);
    const depth=-group.position.clone().applyMatrix4(cam.matrixWorldInverse).z;
    at.x=2*travel.x-1;at.y=1-2*travel.y;
    group.position.lerp(at.unproject(cam),u);
    const target=travel.width*1.84*depth/(cam.projectionMatrix.elements[5]*Math.max(size.x,size.y));
    group.scale.setScalar(T.MathUtils.lerp(restingScale,target,u));
    group.quaternion.slerp(cam.quaternion.clone().multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,0,1),-.05)),u)
   }
  }else{
   group.rotation.set(x+reveal*.12,y+reveal*.54,0,'YXZ');
  }
  renderer.render(scene,cam);painted=true;
  if(dissolve?.active){
   const now=performance.now(),f=Math.min(1,(now-(dissolve.start??=now))/235);
   if(f>=1){dissolve.active=false;return}
   dissolve.material.blendAlpha=1-f*f*(3-2*f);
   renderer.autoClear=false;
   try{renderer.render(dissolve.quad,cam)}finally{renderer.autoClear=true}
   request()
  }
 }
 el.onpointerdown=e=>{cancelAnimationFrame(flightPose);el.setPointerCapture(e.pointerId);startTap=[e.clientX,e.clientY];start=[e.clientX,e.clientY,x,y]};
 el.onpointermove=e=>{
  if(!start)return;
  const dx=e.clientX-start[0],dy=e.clientY-start[1];
  if(el.closest('#bench.guided')&&e.pointerType==='touch'){
   if(!start.axis&&Math.max(Math.abs(dx),Math.abs(dy))>5)start.axis=Math.abs(dx)>Math.abs(dy)?'x':'y';
   if(start.axis!=='x')return
  }else x=Math.max(-1.5,Math.min(1.5,start[2]+dy*.011));
  y=start[3]+dx*.011;request()
 };
 el.onlostpointercapture=el.onpointercancel=el.onpointerup=()=>start=null;
 el.onkeydown=e=>{if(!['Home','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();cancelAnimationFrame(flightPose);if(e.key==='Home'){x=y=0;cam.zoom=1;cam.updateProjectionMatrix()}else{x+=e.key==='ArrowUp'?-.2:e.key==='ArrowDown'?.2:0;y+=e.key==='ArrowLeft'?-.2:e.key==='ArrowRight'?.2:0}draw()};
 if(opts.bench){
  renderer.compile(scene,cam);
  await waitForGPU(renderer.getContext(),controller.signal);
  if(id!==epoch)return
 }
 host.replaceChildren(el);host.dataset.ready=meta.key;if((!stage3&&!opts.bench)||opts.proof)draw();
 const snap=(a,b,zoom=1,progress=1)=>{phase=progress;x=a;y=b;cam.zoom=zoom;cam.updateProjectionMatrix();request()};
 snap.tint=recolor;
 snap.turn=(dx,dy)=>{cancelAnimationFrame(flightPose);pan+=dx;tilt=T.MathUtils.clamp(tilt+dy,-1.45,1.45);request()};
 snap.pose=(pitch,yaw,zoom=1,instant=false)=>{
  cancelAnimationFrame(flightPose);
  const fromX=x,fromY=y,fromZ=cam.zoom,at=performance.now();
  const turn=Math.atan2(Math.sin(yaw-y),Math.cos(yaw-y));
  const duration=330+Math.abs(turn)*74;
  function fly(now){
   if(id!==epoch)return;
   const t=instant||matchMedia('(prefers-reduced-motion:reduce)').matches?1:T.MathUtils.clamp((now-at)/duration,0,1);
   const k=1+(t-1)**2*(1.65*t-1);
   snap(fromX+(pitch-fromX)*k,fromY+turn*k,fromZ+(zoom-fromZ)*k);
   if(t<1)flightPose=requestAnimationFrame(fly)
  }
  fly(at)
 };
 snap.light=(a,b)=>{if(!start&&id===epoch){scene.children[2].position.set(-3+a,4+b,4);request()}};
 if(stage3&&!opts.proof){
  snap.partAt=(x,y)=>{
   const rect=el.getBoundingClientRect(),ray=new T.Raycaster();
   ray.setFromCamera(new T.Vector2((x-rect.left)*2/rect.width-1,1-(y-rect.top)*2/rect.height),cam);
   return ray.intersectObject(group,true)[0]?.object.material.name
  };
  snap.orient=(pitch,yaw,zoom,motion,square=true)=>{
   cancelAnimationFrame(flightPose);
   const a=pan,b=tilt,c=magnify,d=align,at=performance.now();
   const delta=Math.atan2(Math.sin(yaw-a),Math.cos(yaw-a));
   function rotate(now){
    if(id!==epoch)return;
    const t=motion?T.MathUtils.clamp((now-at)/(340+70*Math.abs(delta)),0,1):1;
    const k=1+(t-1)**2*(1.65*t-1);
    align=d+(Number(square)-d)*k;pan=a+delta*k;tilt=b+(pitch-b)*k;magnify=c+(zoom-c)*k;request();
    if(t<1)flightPose=requestAnimationFrame(rotate)
   }
   rotate(at)
  };
  snap.travel=spec=>{travel=spec;request()};
  snap.reflection=canvas=>{if(id===epoch){stage3.reflect?.(canvas);request()}};
  snap.still=()=>{
   if(id!==epoch)return;
   const c=document.createElement('canvas');c.width=el.width;c.height=el.height;
   draw();c.getContext('2d').drawImage(el,0,0);return c
  };
  // The set, lighting, camera and renderer stay alive throughout a browse.
  const wide=host.clientWidth/host.clientHeight>=1.15;
  const span=v=>Math.max(v.y,v.x*(opts.chapter===0&&!opts.original?(wide?1.12:1.05):1));
  let selected={key:meta.key,body,recolor,scale:1,poster:opts.poster},shown=selected,waiting,serial=0,flight,job,landing=false;
  snap.tint=(map,ms)=>shown.recolor(map,ms);
  const discard=item=>{if(item&&item!==selected&&item!==shown){group.remove(item.body);dispose(item.body)}};
  const reset=item=>{item.body.rotation.set(0,0,0);item.body.position.set(0,0,0);item.body.scale.setScalar(item.scale)};
  function stop(){
   ++serial;landing=false;job?.abort();cancelAnimationFrame(flight);if(waiting)waiting.body.visible=false;discard(waiting);waiting=null;
   reset(shown)
  }
  clearSwap=stop;
  snap.swap=async(target,dir,motion,commit,onSwitch)=>{
   if(target&&(pan||tilt||magnify!==1))snap.orient(0,0,1,motion,false);
   const key=target?.meta.key||selected.key;
   function promote(item){
    if(typeof commit==='function'?commit():commit){const old=selected;selected=item;discard(old)}
    host.dataset.ready=item.key;onSwitch()
   }
   // A selection made during the arrival should keep the remaining motion.
   if(landing&&motion&&shown.key===key){promote(shown);return}
   stop();const ticket=serial;
   const valid=()=>ticket===serial&&id===epoch;
   if(shown.key===key){promote(shown);request();return}
   let next=selected;
   if(key!==selected.key){
    job=new AbortController();
    const mesh=await sceneModel(target.file,job.signal,key);
    if(!valid()){dispose(mesh);return}
    const part=new T.Group();
    const bounds=assemble(part,mesh,target.meta,target.colors,target.photo);
    stage3.finish(part,target.gilt);
    next={key,recolor:printFinish(mesh,key,request,()=>id===epoch&&part.parent===group),body:part,scale:span(size)/span(bounds),poster:target.poster};
   }
   waiting=next;
   // Each collection has its own pivot, travel and timing. Animate the
   // actual mesh and photo together and keep the background stationary.
   const [yaw,pitch,roll,dx,dy,ms]=[
    [.91,-.46,.59,.19,.38,345],[.6,.17,.56,.33,.11,360],
    [.28,.68,.025,0,.44,300],[1.36,0,0,.44,0,330],
    [1.11,.31,-.24,.35,.23,315],[.1,.05,0,.58,0,245]
   ][opts.chapter];
   let start,entered=false;
   if(!next.body.parent)group.add(next.body);
   next.body.visible=false;
   function swing(item,a,sign){
    const part=item.body;
    part.rotation.set(pitch*a,yaw*a*sign,roll*a*sign,'YXZ');
    const distance=span(size)*a*sign;
    part.position.set(dx*distance*1.65,dy*distance*1.65,-.28*a*span(size));
    part.scale.setScalar(item.scale*(1-.86*a))
   }
   function step(now){
    if(!valid())return;
    start??=now;
    const t=motion?Math.min(1,(now-start)/(ms*.68)):1;
    if(!entered&&t>=.52){
     const old=shown;old.body.visible=false;shown=next;waiting=null;entered=true;
     discard(old);promote(shown);stage3.reflect?.(shown.poster)
    }
    if(!entered)swing(shown,(t/.52)**1.45,-dir);
    if(t>.09){
     next.body.visible=true;
     swing(next,((1-t)/.91)**2,dir)
    }
    landing=entered&&t<1;
    request();if(t<1)flight=requestAnimationFrame(step)
   }
   step(performance.now())
  }
  snap.cancel=()=>{stop();request()}
 }
 if(benchPose){
  let tool,lesson;
  // Keep the outgoing pose on the GPU. Only the incoming model remains live.
  // Constant-alpha blending also dissolves pixels over the transparent room.
  function prepareSwap(){
   if(!dissolve){
    const material=new T.ShaderMaterial({
     uniforms:{previous:{value:null}},transparent:true,depthTest:false,depthWrite:false,
     blending:T.CustomBlending,blendSrc:T.ConstantAlphaFactor,blendDst:T.OneMinusConstantAlphaFactor,
     vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
     fragmentShader:'uniform sampler2D previous;varying vec2 v;void main(){gl_FragColor=texture2D(previous,v);}'
    });
    const quad=new T.Mesh(new T.PlaneGeometry(2,2),material);
    quad.frustumCulled=false;
    dissolve={material,quad};
    // Retain both programs between chapters. No second model or GPU buffers.
    const print=new T.MeshStandardMaterial();
    printCourse(print,{value:0});
    const warm=new T.Mesh(quad.geometry,print);
    renderer.compileAsync(warm,cam,scene);
    renderer.compileAsync(quad,cam,scene);
    clearSwap=()=>{print.dispose();material.uniforms.previous.value?.dispose();material.dispose();quad.geometry.dispose()}
   }
  }
  snap.dissolve=()=>{
   if(!painted||!el.width||!el.height||id!==epoch)return;
   prepareSwap();
   const texture=dissolve.material.uniforms.previous;
   if(texture.value?.image.width!==el.width||texture.value.image.height!==el.height){
    dissolve.active=false;texture.value?.dispose();texture.value=new T.FramebufferTexture(el.width,el.height)
   }
   draw();renderer.copyFramebufferToTexture(texture.value);
   dissolve.active=true;dissolve.start=null
  };
  snap.stopDissolve=()=>{if(dissolve)dissolve.active=false};
  snap.reveal=t=>{
   reveal=t;
   cam.zoom=1.07+.10*Math.sin(Math.PI*t);
   cam.updateProjectionMatrix();request()
  };
  snap.lesson=(mode,data,title)=>{
   painted=false;reveal=0;
   if(!dissolve&&el.closest('#bench.guided'))requestAnimationFrame(()=>requestAnimationFrame(()=>{
    if(id===epoch&&el.closest('#bench.guided'))prepareSwap()
   }));
   cancelAnimationFrame(flightPose);
   if(tool){group.remove(tool);dispose(tool);tool=null}
   lesson=null;body.visible=!mode;cam.zoom=1;
   if(!mode){el.setAttribute('aria-label',(title||'Frame assembly')+' in 3D. Drag or use arrow keys to turn.');request();return}
   lesson=lessonStage(model,meta,mode,data,retainGeometry);
   tool=lesson.root;group.add(tool);
   el.setAttribute('aria-label',title+' in 3D. Drag or use arrow keys to turn.');
   snap.fit(0,0,lesson.yaw,lesson.pitch);
   return t=>{if(id!==epoch||!lesson)return;lesson.update(t);request()}
  };
  snap.cast=(data,title)=>{
   if(id!==epoch)return;
   cancelAnimationFrame(flightPose);
   if(tool){group.remove(tool);dispose(tool);tool=null}
   body.visible=!data;
   el.setAttribute('aria-label',(title||meta.title)+' in 3D. Arrow keys rotate. Home resets.');
   if(!data){request();return}
   const [positions,indices]=data;
   const source=new T.BufferGeometry();
   source.setAttribute('position',new T.Float32BufferAttribute(positions,3));
   source.setIndex(indices);
   const geom=source.toNonIndexed();source.dispose();
   geom.computeVertexNormals();geom.center();geom.scale(.001,.001,.001);
   tool=new T.Mesh(geom,new T.MeshStandardMaterial({color:0x64c6bb,roughness:.42,side:T.DoubleSide}));
   group.add(tool);
   snap.fit(0,0,-.32,-.6);
   snap.pose(-.46,.12,1,opts.instant)
  };
  let night=0,cycle;
  const [sky,lamp,bounce]=scene.children.slice(1,4);
  const ivory=new T.Color(0xffefdd),gold=new T.Color(0xffce91);
  snap.workLight=(dark,animate)=>{
   const from=night,at=performance.now();
   cancelAnimationFrame(cycle);
   function turn(now){
    if(id!==epoch)return;
    const t=animate?Math.max(0,Math.min(1,(now-at)/780)):1;
    night=from+(Number(dark)-from)*t*t*(3-2*t);
    sky.intensity=1.16-.52*night;
    lamp.color.copy(ivory).lerp(gold,night);
    lamp.position.x=-3+6*night;
    bounce.intensity=.8-.43*night;
    scene.environmentIntensity=.52-.16*night;
    request();
    if(t<1)cycle=requestAnimationFrame(turn)
   }
   turn(at)
  };
  snap.angles=()=>[y,x];
  snap.fit=(apart,slide,angle,tilt,joining=false)=>{
   const aspect=host.clientWidth/host.clientHeight;
   if(!Number.isFinite(aspect)||aspect<=0)return;
   const budget=small()?740000:1260000;
   const width=Math.min(1536,Math.floor(Math.sqrt(budget*aspect)),Math.round(host.clientWidth*Math.min(devicePixelRatio,2)));
   if(el.width!==width||el.height!==Math.round(width/aspect))renderer.setSize(width,Math.round(width/aspect),false);
   if(angle!=null){y=angle;x=tilt??.09}
   benchPose(apart,slide,aspect,cam,joining);
   // Ground each silhouette at the same work surface even on a wide frame.
   if(host.closest('#journey[data-step=start]')){
    const drop=(1-size.y/cam.top/2)*.405;
    const prop=(drop*100).toFixed(2)+'%';
    if(host.parentElement.style.getPropertyValue('--rest')!==prop)host.parentElement.style.setProperty('--rest',prop)
   }
   if(tool){
    const height=lesson?lesson.span*.001/Math.min(1,aspect):Math.max(.135,.16/aspect);
    cam.top=height/2;cam.bottom=-cam.top;cam.right=cam.top*aspect;cam.left=-cam.right;
    cam.position.x=cam.position.y=0;cam.updateProjectionMatrix()
   }
   request()
  }
 }
 snap.relight=async (motion,dark)=>{
  if(opts.chapter>0){stage3?.changeLight?.(dark,motion,request);return}
  const url=source();if(!url)return;const next=await plate(url);
  if(id===epoch&&next&&url===source()){stage3?.relight?.(next,motion,request)}
 };
 const pivots=shutterPivots(model,meta);
 if(pivots.length){
 let a=145,transition;
 snap.shutters=(open,instant)=>{
  cancelAnimationFrame(transition);const start=a,end=open?145:0,t0=performance.now();
  function move(t){if(id!==epoch)return;const s=instant?1:Math.min(1,(t-t0)/620);
   a=start+(end-start)*s*s*(3-2*s);pivots.forEach(fn=>fn(a));draw();
   if(s<1)transition=requestAnimationFrame(move)}
  transition=requestAnimationFrame(move)
 }
 }
 if(opts.proof)snap.still=(ctx,a,b)=>{x=a;y=b;phase=1;draw();ctx.drawImage(el,0,0,ctx.canvas.width,ctx.canvas.height)};
 return snap
};

import {galleryStage} from './gallery.mjs';
window.mountGallery=(host,items,options)=>galleryStage(host,items,{
 ...options,assemble,dispose,
 async load(key,signal){
  const bytes=await modelData('gallery/'+key+'.glb',signal);
  if(signal.aborted)throw new DOMException('Closed','AbortError');
  return (await loader.parseAsync(bytes,'')).scene
 }
});

import {tour} from './tour.mjs';
window.startTour=frames=>tour(frames,sceneModel,assemble,dispose);
function shutterPivots(model,meta){
 const pivots=[];
 if(meta.key.startsWith('mediterranean-')){
  // The source assembly is exported in the 145 degree open position.
  for(const obj of model.children){
   if(!/^(Shutter|Pivot-cap)/.test(obj.name))continue;
   const isRight=new T.Box3().setFromObject(obj).getCenter(new T.Vector3()).x>0;
   const tip=/inner|Pivot-cap/.test(obj.name);
   const F=new T.Matrix4().makeScale(isRight?-1:1,1,1);
   function pivot(x,z,deg){return new T.Matrix4().makeTranslation(x,0,z).multiply(new T.Matrix4().makeRotationY(-deg*Math.PI/180)).multiply(new T.Matrix4().makeTranslation(-x,0,-z))}
   function pose(a){
    const M=pivot(-.0236,.00875,a);
    if(tip)M.multiply(pivot(-.0116,.0067,-Math.max(0,Math.min(180,(a-34)*180/56))));
    return F.clone().multiply(M).multiply(F)
   }
   const rest=pose(145).invert().multiply(obj.matrix);
   pivots.push(a=>{obj.matrix.copy(pose(a).multiply(rest));obj.matrixAutoUpdate=false;obj.matrixWorldNeedsUpdate=true})
  }
 }
 return pivots
}

export {sceneModel,assemble};
