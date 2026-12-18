// The live page only decodes the recorded turn. One position drives the camera,
// room dissolve, product angle and part separation in either direction.
const $=id=>document.getElementById(id);
const plate=$('orbit'),bench=$('bench'),egg=$('egg'),pieces=$('pieces'),canvas=egg.querySelector('canvas');
const ctx=canvas.getContext('2d'),light=$('light'),play=$('play'),make=$('make');
const reduced=matchMedia('(prefers-reduced-motion:reduce)'),dark=matchMedia('(prefers-color-scheme:dark)');
let night=dark.matches,manual=false,lights=0,source='',queued=false,running=false,last=0,position=0;
const clamp=x=>Math.max(0,Math.min(1,x));
function smooth(x,a,b){const u=clamp((x-a)/(b-a));return u*u*(3-2*u)}
const pictures=new Map();
function load(url){
 if(!pictures.has(url)){
  const im=new Image();im.src=url;
  pictures.set(url,im.decode().then(()=>im).catch(()=>{pictures.delete(url);return null}))
 }
 return pictures.get(url)
}
function relight(){
 const key=(innerWidth>=innerHeight?'orbit':'tall')+'-'+(night?'night':'day');
 if(source===key)return;
 source=key;
 const ticket=++lights;
 light.textContent=night?'☾':'☼';
 light.setAttribute('aria-label',night?'Switch to daylight':'Switch to night');
 const sky='hours/'+key+'.webp';
 const desk='hours/bench-'+(night?'night':'day')+'.webp';
 for(const [box,url] of [[plate,sky],[bench,desk]]){
  load(url).then(im=>{
   if(!im||ticket!==lights)return;
   const old=box.lastElementChild;
   if(old===im)return;
   im.alt=box===plate?'Earth through the orbital café window':'The workbench';
   box.append(im);
   if(old&&!reduced.matches&&old.tagName!=='PICTURE'&&old.src!==im.src){
    const fade=im.animate([{opacity:0},{opacity:1}],{duration:540,easing:'ease-in-out'});
    fade.onfinish=()=>{if(old!==box.lastElementChild)old.remove()}
   }else old?.remove();
   request()
  })
 }
}
light.onclick=()=>{manual=true;night=!night;relight()};
dark.onchange=()=>{if(!manual){night=dark.matches;relight()}};
const strips=new Map(),layers=[];
let shown=-1;
function record(i){
 const index=i-i%4;
 if(!strips.has(index)){
  const near=[...strips.keys()].sort((a,b)=>Math.abs(a-i)-Math.abs(b-i))[0];
  if(near===undefined)return false;
  i=near+Math.round(clamp((i-near)/3)*3)
 }
 if(i!==shown){
  ctx.clearRect(0,0,450,560);
  ctx.drawImage(strips.get(i-i%4),i%4*450,0,450,560,0,0,450,560);
  shown=i
 }
 return true
}
let prepared=false;
const reel=async i=>{
 const url='reel/'+i+'.webp';
 return await load(url)||await load(url)
};
async function prepare(){
 const parts=Promise.all([40,41,42].map(reel)).then(images=>{
  if(images.every(Boolean)){
   layers.splice(0,3,...images);pieces.replaceChildren(...images.reverse());request()
  }
 });
 const queue=reduced.matches?[]:[0,24,4,8,12,16,20,28,32,36];
 async function next(){
  while(queue.length){
   const i=queue.shift(),img=await reel(i);
   if(img){strips.set(i,img);request()}
  }
 }
 await Promise.all([next(),next(),parts]);prepared=true;
 if(!strips.size&&!layers.length){
  const backup=await load('hours/parts.webp');
  if(backup){
   egg.replaceChildren(backup);egg.dataset.backup='true';
   backup.style.cssText='object-fit:contain;transform:scale(2.3)';
   request()
  }
 }
}
function request(){if(!queued){queued=true;requestAnimationFrame(draw)}}
function stop(){
 running=false;play.textContent='Play';play.setAttribute('aria-label','Play the full journey or scroll to explore');play.setAttribute('aria-pressed','false')
}
play.onclick=()=>{
 if(running){stop();return}
 if(reduced.matches)return;
 running=true;position=scrollY;last=performance.now();play.textContent='Pause';play.setAttribute('aria-label','Pause');
 play.setAttribute('aria-pressed','true');request()
};
for(const type of ['pointerdown','touchstart','wheel','keydown']){
 addEventListener(type,e=>{if(e.target!==play||type==='wheel'||(type==='keydown'&&!['Enter',' '].includes(e.key)))stop()},{passive:true})
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
function draw(now){
 queued=false;
 const w=innerWidth,h=innerHeight,wide=w>=h,limit=Math.max(1,document.documentElement.scrollHeight-h);
 if(running){
  const p=position/limit;
  const soon=Math.min(39,Math.ceil(24*smooth(p+.012,0,.29)+15*smooth(p+.012,.32,.68)));
  if(prepared||(strips.has(soon-soon%4)&&(p<.52||bench.childElementCount)&&(p<.68||layers.length))){
   position+=Math.min(50,now-last)*limit/12800;
   scrollTo(0,position);
   if(position>=limit)stop()
  }
  last=now;if(running)request()
 }
 const t=reduced.matches?1:clamp(scrollY/limit);
 const arrive=smooth(t,0,.29),zoom=smooth(t,.32,.68),room=smooth(t,.43,.68),split=smooth(t,.74,.955);
 const inset=wide?Math.min(.74,.5+.39*h/w):.618;
 const focusX=w*(inset+(.5-inset)*zoom);
 const focusY=h*((wide?.444:.48)*(1-zoom)+.544*zoom-.016*split);
 const startHeight=wide?Math.min(h*.448,w*.29):Math.min(h*.241,w*.48);
 const heroHeight=Math.min(h*.57,w*.88);
 const openHeight=Math.min(h*.4,w*.417);
 const height=(startHeight+(heroHeight-startHeight)*zoom+(openHeight-heroHeight)*split)*(.73+.27*arrive);
 const width=height*450/560;
 plate.style.transform='scale('+(1+.055*arrive+.24*zoom)+')';
 // Cut on the same product pose at full iris coverage. The two rooms
 // never double-expose, even when scrolling backwards across the cut.
 const iris=smooth(t,.48,.55)*(1-smooth(t,.55,.62));
 $('iris').style.opacity=iris;
 bench.style.opacity=Number(t>=.55&&bench.childElementCount>0);
 plate.style.opacity=Number(t<.55||!bench.childElementCount);
 const landing=$('landing');
 landing.style.cssText='left:'+focusX+'px;top:'+(focusY+height*.438)+'px;width:'+height*.74+'px;height:'+height*.092+'px;opacity:'+(smooth(t,.57,.71)*(1-split));

 bench.style.transform='scale('+(1.09-.09*room)+')';
 const angle=Math.round(24*arrive+15*zoom);
 const ready=record(angle);
 const exploded=split>0&&layers.length===3;
 canvas.hidden=exploded;
 pieces.style.display=exploded?'block':'none';
 const gap=Math.min(w*.318,height*.91);
 if(exploded){
  layers.forEach((im,i)=>im.style.transform='translateX('+((i-1)*gap*split)+'px)')
 }
 egg.style.width=width+'px';egg.style.height=height+'px';
 egg.style.transform='translate3d('+(focusX-width/2-w*.36*(1-arrive))+'px,'+(focusY-height/2+h*.148*(1-arrive))+'px,0) rotate('+(-22*(1-arrive)+5*(arrive-zoom))+'deg)';
 egg.style.opacity=ready||exploded||egg.dataset.backup?smooth(t,.005,.105):0;
 egg.style.filter='brightness('+(night?.78:.99)+') drop-shadow(0 9px 12px #16070155)';
 $('caption').style.opacity=smooth(t,.73,.91);
 const labels=$('labels');
 labels.style.opacity=layers.length===3?smooth(t,.86,.98):0;
 labels.style.top=(focusY+height*.5+Math.min(18,h*.026))+'px';
 Array.from(labels.children).forEach((label,i)=>label.style.left=(focusX+(i-1)*gap)+'px');
 make.hidden=t<.94;play.hidden=!make.hidden;
 if(!make.hidden&&running&&t>=.999)stop();
}
addEventListener('scroll',request,{passive:true});
addEventListener('resize',()=>{relight();request()});
reduced.onchange=()=>{stop();if(!reduced.matches&&strips.size===0){prepared=false;prepare()}request()};
relight();prepare();request()
