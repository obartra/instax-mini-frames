
const bench=$('bench'), lighting=matchMedia('(prefers-color-scheme: dark)');
const lightModes=['Auto','Day','Night'];
let lightMode=read('hours','Auto'), daylight;
if(!lightModes.includes(lightMode))lightMode='Auto';
window.orbitImage=wide=>'hours/'+(wide?'orbit':'tall')+'-'+daylight+'.webp';
let lightSerial=0;
async function updateLight(){
 const serial=++lightSerial;
 const last=daylight;
 daylight=lightMode==='Auto'?(lighting.matches?'night':'day'):lightMode.toLowerCase();
 for(const b of game.querySelectorAll('.lightChoice')){
  const next=daylight==='day'?'Night':'Day';
  b.textContent=lightMode;
  if(!b.nextElementSibling){
   const reset=btn(b.parentElement,'Auto',()=>{lightMode='Auto';store('hours',lightMode);updateLight()});
   reset.className='autoLight';reset.setAttribute('aria-label','Follow system appearance')
  }
  b.nextElementSibling.hidden=lightMode==='Auto';
  b.setAttribute('aria-label','Lighting: '+lightMode+' ('+daylight+'). Change to '+next);
  b.title='Lighting · Auto / Day / Night';
  b.onclick=()=>{
   lightMode=next;store('hours',lightMode);updateLight()
  }
 }
 const workshop=bench.open;
 if(workshop&&last!==daylight){
  const plate=new Image();plate.src='hours/bench-'+daylight+'.webp';
  try{await plate.decode()}catch{}
  if(serial!==lightSerial)return
 }
 game.dataset.light=daylight;
 if(!last||last===daylight||level!==0)return;
 if(bench.open)assembly?.workLight(daylight==="night",animated());
 if(playing&&!bench.open){scene(0);live?.relight?.(animated())}
 if(playing&&animated()){
  const dial=(bench.open?bench:$('playback')).querySelector('.lightChoice');
  dial.animate([{transform:'scale(1)'},{transform:'scale(.86)',offset:.18},{transform:'scale(1.08)',offset:.56},{transform:'scale(1)'}],{duration:480,easing:'ease-out'})
 }
}
updateLight();lighting.addEventListener('change',updateLight);
let benchTicket=0,assembly,slideAmount=0,poseTimer=0;
const split=$('separate'),mount=$('benchCanvas');
function setSplit(v){
 split.value=v;split.setAttribute('aria-valuetext',v===0?'Together':v===100?'Apart':v+'% apart');
}
function apartView(){
 return mount.clientHeight>mount.clientWidth?[-.49,-.72]:[-.67,-.09]
}
function showPose(angle,tilt){
 assembly?.fit(split.value/100,slideAmount,angle,tilt);
 $('pullFilm').textContent=slideAmount>.5?'Insert photo':'Slide photo';
 $('benchHint').textContent=slideAmount>.5?'Insert from below':+split.value?'Drag to turn':'Back stays fixed';
}
function moveBench(distance,slide,angle,tilt){
 cancelAnimationFrame(poseTimer);
 const [yaw,pitch]=assembly.angles();
 const turn=Math.atan2(Math.sin(angle-yaw),Math.cos(angle-yaw));
 const from=+split.value,old=slideAmount,start=performance.now();
 function step(now){
  const p=animated()?Math.min(1,(now-start)/530):1,u=p*p*(3-2*p);
  setSplit(Math.round(from+(distance-from)*u));slideAmount=old+(slide-old)*u;
  showPose(yaw+turn*u,pitch+(tilt-pitch)*u);
  if(p<1)poseTimer=requestAnimationFrame(step)
 }
 step(start)
}
split.oninput=()=>{cancelAnimationFrame(poseTimer);slideAmount=0;setSplit(+split.value);showPose(...apartView())};
$('pullFilm').onclick=()=>moveBench(0,slideAmount>.5?0:1,-.17,.02);
$('frontPose').onclick=()=>moveBench(0,0,0,0);
$('rearPose').onclick=()=>moveBench(0,0,-Math.PI,0);
new ResizeObserver(()=>{if(bench.open&&assembly){cancelAnimationFrame(poseTimer);if(+split.value)showPose(...apartView());else showPose()}}).observe(mount);
function checklist(open){
 $('benchModel').inert=$('benchBar').inert=open;
 $('benchList').hidden=!open;$('listOpen').setAttribute('aria-expanded',open);
 if(open)$('hideList').focus();else $('listOpen').focus()
}
$('listOpen').onclick=()=>checklist($('benchList').hidden);
$('hideList').onclick=()=>checklist(false);
bench.oncancel=e=>{if(!$('benchList').hidden){e.preventDefault();checklist(false)}};
$('benchExit').onclick=()=>bench.close();
window.addEventListener('popstate',()=>{
 if(bench.open&&!history.state?.workshop)bench.close();
 else if(!bench.open&&history.state?.workshop&&playing&&level===0&&hero?.key==='space-age-R08')$('makeEgg').click()
});
bench.onclose=()=>{
 if(history.state?.workshop)history.back();
 ++benchTicket;cancelAnimationFrame(poseTimer);assembly=null;
 window.dropFrame?.();mount.replaceChildren();delete mount.dataset.ready;
 if(playing&&!focus.open){scene(level);pick(rows.indexOf(hero));$('makeEgg').focus({preventScroll:true})}
};
$('makeEgg').onclick=async()=>{
 if(hero?.key!=='space-age-R08'||mixing)return;
 if(!history.state?.workshop)history.pushState({...history.state,workshop:true},'',location.href);
 const r=hero,ticket=++benchTicket,colors=palette(r);
 release();bench.showModal();$('benchModel').inert=$('benchBar').inert=false;$('benchList').hidden=true;$('listOpen').setAttribute('aria-expanded','false');
 bench.dataset.phase='loading';slideAmount=0;setSplit(100);
 const [face,lip,back]=assets[r.key].groups.map(g=>colors[g]);
 $('printColors').textContent='Front · '+(face.hex===lip.hex?face.name:face.name+' then '+lip.name)+'   /   Back · '+back.name;
 $('benchHint').textContent='Opening model…';
 function fallback(){
  if(ticket!==benchTicket)return;
  assembly=null;cancelAnimationFrame(poseTimer);mount.replaceChildren();
  $('benchStill').src='hours/parts.webp';bench.dataset.phase='still';$('benchHint').textContent='Kit overview · 3D off'
 }
 try{
  if(lite()){fallback();return}
  const [,photo]=await Promise.all([loadViewer(),getPhoto(r)]);
  if(ticket!==benchTicket)return;
  const control=await window.turnFrame(mount,assets[r.key],hexes(colors),photo.c,{bench:true,failed:fallback});
  if(!control||ticket!==benchTicket)return;
  assembly=control;assembly.workLight(daylight==='night',false);bench.dataset.phase='ready';setSplit(animated()?0:100);moveBench(100,0,...apartView())
 }catch{fallback()}
};
