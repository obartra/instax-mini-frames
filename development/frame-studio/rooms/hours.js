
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
  dial.animate([{transform:'rotate(-48deg) scale(.82)'},{transform:'rotate(14deg) scale(1.11)',offset:.65},{transform:'rotate(0)'}],{duration:410,easing:'ease-out'})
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
  const p=animated()?Math.max(0,Math.min(1,(now-start)/530)):1,u=p*p*(3-2*p);
  setSplit(Math.round(from+(distance-from)*u));slideAmount=old+(slide-old)*u;
  showPose(yaw+turn*u,pitch+(tilt-pitch)*u);
  poseTimer=p<1?requestAnimationFrame(step):0
 }
 step(start)
}
function interruptPose(){cancelAnimationFrame(poseTimer);poseTimer=0}
mount.addEventListener('pointerdown',interruptPose,true);
split.oninput=()=>{interruptPose();slideAmount=0;setSplit(+split.value);showPose(...apartView())};
$('pullFilm').onclick=()=>moveBench(0,slideAmount>.5?0:1,-.17,.02);
$('frontPose').onclick=()=>moveBench(0,0,0,0);
$('rearPose').onclick=()=>moveBench(0,0,-Math.PI,0);
// Initial layout may arrive after the GLB. Let the opening motion finish.
new ResizeObserver(()=>{
 if(!bench.open||!assembly||poseTimer)return;
 if(+split.value)showPose(...apartView());else showPose()
}).observe(mount);
function checklist(open){
 $('benchModel').inert=$('benchTools').inert=$('benchScrub').inert=open;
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
 release();bench.showModal();$('benchModel').inert=$('benchTools').inert=$('benchScrub').inert=false;$('benchList').hidden=true;$('listOpen').setAttribute('aria-expanded','false');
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

// The current frame stays in its room. Only the bottom filmstrip changes.
const quickInfo=btn($('modelLine'),'Details',()=>{quickStop();route(family,hero)});
quickInfo.id='quickInfo';
const quick=document.createElement('section');
quick.id='quickEdit';quick.hidden=true;quick.setAttribute('aria-label','Edit frame');
quick.innerHTML='<div><div id="quickViews"></div><button id="quickUndo" aria-label="Undo color">↶</button><button id="quickDone">Done</button></div><div><select aria-label="Frame part" id="quickPart"></select><div id="quickPaint"></div><label id="wheelWrap"><input id="quickWheel" type="color" aria-label="Custom color"></label></div>';
$('arena').append(quick);
const marker=document.createElement('span');
marker.id='partMarker';marker.hidden=true;quick.before(marker);
let markerTimer;
function hideMarker(){clearTimeout(markerTimer);marker.hidden=true}
function placeMarker(x,y){
 hideMarker();
 if(!quickModel||level||x>innerWidth-86||quickPart.value.startsWith('back:'))return;
 marker.style.left=x+'px';marker.style.top=y+'px';marker.hidden=false
}
function findMarker(){
 hideMarker();
 if(level||hero.key!=='space-age-R08')return;
 markerTimer=setTimeout(()=>{
  if(!quickModel||!live)return;
  const box=grip.getBoundingClientRect(),y=box.top+.46*box.height;
  for(let i=0;i<19;i++){
   const x=box.left+box.width*(.77-i*.025);
   if(live.partAt(x,y)===quickPart.value){placeMarker(x,y);break}
  }
 },animated()?680:90)
}


let quickModel,quickMap,quickUndo=[],quickPart=$('quickPart');
function quickStop(redraw=true){
 if(!quickModel)return;
 hideMarker();const restore=quick.contains(document.activeElement)||document.activeElement===document.body;quickModel=null;quick.hidden=true;game.classList.remove('editing');
 if(redraw&&restore)$('playEdit').focus({preventScroll:true});
 if(redraw&&live)paintRack(quickMap);
 if(redraw){
  live?.orient?.(0,0,1,animated(),false);drawReel();highlight(rows.indexOf(hero))
 }
}
function quickColor(c,undo=false){
 if(!quickModel)return;
 if(!undo)quickUndo.push({map:quickMap,group:quickPart.value});
 quickMap=undo?c:{...quickMap,[quickPart.value]:c};
 if(mode==='shelf'&&Object.values(quickMap).every(owned))shelfEdits[hero.key]=quickMap;
 else{
  if(mode!=='trial')priorMode=mode;
  trials[hero.key]=quickMap;mode='trial';store('mode',mode)
 }
 remember();paintRack(quickMap);quickMark()
}
function quickMark(){
 const color=quickMap[quickPart.value];
 $('quickWheel').value=color.hex;
 quickPart.style.setProperty('--paint',color.hex);
 quickPart.title=color.name;
 marker.textContent=quickPart.selectedOptions[0].text;

 for(const b of $('quickPaint').children)b.setAttribute('aria-pressed',b.dataset.hex===color.hex);
 $('quickUndo').disabled=!quickUndo.length
}
function quickView(i){
 const back=frontFirst(hero).find(g=>g.startsWith('back:'));
 if(i===3&&back)quickPart.value=back;
 else if(i!==3&&quickPart.value===back)quickPart.selectedIndex=0;
 quickMark();
 const [,x,y,z=1]=cameraStops[i];
 live?.orient?.(x,y,z,animated());findMarker();
 [...$('quickViews').children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
}
function quickStart(){
 const keyEntry=document.activeElement?.matches(':focus-visible');
 if(quickModel){quickStop();return}
 if(!live?.orient||committing){route(family,committing&&peeked?peeked:hero);return}
 leaveReel();pauseFilm();px=py=tx=ty=0;progress=1;renderPose();label();
 quickModel=hero;quickUndo=[];quickMap=palette(hero);
 const parts=frontFirst(hero);
 quickPart.replaceChildren();
 for(const g of parts)quickPart.add(new Option(hero.key==='space-age-R08'&&!g.startsWith('back:')?(g==='Tangerine'?'Rim':'Shell'):describe(hero,g)||g,g));
 const views=$('quickViews');views.replaceChildren();
 cameraStops.forEach(([name],i)=>btn(views,name,()=>quickView(i)));
 const paint=$('quickPaint');paint.replaceChildren();
 const seen=new Set();
 for(const c of [...state.stock,...Object.values(quickMap),...Object.values(targets)]){
  if(!c?.hex||seen.has(c.hex))continue;
  seen.add(c.hex);
  const b=btn(paint,'',()=>quickColor(c));b.title=c.name;b.setAttribute('aria-label',c.name);
  b.dataset.hex=c.hex;b.style.setProperty('--paint',c.hex);
  b.onpointerenter=e=>{if(e.pointerType==='mouse'&&quickModel)paintRack({...quickMap,[quickPart.value]:c})};
  b.onpointerleave=()=>{if(quickModel)paintRack(quickMap)}
 }
 quick.hidden=false;paint.scrollLeft=views.scrollLeft=0;game.classList.add('editing');quickMark();quickView(0);
 if(keyEntry)views.firstChild.focus({preventScroll:true});
 if(animated())quick.animate([{translate:'0 25px',opacity:0},{translate:'0 0',opacity:1}],{duration:230,easing:ease})
}
quickPart.onchange=()=>{quickMark();quickView(quickPart.value.startsWith('back:')?3:0)};
$('quickDone').onclick=quickStop;
$('quickUndo').onclick=()=>{if(quickUndo.length){
 const last=quickUndo.pop();quickPart.value=last.group;quickColor(last.map,true);findMarker()
}};
$('quickWheel').onchange=e=>quickColor({name:'Custom',hex:e.target.value.toUpperCase()});
