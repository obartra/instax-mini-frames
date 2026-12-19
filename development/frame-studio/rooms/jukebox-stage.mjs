// Coordinates are in cabinet units, +Z towards the visitor. DOM buttons
// remain the hit targets, including when WebGL isn't available.
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
const $=id=>document.getElementById(id);
const clamp=x=>Math.max(0,Math.min(1,x));
function ease(x){x=clamp(x);return x*x*(3-2*x)}
const rad=Math.PI/180;
function paint(w,h,fn){
 const c=document.createElement('canvas');c.width=w;c.height=h;
 fn(c.getContext('2d'),w,h);
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;return tex
}
function miniatures(buffer,frames,models,maps,prints){
 const items=frames.map(()=>new T.Group());
 for(let p=0;p<buffer.byteLength;){
  const [id,slot,n,k]=new Uint16Array(buffer,p,4);p+=8;
  const v=new Int16Array(buffer,p,4*n);p+=8*n;
  const pos=new Float32Array(3*n),norm=new Float32Array(3*n);
  for(let i=0;i<n;i++){
   for(let j=0;j<3;j++)pos[3*i+j]=v[i*4+j]/100;
   const a=(v[4*i+3]&255)/127-1,b=(v[4*i+3]>>>8&255)/127-1;
   const z=1-Math.abs(a)-Math.abs(b),t=Math.max(0,-z);
   norm.set([a+(a<0?t:-t),b+(b<0?t:-t),z],3*i)
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.BufferAttribute(pos,3));
  g.setAttribute('normal',new T.BufferAttribute(norm,3));g.normalizeNormals();
  g.setIndex(new T.BufferAttribute(new Uint16Array(buffer,p,k),1));p+=k*2;
  const group=models[frames[id].key].groups[slot];
  const mat=new T.MeshStandardMaterial({color:maps[id][group].hex,roughness:.32,metalness:.08});
  const piece=new T.Mesh(g,mat);piece.name=group;items[id].add(piece)
 }
 items.forEach((item,i)=>{
  const {photo,sheet}=models[frames[i].key];
  for(const [rect,isPrint] of [[sheet,false],[photo,true]]){
   const [x,y,z,w,h]=rect;
   const mat=new T.MeshBasicMaterial(isPrint?{map:prints[+(w>h)]}:{color:0xfff9eb});
   const piece=new T.Mesh(new T.PlaneGeometry(w,h),mat);
   piece.name=isPrint?'photo':'paper';piece.position.set(x,y,z-(isPrint?.09:.18));item.add(piece)
  }
  const bounds=new T.Box3().setFromObject(item),center=bounds.getCenter(new T.Vector3());
  item.children.forEach(m=>m.position.sub(center));
  item.userData.size=bounds.getSize(new T.Vector3())
 });
 return items
}
window.buildJukebox=async({frames,models,maps,reduce,load,fail})=>{
 const guide=$('guide'),board=$('machine');
 const [buffer,plate,booth,...photos]=await Promise.all([
  fetch('reel/miniatures.bin').then(r=>{if(!r.ok)throw Error('miniatures');return r.arrayBuffer()}),
  ...['reel/jukebox.webp','reel/booth.webp','holiday.webp','reel/collection/coast.webp'].map(load)
 ]);
 if(!plate||!booth||photos.some(im=>!im))throw Error('Missing booth texture');
 const prints=photos.map(photo=>{const t=new T.Texture(photo);t.colorSpace=T.SRGBColorSpace;t.needsUpdate=true;return t});
 const items=miniatures(buffer,frames,models,maps,prints);
 const gpu=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
 const canvas=gpu.domElement;canvas.id='mechanism';canvas.setAttribute('aria-hidden','true');
 canvas.addEventListener('webglcontextlost',fail,{once:true});
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(28,1,5,5000);
 const D=1440;camera.position.z=D;
 const env=paint(768,384,(p,w,h)=>{
  p.drawImage(booth,0,0,w,h);
  p.fillStyle='#1b0a0a88';p.fillRect(0,0,w,h);
  for(const [x,y,u,v] of [[0,88,98,100],[160,22,276,36],[516,72,31,181],[650,105,80,61],[300,255,160,15]]){
   p.fillStyle='#fff6da';p.fillRect(x,y,u,v)
  }
 });
 env.mapping=T.EquirectangularReflectionMapping;scene.environment=env;scene.environmentIntensity=.76;
 const lamp=new T.DirectionalLight(0xffead4,2.15);lamp.position.set(-3,6,4);
 const rim=new T.DirectionalLight(0xffbd83,2.5);rim.position.set(5,2,-3);
 scene.add(lamp,rim,new T.HemisphereLight(0xfff7df,0xdd986b,1.18));
 const group=parent=>{const obj=new T.Group();parent.add(obj);return obj};
 const cabinet=group(scene);
 const metal=(color,metalness=.8,roughness=.25)=>new T.MeshStandardMaterial({color,metalness,roughness});
 const brass=metal(0xffbf7b,.89,.22),chrome=metal(0xffe2c5,.93,.17);
 const cream=metal(0xffddab,.21,.29),dark=metal(0x391a0b,.35,.28),orange=metal(0xe6560d,.45,.24);
 const plain=(map,alpha=false)=>new T.MeshBasicMaterial({map,transparent:alpha,depthWrite:!alpha});
 const geometries=new Map();
 function geo(id,create){if(!geometries.has(id))geometries.set(id,create());return geometries.get(id)}
 function mesh(root,g,m,x,y,z){
  const obj=new T.Mesh(g,m);obj.position.set(x,y,z);root.add(obj);return obj
 }
 function box(root,w,h,d,r,m,x,y,z){
  return mesh(root,geo([w,h,d,r].join(),()=>new RoundedBoxGeometry(w,h,d,3,r)),m,x,y,z)
 }
 function plane(root,w,h,m,x,y,z){
  return mesh(root,geo('plane'+w+','+h,()=>new T.PlaneGeometry(w,h)),m,x,y,z)
 }
 function disc(root,r,d,m,x,y,z){
  const obj=mesh(root,geo('cyl'+r+','+d,()=>new T.CylinderGeometry(r,r,d,48)),m,x,y,z);
  obj.rotation.x=Math.PI/2;return obj
 }
 const contact=plain(paint(192,192,p=>{
  const g=p.createRadialGradient(96,96,14,96,96,96);
  g.addColorStop(0,'#230900c5');g.addColorStop(.54,'#35100080');g.addColorStop(1,'#26090000');
  p.fillStyle=g;p.fillRect(0,0,192,192)
 }),true);
 const shadow=plane(scene,615,80,contact,0,-303,-128);
 // Rounded enamel casting, reveals, bright trim and the recessed drawer.
 box(cabinet,395,617,128,46,dark,0,0,-87);
 box(cabinet,399,621,105,42,orange,0,0,-79);
 box(cabinet,401,623,86,38,chrome,0,0,-60);
 box(cabinet,399,621,70,34,cream,0,0,-44);
 box(cabinet,391,613,54,25,brass,0,0,-30);
 box(cabinet,383,605,45,22,cream,0,0,-23);
 box(cabinet,364,440,29,14,orange,0,1,-11);
 box(cabinet,358,434,25,12,chrome,0,1,-8);
 box(cabinet,351,427,18,9,dark,0,1,-3);
 for(const sign of [-1,1]){
  for(let j=0;j<12;j++)box(cabinet,5,5,60,2,dark,sign*199,-176+j*12,-82);
  for(const y of [-280,280])disc(cabinet,4,2,chrome,sign*172,y,-2)
 }
 const plateTex=paint(1100,210,(p,w,h)=>p.drawImage(plate,132,369,588,112,0,0,w,h));
 box(cabinet,348,77,28,13,chrome,0,255,-8);
 plane(cabinet,318,60,plain(plateTex),0,255,6.2);
 for(const sign of [-1,1])disc(cabinet,4,3,brass,sign*163,253,5);
 const deck=group(cabinet);
 const bed=paint(688,832,(p,w,h)=>{
  const g=p.createLinearGradient(0,0,0,h);
  for(const [k,c] of [[0,'#a15622'],[.035,'#ffcc7e'],[.14,'#ffe1ad'],[.68,'#f6c181'],[.94,'#ffdc9a'],[1,'#b66523']])g.addColorStop(k,c);
  p.fillStyle=g;p.fillRect(0,0,w,h);
  const edge=p.createLinearGradient(0,0,w,0);
  for(const [k,c] of [[0,'#7533089e'],[.06,'#b5580a00'],[.95,'#b5580a00'],[1,'#733207ae']])edge.addColorStop(k,c);
  p.fillStyle=edge;p.fillRect(0,0,w,h)
 });
 const bedMat=plain(bed);
 plane(deck,344,416,bedMat,0,0,6.4);
 const bank=group(deck),materials=group(deck),parts=group(deck);
 const hole=plain(paint(320,224,(p,w,h)=>{
  const g=p.createLinearGradient(0,0,0,h);
  [[0,'#a25e31'],[.06,'#ce8449'],[.3,'#efb879'],[.92,'#ffdaa0'],[1,'#fff1c9']].forEach(([k,c])=>g.addColorStop(k,c));
  p.fillStyle=g;p.beginPath();p.roundRect(1,1,w-2,h-2,45);p.fill()
 }),true);
 const led=metal(0xffbb33,.2,.22);led.emissive.set(0xff7c00);led.emissiveIntensity=1.8;
 const sockets=items.map((obj,i)=>{
  const x=(i%3-1)*109,y=(2-Math.floor(i/3))*79;
  plane(bank,103,73,hole,x,y,6.7);
  const seat=group(bank);seat.position.set(x,y+3,12);
  const size=obj.userData.size,scale=Math.min(84/size.x,55/size.y);
  obj.scale.setScalar(scale);seat.add(obj);
  plane(bank,scale*size.x*1.5,scale*size.y*1.45,contact,x+3,y-2,7.1);
  const num=plain(paint(70,52,(p,w,h)=>{
   p.fillStyle='#663219';p.font='bold 36px monospace';p.fillText(String(i+1).padStart(2,'0'),7,39)
  }),true);
  plane(bank,16,12,num,x-39,y-26,7.2);
  disc(bank,4.1,2,brass,x+38,y-26,8);
  const light=disc(bank,2.8,2,dark,x+38,y-26,9.4);
  return {seat,light,lift:0}
 });
 // Real key travel runs along the panel normal. The label travels with its cap.
 box(cabinet,281,63,24,11,dark,-35,-252,-6);
 const keys=['Frames','Materials','Assembly'].map((text,i)=>{
  const k=group(cabinet);k.position.set(-125+90*i,-251,12);
  const m=metal(0xffdda1,.09,.31);
  box(k,86,54,32,8,m,0,0,0);
  const label=paint(350,92,p=>{p.fillStyle='#3a1b08';p.font='italic bold 56px sans-serif';p.textAlign='center';p.fillText(text,175,65)});
  plane(k,81,21,plain(label,true),0,0,16.4);
  return {k,m}
 });
 const dial=group(cabinet);dial.position.set(142,-250,1);
 disc(dial,33,8,dark,0,0,2);disc(dial,31,8,brass,0,0,6);
 disc(dial,27,32,chrome,0,0,21);
 for(let i=0;i<40;i++){
  const a=Math.PI*2*i/40;
  box(dial,2.1,2.1,25,.65,brass,27*Math.cos(a),27*Math.sin(a),23).rotation.z=a
 }
 disc(dial,26,3,brass,0,0,38);
 const knob=paint(180,180,p=>{
  const g=p.createConicGradient(0,90,90);
  ['#c19875','#fff2d9','#82604c','#e6bf9b','#fff5de','#815339','#c19875'].forEach((c,i)=>g.addColorStop(i/6,c));
  p.beginPath();p.arc(90,90,89,0,7);p.fillStyle=g;p.fill();p.fillStyle='#5f290b';p.fillRect(86,8,8,43)
 });
 plane(dial,50,50,plain(knob,true),0,0,39.6);
 const rails=[];
 for(let i=0;i<4;i++){
  const reel=group(materials),m=metal(0xffffff,.07,.37);
  reel.rotation.x=.37;reel.rotation.y=-.24;
  disc(reel,23,26,m,0,0,0);
  for(const z of [-14,14]){
   disc(reel,27,3,dark,0,0,z);disc(reel,25,1,m,0,0,z+1.6)
  }
  for(let n=0;n<6;n++)mesh(reel,geo('coil'+n,()=>new T.TorusGeometry(10+n*2.4,.42,4,40)),m,0,0,16.2);
  disc(reel,9,4,brass,0,0,16);disc(reel,6,4,dark,0,0,17);
  const shade=plane(materials,90,60,contact,0,-54,7);
  rails.push({reel,m,shade})
 }
 const display=group(materials),exploded=group(parts);
 plane(materials,172,22,contact,0,30,7);
 let index=-1,slot=0,tab=0,desired=0,angle=0,pressed=-1,over=-1,landing=-1;
 let track=0,origin=0,shiftTime=0,elapsed=0,phase=0,from=0,to=0,done,queued=0,last=0,active=false,night=false;
 let pointer=0,tilt=0,tx=0,ty=0,viewWidth,viewHeight;
 const tabs=[bank,materials,parts];
 // The tray runs behind two fixed edges. Keep the cabinet materials
 // independent of these planes, even where both use the same metal.
 gpu.localClippingEnabled=true;
 const edges=[new T.Plane(new T.Vector3(1,0,0),5000),new T.Plane(new T.Vector3(-1,0,0),5000)];
 const trim=new Map();
 function inside(m){
  if(!trim.has(m)){
   const copy=m.clone();copy.clippingPlanes=edges;trim.set(m,copy)
  }
  return trim.get(m)
 }
 for(const obj of [dark,brass,chrome,contact,led])inside(obj);
 for(const tray of tabs)tray.traverse(obj=>{
  if(!obj.material)return;
  if(trim.has(obj.material))obj.material=inside(obj.material);
  else obj.material.clippingPlanes=edges
 });
 const labels=[$('proofs'),$('materials'),$('assembly')];
 function swap(i){
  const frame=items[i],size=frame.userData.size;
  display.clear();exploded.clear();
  parts.clear();parts.add(exploded);
  const sample=frame.clone();sample.scale.setScalar(1);display.add(sample);display.scale.setScalar(Math.min(192/size.x,127/size.y));
  display.position.set(0,96,24);
  for(const [n,pick] of [s=>!s.startsWith('back:')&&s!=='paper'&&s!=='photo',s=>s==='paper'||s==='photo',s=>s.startsWith('back:')].entries()){
   // Measure in model space, independent of cabinet pose and tray travel.
   const part=new T.Group();
   frame.children.filter(m=>pick(m.name)).forEach(m=>part.add(m.clone()));
   const bounds=new T.Box3().setFromObject(part);
   if(bounds.isEmpty())continue;
   const center=bounds.getCenter(new T.Vector3()),ext=bounds.getSize(new T.Vector3());
   part.children.forEach(m=>m.position.sub(center));
   exploded.add(part);
   part.position.set((n-1)*106,111,21);part.rotation.y=(1-n)*.34;
   part.rotation.z=(n-1)*.065;part.scale.setScalar(Math.min(98/ext.x,92/ext.y));
   plane(parts,100,20,inside(contact),(n-1)*106,65,7)
  }
 }
 function update(i,n,s,a){
  if(i!==index){index=i;swap(i)}
  if(desired!==n){origin=track;desired=n;shiftTime=0}
  slot=s;angle=-a*rad;night=guide.classList.contains('night');
  const names=models[frames[i].key].groups;
  items[i].children.forEach(m=>{if(maps[i][m.name])m.material.color.set(maps[i][m.name].hex)});
  rails.forEach(({reel,m,shade},j)=>{
   reel.visible=shade.visible=j<names.length;
   if(!reel.visible)return;
   m.color.set(maps[i][names[j]].hex);
   reel.position.x=shade.position.x=(j-(names.length-1)*.5)*79
  });
  request()
 }
 function layout(){
  const w=innerWidth,h=innerHeight;
  const scale=board.offsetWidth/400;
  viewWidth=w/scale;viewHeight=h/scale;
  camera.fov=2*Math.atan(viewHeight/(2*D))/rad;camera.aspect=w/h;camera.updateProjectionMatrix();
  const dpr=Math.min(devicePixelRatio,2,Math.sqrt(1350000/(w*h)));
  gpu.setSize(Math.round(w*dpr),Math.round(h*dpr),false);request()
 }
 const request=()=>{if(active&&!queued)queued=requestAnimationFrame(draw)};
 function draw(now){
  queued=0;if(!active)return;
  const delta=Math.max(0,now-last);last=now;
  // Don't lose the reveal to a cold shader compile or a suspended tab.
  elapsed+=Math.min(delta,105);
  const dt=Math.min(50,delta);
  const k=reduce.matches?1:1-Math.exp(-dt/70);
  let moving=false;
  function follow(x,y){if(Math.abs(x-y)<.002||reduce.matches)return y;moving=true;return x+(y-x)*k}
  const u=reduce.matches?1:clamp(elapsed/(840*Math.abs(to-from)||1));
  phase=from+(to-from)*ease(u);
  const travel=1-phase;
  tilt=follow(tilt,tx);pointer=follow(pointer,ty);
  // Lift from below the table rim. Keep the same café and camera axis
  // in both directions, with a small pitch as the carriage locks upright.
  cabinet.rotation.order='YXZ';
  cabinet.rotation.y=tilt*.028;
  cabinet.rotation.x=-.065-travel*.42+pointer*.018;
  cabinet.position.set(0,-viewHeight*.029-(viewHeight*.51+375)*travel,-75*travel);
  shadow.position.set(0,cabinet.position.y-306,-128);
  lamp.position.set(-3+tilt*2+travel*6,5+pointer*2,4);
  lamp.intensity=night?1.22:2.35;scene.environmentIntensity=night?.46:.86;
  bedMat.color.set(night?0xffc69c:0xffffff);
  const room=document.querySelector('main');
  guide.style.setProperty('--ride',String(phase));
  room.style.setProperty('--lift',String(phase));
  room.classList.toggle('receiving',landing>=0);
  guide.classList.toggle('docked',phase>.985);
  board.style.visibility=phase>.994?'visible':'hidden';
  shiftTime+=Math.min(delta,70);
  const t=reduce.matches?1:clamp(shiftTime/(450+110*Math.abs(desired-origin)));
  track=origin+(desired-origin)*ease(t);
  tab=Math.round(track);
  const sliding=Math.abs(track-desired)>.0001;
  for(const edge of edges)edge.constant=sliding?171:5000;
  for(const [n,obj] of tabs.entries()){
   const offset=n-track;
   obj.visible=Math.abs(offset)<1;
   obj.position.x=offset*348;
   labels[n].hidden=!obj.visible;
   labels[n].inert=n!==desired||sliding;
   labels[n].style.transform=offset?'translateX('+offset*101.16+'%)':''
  }
  if(t<1||u<1)moving=true;
  keys.forEach(({k,m},i)=>{
   k.position.z=follow(k.position.z,pressed===i?-3:i===desired?4:15);
   m.color.set(i===desired?0xffa33a:0xffdda1);m.emissive.set(i===desired?0x713000:0x130700)
  });
  dial.rotation.z=follow(dial.rotation.z,angle);
  sockets.forEach(({seat,light},i)=>{
   const lift=seat.userData.lift=follow(seat.userData.lift||0,over===i?1:i===index?.5:0);
   const rise=reduce.matches?0:travel;
   seat.position.z=14+lift*16+rise*3;
   seat.rotation.x=.08+rise*.08-lift*.18;seat.rotation.y=(1-i%3)*.135+lift*.19+tilt*.055;
   light.material=inside(i===index?led:dark)
  });
  display.rotation.y=follow(display.rotation.y,-.21+tilt*.42);display.rotation.x=.09+pointer*.19;
  rails.forEach(({reel},i)=>{
   reel.position.y=follow(reel.position.y,i===slot?-39:-46);
   reel.position.z=follow(reel.position.z,i===slot?49:34);
   reel.rotation.y=follow(reel.rotation.y,i===slot?-.5:-.25)
  });
  exploded.rotation.y=tilt*.15;
  if(landing>=0){
   const seat=landing===1?display:sockets[index].seat;
   const pull=1-(1-travel)**4;
   const start=landing===1?new T.Vector3(0,96,24):new T.Vector3((index%3-1)*109,(2-Math.floor(index/3))*79+3,24);
   cabinet.updateMatrixWorld(true);
   const dest=cabinet.worldToLocal(new T.Vector3(0,viewHeight*.016,230));
   seat.position.lerpVectors(start,dest,pull);
   seat.position.y+=travel*(1-pull)*(viewHeight*.51+375);
   const q=cabinet.quaternion.clone().invert();
   seat.quaternion.slerp(q,pull);
   const size=items[index].userData.size;
   const z=Math.min(viewWidth*.65,viewHeight*.43)*.84/Math.max(size.x,size.y);
   if(landing===1)seat.scale.setScalar((1-pull)*Math.min(192/size.x,127/size.y)+pull*z);
   else seat.scale.setScalar(1+pull*(z/items[index].scale.x-1))
  }
  gpu.render(scene,camera);
  if(done&&u>=1){const fn=done;done=null;fn()}
  if(moving)request()
 }
 function move(target,chosen){
  done?.();from=phase;to=target;elapsed=0;last=performance.now();
  if(target){
   for(const {seat} of sockets)seat.scale.setScalar(1);
   origin=track=tab=desired;shiftTime=1000;swap(index);guide.prepend(canvas);active=true;
   guide.classList.add('solid');layout()
  }
  if(chosen){origin=track=tab=desired;shiftTime=1000}
  landing=chosen?tab:-1;
  request();
  return new Promise(resolve=>{done=resolve})
 }
 function close(){
  const finish=done;done=null;finish?.();
  labels.forEach((el,i)=>{el.hidden=i!==desired;el.style.transform=''});
  active=false;over=pressed=-1;tx=ty=tilt=pointer=0;
  const room=document.querySelector('main');
  room.style.removeProperty('--lift');room.classList.remove('receiving');
  guide.classList.remove('solid','docked');board.style.visibility='';canvas.remove()
 }
 addEventListener('resize',()=>{if(active)layout()});
 guide.addEventListener('pointermove',e=>{
  if(!active||reduce.matches)return;
  tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1;
  over=Array.from($('proofs').children).indexOf(e.target.closest('button'));request()
 });
 guide.addEventListener('pointerdown',e=>{
  pressed=Array.from($('keys').children).indexOf(e.target.closest('button'));request()
 });
 for(const event of ['pointerup','pointercancel','pointerleave'])guide.addEventListener(event,()=>{
  pressed=over=-1;tx=ty=0;request()
 });
 // Compile and upload textures offscreen before a first press.
 gpu.setSize(16,16,false);
 gpu.render(scene,camera);
 return {move,close,update}
};
