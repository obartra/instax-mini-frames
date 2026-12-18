import * as T from 'three';
import {makeInterior,roomNames} from './interiors.mjs';
function engine(){
 const renderer=new T.WebGLRenderer({powerPreference:'low-power',antialias:devicePixelRatio<1.5 && !matchMedia("(pointer:coarse)").matches});
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;
 renderer.shadowMap.autoUpdate=false;
 const camera=new T.PerspectiveCamera(49,1,.05,28);
 return {renderer,camera}
}
let load;
export function mountWorkshop(key){
 if(!roomNames.includes(key))return;
 load??=createRoom();
 load(key)
}
function createRoom(){
const $=id=>document.getElementById(id), room=$('workRoom'),bench=$('bench'),journey=$('journey'),studio=$('studio');
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
const {renderer,camera}=engine();
let current,light=0,previous=0;

let key,active=false,frame=0,x=0,y=0,tx=0,ty=0,target=0,ready=false;
function request(){if(!frame&&active&&ready)frame=requestAnimationFrame(draw)}
function draw(now){
 const dt=T.MathUtils.clamp((now-previous)/1000,.004,.4);previous=now;
 frame=0;if(!active||!bench.open||document.hidden||!room.clientHeight)return;
 const scroll=journey.scrollTop;
 x=reduced.matches?0:T.MathUtils.damp(x,tx,11,dt);y=reduced.matches?0:T.MathUtils.damp(y,ty,11,dt);
 const pan=reduced.matches?0:.73*Math.sin(scroll/490)+x*.46;
 const tilt=reduced.matches?0:.45*Math.sin(scroll/310)+y*.46;
 light=reduced.matches?target:T.MathUtils.damp(light,target,9,dt);
 current.light(light);
 current.compose(camera,pan,tilt);
 renderer.render(current.room,camera);
 if(Math.abs(x-tx)+Math.abs(y-ty)+Math.abs(target-light)>.002)request()
}
function resize(){
 const w=room.clientWidth,h=room.clientHeight;if(!key||!w||!h)return;
 camera.aspect=w/h;camera.updateProjectionMatrix();
 const ratio=Math.min(2,devicePixelRatio,Math.sqrt(640000/(w*h)));
 renderer.setSize(Math.round(w*ratio),Math.round(h*ratio),false);
 request()
}
function sync(){previous=performance.now();target=Number(studio.dataset.light==='night');if(!active)light=target;request()}
new ResizeObserver(resize).observe(room);
new MutationObserver(sync).observe(studio,{attributes:true,attributeFilter:['data-light']});
document.addEventListener('visibilitychange',request);
bench.addEventListener('pointermove',e=>{if(active&&!reduced.matches&&e.pointerType==='mouse'){tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1;request()}},{passive:true});
bench.addEventListener('pointerleave',()=>{tx=ty=0;request()});
journey.addEventListener('scroll',request,{passive:true});
reduced.addEventListener('change',()=>{x=y=tx=ty=0;request()});
room.appendChild(renderer.domElement)

renderer.domElement.addEventListener('webglcontextlost',()=>bench.classList.remove('orbit'))
renderer.domElement.addEventListener('webglcontextrestored',()=>{if(active){bench.classList.add('orbit');resize()}})
new MutationObserver(()=>{
 if(!bench.open||bench.dataset.room!==key){
  active=false;x=y=tx=ty=0;bench.classList.remove('orbit')
 }else if(ready){active=true;bench.classList.add('orbit');resize();sync()}
}).observe(bench,{attributes:true,attributeFilter:['open','data-room']})
return async roomKey=>{
 if(key===roomKey&&ready){active=true;bench.classList.add('orbit');resize();sync();return}
 key=roomKey;ready=active=false;
 bench.classList.remove('orbit');
 x=y=tx=ty=0;
 current?.dispose();renderer.renderLists.dispose();
 const next=current=makeInterior(key);
 if(!await next.ready||current!==next)return;
 renderer.shadowMap.needsUpdate=true;
 ready=true;sync()
 if(bench.open&&bench.dataset.room===key){
  active=true;resize();bench.classList.add('orbit')
 }
}
}

