import {gallery} from './cabin-gallery.mjs';
import {cabinLight} from './cabin-light.mjs';
// The live page only decodes the recorded turn. One position drives the camera,
// room dissolve, product angle and part separation in either direction.
const $=id=>document.getElementById(id);
const plate=$('orbit'),bench=$('bench'),egg=$('egg'),pieces=$('pieces'),canvas=egg.querySelector('canvas');
const ctx=canvas.getContext('2d'),piece=$('piece'),make=$('make');
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
let queued=false,running=false,last=0,position=0;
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
load.forget=url=>pictures.delete(url);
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
 if(!macro){
  reel('macro').then(im=>{if(im){macro=im;im.id='macro';egg.append(im);request()}});
  load('holiday.webp').then(im=>{if(im){photo=im;im.alt='';$('memory').replaceChildren(im);request()}})
 }
 const parts=Promise.all([40,41,42].map(reel)).then(images=>{
  if(images.every(Boolean)){
   layers.splice(0,3,...images);pieces.replaceChildren(...images.reverse());request()
  }
 });
 const queue=reduced.matches?[0]:[0,24,4,8,12,16,20,28,32,36];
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
history.scrollRestoration='manual';
let detail=false,rewind;
const root=document.documentElement;
function finishReturn(){
 rewind=null;root.classList.remove('returning');setMode(false);
 if(destination!=null){selectFrame(destination);destination=null}
}
function returnToGallery(){
 stop();
 const from=clamp(scrollY/Math.max(1,root.scrollHeight-innerHeight));
 if(!detail||reduced.matches||from<.005){finishReturn();return}
 rewind={from,at:performance.now(),duration:2500*Math.sqrt(from/.76)};
 root.classList.add('returning');request()
}
function setMode(next){
 stop();detail=next;collection.mode(detail);
 $('inspect').inert=detail;
 (next?$('back'):$('inspect')).focus({preventScroll:true})
}
function enter(){
 if(detail)return;
 history.pushState({inspect:true},'',location.pathname+location.search+location.hash);
 setMode(true)
}
function leave(){
 if(rewind)finishReturn();
 else if(detail)history.back()
}
$('back').onclick=leave;
addEventListener('keydown',e=>{if(e.key==='Escape'&&!guide.open)leave()});
addEventListener('popstate',()=>{
 if(guide.open)guide.close();
 if(!history.state?.inspect){returnToGallery();return}
 if(rewind)finishReturn();
 setMode(true);
 if(reduced.matches)return;
 start()
});
function selectFrame(index){
 collection.select(index);
 $('inspect').click()
}
$('inspect').onclick=()=>{
 enter();
 if(!reduced.matches)start()
};
function stop(){
 running=false;
 piece.setAttribute('aria-label','Continue frame inspection');
 root.removeAttribute('data-moving')
}
// Keep the original camera approach, then continue gently through the parts.
// Invert the same curve when a tap resumes manual scrolling.
function progressAt(ms){
 return ms<2500?.76*smooth(ms,0,2500):.76+.24*smooth(ms,2500,5700)
}
function start(){
 const at=clamp(scrollY/Math.max(1,root.scrollHeight-innerHeight));
 let low=0,high=5700;
 for(let i=0;i<18;i++){
  const mid=(low+high)/2;
  if(progressAt(mid)<at)low=mid;else high=mid
 }
 position=low;running=true;last=performance.now();
 root.setAttribute('data-moving','');
 piece.setAttribute('aria-label','Hold frame here');request()
}
let held=false;
piece.onpointerdown=()=>{held=running;stop()};
piece.onclick=e=>{
 if(!detail||reduced.matches||rewind)return;
 if(running)stop();
 else if(!held||!e.detail)start();
 held=false
};
for(const type of ['pointerdown','touchstart','wheel','keydown']){
 addEventListener(type,e=>{
  if(rewind&&(type==='wheel'||type==='touchstart'&&!e.target.closest('button,a')||(type==='keydown'&&['ArrowDown','ArrowUp','PageDown','PageUp'].includes(e.key))))finishReturn();
  if(type==='keydown'&&e.target===piece&&['Enter',' '].includes(e.key))return;
  stop()},{passive:true})
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
function draw(now){
 queued=false;
 const night=lighting(now);
 const w=innerWidth,h=innerHeight,wide=w>=h,limit=Math.max(1,document.documentElement.scrollHeight-h);
 if(rewind){
  const u=clamp((now-rewind.at)/rewind.duration);
  scrollTo(0,limit*rewind.from*(1-smooth(u,0,1)));
  if(u>=1)finishReturn();else request()
 }
 if(running){
  const p=progressAt(position);
  const soon=Math.min(39,Math.ceil(pose(p+.012)));
  if(prepared||(strips.has(soon-soon%4)&&(p<.28||macro&&photo)&&(p<.52||bench.childElementCount)&&(p<.68||layers.length))){
   position+=Math.max(0,Math.min(50,now-last));
   const progress=progressAt(position);
   scrollTo(0,limit*progress);
   if(progress>=1)stop()
  }
  last=now;if(running)request()
 }
 const t=!detail?0:reduced.matches?1:clamp(scrollY/limit);
 $('inspect').style.transform='translateY('+(h*.4*smooth(t,0,.12))+'px)';
 root.toggleAttribute('data-bench',t>=.735&&t<.94);
 const {index,offset,exit}=collection.update(now,t);
 const side=clamp(Math.abs(offset));
 const arrive=smooth(t,0,.268),center=smooth(t,.275,.458);
 const room=smooth(t,.51,.74),split=smooth(t,.795,.97);
 const into=smooth(t,.288,.465),out=smooth(t,.54,.735);
 const push=into-out;
 const inset=wide?Math.min(.74,.5+.39*h/w):.618;
 const focusX=w*(.5+(inset-.5)*arrive*(1-center));
 const focusY=h*((.484+(wide?-.04:-.004)*arrive)*(1-center)+.512*center+.032*out-.016*split);
 const startHeight=Math.min(h*.435,w*.67)*(1-arrive)+(wide?Math.min(h*.448,w*.29):Math.min(h*.241,w*.48))*arrive;
 const heroHeight=Math.min(h*.57,w*.88);
 const openHeight=Math.min(h*.4,w*.417);
 const closeHeight=Math.min(h*1.55,w*2.28);
 const fullWidth=Math.max(1.18*w,.96*h);
 const peak=fullWidth/.3008;
 const approach=smooth(t,.285,.477),retreat=smooth(t,.519,.749);
 const optical=startHeight*Math.pow(peak/startHeight,approach)*Math.pow(heroHeight/peak,retreat);
 const height=Math.min(closeHeight,optical+(openHeight-heroHeight)*split)*(1-.41*side);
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
 memory.style.opacity=photo&&macro&&index===7?mix:0;
 memory.style.visibility=mix>0?'visible':'hidden';
 memory.style.filter='brightness('+(1-.22*night*(1-reveal))+')';
 const landing=$('landing');
 landing.style.cssText='left:'+focusX+'px;top:'+(focusY+height*.438)+'px;width:'+height*.74+'px;height:'+height*.092+'px;opacity:'+(smooth(t,.615,.73)*(1-split));
 bench.style.transform='scale('+(1.22-.22*room)+')';
 const onEgg=side<1||Math.abs(offset)<1.85&&exit<1&&!reduced.matches;
 const zoom=approach-retreat;
 collection.paint({w,h,t,arrive,exit,light:night,zoom,split,heroX:focusX,heroY:focusY});
 const angle=pose(t);
 const ready=onEgg&&record(angle);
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
 const sway=offset*w*(.51+exit*.74);
 egg.style.transform='translate3d('+(focusX-width/2+sway)+'px,'+(focusY-height/2+h*(side*.064+exit*side*.38)-h*.035*Math.sin(Math.PI*arrive))+'px,0) rotate('+(-offset*13+4*Math.sin(Math.PI*arrive))+'deg)';
 egg.style.visibility=onEgg&&(ready||exploded||egg.dataset.backup)?'visible':'hidden';
 egg.style.filter=detailed?'none':'brightness('+(.99-.21*night-.29*side)+') drop-shadow(0 9px 12px #16070155)';
 if(macro)macro.style.filter=detailed?'brightness('+(1-.22*night*(1-reveal))+')':'none';
 $('caption').style.transform='translateY('+(-.41*h*(1-smooth(t,.77,.925)))+'px)';
 const labels=$('labels');
 labels.style.transform='translateY('+(.45*h*(1-smooth(t,.85,.975)))+'px)';
 labels.hidden=index===7&&layers.length!==3;
 const span=index===7?height:Math.min(w*.336,h*.408);
 labels.style.top=(focusY+span*.5+Math.min(18,h*.026))+'px';
 Array.from(labels.children).forEach((label,i)=>label.style.left=(focusX+(i-1)*(index===7?gap:Math.min(w*.321,span*.99)*split))+'px');
 make.hidden=t<.94;piece.hidden=!detail||!!rewind||t>=.999;

}
addEventListener('scroll',request,{passive:true});
addEventListener('resize',request);
reduced.onchange=()=>{stop();if(!reduced.matches&&strips.size<10){prepared=false;prepare()}request()};
const collection=gallery(load,request,stop,reduced);
const lighting=cabinLight(load,request,reduced);
// Carry the assembled front across the document boundary. Its physical scale
// comes from the same 46 × 62 mm photo rectangle as the workshop camera.
make.addEventListener('click',()=>{
 const i=collection.frames.findIndex(f=>f.title===$('modelName').textContent);
 const frame=collection.frames[i],sheet=document.createElement('canvas');
 sheet.width=sheet.height=720;
 const ctx=sheet.getContext('2d'),[x,y,w,h]=frame.photo;
 const photo=pictures.get(w>h?'reel/collection/coast.webp':'holiday.webp');
 const art=pictures.get(i===7?'reel/24.webp':'reel/collection/'+i+'.webp');
 if(!art||!photo)return;
 Promise.all([art,photo]).then(([img,print])=>{
  if(!img||!print)return;
  if(i===7)ctx.drawImage(img,0,0,450,560,71,0,578,720);
  else{
   ctx.drawImage(print,720*(.5+x-w/2),720*(.5+y-h/2),w*720,h*720);
   ctx.drawImage(img,0,0,720,720,0,0,720,720)
  }
  try{
   sessionStorage.setItem('cabin-front',JSON.stringify({key:frame.key,at:Date.now(),mm:46/Math.min(w,h),height:frame.size[1],image:sheet.toDataURL('image/webp',.9)}))
  }catch{}
 })
});

// The same contact sheet is available at any point in the inspection.
const guide=$('guide');
let destination;
$('manual').onclick=()=>{
 if(rewind)finishReturn();
 stop();
 if(!$('proofs').childElementCount)collection.frames.forEach((frame,i)=>{
  const btn=document.createElement('button'),sheet=document.createElement('canvas');
  btn.title=frame.title;btn.setAttribute('aria-label',frame.title);
  btn.onclick=()=>{
   guide.close();
   if(detail){destination=i;leave()}else selectFrame(i)
  };
  sheet.width=sheet.height=180;btn.append(sheet);$('proofs').append(btn);
  const ctx=sheet.getContext('2d');
  const [x,y,w,h]=frame.photo;
  const picture=i===7?'reel/24.webp':'reel/collection/'+i+'.webp';
  // Thumbnails do not pin fifteen decoded pose strips in the gallery cache.
  const img=new Image();img.src=picture;
  Promise.all([img.decode(),load(w>h?'reel/collection/coast.webp':'holiday.webp')]).then(([,photo])=>{
   if(i===7)ctx.drawImage(img,0,0,450,560,18,0,144,180);
   else{
    if(photo)ctx.drawImage(photo,180*(.5+x-w/2),180*(.5+y-h/2),w*180,h*180);
    ctx.drawImage(img,0,0,720,720,0,0,180,180)
   }
  }).catch(()=>{sheet.replaceWith(String(i+1))})
 });
 Array.from($('proofs').children).forEach(b=>b.setAttribute('aria-current',String(b.title===$('modelName').textContent)));
 guide.showModal();guide.scrollTop=0
};
$('closeGuide').onclick=()=>guide.close();
guide.onclick=e=>{if(e.target===guide)guide.close()};
if(history.state?.inspect){setMode(true);scrollTo(0,.76*(document.documentElement.scrollHeight-innerHeight))}
prepare();request()
