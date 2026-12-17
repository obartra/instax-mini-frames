const themes=[
 ['SPACE AGE','#2511bd','#725bff','#fffae4','#ffdc32','Arial, sans-serif',-12],
 ['Rococo','#6a092f','#d6315e','#ffedc8','#ffcb6a','Georgia, serif',-8],
 ['GRECO ROMAN','#183e98','#5aa3ed','#fff5df','#feca77','Times New Roman, serif',0],
 ['Balconies','#e03918','#ff9f1d','#fff7df','#a8ffcf','Georgia, serif',-14],
 ['KUMIKO','#07443a','#279984','#fff5d5','#fbd498','monospace',0],
 ['BRUTALIST','#222027','#706b75','#e7ff47','#ebff53','Arial, sans-serif',0]
];
const game=$('studio'),stage=$('field'),remembered={},pad=n=>String(n).padStart(2,'0');
let playing=true,hero,hold,level=0,renderId=0,live,touch,lockTap=0;
const animated=()=>!lite()&&!reduceMotion.matches&&!plain;
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
function scene(i){
 const [title,bg,glow,fg,accent,font,skew]=themes[i];
 for(const [k,v] of Object.entries({bg,solid:bg,glow,fg,accent}))game.style.setProperty('--'+k,v);
 $('headline').style.transform='rotate('+[-5,-6,0,-8,0,0][i]+'deg)';
 const outline=i===0||i===5?11:i===4?3:1;
 const txt=(x,opacity=1)=>'<text x="'+x+'" y="247" transform="translate('+(-Math.tan(skew*Math.PI/180)*150)+' 0) skewX('+skew+')" font-family="'+font+'" font-size="293" font-weight="'+(i===1?500:900)+'" font-style="'+(i===1||i===3?'italic':'normal')+'" stroke="currentColor" stroke-width="'+outline+'" letter-spacing="'+[-14,-12,-9,-12,10,-16][i]+'" text-anchor="middle" textLength="'+(i===0?888:926)+'" lengthAdjust="spacingAndGlyphs" opacity="'+opacity+'">'+title+'</text>';
 $('headline').innerHTML='<svg viewBox="0 0 1000 300" preserveAspectRatio="none">'+(i===5?'<g transform="translate(0,22)" fill="none">'+txt(500,.45)+'</g>':'')+txt(500)+'</svg>';
 const wrap=s=>'<svg viewBox="0 0 1200 780" preserveAspectRatio="none" fill="none">'+s+'</svg>';
 const ratio=Math.min(2.5,Math.max(.4,stage.clientHeight*1.36*1200/(780*stage.clientWidth)));
 const orb=(x,y,r,id='steel')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r*Math.min(1,ratio)+'" ry="'+r/Math.max(1,ratio)+'" fill="url(#'+id+')"/>';
 const star=(x,y,r)=>'<path transform="translate('+x+' '+y+') scale('+r/50+')" fill="'+fg+'" d="M0-58Q3-3 46 0Q3 3 0 58Q-3 3-46 0Q-3-3 0-58"/>';
 const ring=(r,tilt,sw)=>'<ellipse cx="600" cy="443" rx="'+r+'" ry="'+r*.29+'" transform="rotate('+tilt+' 600 443)" stroke="'+fg+'" stroke-width="'+sw+'"/>';
 const defs='<defs><radialGradient id="steel" cx=".32" cy=".21" r=".8"><stop stop-color="white"/><stop offset=".15" stop-color="#e8edff"/><stop offset=".36" stop-color="#938ad2"/><stop offset=".48" stop-color="#33256a"/><stop offset=".49" stop-color="#fffceb"/><stop offset=".6" stop-color="#8e9ae1"/><stop offset=".85" stop-color="#291779"/><stop offset="1" stop-color="#ece7ff"/></radialGradient><radialGradient id="sun" cx=".3" cy=".23" r=".8"><stop stop-color="#fff591"/><stop offset=".4" stop-color="#ff9923"/><stop offset=".8" stop-color="#ff4800"/><stop offset="1" stop-color="#a02621"/></radialGradient></defs>';
 const sides=s=>s+'<g transform="translate(1200 0) scale(-1 1)">'+s+'</g>';
 const scroll='<path d="M-80 740C290 720 37 470 234 446C377 431 370 639 239 604C169 585 198 500 241 531C278 557 225 579 225 550 M24 661Q156 524 45 466T86 289Q134 337 77 359 M157 579Q78 810 363 678Q256 661 273 729" stroke="'+accent+'" stroke-width="9"/>';
 const lines=(n,w)=>repeat(n,j=>'<path d="M'+(j*w)+' 0v900" stroke="'+fg+'" stroke-width="2"/>');
 let art='',front='';
 if(i===0){
 art=ring(692,-19,2)+ring(690,-21,.7)+ring(540,-19,1)+repeat(45,j=>orb((j*239)%1200,(j*j*17+93)%760,j%4===0?2:1,'steel'));
 front=orb(213,532,47,'steel')+orb(991,349,31,'sun')+orb(897,606,16)+star(245,483,22)+star(1022,570,26)+star(144,383,17)+star(845,110,23)
 }else if(i===1){
 art=sides(scroll+'<g transform="translate(-60 -120) scale(1.25)" opacity=".32">'+scroll+'</g>')+repeat(6,j=>'<ellipse cx="600" cy="414" rx="'+(355+17*j)+'" ry="'+(310+24*j)+'" stroke="'+accent+'" opacity=".33"/>');
 front=sides(star(122,296,18)+star(275,518,30)+star(325,664,12))
 }else if(i===2){
 art=sides('<g transform="translate(8 319) skewY(-8)"><path fill="'+fg+'" opacity=".23" d="M0 90h185v28h-13v480H14V118H0zM-26 53h240v28H-26zM-60 8h317v35H-60z"/><g transform="translate(24 113)">'+lines(9,17)+'</g></g>')+orb(630,446,270,'sun');front=sides(star(259,426,18))
 }else if(i===3){
 art=repeat(25,j=>'<path d="M600 430L'+(600+1000*Math.cos(j*.251))+' '+(430+1000*Math.sin(j*.251))+'" stroke="#ffda7a" stroke-width="36" opacity=".32"/>');
 front=sides(repeat(6,j=>'<path d="M0 '+(548+j*25)+'q60 -55 120 0t120 0t120 0" stroke="'+(j%2?'#124993':fg)+'" stroke-width="14"/>'))
 }else if(i===4){
 art=repeat(3,j=>'<g transform="rotate('+j*60+' 600 390) translate(-300 -100)" opacity=".35">'+lines(25,74)+'</g>');front=sides(repeat(3,j=>'<path transform="translate('+(158+60*j)+' '+(493+48*j)+')" d="M0 -52L30 0 0 52 -30 0z" stroke="'+accent+'" stroke-width="5"/>'))
 }else{
 art=repeat(14,j=>'<rect x="'+(j*39)+'" y="'+(j*30)+'" width="'+(1200-j*78)+'" height="'+(820-j*60)+'" transform="rotate(-12 600 410)" stroke="#ecebeb" stroke-width="'+(17-j)+'" opacity=".35"/>');front=sides('<path d="M195 500h95m-47 -47v94" stroke="'+accent+'" stroke-width="9"/>')
 }
 $('sky').innerHTML=plain?'':wrap(defs+art);$('frontArt').innerHTML=plain?'':wrap(front);
 if(!running&&animated())$('sky').animate([{transform:'scale(.35) rotate(-15deg)',opacity:0},{transform:'none',opacity:1}],{duration:600,easing:'cubic-bezier(.14,.78,.2,1)'})
}
function release(continueFilm=false){stage.classList.remove('onSet','graphic');if(!continueFilm)stopRoll();clearTimeout(hold);renderId++;live=null;if(!focus.open)window.dropFrame?.();$('livePiece').replaceChildren();$('showpiece').style.opacity=1}
function blast(){
 const root=$('impact');root.replaceChildren();if(!animated())return;
 for(let j=0;j<(phone.matches?2:4);j++){
 const c=document.createElement('canvas');c.width=c.height=160;const ctx=c.getContext('2d');
 ctx.drawImage($('showpiece'),0,0,160,160);ctx.globalCompositeOperation='source-in';ctx.fillStyle=themes[level][j%2?3:4];ctx.fillRect(0,0,160,160);root.append(c);
 c.animate([{transform:'translate(-50%,-50%) rotate(-11deg) scale(.7)',opacity:.48},{transform:'translate(-50%,-50%) rotate(-11deg) scale(3.5)',opacity:0}],{delay:j*68,duration:650,easing:'cubic-bezier(.18,.45,.3,1)'}).onfinish=()=>c.remove()
 }
}
async function pick(n,dir=0){
 release();const id=renderId,r=rows[(n+rows.length)%rows.length],idx=rows.indexOf(r);
 hero=r;remembered[family]=idx;
 $('champ').textContent=r.title;$('score').textContent=pad(idx+1)+' / '+pad(rows.length)+'   ·   '+({shelf:'My spools',trial:'My looks',planner:'Planner',design:'Design colors'}[mode])+' ⇄';
 $('ticks').innerHTML=repeat(rows.length,j=>'<i class="'+(j===idx?'on':'')+'"></i>');
 $('prize').setAttribute('aria-label','Customize '+r.title);
 const pic=$('showpiece');
 await tint(pic,r,palette(r),0);
 if(id!==renderId||!playing||focus.open)return;
 direct();blast();
 if(!running&&animated())$('prize').animate([{transform:'translate(-50%,-50%) rotate('+(dir*20-11)+'deg) scale(.65)',opacity:.6},{transform:'translate(-50%,-50%) rotate(-13deg) scale(1.04)',opacity:1,offset:.72},{transform:'translate(-50%,-50%) rotate(-11deg)'}],{duration:385,easing:'ease-out'});
 const graphic=url().searchParams.get('graphic')==='1';
 (graphic?$('prize'):stage).appendChild($('livePiece'));
 if(!animated()||graphic&&!rich())return;
 hold=setTimeout(async()=>{
  try{
   const [,tex]=await Promise.all([loadViewer(),getPhoto(r)]);if(id!==renderId||focus.open||!playing)return;
   const ctl=await window.turnFrame($('livePiece'),assets[r.key],hexes(palette(r)),tex.c,{file:(!rich()&&r.family==='rococo'?'small/':'')+r.key+'.glb',rich:rich(),chapter:graphic?undefined:level,gilt:palette(r)['Antique gold']?.name==='Antique gold',failed:()=>{if(id===renderId)release(true)},slow:()=>{slow=true}});
   if(!ctl||id!==renderId)return;
   stage.classList.add(graphic?'graphic':'onSet');live=ctl;live.ratio=stage.clientWidth/stage.clientHeight;live(.08,running?(level%2?1:-1)*.48:-.24);$('livePiece').firstChild.tabIndex=-1;pic.style.opacity=0
  }catch{if(id===renderId)release(true)}
 },380)
}
function arcade(){
 if(!playing||focus.open||!family)return;
 level=sets.findIndex(s=>s[0]===family);
 scene(level);pick(remembered[family]??Math.max(0,rows.findIndex(r=>r.key===family+'-'+sets[level][3])))
}
function toggleGame(v){
 playing=v;game.classList.toggle('playing',v);window.scrollTo(0,0);
 if(v)arcade();else{release();renderWall()}
}
function cycle(n){pick(rows.indexOf(hero)+n,n)}
function switchSet(n){route(sets[(level+n+6)%6][0],null,'replace')}
function customize(){if(!hero||focus.open)return;release();route(family,hero)}
$('prevItem').onclick=()=>cycle(-1);$('nextItem').onclick=()=>cycle(1);
$('jumpUp').onclick=()=>switchSet(-1);$('jumpDown').onclick=()=>switchSet(1);
$('prize').onclick=()=>{if(performance.now()>lockTap)customize()};$('playEdit').onclick=customize;
$('allFrames').onclick=()=>toggleGame(false);$('returnGame').onclick=()=>toggleGame(true);
$('home').onclick=()=>{if(!playing)toggleGame(true);if(family!=='space-age')route('space-age');else pick(7)};
const fs=$('expand');fs.hidden=!document.fullscreenEnabled;
fs.onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{fs.hidden=true}};
document.addEventListener('fullscreenchange',()=>fs.setAttribute('aria-label',document.fullscreenElement?'Exit fullscreen':'Enter fullscreen'));
window.addEventListener('keydown',e=>{
 if(!playing||drawer.open||focus.open||e.metaKey||e.altKey||e.ctrlKey)return;
 const move={ArrowRight:()=>cycle(1),ArrowLeft:()=>cycle(-1),ArrowUp:()=>switchSet(-1),ArrowDown:()=>switchSet(1)}[e.key];
 if(move){pauseFilm();e.preventDefault();move()}else if(e.key==='Enter'&&e.target===document.body)customize()
});
stage.onpointerdown=e=>{if(e.isPrimary&&!e.target.closest('.nudge')){pauseFilm();touch=[e.clientX,e.clientY]}};
function settle(){stage.style.removeProperty('--dx');stage.style.removeProperty('--dy')}
stage.onpointercancel=()=>{touch=null;settle()};
stage.onpointerup=e=>{settle();if(!touch)return;const x=e.clientX-touch[0],y=e.clientY-touch[1];touch=null;if(Math.max(Math.abs(x),Math.abs(y))<38)return;pauseFilm();lockTap=performance.now()+350;Math.abs(x)>Math.abs(y)?cycle(x>0?-1:1):switchSet(y>0?-1:1)};
stage.onpointermove=e=>{
 if(!animated())return;
 if(e.pointerType!=='mouse'){
 if(touch){stage.style.setProperty('--dx',Math.max(-38,Math.min(38,(e.clientX-touch[0])*.38))+'px');stage.style.setProperty('--dy',Math.max(-32,Math.min(32,(e.clientY-touch[1])*.38))+'px')}
 return
 }
 const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;
 stage.style.setProperty('--dx',x*50+'px');stage.style.setProperty('--dy',y*40+'px');
 lastPointer=performance.now();live?.(.1+y*.48,-.17+x*.85);live?.light(x*4,y*4)
};
$('score').onclick=()=>chooseMode(mode==='design'?'shelf':'design');
$('score').title='Switch between design colors and your spools';
let resizeStage;
window.addEventListener('resize',()=>{clearTimeout(resizeStage);resizeStage=setTimeout(()=>{if(playing&&!focus.open){scene(level);if(live&&Math.abs(live.ratio-stage.clientWidth/stage.clientHeight)>.15)pick(rows.indexOf(hero))}},180)});
// Each chapter opens on a signature frame. After a circuit, advance the
// featured design in each collection. Manual cuts hold until Play resumes.
let running=animated(),elapsed=0,previousTime=0,clock=0,shots=[],quiet,lastPointer=0;
const duration=9200,film=$('film'),visited=new Set();
function filmLabel(){
 film.textContent=running?'Ⅱ':'▶';
 film.title=running?'Pause tour':'Play collection tour';
 film.setAttribute('aria-label',film.title);
}
function wake(){
 game.classList.remove('cinema');clearTimeout(quiet);
 if(running&&animated())quiet=setTimeout(()=>game.classList.add('cinema'),2200)
}
function stopRoll(){
 cancelAnimationFrame(clock);previousTime=0;
 for(const shot of shots)shot.cancel();shots=[];
 $('timeline').firstChild.style.transform='scaleX(0)';
}
function roll(){
 cancelAnimationFrame(clock);previousTime=0;
 if(!running||!playing||focus.open||drawer.open||document.hidden)return;
 shots.forEach(a=>a.play());clock=requestAnimationFrame(tick)
}
function pauseFilm(){
 running=false;cancelAnimationFrame(clock);shots.forEach(a=>a.pause());
 if(shots.length&&(elapsed<800||elapsed>duration-800)){
  elapsed=Math.max(800,Math.min(duration-800,elapsed));shots.forEach(a=>a.currentTime=elapsed)
 }
 filmLabel();wake()
}
function direct(){
 stopRoll();elapsed=0;
 
 filmLabel();wake();
 if(!running)return;
 const side=level%2?1:-1;
 const shot=(id,frames)=>shots.push($(id).animate(frames,{duration,fill:'forwards',easing:'ease-in-out'}));
 if(animated()){
 shot('sky',[{transform:'scale(1.14) rotate('+side*4+'deg)'},{transform:'scale(1)'},{transform:'scale(1.3) rotate('+side*-5+'deg)'}]);
 shot('frontArt',[{transform:'translateX('+side*6+'%) scale(1.16)'},{transform:'translateX('+side*-6+'%) scale(.94)'}]);
 shot('prize',[{transform:'translate(-50%,-50%) rotate('+side*13+'deg) scale(.94)'},{transform:'translate(-50%,-53%) rotate('+side*4+'deg) scale(1.09)',offset:.62},{transform:'translate(-50%,-54%) rotate('+side*-6+'deg) scale(1.19)'}]);
 shot('headline',[{opacity:1,offset:0},{opacity:1,offset:.61},{opacity:.25}]);
 shot('field',[{opacity:0},{opacity:1,offset:.07},{opacity:1,offset:.93},{opacity:0}]);
 }
 visited.add(family);roll()
}
function tick(t){
 if(!running||!playing||drawer.open||focus.open||document.hidden){shots.forEach(a=>a.pause());return}
 elapsed+=previousTime?t-previousTime:0;previousTime=t;
 const u=Math.min(1,elapsed/duration);
 $('timeline').firstChild.style.transform='scaleX('+u+')';
 if(live&&animated()&&t-lastPointer>700&&t-(live.last||0)>(slow?80:rich()?30:50)){
 live.last=t;
 const k=Math.cos(u*Math.PI)*(level%2?1:-1);
 live(.06+Math.sin(u*Math.PI*2)*.16,k*.48,1+.14*Math.sin(u*Math.PI));live.light(1.4*k,Math.sin(u*Math.PI))
 }
 if(u>=1){
 const f=sets[(level+1)%sets.length][0];
 if(visited.has(f))remembered[f]=(remembered[f]+1)%all.filter(r=>r.family===f).length;
 switchSet(1);return
 }
 clock=requestAnimationFrame(tick)
}
film.onclick=()=>{
 if(running){pauseFilm();return}
 running=true;filmLabel();wake();if(!shots.length||elapsed>duration-750)direct();else roll()
};
game.addEventListener('pointermove',wake,{passive:true});
game.addEventListener('pointerdown',wake,{passive:true});
game.addEventListener('click',e=>{
 if(playing&&running&&e.target.closest('button')&&!e.target.closest('#film,#expand')){pauseFilm();if(elapsed<700||elapsed>duration-900)stopRoll()}
},true);
document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(clock);shots.forEach(a=>a.pause())}else roll()});
reduceMotion.addEventListener('change',()=>{if(reduceMotion.matches){pauseFilm();stopRoll()}});

game.classList.add('playing');
