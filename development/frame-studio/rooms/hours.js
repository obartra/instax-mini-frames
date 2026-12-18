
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
 if(bench.open)assembly?.workLight(daylight==="night",animated());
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
 $('pullFilm').textContent=slideAmount>.5?'Insert photo':'Slide photo';
 $('benchHint').textContent=slideAmount>.5?'Insert from '+filmSide(hero):+split.value?'Drag to turn':'Back stays fixed';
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
// The mold tour borrows the assembly renderer. Tool data is fetched only
// for the active step, never on a collection landing page.
const castingSteps=[
 ['Cavity tray','Print the tray, then pour the first silicone half. Read the casting guide before mixing.','formA'],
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
 img.alt=name;img.src='casting/'+still+'.webp';img.hidden=false;mount.style.visibility='hidden';
 if(!assembly)return;
 try{
  const res=await fetch('casting/'+castIndex+'.json');
  if(!res.ok)return;
  const data=await res.json();
  if(id!==castRequest||!assembly)return;
  assembly.cast(data,name);mount.style.visibility='';img.hidden=true
 }catch{}
}
function switchCasting(active){
 interruptPose();
 if(!$('benchList').hidden)checklist(false);
 bench.classList.toggle('casting',active);


 if(active){castStep(0);return}
 ++castRequest;mount.style.visibility='';$('castFallback').hidden=true;
 if(!bench.open)return;
 heading(...assemblyHeading);
 assembly?.cast(null);slideAmount=0;setSplit(100);showPose(...apartView())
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
function openSet(r){
 const key=studioKey(r),door=$('workDoor'),room=$('workRoom');
 bench.dataset.world=r.family;
 bench.dataset.room=key;
 for(const node of [door,room,$('benchModel'),bench])node.getAnimations().forEach(a=>a.cancel());
 for(const time of ['day','night'])room.style.setProperty(time==='day'?'--sunlit':'--moonlit','url(hours/work/'+key+'-'+time+'.webp)');
 door.style.backgroundImage='';
 room.style.translate='0 0';
 if(!animated())return;
 const first=!visitedRooms.has(key);
 visitedRooms.add(key);
 if(first){
  door.style.backgroundImage='url(hours/work/'+key+'-'+daylight+'-entry.webp)';
  const origin=phone.matches?'50% 46%':'68% 45%';
  const iris=level===0;
  const aperture=iris?'circle(3% at '+origin+')':'inset(34% 35% 34% 35% round 16px)';
  bench.animate([{clipPath:aperture,opacity:.4},{clipPath:iris?'circle(130% at '+origin+')':'inset(0% 0% 0% 0% round 0px)',opacity:1}],{duration:240,easing:'ease-out'});
  const from=['scale(1.16) rotate(-6deg)','translateX(-8%) scale(1.2)','translateY(5%) scale(1.12)','translateY(9%) scale(1.2)','translateX(4%) scale(1.1)','translateY(-12%) scale(1.3)'][level];
  door.animate([{opacity:1,transform:from},{opacity:1,offset:.45},{opacity:0,transform:'scale(1.9)'}],{duration:800,easing:'cubic-bezier(.35,0,.25,1)'})
 }
 room.animate([{transform:'scale(1)'},{transform:'scale(1.05)'}],{duration:first?850:250,easing:'ease-out'});
 $('benchModel').animate([{opacity:0,transform:'scale(.77)'},{opacity:1,transform:'scale(1)'}],{duration:320,delay:first?390:0,fill:'backwards',easing:'ease-out'})
}
bench.onpointermove=e=>{
 if(e.pointerType==='mouse'&&animated())$('workRoom').style.translate=((.5-e.clientX/innerWidth)*2)+'% '+((.5-e.clientY/innerHeight)*2)+'%'
};
const workModes=['printKey','assembleKey','castOpen','careKey'];
function workMode(key){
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
 if(assembly&&!cast)moveBench(print||care?0:100,0,...(print||care?[0,0]:apartView()))
}
for(const id of workModes)$(id).onclick=()=>workMode(id==='castOpen'&&bench.classList.contains('casting')?'assembleKey':id);
$('demoSlide').onclick=()=>{workMode('assembleKey');$('pullFilm').focus();$('pullFilm').click()};
function workReady(){
 $('castOpen').disabled=false;
 $('demoSlide').style.display=assembly?'':'none';
 if(assembly)workMode($('workKeys').querySelector('[aria-pressed=true]').id)
}
for(const action of ['pointerenter','focus','touchstart'])$('makeEgg').addEventListener(action,()=>{
 if(!hero)return;
 const key=studioKey(hero);
 for(const part of animated()&&!visitedRooms.has(key)?['','-entry']:['']){
  const img=new Image();img.src='hours/work/'+key+'-'+daylight+part+'.webp'
 }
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
bench.oncancel=e=>{if(!$('benchList').hidden){e.preventDefault();checklist(false)}};
$('benchExit').onclick=()=>bench.close();
window.addEventListener('popstate',()=>{
 if(bench.open&&!history.state?.workshop)bench.close();
 else if(!bench.open&&history.state?.workshop&&playing&&hero)$('makeEgg').click()
});
bench.onclose=()=>{
 if(bench.classList.contains('casting'))switchCasting(false);
 if(history.state?.workshop)history.back();
 ++benchTicket;cancelAnimationFrame(poseTimer);assembly=null;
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
 if(committing&&peeked)hero=peeked;
 leaveReel();pauseFilm();
 if(!history.state?.workshop)history.pushState({...history.state,workshop:true},'',location.href);
 const r=hero,ticket=++benchTicket,colors=palette(r);
 release();bench.dataset.phase='loading';bench.showModal();openSet(r);workMode('assembleKey');$('benchModel').inert=$('benchTools').inert=$('benchScrub').inert=false;$('benchList').hidden=true;$('listOpen').setAttribute('aria-expanded','false');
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
  workReady();bench.dataset.phase='still';$('benchHint').textContent='Kit overview · 3D off';
  if(egg)$('benchStill').src='hours/parts.webp';
  else{
   const canvas=document.createElement('canvas');mount.append(canvas);
   tint(canvas,r,colors,1).then(()=>{if(ticket===benchTicket&&canvas.width){
    $('benchStill').src=canvas.toDataURL();canvas.remove()
   }})
  }
 }
 try{
  if(lite()){fallback();return}
  const [,photo]=await Promise.all([loadViewer(),getPhoto(r)]);
  if(ticket!==benchTicket)return;
  const control=await window.turnFrame(mount,assets[r.key],hexes(colors),photo.c,{bench:true,file:(!rich()&&r.family==='rococo'?'small/':'')+r.key+'.glb',failed:fallback});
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