window.visitRooms=frames=>{
 const {renderer,camera}=engine(),$=s=>document.querySelector(s);
 $('main').prepend(renderer.domElement);
 const origin=new URLSearchParams(location.search).get('frame');
 const choice=origin||new URLSearchParams(location.search).get('design');
 const selected=frames.find(f=>f.key===choice);
 const worlds=Object.keys(frameWorlds),tiles='mediterranean-balconies';
 const balconies=frames.filter(f=>f.family===tiles).map(f=>f.room);
 const familyOf=key=>balconies.includes(key)?tiles:key;
 if(origin&&selected){
  const back=$('header a');
  back.href='tour.html?return=1#'+selected.key;
  back.textContent='‹ Tour'
 }
 const titles=['Cartography','The print shop','The dressmaker','The pottery','The luthier','Stained glass','The weaver','The conservatory','Space Age','Rococo','Kumiko','Brutalist','Greco-Roman'];
 const reduced=matchMedia('(prefers-reduced-motion:reduce)');
 let pending,shown,start=0,from=0,timer;
 let index=Math.max(0,roomNames.indexOf(location.hash.slice(1)||'space-age')),current,raf=0;
 let night=Number(matchMedia('(prefers-color-scheme:dark)').matches),level=night;
 try{const pref=sessionStorage.getItem('studio-light');if(pref)night=level=Number(pref==='night')}catch{}
 function draw(now){
  raf=0;
  if(!current)return;
  const t=T.MathUtils.clamp(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight),0,1);
  $('#hint').textContent=reduced.matches?'Use the arrows to visit another room':t>.94?'Scroll back up ↑':t<.08?'Scroll to look around ↓':'';
  const a=reduced.matches?0:Math.sin(t*Math.PI*2),zoom=reduced.matches?0:Math.sin(t*Math.PI);
  current.compose(camera,a,zoom,zoom);
  $('#light').textContent=night?'☾':'☼';
  level=reduced.matches||!start?night:T.MathUtils.lerp(from,night,T.MathUtils.smoothstep(now-start,0,420));
  current.light(level);renderer.render(current.room,camera);
  if(level!==night)request()
 }
 function request(){if(!raf)raf=requestAnimationFrame(draw)}
 function resize(){
  camera.aspect=innerWidth/innerHeight;camera.fov=camera.aspect<1?62:49;camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(2,devicePixelRatio,Math.sqrt(940000/(innerWidth*innerHeight))));
  renderer.setSize(innerWidth,innerHeight,false);request()
 }
 let balcony=balconies.includes(roomNames[index])?roomNames[index]:balconies[0];
 async function visit(delta,inside=false){
  if(delta){
   const family=familyOf(roomNames[index]);
   if(inside){
    balcony=balconies[(balconies.indexOf(balcony)+delta+balconies.length)%balconies.length];
    index=roomNames.indexOf(balcony)
   }else{
    const next=worlds[(worlds.indexOf(family)+delta+worlds.length)%worlds.length];
    index=roomNames.indexOf(next===tiles?balcony:next)
   }
  }
  const key=roomNames[index],f=selected?.room===key?selected:frames.find(f=>f.room===key);
  clearTimeout(timer);
  pending?.dispose();pending=null;
  // Coalesce key repeats. Only build the room the visitor settles on.
  if(delta){timer=setTimeout(()=>visit(0),95);return}
  if(index===shown){$('#status').textContent='';return}
  const next=pending=makeInterior(key,'exhibit');
  $('#status').textContent=current?'':'Opening the workshop…';
  const ok=await next.ready;
  if(next!==pending)return;
  pending=null;
  if(!ok){next.dispose();$('#status').textContent='Room unavailable. Try another room.';return}
  current?.dispose();renderer.renderLists.dispose();current=next;shown=index;
  renderer.shadowMap.needsUpdate=true;request();
  $('#status').textContent='';
  $('h1').textContent=frameWorlds[f.family][0];
  $('#count').textContent=(worlds.indexOf(f.family)+1)+' / '+worlds.length;
  $('#rooms').hidden=f.family!==tiles;
  $('#roomName').textContent=titles[index]+' · '+(balconies.indexOf(key)+1)+' / '+balconies.length;
  if(!origin)$('header a').href='journeys.html#'+key;
  $('#make').href='./?'+new URLSearchParams({collection:f.family,frame:f.key,lesson:'start'});
  if(origin&&f===selected)$('#make').href+='&tour=1';
  history.replaceState(null,'','#'+key)
 }
 $('#earlier').onclick=()=>visit(-1,true);$('#later').onclick=()=>visit(1,true);
 $('#prev').onclick=()=>visit(-1);$('#next').onclick=()=>visit(1);
 $('#light').onclick=()=>{
  start=performance.now();from=level;night=1-night;
  try{sessionStorage.setItem('studio-light',night?'night':'day')}catch{}
  request()
 };
 addEventListener('scroll',request,{passive:true});addEventListener('resize',resize);
 addEventListener('keydown',e=>{if(e.key==='ArrowRight')visit(1);if(e.key==='ArrowLeft')visit(-1)});
 reduced.addEventListener('change',request);
 renderer.domElement.addEventListener('webglcontextrestored',()=>{renderer.shadowMap.needsUpdate=true;resize()});
 resize();visit(0)
}
