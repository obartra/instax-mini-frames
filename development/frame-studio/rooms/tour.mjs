import * as T from 'three';
import {passage} from './passage.mjs';
import {softboxes} from './scenery.mjs';

export function tour(frames,load,assemble,dispose){
 const $=s=>document.querySelector(s),plate=$('.place');
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(37,1,.01,4);
 const renderer=new T.WebGLRenderer({canvas:$('canvas'),alpha:true,antialias:devicePixelRatio<1.5,powerPreference:'low-power'});
 const wide=matchMedia('(orientation:landscape) and (min-width:720px)'),reduce=matchMedia('(prefers-reduced-motion:reduce)');
 const order=Object.keys(frameWorlds);
 frames.sort((a,b)=>order.indexOf(a.family)-order.indexOf(b.family));
 const paintRoom=passage(renderer,frames,request);
 const sky=new T.HemisphereLight(0xfff7eb,0xbabdcb,1.2);
 const sun=new T.DirectionalLight(0xffe7c8,2.15),rim=new T.DirectionalLight(0xffddaa,2);
 scene.add(sky,sun,rim);rim.position.set(-2,1,-2);scene.environment=softboxes();scene.environmentIntensity=.6;
 const cache=new Map(),pictures={};
 let night=matchMedia('(prefers-color-scheme:dark)').matches,unit=1,last=-1,queued=0,position=0,rail=0,aspect=1;
 try{const value=sessionStorage.getItem('studio-light');if(value)night=value==='night'}catch{}
 function light(){
  $('#light').textContent=night?'☾':'☼';$('#light').setAttribute('aria-label',night?'Switch to day':'Switch to night');
  sky.intensity=night?.58:1.23;sun.color.setHex(night?0xffcb89:0xffefd8);rim.color.setHex(night?0x93bfff:0xffdeb4);
  scene.environmentIntensity=night?.33:.53
 }
 light();
 $('#light').onclick=()=>{night=!night;light();try{sessionStorage.setItem('studio-light',night?'night':'day')}catch{}request()};
 function request(){if(!queued)queued=requestAnimationFrame(draw)}
 async function ensure(i){
  const meta=frames[i];if(!meta||cache.has(i))return;
  const control=new AbortController(),entry={control};
  cache.set(i,entry);
  try{
   const ratio=meta.photo[3]>50?'wide':'tall';
   if(!pictures[ratio]){
    const img=new Image();img.src='coast-'+ratio+'.jpg';pictures[ratio]=img.decode().then(()=>img)
   }
   const [model,photo]=await Promise.all([load((meta.family==='rococo'?'small/':'')+meta.key+'.glb',control.signal,meta.key),pictures[ratio]]);
   if(control.signal.aborted){dispose(model);return}
   const group=new T.Group();
   entry.size=assemble(group,model,meta,meta.colors,photo);
   entry.balcony=meta.family==='mediterranean-balconies';
   entry.group=group;scene.add(group);
  }catch(e){if(!control.signal.aborted)entry.error=true}
  request()
 }
 function draw(){
  queued=0;
  position=T.MathUtils.clamp(scrollY/unit,0,frames.length-1);
  const i=Math.round(position),f=frames[i];
  if(last!==i){
   last=i;
   $('#count').textContent=String(i+1).padStart(2,'0')+' / '+frames.length;
   const family=frames.filter(row=>row.family===f.family);
   $('#family').textContent=frameWorlds[f.family][0]+'  ·  '+(family.indexOf(f)+1)+' / '+family.length+' ↗︎';
   $('header a').href='journeys.html#'+(f.family==='mediterranean-balconies'?f.room:f.family);$('#family').href='interiors.html?frame='+encodeURIComponent(f.key)+'#'+f.room;$('h1').textContent=f.title;
   document.title=f.title+' · '+frameWorlds[f.family][0];
   $('#make').href='./?'+new URLSearchParams({collection:f.family,frame:f.key,lesson:'start',tour:'1'});
   for(const [j,item] of cache)if(Math.abs(i-j)>1){
    item.control.abort();if(item.group){scene.remove(item.group);dispose(item.group)}cache.delete(j)
   }
   ensure(i)
  }
  const current=cache.get(i);
  if(current?.group||current?.error){ensure(i+1);ensure(i-1)}
  $('#status').hidden=!!current?.group;
  if(!current?.group)$('#status').textContent=current?.error?'Preview unavailable':'Loading frame…';
  $('#hint').style.opacity=String(Math.max(0,1-position*4));
  const landscape=wide.matches;
  const h=.7*Math.tan(T.MathUtils.degToRad(cam.fov*.5)),w=h*aspect;
  cam.position.set(0,0,.35);cam.lookAt(0,0,0);
  sun.position.set(-2,3.5,3);
  for(const [j,item] of cache){
   const g=item.group;if(!g)continue;
   const t=reduce.matches?0:position-j;
   g.visible=reduce.matches?i===j:Math.abs(t)<1.06;
   if(!g.visible)continue;
   const {x,y}=item.size;
   const scale=Math.min((landscape?.45:.72)*w/x,(landscape?.67:.41)*h/y);
   // Fixed focal length and one shallow turn about the
   // vertical axis. Reading the same scroll position always gives the same pose.
   g.scale.setScalar(scale);
   // Keep the two central frames on one constant-speed track. Only
   // accelerate a departing frame after it passes the halfway point.
   const edge=Math.max(0,Math.abs(t)-.5);
   const shift=t*(landscape?.81:.54)+Math.sign(t)*edge*edge*(landscape?.8:1.16);
   g.position.set(w*(landscape?-.2:0),h*((landscape?0:.065)+shift),0);
   g.rotation.set(-.025,t*.14-(item.balcony?0:.045),0,'YXZ');
  }
  const painted=paintRoom(position,Number(night),wide.matches,reduce.matches,scene,cam);
  if(!painted)plate.style.backgroundImage='url('+worldArt(f.family,aspect>=1.15,night)+')';
  plate.hidden=painted;
  renderer.render(scene,cam)
 }
 function resize(){
  const w=innerWidth,stable=$('#measure').offsetHeight||innerHeight;
  const h=wide.matches?innerHeight:stable;
  const ratio=Math.min(1.8,devicePixelRatio,Math.sqrt(900000/(w*h)));
  const rw=Math.round(w*ratio),rh=Math.round(h*ratio);
  if(renderer.domElement.width!==rw||renderer.domElement.height!==rh)
   renderer.setSize(rw,rh,false);
  aspect=cam.aspect=w/h;cam.updateProjectionMatrix();
  const next=Math.max(430,Math.round(stable*.94));
  if(unit===1){
   const key=location.hash.slice(1);position=Math.max(0,frames.findIndex(x=>x.key===key));
   if(location.search==='?return=1')try{
    const saved=JSON.parse(sessionStorage.getItem('tour-at'));
    if(saved?.key===key&&Number.isFinite(saved.at)&&Math.round(saved.at)===position)position=saved.at
   }catch{}
   if(history.state?.tour!=null)position=history.state.tour
  }
  document.body.style.height=(innerHeight+next*(frames.length-1))+'px';
  if(unit!==next){unit=next;scrollTo(0,Math.round(position*unit))}
  request()
 }
 history.scrollRestoration='manual';
 function remember(){history.replaceState({tour:position},'','#'+frames[Math.round(position)].key)}
 addEventListener('scroll',()=>{request();clearTimeout(rail);rail=setTimeout(remember,180)},{passive:true});
 addEventListener('resize',resize);addEventListener('pageshow',resize);reduce.addEventListener('change',request);
 for(const link of [$('#make'),$('#family')])link.addEventListener('click',()=>{remember();try{sessionStorage.setItem('tour-at',JSON.stringify({at:position,key:frames[last].key}))}catch{}});
 addEventListener('keydown',e=>{
  if(!['ArrowRight','ArrowLeft','PageDown','PageUp'].includes(e.key))return;
  e.preventDefault();scrollTo({top:(last+(['ArrowRight','PageDown'].includes(e.key)?1:-1))*unit,behavior:reduce.matches?'instant':'smooth'})
 });
 resize()
}
