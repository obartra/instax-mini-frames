import {printFinish} from './repaint.mjs';
import * as T from 'three';
import {softboxes} from './scenery.mjs';

// One canvas, camera and lighting rig for the whole collection. DOM buttons
// own scrolling, hit testing and keyboard focus. Only visible meshes draw.
let gpu;
export function galleryStage(host,items,{assemble,dispose,load,signal,reduce,night}){
 if(!gpu||gpu.getContext().isContextLost()){
  gpu=new T.WebGLRenderer({alpha:true,antialias:true});
 }
 const renderer=gpu,canvas=renderer.domElement;
 host.append(canvas);canvas.setAttribute('aria-hidden','true');
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,1,4000);
 camera.position.z=1800;
 scene.environment=softboxes();scene.environmentIntensity=.57;
 const main=new T.DirectionalLight(night?0xffe0bd:0xfff1de,2.15);
 const kick=new T.DirectionalLight(0xb8daff,2.8);
 kick.position.set(4,2,-3);
 scene.add(new T.HemisphereLight(0xfff7ed,0xcfb291,1.23),main,kick);
 let w=0,h=0,frame=0,last=0,x=0,y=0,tx=0,ty=0,active=-1,dead=false;
 const compact=matchMedia('(pointer:coarse),(max-width:760px)').matches;
 const scroll=host.parentElement.querySelector('#glassScroll');
 function layout(){
  const box=host.getBoundingClientRect();w=box.width;h=box.height;
  if(!w||!h)return;
  camera.left=-w/2;camera.right=w/2;camera.top=h/2;camera.bottom=-h/2;camera.updateProjectionMatrix();
  const ratio=Math.min(devicePixelRatio,compact?1.7:1.55,Math.sqrt(1650000/(w*h)));
  renderer.setSize(Math.round(w*ratio),Math.round(h*ratio),false);
  for(const item of items){
   const rect=item.slot.getBoundingClientRect();
   item.cx=rect.x+rect.width/2-box.x-w/2;
   item.cy=h/2-(rect.y+rect.height/2-box.y+scroll.scrollTop);
   item.span=Math.min(rect.width,rect.height);
  }
  request()
 }
 function request(){
  if(!frame&&!dead)frame=requestAnimationFrame(draw)
 }
 function draw(now){
  frame=0;if(dead||!w||!h)return;
  const still=reduce(),k=still?1:1-Math.exp(-Math.min(180,now-last)/82);last=now;
  if(still)tx=ty=0;
  x+=(tx-x)*k;y+=(ty-y)*k;
  main.position.set(-3+x*2.4,4-y*1.6,4);
  let moving=Math.abs(tx-x)+Math.abs(ty-y)>.003;
  const top=scroll.scrollTop;
  for(const [i,item] of items.entries()){
   const obj=item.object;if(!obj)continue;
   const cy=item.cy+top;
   obj.visible=Math.abs(cy)<h/2+item.span*.65;
   if(!obj.visible)continue;
   const target=active===i?1:0;
   item.lift+=(target-item.lift)*k;
   const t=still?1:Math.min(1,(now-item.start)/310);
   const intro=1-Math.pow(1-Math.max(0,t),3);
   moving ||= t<1||Math.abs(target-item.lift)>.005;
   const lift=still?0:item.lift;
   obj.rotation.set(.105+y*.255,-.11+x*.39+.24*(1-intro),-.022+lift*.025,'YXZ');
   obj.position.set(item.cx,cy+lift*4,0);
   obj.scale.setScalar(item.span*(.85+lift*.092)*(.88+.12*intro)/item.max);
  }
  renderer.render(scene,camera);
  if(moving)request()
 }
 function move(e){
  if(reduce())return;
  const b=host.getBoundingClientRect();
  tx=Math.max(-1,Math.min(1,2*(e.clientX-b.left)/b.width-1));
  ty=Math.max(-1,Math.min(1,2*(e.clientY-b.top)/b.height-1));
  active=Number(e.target.closest('[data-slot]')?.dataset.slot??-1);request()
 }
 function reset(){tx=ty=0;active=-1;request()}
 const on=(el,name,fn)=>el.addEventListener(name,fn,{signal,passive:true});
 on(scroll,'pointermove',move);on(scroll,'pointerdown',move);
 on(scroll,'pointerleave',reset);on(scroll,'pointercancel',reset);
 on(scroll,'pointerup',e=>{if(e.pointerType!=='mouse')reset()});
 on(scroll,'focusin',e=>{active=Number(e.target.dataset.slot??-1);request()});
 let offset=0,timer;
 on(scroll,'scroll',()=>{
  const delta=scroll.scrollTop-offset;offset=scroll.scrollTop;
  if(!reduce()&&compact){ty=Math.max(-.8,Math.min(.8,delta*.034));active=-1;clearTimeout(timer);timer=setTimeout(reset,110)}
  request()
 });
 const observer=new ResizeObserver(layout);observer.observe(host);observer.observe(scroll.firstElementChild);
 layout();
 const queue=items.slice(),photos=new Map();
 async function worker(){
  while(queue.length&&!dead){
   const top=scroll.scrollTop;
   queue.sort((a,b)=>Math.abs(a.cy+top)-Math.abs(b.cy+top));
   const item=queue.shift(),group=new T.Group();
   try{
    const [model,photo]=await Promise.all([load(item.meta.key,signal),item.photo()]);
    if(dead){dispose(model);return}
    const size=assemble(group,model,item.meta,item.colors,photo.c,photos);
    item.tint=printFinish(model,item.meta.key,request,()=>!dead);
    item.object=group;item.max=Math.max(size.x,size.y);item.start=performance.now();item.lift=0;
    scene.add(group);item.show();
    if(Math.abs(item.cy+scroll.scrollTop)<h/2+item.span*.65)request();
    else item.start=-Infinity;
    await new Promise(resolve=>requestAnimationFrame(resolve))
   }catch(e){dispose(group);if(!dead)item.fallback()}
  }
 }
 function release(){
  dead=true;cancelAnimationFrame(frame);clearTimeout(timer);observer.disconnect();
  canvas.remove();for(const item of items)if(item.object)dispose(item.object);
  renderer.renderLists.dispose()
 }
 signal.addEventListener('abort',release,{once:true});
 on(canvas,'webglcontextlost',()=>{release();for(const item of items)item.fallback()});
 worker();if(!compact)worker();
 return ()=>{
  if(dead)return;
  for(const item of items){
   item.tint?.(item.colors,440)
  }
  request()
 }
}
