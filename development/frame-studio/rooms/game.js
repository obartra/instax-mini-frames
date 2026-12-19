const game=$('studio'),stage=$('field'),remembered={},pad=n=>String(n).padStart(2,'0');
const originalSet=url().searchParams.has('original');
const film=$('film'),sky=$('sky'),pic=$('showpiece'),host=$('livePiece');

const reel=$('reel'),tracks=$('worlds'),browse=$('browseSets');
let menuOpen=false,panIndex=0,resumeScene=false,cover,departing=false;
const portraitWorlds=matchMedia('(max-aspect-ratio:1149/1000)');
const ease='cubic-bezier(.22,.72,.16,1)';
const destinations=$('destinations');
sets.forEach(([f,name,short],i)=>{
 const b=document.createElement('button');
 b.type='button';b.textContent=short;
 b.setAttribute('aria-label',name===short?name:short+' · '+name);
 b.style.setProperty('--scene','var(--world'+i+')');
 b.onclick=()=>{
  if(f===family)return;
  clearCover();route(f,null,'replace')
 };
 destinations.append(b)
});
// Animate the artwork, leaving the pointer targets and scroll geometry fixed.
function bindStrip(strip){
 let raf=0,x,y,active=[];
 function clear(){
  cancelAnimationFrame(raf);raf=0;
  for(const b of active)b.style.removeProperty('--float');
  active=[]
 }
 function draw(){
  raf=0;
  if(!animated()){clear();return}
  const world=strip===destinations;
  const next=[];
  for(const b of strip.children){
   const rect=b.getBoundingClientRect();
   if(!rect.width)continue;
   const d=(x-rect.left)/rect.width-.5;
   const k=Math.max(0,1-Math.abs(d)/1.52);
   if(!k)continue;
   const falloff=k*k*(3-2*k);
   const tilt=Math.max(-1,Math.min(1,(y-rect.top)/rect.height*2-1));
   const shift=-d*falloff*(world?10:8);
   const lift=falloff*(world?3:Math.min(5,rect.height*.08));
   const scale=1+falloff*(world?.11:.21);
   next.push([b,'perspective(320px) translate('+shift+'px,'+(-lift)+'px) rotateX('+(-tilt*falloff*9)+'deg) rotateY('+(d*falloff*20)+'deg) rotate('+(d*falloff*9)+'deg) scale('+scale+')'])
  }
  for(const b of active)if(!next.some(([item])=>item===b))b.style.removeProperty('--float');
  active=next.map(([b,motion])=>{b.style.setProperty('--float',motion);return b})
 }
 strip.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||!animated())return;
  x=e.clientX;y=e.clientY;if(!raf)raf=requestAnimationFrame(draw)
 });
 for(const event of ['pointerleave','pointercancel','scroll'])strip.addEventListener(event,clear);
 window.addEventListener('blur',clear);
 reduceMotion.addEventListener('change',clear)
}
bindStrip(destinations);bindStrip(reel);
function selectItem(strip,index){
 const b=strip.children[index];if(!b)return;
 const current=strip.querySelector('[aria-current="true"],[aria-current="page"]');
 if(current===b)return;
 const world=strip===destinations;
 const mark=strip.querySelector('.selection')||document.createElement('i');
 const before=mark.getBoundingClientRect();
 for(const a of mark.getAnimations())a.cancel();
 mark.className='selection';mark.setAttribute('aria-hidden','true');
 current?.setAttribute('aria-current','false');
 b.setAttribute('aria-current',world?'page':'true');b.append(mark);
 if(!animated()||!before.width)return;
 const after=mark.getBoundingClientRect();
 if(!after.width)return;
 const dx=before.left-after.left;
 mark.animate([{transform:'translateX('+dx+'px)'},{transform:'translateX('+(-Math.sign(dx)*2)+'px) scaleX(1.08)',offset:.74},{transform:'none'}],
  {duration:235,easing:'cubic-bezier(.2,.72,.24,1)'});
 if(!world)b.firstChild.animate([{scale:.92},{scale:1.08,offset:.54},{scale:1}],{duration:220,easing:ease})
}
function centerWorld(i,instant=false){
 panIndex=i;
 for(const [j,b] of [...tracks.children].entries())b.classList.toggle('wide',j===i);
 const b=tracks.children[i];
 if(portraitWorlds.matches&&b)tracks.scrollTo({left:b.offsetLeft+(b.offsetWidth-tracks.clientWidth)/2,behavior:instant||!animated()?'instant':'smooth'})
}
function panorama(){
 if(!tracks.childElementCount)sets.forEach(([f,name,short,id],i)=>{
  const b=document.createElement('button');
  b.dataset.f=f;b.setAttribute('aria-label',name);
  b.style.setProperty('--ink',chapters[i][2]);
  b.style.setProperty('--crop',['60%','8%','92%','4%','97%','8%'][i]);
  b.innerHTML='<span class="vista"></span><span class="number">'+pad(i+1)+'</span><img alt="" src="'+(i?'mark'+i:'title')+'.svg"><canvas aria-hidden="true"></canvas><span class="episode">'+chapters[i][1]+'</span><span class="enterWorld">↗</span>';
  tracks.append(b);
  b.onpointerenter=e=>{if(menuOpen&&e.pointerType==='mouse'&&!portraitWorlds.matches)centerWorld(i)};
  b.onfocus=()=>{if(menuOpen&&b.matches(':focus-visible'))centerWorld(i)};
  b.onclick=()=>{
   if(!menuOpen)return;
   const rect=b.getBoundingClientRect();
   tracks.style.transformOrigin=(rect.left+rect.width/2)+'px 50%';
   panIndex=i;closeMenu(true);
   if(cover===tracks)b.firstChild.animate([{scale:1},{scale:1.18}],{duration:260,easing:ease,fill:'forwards'});
   if(f!==family)route(f,null,'replace');else reveal()
  };
 });
 for(const [i,b] of [...tracks.children].entries()){
  const [f,,,id]=sets[i],r=all.filter(x=>x.family===f)[remembered[f]]||find(f+'-'+id);
  const c=b.querySelector('canvas');
  b.setAttribute('aria-current',i===level);
  b.firstChild.style.backgroundImage='url('+(i?'tall'+i:'breakfast')+'.webp)';
  tint(c,r,f===family||mode==='shelf'||trials[r.key]?palette(r):idmap(r),'small')
 }
}
let travelFrame,cutDirection=1;
const cuts=[];
function stopTrip(){
 cancelAnimationFrame(travelFrame);
 if(!cuts.length)return;
 for(const a of cuts.splice(0)){a.onfinish=null;a.cancel()}
 live?.travel?.(null);game.classList.remove('travelling')
}
function clearCover(){
 stopTrip();
 if(cover===tracks){tracks.hidden=true;tracks.inert=false;tracks.getAnimations({subtree:true}).forEach(a=>a.cancel())}
 else cover?.remove();
 cover=null;departing=false;game.classList.remove('crossing')
}
function cue(el,keys,duration,delay=0,reverse=false,easing=ease){
 const a=el.animate(keys,{duration,delay,direction:reverse?'reverse':'normal',fill:'both',easing});
 cuts.push(a);return a
}
function controls(opening){
 ['slate','transport','commands','playback','frameDock'].forEach((id,i)=>{
  cue($(id),[{opacity:0,translate:'0 '+(i===0?-14:24)+'px'},{opacity:1,translate:'0 0'}],
   opening?95:155,opening?6*(4-i):45+i*12,opening)
 })
}
function portal(opening,index){
 stopTrip();
 const arena=$('arena'),panel=tracks.children[index];
 const box=arena.getBoundingClientRect(),p=panel.getBoundingClientRect();
 const frame=panel.querySelector('canvas'),r=frame.getBoundingClientRect();
 const title=$('headline').firstElementChild,h=title.getBoundingClientRect(),m=panel.querySelector('img').getBoundingClientRect();
 const duration=opening?275:320;
 const timing=opening?ease:'cubic-bezier(.84,0,.78,.28)';
 const target={x:(r.left+r.width/2-box.left)/box.width,y:(r.top+r.height/2-box.top)/box.height,width:frame.offsetWidth/box.height};
 const left=Math.max(0,p.left-box.left),right=Math.max(0,box.right-p.right);
 game.classList.add('travelling');
 const clip='inset(0px '+right+'px 0px '+left+'px)';
 const main=cue(arena,[{clipPath:'inset(0px)',opacity:1},{clipPath:clip,opacity:1,offset:.91},{clipPath:clip,opacity:0}],duration,0,!opening,timing);
 if(h.width&&m.width){
  const dx=m.left-h.left+(m.width-h.width)/2,dy=m.top-h.top+(m.height-h.height)/2;
  cue(title,[{transform:'none'},{transform:'translate('+dx+'px,'+dy+'px) scale('+m.width/h.width+')'}],duration,0,!opening,timing)
 }
 if(!live){
  const from=pic.getBoundingClientRect();
  if(from.width){
   const dx=r.left+r.width/2-from.left-from.width/2,dy=r.top+r.height/2-from.top-from.height/2;
   cue(pic,[{translate:'0 0',scale:1},{translate:dx+'px '+dy+'px',scale:frame.offsetWidth/from.width}],duration,0,!opening,timing)
  }
 }
 controls(opening);
 function follow(){
  const amount=main.effect.getComputedTiming().progress;
  if(amount==null)return;
  live?.travel?.({...target,amount});
  travelFrame=requestAnimationFrame(follow)
 }
 follow();main.onfinish=opening?stopTrip:clearCover
}
function reveal(){
 if(!cover||departing)return;
 departing=true;
 if(!animated()){clearCover();return}
 if(cover===tracks){portal(false,panIndex);return}
 const sign=cutDirection;
 cue(cover,[{clipPath:'inset(0%)',transform:'none'},{clipPath:sign>0?'inset(0 0 100% 0)':'inset(100% 0 0 0)',transform:'translateY('+(-sign*12)+'%) scale(1.08)'}],245);
 const incoming=cue(stage,[{transform:'translateY('+sign*7+'%) scale(1.12)'},{transform:'none'}],300);
 controls(false);
 cue($('headline'),[{opacity:0,translate:'0 '+sign*36+'px'},{opacity:1,translate:'0 0'}],180,40);
 incoming.onfinish=clearCover
}
function guardCut(layer){
 cover=layer;game.classList.add('crossing');
 queueMicrotask(()=>{if(cover===layer)reveal()})
}
function freezeShot(){
 if(!animated()||!live?.still||cover)return;
 const layer=document.createElement('div');layer.className='lastShot';layer.setAttribute('aria-hidden','true');
 const bg=sky.cloneNode(false);bg.removeAttribute('id');
 const shade=document.createElement('div');shade.style.background=getComputedStyle($('arena'),':before').backgroundImage;
 // Avoid a synchronous WebGL readback when leaving a heavy room on mobile.
 let still;
 if(level!==0&&(slow||phone.matches)&&pic.dataset.done===hero.key){
  still=document.createElement('canvas');still.width=pic.width;still.height=pic.height;
  still.getContext('2d').drawImage(pic,0,0);
  const rect=$('prize').getBoundingClientRect(),arena=$('arena').getBoundingClientRect();
  Object.assign(still.style,{inset:'auto',left:rect.left-arena.left+'px',top:rect.top-arena.top+'px',width:rect.width+'px',height:rect.height+'px',filter:getComputedStyle(pic).filter})
 }else{
  still=live.still();if(!still)return;
  const css=getComputedStyle(host);still.style.maskImage=css.maskImage;still.style.maskComposite=css.maskComposite;still.style.filter=css.filter
 }
 layer.append(bg,shade,still);
 if(stage.classList.contains('cabin')){const scrim=document.createElement('div');scrim.style.background=getComputedStyle(stage,':after').backgroundImage;layer.append(scrim)}
 stage.after(layer);guardCut(layer)
}
function closeMenu(enter=false){
 if(!menuOpen)return;
 menuOpen=false;game.classList.remove('choosing');browse.setAttribute('aria-expanded','false');$('worldLabel').textContent='Worlds';
 $('arena').inert=false;
 if(tracks.contains(document.activeElement))browse.focus({preventScroll:true});
 if(!enter&&animated()&&cuts.length&&panIndex===level&&game.classList.contains('travelling')){
  tracks.inert=true;cover=tracks;departing=true;
  cuts[0].onfinish=clearCover;
  for(const a of cuts)a.reverse();
  if(resumeScene)play();
  return
 }
 stopTrip();
 if(animated()){
  if(!enter)centerWorld(level,true);
  tracks.inert=true;guardCut(tracks);
  if(!enter)reveal()
 }
 else tracks.hidden=true;
 if(resumeScene)play()
}
browse.onclick=()=>{
 queueEditor(null);endRack();
 if(menuOpen){closeMenu();return}
 clearCover();if(committing&&peeked)pick(rows.indexOf(peeked));
 quickStop();leaveReel();resumeScene=running;if(running)pauseFilm();menuOpen=true;
 game.classList.add('choosing');browse.setAttribute('aria-expanded','true');$('worldLabel').textContent='Back';
 $('arena').inert=true;tracks.style.background='';tracks.hidden=false;panorama();centerWorld(level,true);
 if(animated()&&hero&&!(level===0&&portraitWorlds.matches))portal(true,level);
 if(browse.matches(':focus-visible'))tracks.children[level].focus({preventScroll:true})
};
tracks.onscroll=()=>{
 if(!menuOpen||!portraitWorlds.matches)return;
 const mid=tracks.scrollLeft+tracks.clientWidth/2;
 for(const [i,b] of [...tracks.children].entries()){
  if(mid>=b.offsetLeft&&mid<b.offsetLeft+b.offsetWidth){
   panIndex=i;for(const item of tracks.children)item.classList.toggle('wide',item===b);break
  }
 }
};
portraitWorlds.onchange=()=>{if(menuOpen)centerWorld(panIndex,true)};
game.addEventListener('pointerdown',e=>{if(menuOpen&&!tracks.contains(e.target)&&!browse.contains(e.target))closeMenu()},true);
game.addEventListener('focusin',e=>{if(menuOpen&&!tracks.contains(e.target)&&!browse.contains(e.target))closeMenu()});
let pendingPeek,peekTimer,peekId=0,peeked=null,committing=false,hoverButton=null;
function markPeek(r){
 peeked=r;
 for(const [i,b] of [...reel.children].entries())b.classList.toggle('previewing',!!r&&rows[i]===r)
}
function resetPeek(){
 clearTimeout(peekTimer);pendingPeek=null;peekId++;markPeek(null);committing=false
}
function leaveReel(){
 clearTimeout(peekTimer);
 if(committing||!peeked)return;
 const dir=rows.indexOf(peeked)>rows.indexOf(hero)?-1:1;
 resetPeek();caption(hero);
 if(live?.swap)live.swap(null,dir,animated(),false,()=>{});
 else tint(pic,hero,palette(hero),0)
}
function preview(i,commit=false,dir=0){
 const r=rows[i];if(!r||!playing||menuOpen)return;
 if(editTarget&&!commit)return;
 if(commit&&editTarget&&r!==editTarget)queueEditor(null);
 // A click during hover upgrades the same job, including its in-flight decode.
 if(commit&&live?.swap&&pendingPeek?.r===r){
  const job=pendingPeek;job.commit=committing=true;remembered[family]=i;highlight(i);
  if(!job.started){clearTimeout(peekTimer);job.start()}
  return
 }
 if(r===hero&&!committing){leaveReel();return}
 if(committing&&!commit)return;
 if(!commit&&peeked===r)return;
 clearTimeout(peekTimer);
 if(!live&&commit){pick(i,dir);return}
 const request=++peekId;
 const direction=dir||Math.sign(i-rows.indexOf(hero))||1;
 const job=pendingPeek={r,commit,started:false,start};
 committing=commit;markPeek(r);
 async function enter(){
  if(request!==peekId)return;
  const ctl=live;
  if(!ctl?.swap){
   if(!lite()&&!film.hidden)return;
   pendingPeek=null;caption(r);await tint(pic,r,palette(r),0);return
  }
  const m=palette(r),poster=reel.children[i].firstChild;
  const photo=await getPhoto(r);
  if(request!==peekId||live!==ctl)return;
  if(running){pauseFilm();progress=1;renderPose();label()}
  await ctl.swap({meta:assets[r.key],colors:hexes(m),photo:photo.c,poster,gilt:m['Antique gold']?.name==='Antique gold',
   file:(!rich()&&r.family==='rococo'?'small/':'')+r.key+'.glb'},
   direction,animated(),()=>job.commit,()=>{
    if(request!==peekId)return;
    pendingPeek=null;if(!job.commit)caption(r);
    if(job.commit){
     hero=r;remembered[family]=i;committing=false;markPeek(null);caption(r);
     tint(pic,r,m,0);openQueuedEditor()
    }
   })
 }
 function start(){job.started=true;enter().catch(()=>{if(request!==peekId)return;pendingPeek=null;if(job.commit){const edit=editTarget===r;pick(i,dir);if(edit)customize()}else leaveReel()})}
 if(commit){remembered[family]=i;highlight(i);start()}else peekTimer=setTimeout(start,42)
}
reel.onpointerleave=e=>{hoverButton=null;if(e.pointerType==='mouse')leaveReel()};
reel.onfocusout=e=>{if(!reel.contains(e.relatedTarget))leaveReel()};
reel.onpointermove=e=>{
 if(e.pointerType!=='mouse'||committing)return;
 const b=e.target.closest('button');
 if(b===hoverButton)return;
 hoverButton=b;
 if(b)preview([...reel.children].indexOf(b))
};
window.addEventListener('blur',leaveReel);
function drawReel(){
 reel.replaceChildren();
 reel.style.setProperty('--count',rows.length);
 rows.forEach((r,i)=>{
  const b=document.createElement('button'),c=document.createElement('canvas');
  b.setAttribute('aria-label',r.title);b.dataset.title=r.title;
  b.onclick=()=>{hoverButton=null;preview(i,true)};
  b.onfocus=()=>{if(b.matches(':focus-visible'))preview(i)};
  c.width=c.height=96;c.setAttribute('aria-hidden','true');b.append(c);reel.append(b);
 });
 // Let the main image start first. Bound palette solving on large shelves.
 const buttons=[...reel.children],items=rows;
 let index=0;
 function fill(){
  if(!playing||!buttons[0]?.isConnected||items!==rows)return;
  const start=performance.now();
  do{
   const r=items[index],c=buttons[index++].firstChild;
   tint(c,r,palette(r),'icon')
  }while(index<items.length&&performance.now()-start<5);
  if(index<items.length)requestAnimationFrame(fill)
 }
 requestAnimationFrame(fill)
}
function highlight(i){
 selectItem(reel,i);
 const b=reel.children[i];if(!b)return;
 reel.scrollTo({left:b.offsetLeft-(reel.clientWidth-b.offsetWidth)/2,behavior:cover||reduceMotion.matches?'instant':'smooth'})
}
const chapters=[
 ['SPACE<br>AGE','Zero-G Breakfast','#ff5725',3100],
 ['Rococo','The last waltz','#ffcf9a',3950],
 ['GRECO<br>ROMAN','The fall','#ffda94',2800],
 ['Balconies','Sea breeze','#ffcc55',3350],
 ['KUMIKO','Paper flight','#ffb975',4100],
 ['BRUTALIST','Controlled demolition','#ff6844',2450]
];
let firstScene=true;
let stalled=0,automatic=false;
let playing=true,hero,hold,level=0,renderId=0,live,touch,lockTap=0,clock,previousTime=0,progress=1,running=false;
let px=0,py=0,tx=0,ty=0,frameTime=0;
const animated=()=>!lite()&&!reduceMotion.matches;
function scene(i){
 const [title,subtitle,accent]=chapters[i];
 game.dataset.scene=i;
 game.classList.toggle('orbital',!originalSet);
 $('worldLabel').textContent=menuOpen?'Back':'Worlds';
game.style.setProperty('--accent',accent);
 $('slate').innerHTML='<span>'+pad(i+1)+'</span><i></i>'+subtitle;
 $('headline').setAttribute('aria-label',sets[i][1]);
 $('headline').innerHTML='<img alt="'+sets[i][1]+'" src="'+(i?'mark'+i:'title')+'.svg">';
 if(i&&!originalSet){
  stage.classList.remove('breakfast');
  sky.style.inset='-2.6%';
  sky.style.backgroundSize='cover';
  const wide=stage.clientWidth/stage.clientHeight>=1.15;
  sky.style.backgroundPosition=wide?(i===5?'88% 48%':'63% 48%'):'50% 50%';
  sky.style.backgroundImage='url('+(wide?'set':'tall')+i+'.webp)';
  if(i===4)sky.style.setProperty('--sun','url(hours/dawn-'+(wide?'wide':'tall')+'.svg)');
  return
 }
 const portrait=innerWidth/innerHeight<.82;
 const src=portrait?'cd52':['f47b','d12d','20e4'][i>>1];
 sky.style.backgroundImage=i===0&&!originalSet?'url('+window.orbitImage(innerWidth/innerHeight>=1.15)+')':'url(plates/'+src+'.webp)';
 const breakfast=i===0&&!originalSet;
 stage.classList.toggle('breakfast',breakfast);
 sky.style.inset=breakfast?'0':'';
 sky.style.maskImage='';
 if(breakfast){
 const aspect=stage.clientWidth/stage.clientHeight,wide=aspect>=1.15;
 const sx=wide?Math.min(1.19,Math.max(.88,2/aspect)):Math.min(1.045,Math.max(.66,.5/aspect));
 const sy=sx*aspect/(wide?2:.5);
 // Feather only the overhanging margins, as the plate shader does.
 const edge=(wide?.699:.514)-sx*(wide?.695:.52);
 if(sx<1)sky.style.maskImage='linear-gradient(90deg,transparent '+edge*100+'%,black '+(edge+.085)*100+'%,black '+(edge+sx-.085)*100+'%,transparent '+(edge+sx)*100+'%)';
 sky.style.backgroundSize=sx*100+'% '+sy*100+'%';
 sky.style.backgroundPosition=edge*stage.clientWidth+'px '+((wide?.453:.49)-sy*(wide?.45:.50))*stage.clientHeight+'px';
 return
 }
 sky.style.backgroundSize=portrait?'304% 202%':'102% 202%';
 sky.style.backgroundPosition=(portrait?[.6,50,99.4][i%3]:50)+'% '+((portrait?i>=3:i%2)?99.5:.5)+'%';
}
function label(){
 film.hidden=!animated()||!live;
 film.innerHTML='<svg viewBox="0 0 24 24">'+(running?'<path d="M8 5v14M16 5v14"/>':progress>=1?'<path d="M4 10a8.5 8.5 0 1 1 1 7 M4 4v6h6"/>':'<path d="M6 3 20 12 6 21Z"/>')+'</svg>';
 film.title=running?'Pause':progress>=1?'Replay':'Resume';
 film.setAttribute('aria-label',running?'Pause scene':progress>=1?'Replay scene':'Resume scene')
}
function release(keepEditor=false){
 loadingModel=false;queueEditor(null);
 if(!keepEditor)quickStop(false);
 resetPeek();hoverButton=null;
 film.hidden=true;
 clearTimeout(hold);cancelAnimationFrame(clock);renderId++;running=false;live=null;
 delete host.dataset.ready;stage.classList.remove('onSet','cabin');if(!focus.open)window.dropFrame?.();host.replaceChildren();pic.style.opacity=1;
 px=py=tx=ty=0;sky.style.transform='none'
}
function renderPose(){
 const t=stage.classList.contains('breakfast')?progress*progress*(3-2*progress):1-Math.pow(1-progress,1.65),f=1-t;
 if(!stage.classList.contains('breakfast'))sky.style.transform='translate3d('+(-px*13)+'px,'+(-py*9)+'px,0) scale('+(1+f*.065)+')';
 live?.(px,py,1,t);
 if(!live&&!stage.classList.contains('breakfast'))pic.style.transform='rotate('+(-7+px*5+f*8)+'deg) scale('+(1-.06*f)+')';
}
function tick(now){
 if(!playing||focus.open||drawer.open||document.hidden||!animated())return;
 if(running){
 if(previousTime){
  const elapsed=now-previousTime;
  progress=Math.min(1,progress+elapsed/chapters[level][3]);
  // Ignore isolated shader warm-up stalls. Explicit playback always wins.
  stalled=elapsed>110?stalled+1:0;
  if(automatic&&quality==='auto'&&stalled>=3){slow=true;progress=1}
 }
 previousTime=now;
 if(progress>=1){running=false;label()}
 }
 px+=(tx-px)*.15;py+=(ty-py)*.15;
 const activeMotion=running||Math.abs(px-tx)+Math.abs(py-ty)>.002;
 if(!activeMotion||now-frameTime>(slow?60:phone.matches?32:15)){renderPose();frameTime=now}
 if(activeMotion)clock=requestAnimationFrame(tick)
}
function play(auto=automatic){automatic=auto;stalled=0;cancelAnimationFrame(clock);previousTime=0;running=animated();label();if(running)clock=requestAnimationFrame(tick);else{progress=1;renderPose()}}
function pauseFilm(){running=false;label()}
film.onclick=()=>{if(running)pauseFilm();else{if(progress>=1)progress=0;play(false)}};
function rateLook(r,m){
 const front=Object.fromEntries(Object.entries(m).filter(([g])=>!g.startsWith('back:')));
 return judge(r,front,boundaries(r))
}
function caption(r,map=palette(r)){
 if(hero===r&&pic.dataset.returnKey!==r.key){
  pic.dataset.returnKey=r.key;
  try{sessionStorage.setItem('studio-return','?'+new URLSearchParams({collection:r.family,frame:r.key}))}catch{}
 }
 const idx=rows.indexOf(r);
 if(!level&&idx>=0){
  const link=$('orbitStack');
  link.href='cabin.html#'+r.key;
  link.querySelectorAll('canvas').forEach((c,k)=>{
   const frame=rows[(idx+[-1,1,0][k]+rows.length)%rows.length];
   tint(c,frame,palette(frame),'icon')
  })
 }
 $('champ').textContent=r.title;
 $('serial').textContent=pad(idx+1)+' / '+pad(rows.length);
 const colors=frontFirst(r).filter(g=>!g.startsWith('back:')).map(g=>map[g].hex);
 const score=$('score'),fit=mixing?rateLook(r,map):null;
 score.title=fit?fit[1]:'Try colors on this frame';
 score.disabled=mixing;
 score.innerHTML='<span>'+[...new Set(colors)].map(hex=>'<i style="background:'+hex+'"></i>').join('')+'</span>'+(mixing?grades[fit[0]]:'Colors')+'<svg viewBox="0 0 24 24"><path d="M3 8h18l-5-5M21 16H3l5 5"/></svg>';
 $('playEdit').innerHTML=score.firstChild.outerHTML+'Edit colors';
 $('prize').setAttribute('aria-label','Customize '+r.title);
}
// Fit the decoded poster to the first camera pose, including the transparent
// margin in each individual PNG.
function fitBreakfastPoster(){
 if(!stage.classList.contains('breakfast')||!pic.dataset.done||live)return;
 const width=stage.clientWidth,height=stage.clientHeight,aspect=width/height;
 const wide=aspect>=1.15;
 const extent=wide?Math.min(1.19,Math.max(.88,2/aspect)):Math.min(1.045,Math.max(.66,.5/aspect));
 const vertical=extent*aspect/(wide?2:.5);
 const x=wide?.699:.514,y=wide?.453:.49;
 const scale=wide?Math.min(.536,vertical*.55):Math.min(.303,aspect*.65,vertical*.42);
 const p=$('prize'),size=pic.width;
 if(!p.clientWidth||!size)return;
 const pixels=pic.getContext('2d').getImageData(0,0,size,size).data;
 let l=size,t=size,r=0,b=0;
 for(let i=3;i<pixels.length;i+=4){
  if(pixels[i]<128)continue;
  const a=(i>>2)%size,c=Math.floor((i>>2)/size);
  l=Math.min(l,a);r=Math.max(r,a);t=Math.min(t,c);b=Math.max(b,c)
 }
 if(r<=l||b<=t)return;
 const factor=height*scale*size/(p.clientWidth*Math.max(b-t+1,(r-l+1)*(wide?1.12:1.05)));
 const dx=x*width-p.offsetLeft-(l+r+1-size)*p.clientWidth*factor/(2*size);
 const dy=y*height-p.offsetTop-(t+b+1-size)*p.clientWidth*factor/(2*size);
 pic.style.transform='translate('+dx+'px,'+dy+'px) scale('+factor+')'
}
async function pick(n,dir=0,keepEditor=false){
 release(keepEditor);const id=renderId,r=rows[(n+rows.length)%rows.length],idx=rows.indexOf(r);
 if(pic.dataset.done!==r.key)pic.style.opacity=0;
 hero=r;remembered[family]=idx;progress=1;label();
 caption(r);highlight(idx);
 pic.style.filter=level===0&&!originalSet?'brightness(.87) sepia(.16) drop-shadow(0 14px 16px #1308037a)':'';
 pic.style.transform=level===0&&!originalSet?'none':'rotate(-7deg)';
 // Reuse the already tinted world poster while this room's assets arrive.
 const tile=cover===tracks?tracks.children[level]?.querySelector('canvas'):null;
 if(tile?.dataset.done===r.key){
  pic.width=tile.width;pic.height=tile.height;
  pic.getContext('2d').drawImage(tile,0,0);pic.dataset.done=r.key;fitBreakfastPoster();pic.style.opacity=1
 }
 const preview=tint(pic,r,palette(r),0);
 if(!lite())loadViewer().catch(()=>{});
 preview.then(()=>{
  if(id!==renderId)return;
  if(!live){fitBreakfastPoster();pic.style.opacity='1'}
  else if(level===0&&!peeked&&!mixing)live.reflection?.(pic)
 });
 if(!cover&&lite())await preview;
 if(id!==renderId||!playing||focus.open)return;

 if(lite()){reveal();return}
 loadingModel=true;
 function failed(){
  if(id!==renderId)return;
  const edit=editTarget===r;
  release();progress=1;label();reveal();
  if(edit)customize()
 }
 hold=setTimeout(async()=>{
  try{
   const [,tex]=await Promise.all([loadViewer(),getPhoto(r)]);if(id!==renderId||focus.open||!playing)return;
   const ctl=await window.turnFrame(host,assets[r.key],hexes(palette(r)),tex.c,{file:(!rich()&&r.family==='rococo'?'small/':'')+r.key+'.glb',rich:rich(),chapter:level,night:daylight==='night',poster:pic,original:originalSet,gilt:palette(r)['Antique gold']?.name==='Antique gold',failed,slow:()=>{slow=true}});
   if(!ctl||id!==renderId)return;
   loadingModel=false;live=ctl;if(level)live.relight?.(false,daylight==='night');live.ratio=stage.clientWidth/stage.clientHeight;host.firstChild.tabIndex=-1;
   stage.classList.toggle('cabin',level===0&&!originalSet);stage.classList.add('onSet');
   // Let the first render reach the screen before removing the still.
   if(level===0&&!originalSet)requestAnimationFrame(()=>requestAnimationFrame(()=>{
    if(id===renderId&&live)pic.style.opacity=0
   }));
   else pic.style.opacity=0;
   const intro=!menuOpen&&animated()&&firstScene&&!cover&&!(quality==='auto'&&slow);
   firstScene=false;
   progress=intro?0:1;renderPose();if(intro)play(true);else label();
   if(mixing)paintRack(rackMap);
   if(keepEditor&&quickModel===r){
    paintRack(mixPanel.hidden?quickMap:deck[choice],0);
    const stop=[...$('quickViews').children].findIndex(b=>b.getAttribute('aria-pressed')==='true');
    const [,x,y,z=1]=cameraStops[Math.max(0,stop)];
    live.orient?.(x,y,z,false);
    if(mixPanel.hidden)findMarker()
   }
   if(cover&&!departing)reveal();
   if(peeked){const i=rows.indexOf(peeked);markPeek(null);preview(i)}
   openQueuedEditor()
  }catch{failed()}
 },0)
}
function arcade(){
 endRack(false);
 if(!playing||focus.open||!family)return;
 const next=sets.findIndex(s=>s[0]===family);
 if(hero&&level!==next){
  firstScene=false;
  if(departing)clearCover();
  cutDirection=(next-level+6)%6===5?-1:1;freezeShot()
 }
 level=next;
 selectItem(destinations,level);
 $('frameCount').textContent=rows.length+' frames';
 scene(level);drawReel();pick(remembered[family]??Math.max(0,rows.findIndex(r=>r.key===family+'-'+sets[level][3])))
}
function cycle(n){closeMenu();hoverButton=null;preview((rows.indexOf(committing&&peeked?peeked:hero)+n+rows.length)%rows.length,true,n)}
function switchSet(n){closeMenu();route(sets[(level+n+6)%6][0],null,'replace')}
// A tap on a loading model should enter the same in-place editor as a
// tap on a ready one. Keep the fallback for Lite and failed WebGL loads.
let editTarget=null,loadingModel=false;
function queueEditor(target){
 if(editTarget===target)return;
 editTarget=target;
 const button=$('playEdit');
 button.setAttribute('aria-busy',String(!!target));
 const label=button.lastChild;
 if(label?.nodeType===Node.TEXT_NODE)label.data=target?'Opening…':'Edit colors'
}
function openQueuedEditor(){
 if(!editTarget)return;
 const requested=editTarget;
 queueEditor(null);
 if(hero===requested)customize()
}
function customize(){
 if(mixing||!hero||menuOpen||focus.open||glass.open||bench.open||drawer.open)return;
 clearCover();
 if(!quickModel&&(loadingModel||committing)){
  queueEditor(committing?peeked:hero);
  return
 }
 quickStart()
}
$('prevItem').onclick=()=>cycle(-1);$('nextItem').onclick=()=>cycle(1);
$('prize').onclick=e=>{if(e.detail&&performance.now()<=lockTap)return;
 if(quickModel&&e.detail){
  const g=live?.partAt(e.clientX,e.clientY);
  if(g&&quickMap[g]){quickPart.value=g;quickMark();placeMarker(e.clientX,e.clientY)}
 }else customize()};$('playEdit').onclick=customize;
