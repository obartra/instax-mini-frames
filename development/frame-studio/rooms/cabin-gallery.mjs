import {customArt} from './jukebox.mjs';
import frames from './reel/collection/frames.json';
const $=id=>document.getElementById(id);
const wrap=n=>(n%frames.length+frames.length)%frames.length;
const clamp=x=>Math.min(1,Math.max(0,x));
const ease=x=>x*x*(3-2*x);
const rad=Math.PI/180;
// Reciprocal of the largest centered rectangle clear of each recorded
// rim, measured in photo coordinates with 8% overscan for the room cut.
const cover=[1.20,1.69,1.21,1.65,1.22,1.41,1.45,1,1.29,1.66,1.46,1.68,1.18,1.91,1.15];
export function gallery(load,request,stop,reduce){
 const selector=$('selector'),surface=$('models'),ctx=surface.getContext('2d');
 const initial=frames.findIndex(f=>f.key===location.hash.slice(1));
 let cursor=initial<0?7:initial,target=cursor,selected=-1,touch,travel,active=true;
 // Keep one collection on either side so arrows wrap without a long rewind.
 const stops=$('stops'),count=frames.length;
 for(let i=0;i<3*count;i++)stops.append(document.createElement('div'));
 let stride;
 function align(){
  const shift=wrap(target)-target;
  target+=shift;cursor+=shift;
  if(travel)travel.from+=shift;
  stride=stops.children[1].getBoundingClientRect().height;
  scrollTo(0,Math.round((count+target)*stride))
 }
 function browse(){
  if(!active||!stride)return;
  const value=Math.min(2*count-1,Math.max(-count,scrollY/stride-count));
  if(Math.abs(value-target)<.002&&!scrubbing)return;
  stop();touch=travel=null;
  target=Math.round(value);
  scrubbing=Math.abs(value-target)>.002;
  cursor=reduce.matches||!scrubbing?target:value;
  if(!scrubbing&&(target<0||target>=count)){
   cursor=target=wrap(target);align()
  }
  request()
 }
 let scrubbing=false;
 function mode(detail){
  active=!detail;touch=travel=null;scrubbing=false;
  cursor=target=wrap(Math.round(cursor));
  document.documentElement.classList.toggle('detail',detail);
  if(detail)scrollTo(0,0);else align();
  request()
 }
 addEventListener('scroll',browse,{passive:true});
 addEventListener('resize',()=>{if(active&&stride!==stops.children[1].getBoundingClientRect().height)align()});
 align();
 const photos=[],art=[],pending=new Map();
 let revision=0,painted;
 const mix=document.createElement('canvas'),blend=mix.getContext('2d');
 mix.width=mix.height=384;
 // Resolve adjacent recorded poses before compositing onto the print.
 // This keeps the product opaque throughout the turn.
 function front(img,angle,x,size){
  if(!angle){ctx.drawImage(img,0,0,720,720,x,-size/2,size,size);return}
  blend.clearRect(0,0,384,384);
  blend.globalCompositeOperation='lighter';
  const i=Math.floor(angle),fraction=angle-i;
  for(const [sample,weight] of [[i,1-fraction],[i+1,fraction]]){
   if(!weight)continue;
   blend.globalAlpha=weight;
   const slot=sample<0?sample+4:sample-1;
   if(!sample)blend.drawImage(img,0,0,720,720,0,0,384,384);
   else blend.drawImage(img,(slot%4)*288,720+(sample>0?288:0),288,288,0,0,384,384)
  }
  ctx.drawImage(mix,x,-size/2,size,size)
 }
 for(const [i,url] of ['holiday.webp','reel/collection/coast.webp'].entries())load(url).then(im=>{photos[i]=im;revision++;request()});
 function warm(n){
  const i=wrap(n);
  if(!pending.has(i)){
   const url=i===7?'reel/macro.webp':'reel/collection/'+i+'.webp';
   pending.set(i,load(url).then(im=>{
    if(im){art[i]=im;revision++}
    else if(i===wrap(target)){target=Math.round(cursor);travel=null}
    request();return im
   }))
  }
  return art[i]
 }
 function choose(n){
  stop();target=Math.max(Math.floor(cursor)-2,Math.min(Math.ceil(cursor)+2,n));
  scrubbing=false;travel=null;warm(target);align();request()
 }
 $('prev').onclick=()=>choose(target-1);
 $('next').onclick=()=>choose(target+1);
 addEventListener('keydown',e=>{
  if($('guide').open||!active||e.altKey||e.ctrlKey||e.metaKey)return;
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();choose(target+(e.key==='ArrowRight'?1:-1))}
 });
 addEventListener('pointerdown',e=>{
  if($('guide').open||!active||!e.isPrimary||e.button||e.target.closest('button:not(#inspect),a'))return;
  suppress=false;touch={id:e.pointerId,x:e.clientX,y:e.clientY,origin:cursor,at:performance.now()}
 });
 addEventListener('pointermove',e=>{
  if(touch?.id!==e.pointerId)return;
  const dx=e.clientX-touch.x,dy=e.clientY-touch.y;
  if(!touch.drag&&Math.abs(dy)>Math.abs(dx)&&Math.abs(dy)>7){touch=null;return}
  if(Math.abs(dx)>6)touch.drag=true;
  if(!touch.drag||reduce.matches)return;
  travel=null;
  const d=Math.max(-1,Math.min(1,-dx/Math.min(innerWidth*.62,490)));
  if(warm(Math.round(touch.origin)+Math.sign(d)))cursor=touch.origin+d;
  request()
 });
 let suppress=false;
 $('inspect').addEventListener('click',e=>{
  if(suppress&&e.detail){e.preventDefault();e.stopImmediatePropagation()}
 },true);
 function release(e){
  if(touch?.id!==e.pointerId)return;
  const dx=touch.x-e.clientX,duration=performance.now()-touch.at;
  const current=touch;touch=null;suppress=!!current.drag||Math.abs(dx)>6;
  if(e.type==='pointercancel'){travel=null;request();return}
  if(Math.abs(dx)>Math.min(innerWidth*.17,duration<380?34:92))choose(Math.round(current.origin)+Math.sign(dx));
  else if(!current.drag&&!e.target.closest("#inspect")&&Math.abs(e.clientY/innerHeight-.48)<.21&&Math.abs(e.clientX/innerWidth-.5)>.32)
   choose(target+(e.clientX<innerWidth/2?-1:1));
  else request()
 }
 addEventListener('pointerup',release);addEventListener('pointercancel',release);
 function caption(index){
  const f=frames[index],num=String(index+1).padStart(2,'0');
  $('modelName').textContent=f.title;
  $('serial').textContent=num+' / '+frames.length;
  $('prev').setAttribute('aria-label','Previous frame, '+frames[wrap(index-1)].title);
  $('next').setAttribute('aria-label','Next frame, '+frames[wrap(index+1)].title);
  $('caption').firstElementChild.textContent='SPACE AGE　/　'+num;
  $('caption').lastElementChild.textContent=f.title;
  $('make').textContent='Make '+f.title+' →';
  $('make').href='./?collection=space-age&frame='+f.key+'&lesson=start';
  $('tour').href='tour.html#'+f.key;
  document.title='Space Age · '+f.title;
  document.querySelector('main').setAttribute('aria-label',f.title+' in the orbital café');
  if(selected!==-1)history.replaceState(history.state,'','#'+f.key);
  selected=index
 }
 function update(now,t){

  if(!active)touch=null;
  if(!scrubbing&&!touch?.drag&&cursor!==target&&warm(target)){
   if(!travel)travel={from:cursor,at:now};
   const u=reduce.matches?1:clamp((now-travel.at)/(touch?370:560));
   const curve=1-(1-u)**4*(1+4*u);
   cursor=travel.from+(target-travel.from)*curve;
   if(u===1){cursor=target;travel=null}else request()
  }
  const index=wrap(Math.round(cursor));
  if(selected!==index)caption(index);
  for(let d=-1;d<=1;d++)warm(Math.round(cursor)+d);
  // Keep only nearby frames decoded. The rest stay in the browser cache.
  for(const i of pending.keys()){
   const distance=Math.abs(i-index);
   if(art[i]&&Math.min(distance,frames.length-distance)>2){
    art[i]=null;pending.delete(i);
    if(i!==7)load.forget('reel/collection/'+i+'.webp')
   }
  }
  const exit=reduce.matches?Number(!active):ease(clamp((t-.035)/.11));
  selector.style.transform='translateY('+(-exit*Math.max(230,innerHeight*.3))+'px)';
  selector.inert=!active;
  return {index,offset:7+Math.round((cursor-7)/frames.length)*frames.length-cursor,exit,ready:!!art[index]}
 }
 function paint({w,h,t,arrive,exit,light,zoom,split,heroX,heroY}){
  surface.style.filter=light?'brightness('+(1-.20*light*(1-zoom))+')':'none';
  const key=[w,h,t,cursor,revision,reduce.matches].join('/');
  if(key===painted)return;
  painted=key;
  const ratio=Math.min(devicePixelRatio,2,Math.sqrt(1700000/(w*h)));
  const sw=Math.round(w*ratio),sh=Math.round(h*ratio);
  if(sw!==surface.width||sh!==surface.height){surface.width=sw;surface.height=sh}
  ctx.setTransform(ratio,0,0,ratio,0,0);ctx.clearRect(0,0,w,h);
  const still=reduce.matches;
  const n=Math.round(cursor);
  for(const d of [-2,2,-1,1,0]){
   const index=wrap(n+d),delta=n+d-cursor,a=Math.abs(delta),side=clamp(a);
   const custom=customArt(frames[index].key);
   if(a>1.85||index===7&&!custom||!art[index]||((exit===1||still)&&a>=1))continue;
   const f=frames[index],img=art[index];
   const [px,py,pw,ph]=f.photo,wide=pw>ph,photo=photos[+wide];
   const span=Math.min(w*.65,h*.43);
   const glove=Math.min(w*.49,h*.32);
   const start=span+(glove-span)*arrive;
   const fill=cover[index]*Math.max(w/pw,h/ph);
   const end=Math.min(w*.83,h*.59);
   const open=Math.min(w*.336,h*.408);
   const size=(start*Math.pow(fill/start,zoom)*Math.pow(end/start,ease(clamp((t-.52)/.23)))*(1-split)+open*split)*(1-.41*side);
   const x=heroX+delta*w*(.51+exit*.74)-px*size*zoom;
   const y=heroY+(side*.064+exit*side*.38)*h-py*size*zoom;
   const gap=Math.min(w*.321,size*.99)*split;
   const turn=Math.max(-4,Math.min(4,-delta*4-2.5*Math.sin(arrive*Math.PI)+1.5*Math.sin(Math.PI*split)));
   ctx.save();
   ctx.translate(x,y);ctx.rotate((-delta*13+4*Math.sin(Math.PI*arrive))*rad);
   ctx.scale(1-.1*side,1);
   const brightness=1-.29*side;
   if(brightness<.985)ctx.filter='brightness('+brightness+')';
   if(split>0){
    if(custom)ctx.drawImage(custom.rear,gap-size/2,-size/2,size,size);
    else ctx.drawImage(img,720,0,360,360,gap-size/2,-size/2,size,size)
   }
   if(photo){
    const cx=px*size*(1-split)*Math.cos(turn*.085),cy=py*size*(1-split);
    const width=pw*size*Math.cos(turn*.085),height=ph*size;
    ctx.fillStyle='#fff8ed';
    if(split>0)ctx.fillRect(cx-width*.55,cy-height*.55,width*1.1,height*1.22);
    ctx.drawImage(photo,cx-width/2,cy-height/2,width,height)
   }
   if(custom){
    ctx.translate(-gap,0);ctx.scale(Math.cos(turn*.085),1);
    ctx.drawImage(custom.front,-size/2,-size/2,size,size)
   }else front(img,turn,-size/2-gap,size);
   ctx.restore()
  }
 }
 return {update,paint,mode,frames,invalidate(){revision++},select(i){
  cursor=target=i;scrubbing=false;travel=null;
  caption(i);if(active)align();warm(i);request()
 }}
}
