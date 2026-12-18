
const bench=$('bench'), lighting=matchMedia('(prefers-color-scheme: dark)');
let daylight,manualLight;
try{
 if(performance.getEntriesByType('navigation')[0]?.type==='reload')sessionStorage.removeItem('studio-light');
 const saved=sessionStorage.getItem('studio-light');
 if(['day','night'].includes(saved))manualLight=saved
}catch{}
window.orbitImage=wide=>'hours/'+(wide?'orbit':'tall')+'-'+daylight+'.webp';

function updateLight(){
 const last=daylight;
 daylight=manualLight??(lighting.matches?'night':'day');
 for(const b of game.querySelectorAll('.lightChoice')){
  const next=daylight==='day'?'night':'day';
  b.title='Switch to '+next;
  b.setAttribute('aria-label',b.title);
  b.onclick=()=>{manualLight=next;try{sessionStorage.setItem('studio-light',next)}catch{}updateLight()}
 }
 game.dataset.light=daylight;
 if(!last||last===daylight)return;
 if(bench.open){
  setRoomLight(bench.dataset.room,daylight);
  $('workDoor').getAnimations().forEach(a=>a.cancel());
  assembly?.workLight(daylight==="night",animated())
 }
 if(playing&&!bench.open){if(!level)scene(0);live?.relight?.(animated(),daylight==='night')}
 if(playing&&animated()){
  const dial=(bench.open?bench:$('playback')).querySelector('.lightChoice');
  dial.animate([{transform:'rotate(-48deg) scale(.82)'},{transform:'rotate(14deg) scale(1.11)',offset:.65},{transform:'rotate(0)'}],{duration:410,easing:'ease-out'})
 }
}
updateLight();lighting.addEventListener('change',()=>{if(!manualLight)updateLight()});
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
 const label=slideAmount>.5?'Insert photo':'Slide photo';
 if($('pullFilm').textContent!==label)$('pullFilm').textContent=label;
 const hint=slideAmount>.5?'Insert from '+filmSide(hero):+split.value?'Drag to turn':'Back stays fixed';
 if($('benchHint').textContent!==hint)$('benchHint').textContent=hint;
}
function moveBench(distance,slide,angle,tilt){
 cancelAnimationFrame(poseTimer);
 const [yaw,pitch]=assembly.angles();
 const turn=Math.atan2(Math.sin(angle-yaw),Math.cos(angle-yaw));
 const from=+split.value,old=slideAmount;
 // Start on the first render tick. A slow canvas mount must not consume
 // the animation before the assembled frame has been painted.
 let start;
 function step(now){
  start??=now;
  const p=animated()?Math.max(0,Math.min(1,(now-start)/530)):1,u=p*p*(3-2*p);
  setSplit(Math.round(from+(distance-from)*u));slideAmount=old+(slide-old)*u;
  showPose(yaw+turn*u,pitch+(tilt-pitch)*u);
  poseTimer=p<1?requestAnimationFrame(step):0
 }
 if(animated()){
  showPose(yaw,pitch);
  poseTimer=requestAnimationFrame(step)
 }else step(performance.now())
}
function interruptPose(){cancelAnimationFrame(poseTimer);poseTimer=0}
mount.addEventListener('pointerdown',interruptPose,true);
mount.addEventListener('keydown',e=>{
 if(['Home','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))interruptPose()
},true);
split.oninput=()=>{interruptPose();slideAmount=0;setSplit(+split.value);showPose(...apartView())};
$('pullFilm').onclick=()=>moveBench(0,slideAmount>.5?0:1,-.17,.02);
$('frontPose').onclick=()=>moveBench(0,0,0,0);
$('rearPose').onclick=()=>moveBench(0,0,-Math.PI,0);
// Initial layout may arrive after the GLB. Let the opening motion finish.
new ResizeObserver(()=>{
 if(!bench.open||!assembly||poseTimer)return;
 if(bench.classList.contains('guided')){resizeLesson();return}
 showPose()
}).observe(mount);
// The mold tour borrows the assembly renderer. Tool data is fetched only
// for the active step, never on a collection landing page.
const castingSteps=[
 ['Cavity tray','Start with the supplies list, then print the cavity tray and make the first silicone half.','formA'],
 ['Lid tray','Cast the second half separately. Let both halves cure, then check that the keys line up.','formB'],
 ['Cast back','Fill the fork tips and spring channels first. Roll the lid down, keeping the seven vents clear.','standard'],
 ['Bonding guide','Dry-fit the cured back. Use the guide to press the fixed contacts, keeping the photo slot clear.','act']
];
let castIndex=0,castRequest=0,assemblyHeading;
function heading(number,title){
 bench.querySelector('#benchTitle small').textContent=number;
 bench.querySelector('#benchTitle h2').textContent=title
}
async function castStep(index){
 const id=++castRequest;
 castIndex=(index+castingSteps.length)%castingSteps.length;
 const [name,text,still]=castingSteps[castIndex];
 heading('CAST A BACK  /  '+pad(castIndex+1)+' OF 04',name);
 $('castCaption').textContent=text;
 const img=$('castFallback');
 // Hold the last rendered step until the replacement is usable.
 if(assembly)try{
  const res=await fetch('casting/'+castIndex+'.json');
  if(!res.ok)throw Error(res.status);
  const data=await res.json();
  if(id!==castRequest||!assembly)return;
  assembly.cast(data,name);mount.style.visibility='';img.hidden=true;
  return
 }catch{}
 const next=new Image();next.src='casting/'+still+'.webp';
 try{await next.decode()}catch{return}
 if(id!==castRequest)return;
 img.alt=name;img.src=next.src;img.hidden=false;mount.style.visibility='hidden'
}
// Mount the same illustrated guide as the casting page, only on request.
// Keep the renderer and the selected tray alive while reading.
const castBook=$('castBook');
function readCasting(){
 if(castBook.open)return;
 const reader=document.createElement('iframe');
 reader.id='castReader';reader.title='Cast a frame back';
 const side=filmSide(hero);
 Object.assign(reader.dataset,{
  title:hero.title,frame:hero.key,family:hero.family,light:daylight,stage:castIndex,
  edge:side==='above'?'at the top':side==='below'?'at the bottom':'on the left as seen from the front',
  kit:$('workKit').href
 });
 reader.src=$('readCast').href;
 reader.addEventListener('finishGuide',e=>{
  if(Number.isInteger(e.detail))castStep(e.detail);
  closeCastingGuide()
 });
 castBook.replaceChildren(reader);castBook.showModal()
}
function closeCastingGuide(){
 if(history.state?.castGuide)history.back();
 else castBook.close()
}
$('readCast').onclick=e=>{
 if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 e.preventDefault();
 history.pushState({...history.state,castGuide:true},'',location.href);
 readCasting()
};
castBook.oncancel=e=>{e.preventDefault();closeCastingGuide()};
castBook.onclose=()=>{if(!castBook.open)castBook.replaceChildren()};
function switchCasting(active){
 interruptPose();
 if(!$('benchList').hidden)checklist(false);
 bench.classList.toggle('casting',active);
 if(active){castStep(castIndex);return}
 ++castRequest;mount.style.visibility='';$('castFallback').hidden=true;
 if(!bench.open||!assemblyHeading)return;
 heading(...assemblyHeading);
 assembly?.cast(null)
}
const roomNames={
 'space-age':'Officina 72',rococo:'L’Atelier Royal','greco-roman':'The Sculptor’s Courtyard',
 kumiko:'The Joiner’s Studio',brutalist:'The Casting Room',
 C01:'The Cartographer’s Library',C02:'The Print Shop',C03:'El Despatx',C04:'The Ceramics Studio',
 C05:'The Guitar Maker’s Studio',C06:'The Glass Studio',C07:'The Weaving Room',C08:'The Botanical Studio'
};
function studioKey(r){
 return r.family==='mediterranean-balconies'?r.key.split('-').pop():r.family
}
const visitedRooms=new Set();
// Start loading on intent. Keep the last scene visible through the first
// compositor frames, including on touch where there is no advance hover.
const roomImages=new Map();
function warmRoom(key,entry=false){
 const src='hours/work/'+key+'-'+daylight+(entry?'-entry':'')+'.webp';
 if(!roomImages.has(src)){
  const img=new Image();img.src=src;
  roomImages.set(src,img.decode().then(()=>img,()=>{roomImages.delete(src);return null}));
  if(roomImages.size>4)roomImages.delete(roomImages.keys().next().value)
 }
 return roomImages.get(src)
}
const workWait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
let returnCover,returnPending=false,reenter=false;
function setRoomLight(key,time){
 $('workRoom').style.setProperty(time==='day'?'--sunlit':'--moonlit','url(hours/work/'+key+'-'+time+'.webp)')
}
async function openSet(r,ticket){
 const key=studioKey(r),door=$('workDoor'),room=$('workRoom');
 returnCover?.remove();
 bench.dataset.world=r.family;
 bench.dataset.room=key;
 for(const node of [door,room,$('benchModel'),bench])node.getAnimations().forEach(a=>a.cancel());
 // Load only the visible plate while the entry and model compete for time.
 room.style.setProperty('--sunlit','none');room.style.setProperty('--moonlit','none');
 setRoomLight(key,daylight);
 setTimeout(()=>{
  if(bench.open&&ticket===benchTicket)setRoomLight(key,daylight==='day'?'night':'day')
 },1500);
 door.style.backgroundImage='';
 room.style.translate='0 0';
 bench.style.opacity='';
 if(!animated())return;
 const first=!visitedRooms.has(key),time=daylight;
 const ready=warmRoom(key);
 const approach=first?warmRoom(key,true):null;
 bench.style.opacity='0';
 const entry=await Promise.race([approach||ready.then(()=>null),workWait(90)]);
 // On slow links, fade the bench in over the threshold once it has decoded.
 if(!entry)await Promise.race([ready,workWait(65)]);
 if(!bench.open||ticket!==benchTicket)return;
 const fly=entry&&time===daylight&&animated();
 bench.style.opacity='';
 if(!animated())return;
 if(fly){
  visitedRooms.add(key);
  door.style.backgroundImage='url('+entry.src+')';
  const direction=['rotate(-2deg)','translateX(-4%)','translateY(2%)','translateY(3%)','translateX(2%)','translateY(-4%)'][level];
  door.animate([{opacity:1,transform:direction+' scale(1.09)'},{opacity:1,offset:.32},{opacity:0,transform:'scale(1.48)'}],{duration:490,easing:'cubic-bezier(.3,0,.25,1)'})
 }
 // The dialog itself never scales. Buttons are stable targets from frame one.
 room.animate([{transform:'scale(1.01)'},{transform:'scale(1.05)'}],{duration:fly?520:250,easing:'ease-out'});
 const fade=bench.animate([{opacity:0},{opacity:1}],{duration:135,easing:'ease-out'});
 await Promise.race([fade.finished.catch(()=>{}),workWait(165)])
}
function coverReturn(){
 if(!animated())return;
 const opacity=getComputedStyle(bench).opacity;
 if(+opacity===0)return;
 const layer=returnCover=document.createElement('div'),matte=document.createElement('div');
 const room=$('workRoom'),view=getComputedStyle(room),start=view.transform;
 layer.className='benchReturn';
 layer.append(matte);
 // Keep the current blend and pan, even if the light switch or entry is mid-flight.
 matte.style.translate=view.translate;
 for(const pseudo of ['::before','::after']){
  const plate=getComputedStyle(room,pseudo);
  if(+plate.opacity===0)continue;
  const image=document.createElement('span');
  image.style.backgroundImage=plate.backgroundImage;
  image.style.backgroundPosition=plate.backgroundPosition;
  image.style.opacity=plate.opacity;
  matte.append(image)
 }
 const door=getComputedStyle($('workDoor'));
 if(+door.opacity>0){
  const entry=document.createElement('span');
  for(const prop of ['backgroundImage','backgroundPosition','opacity','transform'])entry.style[prop]=door[prop];
  layer.append(entry)
 }
 layer.style.setProperty('--shade',getComputedStyle($('workSet'),'::after').backgroundImage);
 game.append(layer);
 matte.animate([{transform:start},{transform:'scale(1)'}],{duration:285,easing:'ease-out'});
 const depart=layer.animate([{opacity},{opacity:0}],{duration:235,delay:50,easing:'ease-out',fill:'both'});
 depart.finished.then(()=>layer.remove(),()=>layer.remove())
}
bench.onpointermove=e=>{
 if(e.pointerType==='mouse'&&animated())$('workRoom').style.translate=((.5-e.clientX/innerWidth)*2)+'% '+((.5-e.clientY/innerHeight)*2)+'%'
};
let modeKey,assemblyPose;
const workModes=['printKey','assembleKey','castOpen','careKey'];
function workMode(key){
 if(modeKey===key)return;
 if(modeKey==='assembleKey'&&assembly)assemblyPose=[+split.value,slideAmount,...assembly.angles()];
 modeKey=key;
 if(!$('benchList').hidden)checklist(false);
 const cast=key==='castOpen',care=key==='careKey',print=key==='printKey';
 if(cast!==bench.classList.contains('casting'))switchCasting(cast);
 for(const id of workModes)$(id).setAttribute('aria-pressed',id===key);
 $('workNotes').hidden=!(print||care);
 $('printNotes').hidden=!print;
 $('careNotes').hidden=!care;
 $('benchBar').hidden=print||care;
 bench.classList.toggle('reading',print||care);
 $('workNotes').scrollTop=0;
 if(bench.dataset.phase==='loading')$('demoSlide').style.display='none';
 if(assembly&&!cast)moveBench(...(print||care?[0,0,0,0]:(assemblyPose||[100,0,...apartView()])))
}
for(const id of workModes)$(id).onclick=()=>workMode(id);
$('demoSlide').onclick=()=>{workMode('assembleKey');$('pullFilm').focus();moveBench(0,1,-.17,.02)};
function workReady(){
 if(guided()){assemblyPose=[100,0,...apartView()];showLesson();return}
 $('castOpen').disabled=false;
 $('demoSlide').style.display=assembly?'':'none';
 if(!assembly)return;
 const open=modeKey==='assembleKey';
 const target=open?[100,0,...apartView()]:[0,0,0,0];
 assemblyPose=[100,0,...apartView()];
 if(animated())$('benchModel').animate([{opacity:0,transform:'scale(.95)'},{opacity:1,transform:'scale(1)'}],{duration:175,easing:'ease-out'});
 moveBench(...target)
}
for(const action of ['pointerenter','focus','touchstart'])$('makeEgg').addEventListener(action,()=>{
 if(!hero)return;
 const key=studioKey(hero);
 warmRoom(key);
 if(animated()&&!visitedRooms.has(key))warmRoom(key,true)
});
$('castPrev').onclick=()=>castStep(castIndex-1);
$('castNext').onclick=()=>castStep(castIndex+1);

function checklist(open){
 $('benchModel').inert=$('benchTools').inert=$('benchScrub').inert=open;
 $('benchList').hidden=!open;$('listOpen').setAttribute('aria-expanded',open);
 if(open)$('hideList').focus();else $('listOpen').focus()
}
$('listOpen').onclick=()=>checklist($('benchList').hidden);
$('hideList').onclick=()=>checklist(false);
bench.oncancel=e=>{e.preventDefault();if(bench.classList.contains("guided")){leaveLesson();return}if(!$('benchList').hidden)checklist(false);else exitWorkshop()};
function exitWorkshop(){
 coverReturn();
 bench.close()
}
$('benchExit').onclick=exitWorkshop;
window.addEventListener('popstate',()=>{
 returnPending=false;
 if(lessonHistory())return;
 if(castBook.open&&!history.state?.castGuide)castBook.close();
 if(bench.open&&history.state?.castGuide){
  if(modeKey!=='castOpen')workMode('castOpen');
  readCasting();return
 }
 if(reenter){reenter=false;$('makeEgg').click();return}
 if(bench.open&&!history.state?.workshop)exitWorkshop();
 else if(!bench.open&&history.state?.workshop&&playing&&hero)$('makeEgg').click()
});
bench.onclose=()=>{
 if(bench.open)return;
 resetLesson();
 bench.style.opacity='';
 if(bench.classList.contains('casting'))switchCasting(false);
 if(history.state?.workshop){returnPending=true;history.back()}
 ++benchTicket;interruptPose();assembly=null;
 window.dropFrame?.();mount.replaceChildren();delete mount.dataset.ready;
 if(playing&&!focus.open){scene(level);pick(rows.indexOf(hero));$('makeEgg').focus({preventScroll:true})}
};
function filmSide(r){
 const meta=assets[r.key];
 return meta.sheet[3]>meta.sheet[4]?'the left':meta.reverseBack?'above':'below'
}
const checks=new Map();
$('makeEgg').onclick=async()=>{
 if(!hero||mixing||bench.open)return;
 if(returnPending){reenter=true;return}
 // An immediate re-entry can precede the dialog's queued close event.
 if(assembly){interruptPose();assembly=null}
 if(bench.classList.contains('casting'))switchCasting(false);
 if(committing&&peeked)hero=peeked;
 leaveReel();pauseFilm();cancelAnimationFrame(clock);
 if(!history.state?.workshop)history.pushState({...history.state,workshop:true},'',location.href);
 const r=hero,ticket=++benchTicket,colors=palette(r);
 modeKey=null;assemblyPose=null;castIndex=0;
 bench.dataset.phase='loading';bench.showModal();
 const entrance=openSet(r,ticket);
 workMode('assembleKey');$('benchModel').inert=$('benchTools').inert=$('benchScrub').inert=false;$('benchList').hidden=true;$('listOpen').setAttribute('aria-expanded','false');
 slideAmount=0;setSplit(100);
 const meta=assets[r.key],egg=r.key==='space-age-R08';
 bench.setAttribute('aria-label',r.title+' assembly');
 assemblyHeading=[roomNames[studioKey(r)],r.title];
 heading(...assemblyHeading);$('castOpen').disabled=true;
 bench.querySelector('#benchFoot a').href=meta.download;
 bench.querySelector('#benchList small').textContent=r.title+'  /  BUILD NOTES';
 $('printColors').textContent=kitLines(r,colors).join('\n');
 const steps=bench.querySelectorAll('#benchList label');
 const first=steps[0].querySelector('span');
 if(!first.dataset.egg)first.dataset.egg=first.innerHTML;
 first.innerHTML=first.dataset.egg;
 if(!egg){
  const notes=[
   'Follow the layer changes in the kit. Keep the raised trim attached to the front.',
   'Print the mat separately. Dry-fit it between the relief and the photo.',
   'Keep the column details facing out. Align the back with the opening.',
   Object.keys(r.recipe).some(p=>p.startsWith('Shutter'))?
    'Lay out the wall, trim and railing. Check shutter travel before fitting the railing.':
    'Dry-fit the wall and trim. Line up the railing with the slab before bonding.',
   'Keep the lattice aligned with its surround as you assemble the front.',
   'Orient the relief to match the preview. Check the off-center opening before bonding.'
  ];
  first.innerHTML='<b>Prepare the printed parts</b>'+notes[level]
 }
 $('workKit').href=meta.download;
 $('workColors').textContent=$('printColors').textContent;
 $('printNotes').querySelector('details').open=false;
 const printing=[
  'Start the front at 0.18 mm, then use 0.08 mm layers. Follow the color changes in the kit.',
  'Print the relief and mat separately. Use the alignment sheet at actual size before bonding the mat.',
  'Use one filament for the front and back. Print both pieces at their original scale.',
  'Lay out the façade, trim and railing as separate parts. Match each filament slot to the part list below.',
  'Print the base first. For two colors, change filament when the raised lattice begins.',
  'Use one filament for both pieces. The back already includes the rails and retainers.'
 ];
 $('partNotes').textContent=egg?first.lastChild.textContent:printing[level];
 $('entryHint').textContent='Facing the front, insert the photo from '+filmSide(r)+'.';
 steps[3].querySelector('span').innerHTML='<b>Slide in the photo</b>Once cured, insert the untrimmed Instax Mini print from '+filmSide(r)+', as seen from the front.';
 steps.forEach((row,i)=>{
  const input=row.querySelector('input'),key=r.key+':'+i;
  input.checked=!!checks.get(key);input.onchange=()=>checks.set(key,input.checked)
 });
 $('pullFilm').textContent='Slide photo';$('benchStill').removeAttribute('src');
 $('benchStill').alt=r.title+' preview';
 $('benchHint').textContent='Opening model…';
 function fallback(){
  if(ticket!==benchTicket)return;
  assembly=null;cancelAnimationFrame(poseTimer);mount.replaceChildren();
  bench.dataset.phase='still';workReady();$('benchHint').textContent='Kit overview · 3D off';
  if(modeKey==='castOpen')castStep(castIndex);
  if(egg)$('benchStill').src='hours/parts.webp';
  else{
   const canvas=document.createElement('canvas');mount.append(canvas);
   tint(canvas,r,colors,1).then(()=>{if(ticket===benchTicket&&canvas.width){
    $('benchStill').src=canvas.toDataURL();canvas.remove()
   }})
  }
 }
 try{
  await entrance;
  if(!bench.open||ticket!==benchTicket)return;
  release();
  if(lite()&&!guided()){fallback();return}
  const [,photo]=await Promise.all([loadViewer(),getPhoto(r)]);
  if(ticket!==benchTicket)return;
  const control=await window.turnFrame(mount,assets[r.key],hexes(colors),photo.c,{bench:true,instant:!animated(),file:(!rich()&&r.family==='rococo'?'small/':'')+r.key+'.glb',failed:fallback});
  if(!control||ticket!==benchTicket)return;
  assembly=control;assembly.workLight(daylight==='night',false);bench.dataset.phase='ready';setSplit(animated()?0:100);workReady()
 }catch{fallback()}
};

// The current frame stays in its room. Only the bottom filmstrip changes.
const quickInfo=btn($('modelLine'),'Details',()=>{quickStop();route(family,hero)});
quickInfo.id='quickInfo';
const quick=document.createElement('section');
quick.id='quickEdit';quick.hidden=true;quick.setAttribute('aria-label','Edit frame');
quick.innerHTML='<div><div id="quickViews"></div><button id="quickUndo" aria-label="Undo color"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 4 3 10l6 6M4 10h10a5 5 0 0 1 0 10h-3"/></svg></button><button id="quickDone">Done</button></div><div><select aria-label="Frame part" id="quickPart"></select><div id="quickPaint"></div><label id="wheelWrap"><input id="quickWheel" type="color" aria-label="Custom color"></label></div>';
$('arena').append(quick);
// One familiar mixing control, shared by the editor and the spool rack.
const vortex='<svg class="vortex" aria-hidden="true" viewBox="-20 -20 40 40">'+
 ['#fd5741','#ff8b24','#ffcf34','#cfeb41','#53cb77','#19cdb5','#2cb2f4','#476aff','#8144ea','#ca43ea','#ff489e','#fe4662'].map((c,i)=>
  '<path transform="rotate('+i*30+')" fill="'+c+'" d="M0 -19A19 19 0 0 1 10 -16.2Q-7 -13 0 0Q-13 -8 0 -19"/>').join('')+
 '<circle r="8.5" fill="#201c25"/><path d="M-4 0H4M0 -4V4" stroke="#fff" stroke-width="1.7" stroke-linecap="round"/></svg>';
for(const el of [$('wheelWrap'),$('newThread').parentElement]){
 if(el.firstChild.nodeType===3)el.firstChild.remove();
 el.insertAdjacentHTML('afterbegin',vortex)
}
// Align the strip to whole swatches even when the part label changes width.
const paintStrip=$('quickPaint');
new ResizeObserver(([entry])=>{
 const w=entry.contentRect.width;
 if(w)paintStrip.style.setProperty('--slot',100/Math.max(1,Math.floor(w/42))+'%')
}).observe(paintStrip);
paintStrip.addEventListener('wheel',e=>{
 if(e.ctrlKey||Math.abs(e.deltaX)>=Math.abs(e.deltaY))return;
 e.preventDefault();
 paintStrip.scrollBy({left:Math.sign(e.deltaY)*paintStrip.firstElementChild.offsetWidth})
},{passive:false});
// Audition whole palettes without writing a trial until the user keeps one.
const mixes=btn($('modelLine'),'Combos',()=>mixPanel.hidden?openMix():endMix());
mixes.id='colorMix';mixes.setAttribute('aria-expanded','false');
const mixPanel=document.createElement('div');
mixPanel.id='mixPanel';mixPanel.hidden=true;quick.append(mixPanel);
const mixList=document.createElement('div');mixList.id='mixList';
new ResizeObserver(([entry])=>{
 const w=entry.contentRect.width;
 if(w)mixList.style.setProperty('--slot',100/Math.max(1,Math.floor(w/64))+'%')
}).observe(mixList);
let deck=[],choice=-1,preMix;
const cameraIndex=()=>[...$('quickViews').children].findIndex(b=>b.getAttribute('aria-pressed')==='true');
function restorePart({group,view}){
 quickPart.value=group;
 if(view>=0)quickView(view);
 else if(group.startsWith('back:'))quickView(3);
 else quickMark()
}
const shuffle=btn(mixPanel,'',()=>{
 const next=(choice+1)%deck.length;
 previewMix(next);
 mixList.children[next].scrollIntoView({block:'nearest',inline:'center',behavior:animated()?'smooth':'instant'})
});
shuffle.setAttribute('aria-label','Next combination');
shuffle.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h2c6 0 7 12 13 12h3m-3-3 3 3-3 3M3 18h2q3 0 5-4M14 9q2-3 4-3h3m-3-3 3 3-3 3"/></svg>';
mixPanel.append(mixList);
const keepMix=btn(mixPanel,'Keep',()=>{
 const m=deck[choice];endMix(false);quickColor(m,true)
});
function endMix(restore=true){
 if(mixPanel.hidden)return;
 mixPanel.hidden=true;quick.classList.remove('sampling');mixes.setAttribute('aria-expanded','false');
 mixes.textContent='Combos';
 if(restore){restorePart(preMix);paintRack(quickMap,195)}
}
function previewMix(i){
 choice=i;
 [...mixList.children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
 paintRack(deck[i])
}
function openMix(){
 preMix={group:quickPart.value,view:cameraIndex()};
 const groups=frontFirst(hero).filter(g=>!g.startsWith('back:'));
 const signature=m=>groups.map(g=>m[g].hex).join(',');
 const seen=new Set([signature(quickMap)]);
 deck=[];mixList.replaceChildren();
 function offer(m,label){
  const key=signature(m);
  if(seen.has(key))return;
  seen.add(key);
  const i=deck.push(m)-1,b=btn(mixList,'',()=>previewMix(i));
  const colors=groups.map(g=>m[g]);
  b.title=label+' · '+groups.map(g=>(describe(hero,g)||g)+' '+m[g].name).join(', ')+' · '+rateLook(hero,m)[1];b.setAttribute('aria-label',b.title);
  for(const c of colors){
   const chip=document.createElement('i');chip.style.background=c.hex;if(colors.length>4)chip.style.width=(8+34/colors.length)+'px';b.append(chip)
  }
  if(label==='My spools')b.dataset.mine='true';
  b.onpointerenter=e=>{if(e.pointerType==='mouse')paintRack(m,155)};
  b.onpointerleave=()=>{if(!mixPanel.hidden)paintRack(deck[choice],135)}
 }
 const previous=state.mode;
 try{
  if(state.stock.length){
   state.mode='My spools';
   const mine=solve(hero,state.stock);
   for(const {map,level} of mine)if(level===mine[0].level||level===0)offer(map,'My spools')
  }
  state.mode='By count';
  offer(idmap(hero),'Original');
  for(const set of [
   ['Warm ivory','Tangerine','Cobalt'],['Honey wood','Dark brown','Warm ivory'],
   ['Pool aqua','Charcoal','Warm ivory'],['Cobalt','Harvest gold','Warm ivory'],
   ['Bubblegum pink','Lime','Charcoal'],['Terracotta','Warm ivory','Dark brown'],
   ['Antique gold','White'],['Charcoal','Warm ivory']]){
   const pool=set.map(k=>targets[k]).filter(Boolean);
   if(pool.length>1)offer(solve(hero,pool)[0].map,'Studio')
  }
 }finally{state.mode=previous}
 if(!deck.length){mixes.textContent='No more looks';setTimeout(()=>{if(mixPanel.hidden)mixes.textContent='Combos'},1500);return}
 hideMarker();
 if(quickPart.value.startsWith('back:'))quickView(0);
 mixes.textContent='Cancel';mixes.setAttribute('aria-expanded','true');
 quick.classList.add('sampling');mixPanel.hidden=false;mixList.scrollLeft=0;
 previewMix(0)
}
const marker=document.createElement('span');
marker.id='partMarker';marker.hidden=true;quick.before(marker);
let markerTimer;
function hideMarker(){clearTimeout(markerTimer);marker.hidden=true}
function placeMarker(x,y){
 hideMarker();
 if(!quickModel||x>innerWidth-86||quickPart.value.startsWith('back:'))return;
 marker.style.left=x+'px';marker.style.top=y+'px';marker.hidden=false
}
function findMarker(){
 hideMarker();
 if(!quickModel||hero.key!=='space-age-R08'||quickPart.value.startsWith('back:'))return;
 markerTimer=setTimeout(()=>{
  if(!quickModel||!live)return;
  const box=grip.getBoundingClientRect(),y=box.top+.46*box.height;
  for(let i=0;i<19;i++){
   const x=box.left+box.width*(.77-i*.025);
   if(live.partAt(x,y)===quickPart.value){placeMarker(x,y);return}
  }
 },animated()?680:90)
}


let quickModel,quickMap,quickUndo=[],quickPart=$('quickPart');
function quickStop(redraw=true){
 endMix(false);
 if(!quickModel)return;
 hideMarker();const restore=quick.contains(document.activeElement)||document.activeElement===document.body;quickModel=null;quick.hidden=true;game.classList.remove('editing');
 if(redraw&&restore)$('playEdit').focus({preventScroll:true});
 if(redraw&&live)paintRack(quickMap);
 if(redraw){
  live?.orient?.(0,0,1,animated(),false);drawReel();highlight(rows.indexOf(hero))
 }
}
function quickColor(c,whole=false){
 endMix(false);
 if(!quickModel)return;
 const next=whole?c:{...quickMap,[quickPart.value]:c};
 if(Object.keys(quickMap).every(g=>quickMap[g].hex.toLowerCase()===next[g].hex.toLowerCase())){
  paintRack(quickMap);return
 }
 quickUndo.push({map:quickMap,group:quickPart.value,view:cameraIndex(),mode,priorMode,
  trial:trials[hero.key],shelf:shelfEdits[hero.key]});
 quickMap=next;
 if(mode==='shelf'&&Object.values(quickMap).every(owned))shelfEdits[hero.key]=quickMap;
 else{
  if(mode!=='trial')priorMode=mode;
  trials[hero.key]=quickMap;mode='trial';store('mode',mode)
 }
 remember();paintRack(quickMap);quickMark()
}
function addChip(paint,c){
  const b=btn(paint,'',()=>quickColor(c));b.title=c.name;b.setAttribute('aria-label',c.name);
  b.dataset.hex=c.hex;b.style.setProperty('--paint',c.hex);
  b.onpointerenter=e=>{if(e.pointerType==='mouse'&&quickModel)paintRack({...quickMap,[quickPart.value]:c},155)};
  b.onpointerleave=()=>{if(quickModel)paintRack(quickMap,135)}
  return b
}
function quickMark(){
 const color=quickMap[quickPart.value];
 $('quickWheel').value=color.hex;
 quickPart.style.setProperty('--paint',color.hex);
 quickPart.title=color.name;
 marker.textContent=quickPart.selectedOptions[0].text;

 let selected;
 for(const b of paintStrip.children){
  const same=b.dataset.hex.toLowerCase()===color.hex.toLowerCase();
  if(same)selected=b;
  b.setAttribute('aria-pressed',same)
 }
 if(!selected){selected=addChip(paintStrip,color);selected.setAttribute('aria-pressed','true')}
 if(mixPanel.hidden)selected.scrollIntoView({block:'nearest',inline:'nearest'});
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
 if(committing&&peeked)hero=peeked;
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
  addChip(paint,c)
 }
 quick.hidden=false;paint.scrollLeft=views.scrollLeft=0;game.classList.add('editing');quickMark();quickView(0);
 if(keyEntry)views.firstChild.focus({preventScroll:true});
 if(animated())quick.animate([{translate:'0 25px',opacity:0},{translate:'0 0',opacity:1}],{duration:230,easing:ease})
}
quickPart.onchange=()=>{quickMark();quickView(quickPart.value.startsWith('back:')?3:0)};
$('quickDone').onclick=quickStop;
$('quickUndo').onclick=()=>{if(quickUndo.length){
 const last=quickUndo.pop();
 mode=last.mode;priorMode=last.priorMode;quickMap=last.map;
 for(const [maps,value] of [[trials,last.trial],[shelfEdits,last.shelf]]){
  if(value)maps[hero.key]=value;else delete maps[hero.key]
 }
 store('mode',mode);remember();paintRack(quickMap);restorePart(last);findMarker()
}};
$('quickWheel').onchange=e=>quickColor({name:'Custom',hex:e.target.value.toUpperCase()});
