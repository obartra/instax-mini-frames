import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// One transparent viewport over the native scroll strip. Each HTML button
// still owns its hit target, keyboard state and accessible name.
let renderer,parts;
export function hardware(){
 const lathe=pts=>new T.LatheGeometry(pts.map(([r,h])=>new T.Vector2(r,h)),48);
 const ring=(r,t,y)=>new T.TorusGeometry(r,t,6,48).rotateX(Math.PI/2).translate(0,y,0);
 const steel=new T.MeshStandardMaterial({color:0xe2d9ca,metalness:.35,roughness:.24});
 const resin=new T.MeshStandardMaterial({color:0x29272a,roughness:.33});
 const dark=new T.MeshStandardMaterial({color:0x0a090a,roughness:.6});
 const flange=lathe([[.13,.32],[.46,.32],[.49,.327],[.5,.34],[.5,.364],[.487,.376],[.46,.376],[.45,.36],[.22,.36],[.21,.38],[.12,.38],[.12,.32]]);
 // A ribbed lathe shares each winding's edges instead of overlapping tori.
 const profile=[[.421,-.33]];
 for(let i=0;i<26;i++)profile.push([.432,-.317+i*.025],[.424,-.305+i*.025]);
 const drum=new T.LatheGeometry(profile.map(([r,h])=>new T.Vector2(r,h)),32);
 const tones=[];
 for(let i=0;i<drum.attributes.position.count;i++){
  const value=(i%profile.length)%2?1.12:.53;
  tones.push(value,value,value)
 }
 drum.setAttribute('color',new T.Float32BufferAttribute(tones,3));
 const slots=[],spokes=[];

 for(let k=0;k<10;k++){
  const a=k*Math.PI/5;
  slots.push(new T.CylinderGeometry(.049,.049,.005,12).translate(.331,.361,0).rotateY(a));
  spokes.push(new T.BoxGeometry(.21,.012,.014).translate(.33,.363,0).rotateY(a+.314))
 }
 const sides=mergeGeometries([flange,flange.clone().rotateX(Math.PI),...spokes]);
 const trim=mergeGeometries([ring(.452,.009,.376),ring(.212,.009,.38),ring(.453,.01,-.376)]);
 trim.setAttribute('color',new T.BufferAttribute(new Float32Array(trim.attributes.position.count*3).fill(1),3));
 const axle=new T.CylinderGeometry(.073,.073,.84,24);
 const loop=ring(.066,.018,0).rotateZ(Math.PI/2);
 const link=new T.CylinderGeometry(.015,.015,1,8);
 return {resin,dark,steel,drum,sides,trim,axle,loop,link,slots:mergeGeometries(slots)}
}
export function mountRail(canvas,list,motion){
 if(!renderer){
  renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});
  parts=hardware()
 }
 const p=parts,scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,.1,3000);
 cam.position.z=1200;
 scene.add(new T.HemisphereLight(0xfff6ec,0xabaccc,1.23));
 for(const [x,y,z,power,color] of [[-3,5,4,2.35,0xfff6ee],[3,1,2,1.25,0xe5edff],[0,3,-3,2.6,0xffecd0]]){
  const sun=new T.DirectionalLight(color,power);sun.position.set(x,y,z);scene.add(sun)
 }
 function put(parent,geo,mat){
  const o=new T.Mesh(geo,mat);parent.add(o);return o
 }
 const rolls=[...list.children].map((b,i)=>{
  const pivot=new T.Group(),wheel=new T.Group(),thread=new T.MeshStandardMaterial({color:b.roll.hex,roughness:.36,vertexColors:true});
  scene.add(pivot);pivot.add(wheel);
  put(wheel,p.sides,p.resin);put(wheel,p.slots,p.dark);put(wheel,p.trim,thread);
  put(wheel,p.axle,p.steel);put(wheel,p.drum,thread);
  put(pivot,p.loop,p.steel);
  const stem=put(pivot,p.link,p.steel);
  const active=b.getAttribute('aria-pressed')==='true';
  return {b,pivot,wheel,stem,thread,active,angle:motion()?(i%2?-.15:.15):0,speed:0,y:motion()?-.58:0,v:0,spin:i*.37,omega:0}
 });
 let raf=0,t0=0,w,h,unit,dx=0,old=list.scrollLeft,drag,hover,closed=false;
 function wake(){if(!raf&&!closed)raf=requestAnimationFrame(draw)}
 function size(){
  w=list.clientWidth;h=list.clientHeight;if(!w||!h)return;
  const d=Math.min(devicePixelRatio,1.8);
  renderer.setSize(Math.round(w*d),Math.round(h*d),false);
  Object.assign(cam,{left:0,right:w,top:h,bottom:0});cam.updateProjectionMatrix();
  unit=Math.min(h*.57,rolls[0].b.offsetWidth*.77);
  for(const r of rolls)r.center=r.b.offsetLeft+r.b.offsetWidth/2;
  wake()
 }
 function draw(t){
  raf=0;if(!w||!h||closed)return;
  const dt=Math.min(.034,(t-t0)/1000||.016),moving=motion(),offset=list.scrollLeft;
  t0=t;let busy=false;
  for(const r of rolls){
   const {pivot,wheel,b,stem}=r,x=r.center-offset;
   const on=b.getAttribute('aria-pressed')==='true';
   if(r.active!==on){
    r.v=on?2.7:-3.4;r.omega=on?7:-9;r.speed+=on?1.2:-1.3;r.active=on
   }
   const held=drag?.r===r,over=hover===b;
   const goal=T.MathUtils.clamp((on?.245:0)+(over?.036:0)+(held?drag.pull:0),-.06,.29);
   if(moving){
    r.speed+=dx*.022;
    r.speed+=(-42*r.angle-6.5*r.speed)*dt;
    r.angle=T.MathUtils.clamp(r.angle+r.speed*dt,-.27,.27);
    r.v+=(155*(goal-r.y)-15*r.v)*dt;r.y+=r.v*dt;
    r.omega=(r.omega+dx*.035)*Math.exp(-5*dt);r.spin+=r.omega*dt;
    busy ||= Math.abs(r.angle)+Math.abs(r.speed)+Math.abs(r.y-goal)+Math.abs(r.v)+Math.abs(r.omega)>.013
   }else{r.angle=0;r.y=goal;r.speed=r.v=r.omega=0}
   pivot.visible=x>-unit&&x<w+unit;if(!pivot.visible)continue;
   const length=.66+r.y;
   pivot.scale.setScalar(unit);pivot.position.set(x,h*.925,0);pivot.rotation.z=r.angle;
   stem.position.y=-length/2;stem.scale.y=length;
   wheel.position.y=-length;
   wheel.rotation.set(.13,-.54-r.angle*.6,-1.44,'YXZ');
   wheel.rotateY(r.spin);
   wheel.scale.setScalar(on?1.06:over?1.035:.94)
  }
  dx=0;renderer.render(scene,cam);if(busy)wake();else t0=0
 }
 const listeners=new AbortController();
 function bind(name,f){list.addEventListener(name,f,{signal:listeners.signal})}
 bind('scroll',()=>{dx=T.MathUtils.clamp(dx+list.scrollLeft-old,-26,26);old=list.scrollLeft;wake()});
 bind('pointerover',e=>{if(e.pointerType==='mouse'){hover=e.target.closest('button');wake()}});
 bind('pointerleave',()=>{hover=null;wake()});
 bind('pointerdown',e=>{
  const b=e.target.closest('button');if(!b||!e.isPrimary||e.button!==0)return;
  drag={r:rolls.find(r=>r.b===b),startX:e.clientX,startY:e.clientY,id:e.pointerId,pull:0,left:list.scrollLeft};
  b.setPointerCapture(e.pointerId)
 });
 bind('pointermove',e=>{
  if(drag?.id!==e.pointerId)return;
  const x=e.clientX-drag.startX,y=e.clientY-drag.startY;
  if(!drag.axis&&Math.hypot(x,y)>7)drag.axis=Math.abs(x)>Math.abs(y)?'x':'y';
  if(drag.axis==='x'&&e.pointerType==='mouse')list.scrollLeft=drag.left-x;
  if(drag.axis==='y'){drag.pull=T.MathUtils.clamp(y/unit,-.23,.23);drag.r.omega=drag.pull*15;wake()}
 });
 let swallowed;
 bind('pointerup',e=>{
  if(drag?.id!==e.pointerId)return;
  const {r,axis,pull}=drag;drag=null;wake();
  if(!axis)return;
  swallowed=r.b;
  // Suppress the compatibility click after a drag, even outside the row.
  if(axis==='y'&&(r.b.getAttribute('aria-pressed')==='true'?pull<-.14:pull>.14))r.b.click()
 });
 bind('pointercancel',()=>{drag=null;wake()});
 bind('lostpointercapture',()=>{drag=null;wake()});
 bind('pointerdown',()=>{swallowed=null});
 list.addEventListener('click',e=>{if(e.detail&&e.target.closest('button')===swallowed){e.stopImmediatePropagation();swallowed=null}}, {capture:true,signal:listeners.signal});
 canvas.addEventListener('webglcontextlost',()=>{list.closest('#rack').classList.remove('modeled')},{signal:listeners.signal});
 canvas.addEventListener('webglcontextrestored',()=>{list.closest('#rack').classList.add('modeled');wake()},{signal:listeners.signal});
 const ro=new ResizeObserver(size);ro.observe(list);size();
 return {wake,close(){
  closed=true;ro.disconnect();listeners.abort();cancelAnimationFrame(raf);
  for(const r of rolls)r.thread.dispose();
  renderer.renderLists.dispose()
 }}
}
