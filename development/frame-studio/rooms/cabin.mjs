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
let shown=-1,macro,photo;
function record(angle){
 const i=Math.floor(angle),j=Math.min(39,i+1);
 const a=strips.get(i-i%4),b=strips.get(j-j%4);
 if(!a||!b){
  if(shown!==-1)return true;
  if(!strips.size)return false;
  const first=strips.keys().next().value;
  return record(first)
 }
 if(angle===shown)return true;
 const mix=angle-i;
 ctx.clearRect(0,0,450,560);
 // Premultiplied interpolation keeps the edge opaque between recorded poses.
 ctx.globalAlpha=1-mix;
 ctx.drawImage(a,i%4*450,0,450,560,0,0,450,560);
 if(mix){
  ctx.globalCompositeOperation='lighter';ctx.globalAlpha=mix;
  ctx.drawImage(b,j%4*450,0,450,560,0,0,450,560);
  ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1
 }
 shown=angle;
 return true
}
function pose(t){
 return 24*smooth(t,0,.268)+15*smooth(t,.635,.79)
}
let prepared=false;
const reel=async i=>{
 const url='reel/'+i+'.webp';
 return await load(url)||await load(url)
};
async function prepare(){
 if(!reduced.matches&&!macro){
  reel('macro').then(im=>{if(im){macro=im;im.id='macro';egg.append(im);request()}});
  load('holiday.webp').then(im=>{if(im){photo=im;im.alt='';$('memory').replaceChildren(im);request()}})
 }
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
  const soon=Math.min(39,Math.ceil(pose(p+.012)));
  if(prepared||(strips.has(soon-soon%4)&&(p<.28||macro&&photo)&&(p<.52||bench.childElementCount)&&(p<.68||layers.length))){
   position+=Math.min(50,now-last)*limit/13800;
   scrollTo(0,position);
   if(position>=limit)stop()
  }
  last=now;if(running)request()
 }
 const t=reduced.matches?1:clamp(scrollY/limit);
 const arrive=smooth(t,0,.268),center=smooth(t,.275,.458);
 const room=smooth(t,.51,.74),split=smooth(t,.795,.97);
 const into=smooth(t,.288,.465),out=smooth(t,.54,.735);
 const push=into-out;
 const inset=wide?Math.min(.74,.5+.39*h/w):.618;
 const focusX=w*(inset+(.5-inset)*center);
 const focusY=h*((wide?.444:.48)*(1-center)+.512*center+.032*out-.016*split);
 const startHeight=wide?Math.min(h*.448,w*.29):Math.min(h*.241,w*.48);
 const heroHeight=Math.min(h*.57,w*.88);
 const openHeight=Math.min(h*.4,w*.417);
 const closeHeight=Math.min(h*1.55,w*2.28);
 const fullWidth=Math.max(1.12*w,.558*h);
 const peak=fullWidth/.3008;
 const approach=smooth(t,.285,.477),retreat=smooth(t,.519,.749);
 const optical=startHeight*Math.pow(peak/startHeight,approach)*Math.pow(heroHeight/peak,retreat);
 const height=Math.min(closeHeight,optical+(openHeight-heroHeight)*split)*(.73+.27*arrive);
 const width=height*450/560;
 plate.style.transform='scale('+(1+.055*arrive+.34*into)+')';
 // The photo grows out of the aperture, hiding the set change behind
 // the same opaque print. It retraces the identical path when reversed.
 const reveal=smooth(t,.366,.475)-smooth(t,.53,.635);
 const memory=$('memory'),deskReady=bench.childElementCount>0;
 const after=t>=.5&&deskReady;
 bench.style.opacity=Number(after);
 plate.style.opacity=Number(!after);
 // Project the capture and print through the same scale throughout
 // the move. The display layer stays at source resolution even at full zoom.
 const enlargement=macro&&photo?Math.max(1,optical/closeHeight):1;
 const photoWidth=height*.3008*enlargement;
 const photoHeight=photoWidth*62/46;
 const photoY=focusY-height*.0119*enlargement;
 const detailed=macro&&photo&&push>=.32;
 const mix=smooth(push,.05,.3);
 memory.style.width='480px';memory.style.height='640px';
 memory.style.transform='translate3d('+ (focusX-240)+'px,'+(photoY-320)+'px,0) scale('+(photoWidth/480)+','+(photoHeight/640)+')';
 memory.style.opacity=photo&&macro?mix:0;
 memory.style.visibility=mix>0?'visible':'hidden';
 memory.style.filter='brightness('+(night?.78+.22*reveal:1)+')';
 const landing=$('landing');
 landing.style.cssText='left:'+focusX+'px;top:'+(focusY+height*.438)+'px;width:'+height*.74+'px;height:'+height*.092+'px;opacity:'+(smooth(t,.615,.73)*(1-split));
 bench.style.transform='scale('+(1.22-.22*room)+')';
 const angle=pose(t);
 const ready=record(angle);
 if(macro&&photo){
  macro.style.opacity=smooth(push,.06,.32);
  macro.style.transform='scale('+(height*enlargement/1120)+')'
 }
 const exploded=split>0&&layers.length===3;
 canvas.hidden=exploded||!!detailed;
 pieces.style.display=exploded?'block':'none';
 const gap=Math.min(w*.318,height*.91);
 if(exploded){
  layers.forEach((im,i)=>im.style.transform='translateX('+((i-1)*gap*split)+'px)')
 }
 egg.style.width=width+'px';egg.style.height=height+'px';
 egg.style.transform='translate3d('+(focusX-width/2-w*.425*(1-arrive))+'px,'+(focusY-height/2+h*.13*(1-arrive)-h*.064*Math.sin(Math.PI*arrive))+'px,0) rotate('+(-22*(1-arrive)+4*(arrive-center))+'deg)';
 egg.style.opacity=ready||exploded||egg.dataset.backup?smooth(t,.005,.105):0;
 egg.style.filter=detailed?'none':'brightness('+(night?.78:.99)+') drop-shadow(0 9px 12px #16070155)';
 if(macro)macro.style.filter=detailed?'brightness('+(night?.78+.22*reveal:1)+')':'none';
 $('caption').style.opacity=smooth(t,.77,.92);
 const labels=$('labels');
 labels.style.opacity=layers.length===3?smooth(t,.88,.98):0;
 labels.style.top=(focusY+height*.5+Math.min(18,h*.026))+'px';
 Array.from(labels.children).forEach((label,i)=>label.style.left=(focusX+(i-1)*gap)+'px');
 make.hidden=t<.94;play.hidden=!make.hidden;
 if(!make.hidden&&running&&t>=.999)stop();
}
addEventListener('scroll',request,{passive:true});
addEventListener('resize',()=>{relight();request()});
reduced.onchange=()=>{stop();if(!reduced.matches&&strips.size===0){prepared=false;prepare()}request()};
relight();prepare();request()