$('serial').onclick=$('allFrames').onclick=()=>{queueEditor(null);openGlass()};
$('home').onclick=()=>{if(family!=='space-age')route('space-age');else pick(7)};
const fs=$('expand');fs.hidden=!document.fullscreenEnabled;
fs.onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{fs.hidden=true}};
document.addEventListener('fullscreenchange',()=>fs.setAttribute('aria-label',document.fullscreenElement?'Exit fullscreen':'Enter fullscreen'));
window.addEventListener('keydown',e=>{
 if(glass.open||bench.open||!playing||drawer.open||focus.open||e.metaKey||e.altKey||e.ctrlKey||e.defaultPrevented)return;
 if(mixing){
  if(e.key==='Escape'){e.preventDefault();endRack();return}
  if(rackList.contains(e.target)&&['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){
   e.preventDefault();
   const buttons=[...rackList.children],i=buttons.indexOf(e.target);
   const j=e.key==='Home'?0:e.key==='End'?buttons.length-1:(i+(e.key==='ArrowLeft'?-1:1)+buttons.length)%buttons.length;
   buttons[j].focus({preventScroll:true});
   buttons[j].scrollIntoView({block:'nearest',inline:'nearest'})
  }
  return
 }
 if(menuOpen){
  if(e.key==='Escape'){closeMenu();browse.focus()}
  if(['ArrowRight','ArrowLeft'].includes(e.key)){
   e.preventDefault();const i=[...tracks.children].indexOf(document.activeElement);
   tracks.children[((i<0?level:i)+(e.key==='ArrowRight'?1:5))%6].focus()
  }
  return
 }
 if(editTarget&&e.key==='Escape'){queueEditor(null);return}
 if(quickModel){if(e.key==='Escape')mixPanel.hidden?quickStop():endMix();return}
 if(e.key==='Escape'&&peeked){leaveReel();return}
 if(destinations.contains(e.target)&&['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){
  e.preventDefault();
  const buttons=[...destinations.children],i=buttons.indexOf(e.target);
  const j=e.key==='Home'?0:e.key==='End'?buttons.length-1:(i+(e.key==='ArrowLeft'?-1:1)+buttons.length)%buttons.length;
  buttons[j].focus({preventScroll:true});return
 }
 if(reel.contains(e.target)&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){
  e.preventDefault();const d=e.key==='ArrowLeft'?-1:1;
  const i=([...reel.children].indexOf(e.target)+d+rows.length)%rows.length;
  reel.children[i].focus({preventScroll:true});reel.children[i].scrollIntoView({block:"nearest",inline:"nearest"});preview(i);return
 }
 const move={ArrowRight:()=>cycle(1),ArrowLeft:()=>cycle(-1),ArrowUp:()=>switchSet(-1),ArrowDown:()=>switchSet(1)}[e.key];
 if(move){pauseFilm();e.preventDefault();move()}else if(e.key==='Enter'&&e.target===document.body)customize()
});
// Drag the object itself to orbit. Keep swipes outside it for navigation.
const grip=$('prize');
let turning;
grip.addEventListener('pointerdown',e=>{
 if(!live?.turn||mixing||!e.isPrimary)return;
 e.stopPropagation();grip.setPointerCapture(e.pointerId);
 turning={id:e.pointerId,x:e.clientX,y:e.clientY,ctl:live}
});
grip.addEventListener('pointermove',e=>{
 if(!turning||turning.id!==e.pointerId||turning.ctl!==live)return;
 const dx=e.clientX-turning.x,dy=e.clientY-turning.y;
 if(!turning.moved&&Math.hypot(dx,dy)<6)return;
 turning.moved=true;turning.x=e.clientX;turning.y=e.clientY;
 if(running)pauseFilm();
 if(quickModel)hideMarker();
 if(quickModel)for(const b of $('quickViews').children)b.setAttribute('aria-pressed',false);
 const speed=Math.PI/Math.max(150,grip.clientWidth*.78);
 live.turn(dx*speed,dy*speed)
});
function releaseGrip(e){
 if(turning?.id!==e.pointerId)return;
 if(turning.moved)lockTap=performance.now()+350;
 turning=null
}
grip.addEventListener('pointerup',releaseGrip);
grip.addEventListener('lostpointercapture',releaseGrip);
stage.onpointerdown=e=>{if(mixing||quickModel)return;if(!e.isPrimary){touch=null;return}if(!e.target.closest('.nudge')){touch=[e.clientX,e.clientY,e.pointerId]}};
function aim(x,y){
 if(!animated())return;
 tx=x;ty=y;if(!running){cancelAnimationFrame(clock);clock=requestAnimationFrame(tick)}
}
function settle(){aim(0,0)}
window.addEventListener('pointerup',e=>{if(touch?.[2]===e.pointerId)touch=null});
stage.onpointercancel=()=>{touch=null;settle()};
stage.onpointerup=e=>{settle();if(!touch||touch[2]!==e.pointerId)return;const x=e.clientX-touch[0],y=e.clientY-touch[1];touch=null;if(Math.max(Math.abs(x),Math.abs(y))<38)return;lockTap=performance.now()+350;Math.abs(x)>Math.abs(y)?cycle(x>0?-1:1):switchSet(y>0?-1:1)};
game.addEventListener('pointermove',e=>{
 if(glass.open||quickModel||turning||bench.open||!playing||menuOpen||mixing||focus.open||drawer.open)return;
 if(e.pointerType==='mouse'){
  if(e.target.closest('.mast,#frameDock,#board,#playback')){
   if(tx||ty)settle();
   return
  }
  aim(e.clientX/innerWidth-.5,e.clientY/innerHeight-.5)
 }
 else if(touch)aim(Math.max(-.5,Math.min(.5,(e.clientX-touch[0])/160)),Math.max(-.5,Math.min(.5,(e.clientY-touch[1])/160)))
});
game.onpointerleave=settle;
// The shelf is edited as a draft. A random look never changes owned colors.
const rack=$('rack'),rackList=$('rackList'),spools=$('planLink');
let lastRoll,originalLook=false,mixing=false,draft=[],rackLook=null,rackMap,rackTrigger;
function showShelfButton(){
 const stock=state.stock;
 spools.textContent='';
 const icon=document.createElement('span');icon.className='stack';icon.setAttribute('aria-hidden','true');
 for(const c of (stock.length?stock.slice(0,3):[targets.Tangerine,targets['Bubblegum pink'],targets['Pool aqua']])){
  const roll=document.createElement('i');roll.style.setProperty('--thread',c.hex);icon.append(roll)
 }
 const spoolIcon=document.createElement('span');spoolIcon.className='spoolMark';
 spoolIcon.innerHTML='<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.65"><ellipse cx="6" cy="12" rx="4" ry="9"/><path d="M6 3H18C24 3 24 21 18 21H6M6 9V15M10 6H21M11 10H22M11 14H22M10 18H21"/></svg>';
 spools.append(icon,spoolIcon,'Spools'+(stock.length?' '+stock.length:''));
 spools.setAttribute('aria-expanded',mixing);spools.setAttribute('aria-controls','rack')
}
function freshMap(stock,wanted=lastRoll){
 if(!stock.length)return idmap(hero);
 if(!wanted&&stock===draft&&draft.length===state.stock.length&&draft.every(owned)&&shelfEdits[hero.key]&&Object.values(shelfEdits[hero.key]).every(owned))return shelfEdits[hero.key];
 // Respect the same pin eligibility as the planner, including removals.
 const shelf=state.stock,source=state.mode;
 try{
  state.stock=stock;state.mode='My spools';
  const options=solve(hero,stock),best=options[0].map;
  if(!wanted||!owned(wanted))return best;
  const roles=frontFirst(hero).filter(g=>!g.startsWith('back:'));
  const match=options.find(o=>roles.some(g=>o.map[g].hex===wanted.hex));
  if(match)return match.map;
  // Audition the new thread on a visible, unpinned part, preserving contrast.
  const ranked=[];
  for(const g of roles){
   const fixed=pin(hero,g,false);if(fixed&&owned(fixed))continue;
   const m={...best,[g]:wanted};
   const grade=rateLook(hero,m)[0];
   const other=roles.filter(n=>n!==g).map(n=>separation(sample(m[n]),sample(wanted)));
   ranked.push({m,score:grade*4+cost(hero.family,g,wanted)-Math.min(.3,...other)})
  }
  return ranked.sort((a,b)=>a.score-b.score)[0]?.m||best
 }
 finally{state.stock=shelf;state.mode=source}
}
let reflectionFrame;
function paintRack(map,ms=410){
 rackMap=map;
 live?.tint(hexes(map),ms);
 cancelAnimationFrame(reflectionFrame);
 if(!live)tint(pic,hero,map,0);
 else if(level===0){
  const target=hero,ctl=live;
  reflectionFrame=requestAnimationFrame(()=>{
   if(live!==ctl||peeked)return;
   tint(pic,target,map,'small').then(()=>{if(rackMap===map&&live===ctl&&!peeked)ctl.reflection?.(pic)})
  })
 }else if(!mixing&&ms>=400)tint(pic,hero,map,0);
 caption(hero,map)
}
const ownsRoll=c=>draft.some(v=>v.hex.toUpperCase()===c.hex.toUpperCase());
function toggled(c){return ownsRoll(c)?draft.filter(v=>v.hex.toUpperCase()!==c.hex.toUpperCase()):[...draft,c]}
const shelfChanged=()=>draft.length!==state.stock.length||!draft.every(owned);
function refreshRack(){
 if(!mixing)return;
 const m=rackLook||freshMap(draft);
 paintRack(m);
 $('rackName').textContent=rackLook?(originalLook?'Original':'Preview'):draft.length?draft.length+' selected':'Tap a spool';
 $('rackApply').textContent=!draft.length&&state.stock.length?'Clear shelf':'Apply';
 $('rackMore').textContent=shelfChanged()?'Apply & plan ↗':'Planner ↗';

 $('rackOriginal').textContent=rackLook?'My spools':'Original';
 for(const b of rackList.querySelectorAll('button'))b.setAttribute('aria-pressed',ownsRoll(b.roll));
 rail?.wake()
}
let rail,railId=0;
function detachRail(){
 railId++;rail?.close();rail=null;rack.classList.remove('modeled')
}
async function attachRail(){
 const ticket=railId;
 if(lite())return;
 try{
  await loadViewer();
  if(ticket!==railId||!mixing)return;
  rail=window.mountRail($('rail3d'),rackList,animated);rack.classList.add('modeled');if(!rackLook)$('rackName').textContent=draft.length?draft.length+' selected':'Tap a spool'
 }catch{rack.classList.remove('modeled')}
}
$('rollNext').onclick=()=>{
 const end=rackList.scrollWidth-rackList.clientWidth;
 rackList.scrollTo({left:rackList.scrollLeft>=end-2?0:rackList.scrollLeft+rackList.clientWidth*.8,behavior:animated()?'smooth':'instant'})
};
rackList.addEventListener('wheel',e=>{
 if(Math.abs(e.deltaY)<=Math.abs(e.deltaX)||e.ctrlKey)return;
 e.preventDefault();rackList.scrollLeft+=e.deltaY*(e.deltaMode===1?20:1)
},{passive:false});
function buildRack(){
 detachRail();
 rackList.replaceChildren();
 const seen=new Set();
 for(const c of [...draft,...(hero.family==='rococo'?[targets['Antique gold'],targets.White]:[]),targets.Tangerine,targets['Pool aqua'],targets['Bubblegum pink'],targets.Cobalt,targets['Warm ivory'],targets.Lime,...Object.values(targets)]){
  const h=c.hex.toUpperCase();if(seen.has(h))continue;seen.add(h);
  const b=btn(rackList,'',()=>{
   draft=toggled(c);lastRoll=ownsRoll(c)?c:null;rackLook=null;refreshRack();
   $('rackName').textContent=c.name+(ownsRoll(c)?' added':' removed')+' · '+draft.length;
   if(animated()&&!rail)b.firstChild.animate([{transform:'rotate(-18deg) scale(.83)'},{transform:'rotate(9deg) translateY(-5px)'},{transform:'none'}],{duration:355,easing:ease})
  });
  b.roll=c;b.setAttribute('aria-label',c.name);b.style.setProperty('--thread',c.hex);
  b.innerHTML='<i class="bobbin"></i>';
  function audition(){
   if(!mixing)return;
   $('rackName').textContent=(ownsRoll(c)?'Without ':'Try ')+c.name;
   paintRack(freshMap(toggled(c),ownsRoll(c)?null:c),145)
  }
  b.onpointerenter=e=>{if(e.pointerType==='mouse')audition()};
  b.onpointerleave=e=>{if(e.pointerType==='mouse')refreshRack()};
  b.onfocus=()=>{if(b.matches(':focus-visible'))audition()};b.onblur=refreshRack
 }
 attachRail()
}
let rackMotion;
function finishRack(){
 if(rackMotion){rackMotion.onfinish=null;rackMotion.cancel();rackMotion=null}
 detachRail();rack.hidden=true;rack.style.removeProperty('--railH')
}
function endRack(restore=true){
 if(!mixing)return;
 rack.style.setProperty('--railH',rackList.offsetHeight+'px');
 mixing=false;game.classList.remove('mixing');
 rackMotion?.cancel();
 if(animated()&&playing){
  rackMotion=rack.animate([{translate:'0 0',opacity:1},{translate:'0 105%',opacity:.2}],{duration:155,easing:'ease-out'});
  rackMotion.onfinish=finishRack;
  $('frameDock').animate([{opacity:0,translate:'0 18px'},{opacity:1,translate:'0 0'}],{duration:150,delay:45,easing:ease,fill:'backwards'})
 }else finishRack();
 $('rackTools').hidden=true;spools.setAttribute('aria-expanded','false');
 $('score').disabled=false;
 if(restore)paintRack(palette(hero));
 if(document.activeElement===document.body||rack.contains(document.activeElement)||$('rackTools').contains(document.activeElement))rackTrigger.focus({preventScroll:true});
 rack.inert=true
}
function openRack(e){
 queueEditor(null);quickStop();
 if(!playing){gotoPlanner(null,true);return}
 if(mixing){if(e.currentTarget===spools)endRack();return}
 closeMenu();clearCover();
 if(committing&&peeked)pick(rows.indexOf(peeked));
 resetPeek();settle();live?.swap?.(null,1,false,false,()=>{});
 finishRack();rack.inert=false;
 rackTrigger=$('playEdit');mixing=true;draft=[...state.stock];rackLook=null;lastRoll=null;
 game.classList.add('mixing');rack.hidden=false;$('rackTools').hidden=false;
 spools.setAttribute('aria-expanded','true');buildRack();refreshRack();rackList.scrollLeft=0;
 if(animated()){
  rackMotion=rack.animate([{opacity:0,translate:'0 105%'},{opacity:1,translate:'0 -3%',offset:.76},{opacity:1,translate:'0 0'}],{duration:235,easing:ease});
  $('rackTools').animate([{opacity:0,translate:'0 12px'},{opacity:1,translate:'0 0'}],{duration:145,delay:40,fill:'backwards',easing:ease})
 }
 if(e.detail===0)$('surprise').focus({preventScroll:true})
}
$('rackCancel').onclick=()=>endRack();
$('rackMore').onclick=()=>{
 if(shelfChanged()){
  if(!saveDraft())return;
  mode=draft.length?'shelf':'design';store('mode',mode)
 }
 endRack(false);gotoPlanner()
};
$('surprise').onclick=()=>{
 const pool=Object.values(targets),groups=frontFirst(hero).filter(g=>!g.startsWith('back:'));
 let m;
 for(let n=0;n<20;n++){
  const colors=[...pool];m={};
  for(const g of groups){
   const j=Math.floor(Math.random()*colors.length);
   m[g]=colors.splice(j,1)[0]
  }
  m['back:'+hero.recipe.Back]=reuseBack(hero,Object.values(m));
  if(rateLook(hero,m)[0]<2&&groups.some(g=>m[g].hex!==rackMap[g].hex))break
 }
 originalLook=false;rackLook=m;refreshRack()
};
$('rackOriginal').onclick=()=>{
 originalLook=!rackLook;rackLook=originalLook?idmap(hero):null;refreshRack()
};
function saveDraft(){
 const next={...state,stock:[...draft],mode:draft.length?'My spools':'Recommended',variant:{}};
 try{localStorage.setItem(key,JSON.stringify(next))}
 catch{$('rackName').textContent='Could not save shelf';return false}
 Object.assign(state,next);plans.clear();
 if(lastRoll&&draft.length)shelfEdits[hero.key]=freshMap(draft);
 for(const [k,m] of Object.entries(shelfEdits))if(!Object.values(m).every(owned))delete shelfEdits[k];
 remember();return true
}
$('rackApply').onclick=()=>{
 // A look can use colors outside the inventory. Store only explicit shelf edits.
 if((!rackLook||shelfChanged())&&!saveDraft())return;
 if(rackLook){
  if(originalLook)mode='design';
  else{if(mode!=='trial')priorMode=mode;trials[hero.key]=rackLook;mode='trial';remember()}
 }else mode=draft.length?'shelf':'design';
 prev={};store('mode',mode);endRack(false);showShelfButton();paintRack(palette(hero));
 drawReel();highlight(rows.indexOf(hero))
};
$('newThread').onchange=e=>{
 const hex=e.target.value.toUpperCase(),c=Object.values(targets).find(v=>v.hex===hex)||{hex,name:'Custom '+hex};
 if(!ownsRoll(c))draft.push(c);
 lastRoll=c;rackLook=null;buildRack();refreshRack();rackList.children[draft.findIndex(v=>v.hex.toUpperCase()===hex)].scrollIntoView({block:'nearest',inline:'center'})
};
spools.onclick=openRack;$('score').onclick=customize;
$('score').title='Try colors on this frame';
game.addEventListener('pointerdown',e=>{
 if(mixing&&!e.target.closest('#rack,#rackTools,#score,#planLink,#field'))endRack()
},true);
let resizeStage;
window.addEventListener('resize',()=>{clearTimeout(resizeStage);resizeStage=setTimeout(()=>{if(playing&&!focus.open&&!bench.open){scene(level);const a=stage.clientWidth/stage.clientHeight;if(live&&((live.ratio>=1.15)!==(a>=1.15)||Math.abs(live.ratio/a-1)>.035))pick(rows.indexOf(hero),0,!!quickModel)}},180)});
document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelAnimationFrame(clock);else if(running)play()});
drawer.addEventListener('close',()=>{if(running&&!focus.open)play()});
reduceMotion.addEventListener('change',()=>{pauseFilm();progress=1;px=py=tx=ty=0;renderPose();label()});
// The planner returns to the same design without opening its editor.
const returnUrl=url(),resumeFrame=find(returnUrl.searchParams.get('frame'));
if(resumeFrame)remembered[resumeFrame.family]=all.filter(r=>r.family===resumeFrame.family).indexOf(resumeFrame);
if(resumeFrame){
 returnUrl.searchParams.delete('frame');
 history.replaceState(history.state,'',returnUrl)
}
game.classList.toggle('playing',playing);

queueMicrotask(()=>{
 if(location.hash)return;
 const u=url(),view=u.searchParams.get('view');
 if(!['worlds','spools','grid'].includes(view))return;
 u.searchParams.delete('view');history.replaceState(history.state,'',u);
 if(view==='grid')openGlass();else if(view==='worlds')browse.click();else spools.click()
});
