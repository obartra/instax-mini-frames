const game=$('studio'),stage=$('field'),remembered={},pad=n=>String(n).padStart(2,'0');
const originalSet=url().searchParams.has('original');
const film=$('film'),sky=$('sky'),pic=$('showpiece'),host=$('livePiece');

const reel=$('reel'),tracks=$('worlds'),browse=$('browseSets');
let menuOpen=false,panIndex=0,resumeScene=false,cover,deadline,departing=false;
const portraitWorlds=matchMedia('(max-aspect-ratio:1149/1000)');
const ease='cubic-bezier(.22,.72,.16,1)';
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
  b.innerHTML='<span class="vista"></span><span class="number">'+pad(i+1)+'</span><img alt="" src="'+(i?'mark'+i:'title')+'.svg"><canvas aria-hidden="true"></canvas><span class="episode">'+chapters[i][1]+'</span><span class="enterWorld">Enter ↗</span>';
  tracks.append(b);
  b.onpointerenter=e=>{if(menuOpen&&e.pointerType==='mouse'&&!portraitWorlds.matches)centerWorld(i)};
  b.onfocus=()=>{if(menuOpen&&b.matches(':focus-visible'))centerWorld(i)};
  b.onclick=()=>{
   if(!menuOpen)return;
   const rect=b.getBoundingClientRect();
   tracks.style.transformOrigin=(rect.left+rect.width/2)+'px 50%';
   panIndex=i;closeMenu(true);
   if(cover===tracks)b.firstChild.animate([{scale:1},{scale:1.18}],{duration:650,easing:ease,fill:'forwards'});
   if(f!==family)route(f,null,'replace');else reveal()
  };
 });
 for(const [i,b] of [...tracks.children].entries()){
  const [f,,,id]=sets[i],r=all.filter(x=>x.family===f)[remembered[f]]||find(f+'-'+id);
  const c=b.querySelector('canvas');
  b.setAttribute('aria-current',i===level);
  b.firstChild.style.backgroundImage=plain?'none':'url('+(i?'tall'+i:'breakfast')+'.webp)';
  tint(c,r,f===family||mode==='shelf'||trials[r.key]?palette(r):idmap(r),lite()?'small':0)
 }
}
function clearCover(){
 clearTimeout(deadline);
 if(cover===tracks){tracks.hidden=true;tracks.inert=false;tracks.getAnimations({subtree:true}).forEach(a=>a.cancel())}
 else cover?.remove();
 cover=null;departing=false;game.classList.remove('crossing')
}
function reveal(){
 if(!cover||departing)return;
 clearTimeout(deadline);departing=true;
 if(!animated()){clearCover();return}
 const layer=cover;
 if(layer===tracks){
  tracks.style.background='transparent';
  for(const [i,el] of [...tracks.children].entries()){
   const side=Math.sign(i-panIndex);
   if(side)el.animate([{translate:'0'},{translate:(side*26)+'vw'}],{duration:440,easing:ease,fill:'forwards'})
  }
 }
 const out=layer.animate([{opacity:1,transform:'scale(1)'},{opacity:0,transform:layer===tracks?'scale(1.34)':'scale(1.09)'}],{duration:440,easing:'cubic-bezier(.38,0,.25,1)',fill:'forwards'});
 stage.animate([{transform:'scale(1.065)'},{transform:'scale(1)'}],{duration:590,easing:ease});
 out.onfinish=()=>{if(cover===layer)clearCover()}
}
function guardCut(layer){
 cover=layer;game.classList.add('crossing');clearTimeout(deadline);
 deadline=setTimeout(reveal,850)
}
function freezeShot(){
 if(!animated()||!live?.still||cover)return;
 const layer=document.createElement('div');layer.className='lastShot';layer.setAttribute('aria-hidden','true');
 const bg=sky.cloneNode(false);bg.removeAttribute('id');
 const shade=document.createElement('div');shade.style.background=getComputedStyle($('arena'),':before').backgroundImage;
 const still=live.still();if(!still)return;
 const css=getComputedStyle(host);still.style.maskImage=css.maskImage;still.style.maskComposite=css.maskComposite;still.style.filter=css.filter;
 layer.append(bg,shade,still);
 if(stage.classList.contains('cabin')){const scrim=document.createElement('div');scrim.style.background=getComputedStyle(stage,':after').backgroundImage;layer.append(scrim)}
 stage.after(layer);guardCut(layer)
}
function closeMenu(enter=false){
 if(!menuOpen)return;
 menuOpen=false;game.classList.remove('choosing');browse.setAttribute('aria-expanded','false');
 $('arena').inert=false;
 if(tracks.contains(document.activeElement))browse.focus({preventScroll:true});
 if(enter&&animated()){tracks.inert=true;guardCut(tracks)}
 else tracks.hidden=true;
 if(resumeScene)play()
}
browse.onclick=()=>{
 if(menuOpen){closeMenu();return}
 clearCover();leaveReel();resumeScene=running;if(running)pauseFilm();menuOpen=true;
 game.classList.add('choosing');browse.setAttribute('aria-expanded','true');
 $('arena').inert=true;tracks.style.background='';tracks.hidden=false;panorama();centerWorld(level,true);
 if(animated())tracks.animate([{opacity:0,transform:'scale(1.12)'},{opacity:1,transform:'scale(1)'}],{duration:330,easing:ease});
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
let peekTimer,peekId=0,peeked=null,committing=false,hoverButton=null;
function markPeek(r){
 peeked=r;
 for(const [i,b] of [...reel.children].entries())b.classList.toggle('previewing',!!r&&rows[i]===r)
}
function resetPeek(){
 clearTimeout(peekTimer);peekId++;markPeek(null);committing=false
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
 clearTimeout(peekTimer);
 if(r===hero&&!committing){leaveReel();return}
 if(committing&&!commit)return;
 if(!commit&&peeked===r)return;
 if(!live&&commit){pick(i,dir);return}
 const request=++peekId;
 const direction=dir||Math.sign(i-rows.indexOf(hero))||1;
 committing=commit;markPeek(r);
 async function enter(){
  if(request!==peekId)return;
  const ctl=live;
  if(!ctl?.swap){
   if(!lite()&&!plain&&!film.hidden)return;
   caption(r);await tint(pic,r,palette(r),0);return
  }
  const m=palette(r),poster=reel.children[i].firstChild;
  const photo=await getPhoto(r);
  if(request!==peekId||live!==ctl)return;
  if(running){pauseFilm();progress=1;renderPose();label()}
  await ctl.swap({meta:assets[r.key],colors:hexes(m),photo:photo.c,poster,gilt:m['Antique gold']?.name==='Antique gold',
   file:(!rich()&&r.family==='rococo'?'small/':'')+r.key+'.glb'},
   direction,animated(),commit,()=>{
    if(request!==peekId)return;
    caption(r);
    if(commit){
     hero=r;remembered[family]=i;committing=false;markPeek(null);
     highlight(i);tint(pic,r,m,0)
    }
   })
 }
 function start(){enter().catch(()=>{if(request!==peekId)return;if(commit)pick(i,dir);else leaveReel()})}
 if(commit)start();else peekTimer=setTimeout(start,90)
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
  tint(c,r,palette(r),'icon')
 })
}
function highlight(i){
 for(const [j,b] of [...reel.children].entries())b.setAttribute('aria-current',i===j);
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
const animated=()=>!lite()&&!reduceMotion.matches&&!plain;
function scene(i){
 const [title,subtitle,accent]=chapters[i];
 game.dataset.scene=i;game.style.setProperty('--accent',accent);
 $('slate').innerHTML='<span>'+pad(i+1)+'</span><i></i>'+subtitle;
 $('headline').setAttribute('aria-label',sets[i][1]);
 $('headline').innerHTML='<img alt="'+sets[i][1]+'" src="'+(i?'mark'+i:'title')+'.svg">';
 if(i&&!originalSet){
  stage.classList.remove('breakfast');
  sky.style.inset='-2.6%';
  sky.style.backgroundSize='cover';
  const wide=stage.clientWidth/stage.clientHeight>=1.15;
  sky.style.backgroundPosition=wide?(i===5?'88% 48%':'63% 48%'):'50% 50%';
  sky.style.backgroundImage=plain?'none':'url('+(wide?'set':'tall')+i+'.webp)';
  return
 }
 const portrait=innerWidth/innerHeight<.82;
 const src=portrait?'cd52':['f47b','d12d','20e4'][i>>1];
 sky.style.backgroundImage=plain?'none':i===0&&!originalSet?'url('+(innerWidth/innerHeight>=1.15?'diner':'breakfast')+'.webp)':'url(plates/'+src+'.webp)';
 const breakfast=i===0&&!originalSet&&!plain;
 stage.classList.toggle('breakfast',breakfast);
 sky.style.inset=breakfast?'0':'';
 if(breakfast){
 const w=stage.clientWidth,h=stage.clientHeight,wide=w/h>=1.15;
 const bh=h*(wide?1.025:Math.min(1.025,w/h/.658)),bw=bh*(wide?1672/941:.8);
 sky.style.backgroundSize=bw+'px '+bh+'px';
 sky.style.backgroundPosition=(w*(wide?.687:.495)-bw*(wide?.693:.49))+'px '+(h*(wide?.453:.481)-bh*(wide?.449:.424))+'px';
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
function release(){
 resetPeek();hoverButton=null;
 film.hidden=true;
 clearTimeout(hold);cancelAnimationFrame(clock);renderId++;running=false;live=null;
 delete host.dataset.ready;stage.classList.remove('onSet','cabin');if(!focus.open)window.dropFrame?.();host.replaceChildren();pic.style.opacity=1;
 px=py=tx=ty=0;sky.style.transform='none'
}
function renderPose(){
 const t=1-Math.pow(1-progress,1.65),f=1-t;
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
function caption(r){
 const idx=rows.indexOf(r);
 $('champ').textContent=r.title;

 $('serial').textContent=pad(idx+1)+' / '+pad(rows.length);
 const colors=Object.entries(palette(r)).filter(([g])=>!g.startsWith('back:')).map(([,c])=>c.hex);
 const defaults=idmap(r);
 let showing=mode;
 if(mode==='trial'){
  if(!trials[r.key])showing=priorMode;
  else if(Object.entries(trials[r.key]).every(([g,c])=>c.hex===defaults[g].hex))showing='design'
 }
 const score=$('score');score.innerHTML='<span>'+[...new Set(colors)].map(hex=>'<i style="background:'+hex+'"></i>').join('')+'</span>'+({shelf:'My spools',trial:'My looks',planner:'Planner',design:'Design colors'}[showing])+'<svg viewBox="0 0 24 24"><path d="M3 8h18l-5-5M21 16H3l5 5"/></svg>';
 $('prize').setAttribute('aria-label','Customize '+r.title);
}
async function pick(n,dir=0){
 release();const id=renderId,r=rows[(n+rows.length)%rows.length],idx=rows.indexOf(r);
 if(pic.dataset.done!==r.key)pic.style.opacity=0;
 hero=r;remembered[family]=idx;progress=1;label();
 caption(r);highlight(idx);
 pic.style.transform=level===0&&!originalSet?'none':'rotate(-7deg)';
 const preview=tint(pic,r,palette(r),0);
 if(!lite()&&!plain)loadViewer().catch(()=>{});
 await preview;
 if(id!==renderId||!playing||focus.open)return;
 pic.style.opacity=1;
 if(!cover&&animated()&&(level!==0||originalSet))pic.animate([{opacity:.1,translate:dir*20+'px 0'},{opacity:1,translate:'0 0'}],{duration:220});
 if(lite()||plain){reveal();return}
 hold=setTimeout(async()=>{
  try{
   const [,tex]=await Promise.all([loadViewer(),getPhoto(r)]);if(id!==renderId||focus.open||!playing)return;
   const ctl=await window.turnFrame(host,assets[r.key],hexes(palette(r)),tex.c,{file:(!rich()&&r.family==='rococo'?'small/':'')+r.key+'.glb',rich:rich(),chapter:level,poster:pic,original:originalSet,gilt:palette(r)['Antique gold']?.name==='Antique gold',failed:()=>{if(id===renderId){release();progress=1;label();reveal()}},slow:()=>{slow=true}});
   if(!ctl||id!==renderId)return;
   live=ctl;live.ratio=stage.clientWidth/stage.clientHeight;host.firstChild.tabIndex=-1;
   stage.classList.toggle('cabin',level===0&&!originalSet);stage.classList.add('onSet');
   pic.style.opacity=0;
   const intro=!menuOpen&&animated()&&firstScene&&!cover&&!(quality==='auto'&&slow);
   firstScene=false;
   progress=intro?0:1;renderPose();if(intro)play(true);else label();
   if(cover)requestAnimationFrame(()=>{if(id===renderId)reveal()});
   if(peeked){const i=rows.indexOf(peeked);markPeek(null);preview(i)}
  }catch{if(id===renderId){release();progress=1;label();reveal()}}
 },dir?85:20)
}
function arcade(){
 if(!playing||focus.open||!family)return;
 const next=sets.findIndex(s=>s[0]===family);
 if(hero&&level!==next){
  firstScene=false;
  if(departing)clearCover();
  freezeShot()
 }
 level=next;
 scene(level);drawReel();pick(remembered[family]??Math.max(0,rows.findIndex(r=>r.key===family+'-'+sets[level][3])))
}
function toggleGame(v){
 clearCover();playing=v;game.classList.toggle('playing',v);window.scrollTo(0,0);
 if(v)arcade();else{release();renderWall();$('returnGame').focus({preventScroll:true})}
}
function cycle(n){closeMenu();hoverButton=null;preview((rows.indexOf(committing&&peeked?peeked:hero)+n+rows.length)%rows.length,true,n)}
function switchSet(n){closeMenu();route(sets[(level+n+6)%6][0],null,'replace')}
function customize(){clearCover();if(!hero||focus.open)return;release();route(family,hero)}
$('prevItem').onclick=()=>cycle(-1);$('nextItem').onclick=()=>cycle(1);
$('prize').onclick=e=>{if(!e.detail||performance.now()>lockTap)customize()};$('playEdit').onclick=customize;
$('allFrames').onclick=()=>toggleGame(false);$('returnGame').onclick=()=>toggleGame(true);
$('home').onclick=()=>{if(!playing)toggleGame(true);if(family!=='space-age')route('space-age');else pick(7)};
const fs=$('expand');fs.hidden=!document.fullscreenEnabled;
fs.onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{fs.hidden=true}};
document.addEventListener('fullscreenchange',()=>fs.setAttribute('aria-label',document.fullscreenElement?'Exit fullscreen':'Enter fullscreen'));
window.addEventListener('keydown',e=>{
 if(menuOpen){
  if(e.key==='Escape'){closeMenu();browse.focus()}
  if(['ArrowRight','ArrowLeft'].includes(e.key)){
   e.preventDefault();const i=[...tracks.children].indexOf(document.activeElement);
   tracks.children[((i<0?level:i)+(e.key==='ArrowRight'?1:5))%6].focus()
  }
  return
 }
 if(e.key==='Escape'&&peeked){leaveReel();return}
 if(!playing||drawer.open||focus.open||e.metaKey||e.altKey||e.ctrlKey)return;
 if(reel.contains(e.target)&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){
  e.preventDefault();const d=e.key==='ArrowLeft'?-1:1;
  const i=([...reel.children].indexOf(e.target)+d+rows.length)%rows.length;
  reel.children[i].focus({preventScroll:true});reel.children[i].scrollIntoView({block:"nearest",inline:"nearest"});preview(i);return
 }
 const move={ArrowRight:()=>cycle(1),ArrowLeft:()=>cycle(-1),ArrowUp:()=>switchSet(-1),ArrowDown:()=>switchSet(1)}[e.key];
 if(move){pauseFilm();e.preventDefault();move()}else if(e.key==='Enter'&&e.target===document.body)customize()
});
stage.onpointerdown=e=>{if(!e.isPrimary){touch=null;return}if(!e.target.closest('.nudge')){touch=[e.clientX,e.clientY,e.pointerId]}};
function aim(x,y){
 if(!animated())return;
 tx=x;ty=y;if(!running){cancelAnimationFrame(clock);clock=requestAnimationFrame(tick)}
}
function settle(){aim(0,0)}
window.addEventListener('pointerup',e=>{if(touch?.[2]===e.pointerId)touch=null});
stage.onpointercancel=()=>{touch=null;settle()};
stage.onpointerup=e=>{settle();if(!touch||touch[2]!==e.pointerId)return;const x=e.clientX-touch[0],y=e.clientY-touch[1];touch=null;if(Math.max(Math.abs(x),Math.abs(y))<38)return;lockTap=performance.now()+350;Math.abs(x)>Math.abs(y)?cycle(x>0?-1:1):switchSet(y>0?-1:1)};
game.addEventListener('pointermove',e=>{
 if(!playing||menuOpen||focus.open||drawer.open)return;
 if(e.pointerType==='mouse')aim(e.clientX/innerWidth-.5,e.clientY/innerHeight-.5);
 else if(touch)aim(Math.max(-.5,Math.min(.5,(e.clientX-touch[0])/160)),Math.max(-.5,Math.min(.5,(e.clientY-touch[1])/160)))
});
game.onpointerleave=settle;
$('score').onclick=()=>chooseMode(mode==='design'?'shelf':'design');
$('score').title='Switch between design colors and your spools';
let resizeStage;
window.addEventListener('resize',()=>{clearTimeout(resizeStage);resizeStage=setTimeout(()=>{if(playing&&!focus.open){scene(level);const a=stage.clientWidth/stage.clientHeight;if(live&&((live.ratio>=1.15)!==(a>=1.15)||Math.abs(live.ratio/a-1)>.035))pick(rows.indexOf(hero))}},180)});
document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelAnimationFrame(clock);else if(running)play()});
drawer.addEventListener('close',()=>{if(running&&!focus.open)play()});
reduceMotion.addEventListener('change',()=>{pauseFilm();progress=1;px=py=tx=ty=0;renderPose();label()});
game.classList.add('playing');
