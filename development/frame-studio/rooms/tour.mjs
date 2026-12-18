import * as T from 'three';
import {softboxes} from './scenery.mjs';

export function tour(frames,load,assemble,dispose,hinges){
 const $=s=>document.querySelector(s),plates=[...document.querySelectorAll('.place')];
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(37,1,.01,4);
 const renderer=new T.WebGLRenderer({canvas:$('canvas'),alpha:true,antialias:true,powerPreference:'low-power'});
 const wide=matchMedia('(orientation:landscape) and (min-width:720px)'),reduce=matchMedia('(prefers-reduced-motion:reduce)');
 const names={'space-age':'Space Age','greco-roman':'Greco-Roman','mediterranean-balconies':'Catalan balconies',brutalist:'Brutalist',rococo:'Rococo',kumiko:'Kumiko'};
 const order=Object.keys(names);
 frames.sort((a,b)=>order.indexOf(a.family)-order.indexOf(b.family));
 const sky=new T.HemisphereLight(0xfff7eb,0xbabdcb,1.2);
 const sun=new T.DirectionalLight(0xffe7c8,2.15),rim=new T.DirectionalLight(0xffddaa,2);
 scene.add(sky,sun,rim);rim.position.set(-2,1,-2);scene.environment=softboxes();scene.environmentIntensity=.6;
 const cache=new Map(),pictures={};
 let night=matchMedia('(prefers-color-scheme:dark)').matches,unit=1,last=-1,queued=0,position=0,rail=0;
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
   entry.pivots=hinges(model,meta);
   entry.group=group;scene.add(group);
  }catch(e){if(!control.signal.aborted)entry.error=true}
  request()
 }
 function draw(){
  queued=0;
  position=T.MathUtils.clamp(scrollY/unit,0,frames.length-1);
  const i=Math.round(position),d=position-i,f=frames[i],aspect=innerWidth/innerHeight;
  if(last!==i){
   last=i;
   $('#count').textContent=String(i+1).padStart(2,'0')+' / '+frames.length;
   $('#family').textContent=names[f.family];$('h1').textContent=f.title;
   document.title=f.title+' · '+names[f.family];
   $('#make').href='./?'+new URLSearchParams({collection:f.family,frame:f.key,lesson:'start',tour:'1'});
   for(const [j,item] of cache)if(Math.abs(i-j)>1){
    item.control.abort();if(item.group){scene.remove(item.group);dispose(item.group)}cache.delete(j)
   }
   ensure(i)
  }
  const current=cache.get(i);
  if(current?.group||current?.error){ensure(i+1);ensure(i-1)}
  $('#status').hidden=!!current?.group;
  $('#status').textContent=current?.error?'Preview unavailable':'Developing the print…';
  $('#hint').style.opacity=String(Math.max(0,1-position*3));
  const start=Math.floor(position),cross=reduce.matches?Number(position-start>=.5):T.MathUtils.smoothstep(position-start,.29,.71);
  const base=plates[start%2],next=plates[1-start%2];
  for(const [k,el] of [[start,base],[Math.min(start+1,frames.length-1),next]]){
   const src='hours/work/'+frames[k].room+'-'+(night?'night':'day')+'.webp';
   if(el.dataset.src!==src){el.dataset.src=src;el.style.backgroundImage='url('+src+')'}
  }
  base.style.zIndex='-2';next.style.zIndex='-1';base.style.opacity='1';next.style.opacity=cross;
  const travel=reduce.matches?0:Math.sin(d*Math.PI*2)*.34;
  const visible=wide.matches?.51:.82;
  if(!wide.matches)for(const el of plates)el.style.backgroundPosition=(50+travel*13)+'% 40%';
  cam.position.set(0,0,.35);cam.lookAt(0,0,0);
  sun.position.set(-2+4*travel,3.5,3);
  for(const [j,item] of cache){
   const g=item.group;if(!g)continue;
   const offset=position-j;
   g.visible=reduce.matches?i===j:Math.abs(offset)<.88;
   if(!g.visible)continue;
   const t=reduce.matches?0:offset,turn=T.MathUtils.smoothstep(Math.abs(t),.2,.79)*Math.sign(t);
   const balcony=item.pivots.length>0;
   const detail=frames[j].family==='kumiko'||frames[j].family==='rococo';
   const {x,y}=item.size;
   const h=.70*Math.tan(T.MathUtils.degToRad(cam.fov*.5)),w=h*aspect;
   const scale=Math.min(visible*w/x,(wide.matches?.73:.455)*h/y);
   g.scale.setScalar(scale*(1-.26*Math.abs(turn)));
   g.position.set(w*(wide.matches?-.2:turn*.13),h*((wide.matches?0:.065)+turn*((wide.matches?.64:.405)+.42*T.MathUtils.smoothstep(Math.abs(t),.54,.84))),-.055*Math.abs(turn)+.012*Math.cos(t*6.28));
   g.rotation.set(-.045+turn*.23+(detail?.09:0)*Math.sin(t*Math.PI*2),t*(balcony?.84:1.2)+(balcony?0:-.10),-turn*.065,'YXZ');
   for(const set of item.pivots)set(reduce.matches?145:145*(1-T.MathUtils.smoothstep(Math.abs(t),.07,.38)));
  }
  renderer.render(scene,cam)
 }
 function resize(){
  const w=innerWidth,h=innerHeight;
  const ratio=Math.min(1.8,devicePixelRatio,Math.sqrt(1180000/(w*h)));
  renderer.setSize(Math.round(w*ratio),Math.round(h*ratio),false);
  cam.aspect=w/h;cam.updateProjectionMatrix();
  const next=Math.max(430,Math.round(h*.94));
  if(unit===1){
   const key=location.hash.slice(1);position=Math.max(0,frames.findIndex(x=>x.key===key));
   if(location.search==='?return=1')try{
    const saved=JSON.parse(sessionStorage.getItem('tour-at'));
    if(saved?.key===key&&Number.isFinite(saved.at)&&Math.round(saved.at)===position)position=saved.at
   }catch{}
   if(history.state?.tour!=null)position=history.state.tour
  }
  document.body.style.height=(h+next*(frames.length-1))+'px';
  if(unit!==next){unit=next;scrollTo(0,Math.round(position*unit))}
  request()
 }
 history.scrollRestoration='manual';
 function remember(){history.replaceState({tour:position},'','#'+frames[Math.round(position)].key)}
 addEventListener('scroll',()=>{request();clearTimeout(rail);rail=setTimeout(remember,180)},{passive:true});
 addEventListener('resize',resize);addEventListener('pageshow',resize);reduce.addEventListener('change',request);
 $('#make').addEventListener('click',()=>{remember();try{sessionStorage.setItem('tour-at',JSON.stringify({at:position,key:frames[last].key}))}catch{}});
 addEventListener('keydown',e=>{
  if(!['ArrowRight','ArrowLeft','PageDown','PageUp'].includes(e.key))return;
  e.preventDefault();scrollTo({top:(last+(['ArrowRight','PageDown'].includes(e.key)?1:-1))*unit,behavior:reduce.matches?'instant':'smooth'})
 });
 resize()
}
