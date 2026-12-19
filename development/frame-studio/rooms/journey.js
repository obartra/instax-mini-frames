const lessonRefs={
 silicone:['Silicone instructions','https://www.smooth-on.com/products/mold-star-15-slow/'],
 resin:['Resin instructions','https://www.smooth-on.com/products/epoxacast-690/'],
 magnets:['Magnet safety','https://www.cpsc.gov/Safety-Education/Safety-Education-Centers/Magnets'],
 cement:['AC730 technical sheet','https://jesmonite.com/wp-content/uploads/2024/12/AC730-Technical-Data-Sheet-TDSAC730-25-EW.pdf'],
 leaf:['Gilding notes','https://www.goldleafsupplies.co.uk/media/catalog/product/g/u/guide_to_gilding.pdf']
};
let lessonOrigin,previousScene;
const castParts={tools:[0],cavity:[0,4,'flow0'],lid:[1,5,'flow1'],fill:[4,9],close:[2,4,5,6,7],release:[2,4],jig:[8,9,10,11]};
const routes={
 mat:['back','mask','Try gold leaf'],stone:['back','patina','Try a painted finish'],
 back:['magnets','tools','Cast a resin back instead']
};
const lessonRoute=id=>id==='print'&&hero.family==='brutalist'?['back','master','Try a cement sample']:routes[id];
const findStep=id=>lessonList.findIndex(s=>s.id===id);
let lessonList=[],lessonIndex=0,lessonTick=0,lessonMove,lessonJob=0,lessonTime=0;
const guided=()=>bench.classList.contains('guided');
function lessonURL(id){
 const u=new URL(location.href);u.hash='';
 u.searchParams.set('collection',hero.family);u.searchParams.set('frame',hero.key);u.searchParams.set('lesson',id);
 if(paper.hidden)u.searchParams.delete('notes');else u.searchParams.set('notes','1');
 return u
}
function resetLesson(){
 paper.hidden=true;story.classList.remove('noting');$('lessonCard').inert=false;
 noteKey.textContent='Quick steps';noteKey.setAttribute('aria-expanded',false);
 ++lessonJob;stopLesson();lessonMove=null;
 $('benchBar').before($('benchModel'));
 $('workRoom').style.scale='';previousScene=null;assembly?.stopDissolve();
 bench.classList.remove('guided');$('journey').hidden=true;
}
function openLesson(id,record=true){
 $('leaveLesson').textContent=url().searchParams.get('tour')==='1'?'‹ Tour':'‹ Workshop';
 if(!bench.open)return;
 interruptPose();++castRequest;
 if(!$('benchList').hidden)checklist(false);
 if(bench.classList.contains('casting'))switchCasting(false);
 mount.style.visibility='';$('castFallback').hidden=true;
 bench.classList.add('guided');$('journey').hidden=false;
 lessonOrigin=modeKey;
 $('storyPin').prepend($('benchModel'));
 $('storyFrame').textContent=hero.title;
 lessonList=makeLessons(hero,filmSide(hero),wideEdge(hero));lessonIndex=Math.max(0,lessonList.findIndex(l=>l.id===id));
 buildStory(lessonIndex);
 if(record)history.pushState({...history.state,workshop:true,lesson:true},'',lessonURL(lessonList[lessonIndex].id));
 showLesson();
 if(!reduceMotion.matches&&!lessonTick&&!playKey.disabled&&paper.hidden)playLesson();
 if(!assembly&&bench.dataset.phase==='still'&&lite())enableLesson3D();story.focus({preventScroll:true})
}
async function enableLesson3D(){
 const ticket=benchTicket,r=hero;
 try{
  await loadViewer();const photo=await getPhoto(r);
  if(ticket!==benchTicket||!guided())return;
  const failed=()=>{if(ticket===benchTicket){assembly=null;bench.dataset.phase='still';workReady()}};
  const view=await window.turnFrame(mount,assets[r.key],hexes(palette(r)),photo.c,{bench:true,instant:true,file:(r.family==='rococo'?'small/':'')+r.key+'.glb',failed});
  if(!view||ticket!==benchTicket)return;
  assembly=view;assembly.workLight(daylight==='night',false);bench.dataset.phase='ready';workReady()
 }catch{if(ticket===benchTicket)$('verb').textContent='3D unavailable'}
}
function leaveLesson(){
 if(url().searchParams.get('tour')==='1'){
  location.replace('tour.html?return=1#'+hero.key);return
 }
 if(history.state?.lesson)history.back();else closeLesson()
}
function closeLesson(){
 resetLesson();mount.style.visibility="";assembly?.lesson(null);modeKey=null;workMode(lessonOrigin||'assembleKey');workReady();$(lessonOrigin==='castOpen'?'castJourney':'journeyOpen').focus()
}
function lessonHistory(){
 if(!bench.open)return false;
 if(history.state?.lesson){const params=url().searchParams;openLesson(params.get('lesson'),false);setNote(params.has('notes'));return true}
 if(guided()){closeLesson();return !!history.state?.workshop}
 return false
}
// One native scroll surface carries every step in the selected build.
const story=$('journey'),partsCache=new Map();
let includeCast=false,includeFinish=false;
let storyPath=[],storyUnit=1,storyAt=0,overflowCopy=0;
const unit=x=>Math.max(0,Math.min(1,x));
function storySize(){
 storyUnit=Math.max(410,Math.round(story.clientHeight*.88));
 $('storyLength').style.height=Math.ceil((storyPath.length-.03)*storyUnit)+'px';
 story.scrollTop=Math.round(storyAt*storyUnit);
 measureCopy()
}
function buildStory(index,choice){
 if(choice==='back')includeCast=!includeCast;
 else if(choice)includeFinish=!includeFinish;
 else{
  includeCast=lessonList[index].chapter==='Cast a back';
  includeFinish=lessonList[index].chapter.startsWith('Optional')
 }
 storyPath=lessonList.map((_,i)=>i).filter(i=>{
  const s=lessonList[i];
  if(s.chapter.startsWith('Optional'))return includeFinish;
  if(s.chapter==='Cast a back')return includeCast;
  return !includeCast||!['magnets','bond'].includes(s.id)
 });
 storyAt=storyPath.indexOf(index);
 storySize()
}
function jumpLesson(n){
 if(n<0||n>=lessonList.length){stopLesson();leaveLesson();return}
 materialsView(false);
 if(!storyPath.includes(n))buildStory(n);
 // Go straight to the new pose. The renderer dissolves the outgoing frame.
 storyAt=storyPath.indexOf(n);
 story.scrollTop=storyAt*storyUnit;
 carry=0;lastBeat=0;
 syncStory()
}
function measureCopy(){
 overflowCopy=Math.max(0,$('storyCopy').scrollHeight-$('lessonScroll').clientHeight);
 positionCopy(storyAt%1);
}
function positionCopy(p){
 const reveal=unit((p-.1)/.67);
 $('storyCopy').style.transform='translate3d(0,'+(-overflowCopy*reveal)+'px,0)';
 $('lessonScroll').classList.toggle('longCopy',overflowCopy>1&&reveal<.98);
 $('lessonScroll').classList.toggle('pastTop',overflowCopy>1&&reveal>.02);
}
function syncStory(){
 if(!guided()||!storyPath.length)return;
 // Fractional display scaling can land just below an integer chapter.
 const pixels=story.scrollTop,nearest=Math.round(pixels/storyUnit);
 const position=Math.abs(pixels-nearest*storyUnit)<1?nearest:pixels/storyUnit;
 storyAt=Math.max(0,Math.min(storyPath.length-.03,position));
 const i=Math.floor(storyAt),n=storyPath[i],p=storyAt-i;
 if(n!==lessonIndex){
  lessonIndex=n;
  history.replaceState(history.state,'',lessonURL(lessonList[n].id));
  showLesson()
 }
 if(!lessonTick&&lessonMove){
  if(storyAt>=storyPath.length-.031){if(playKey.title!=='Replay')playerLabel('Replay')}
  else if(playKey.title==='Replay')playerLabel('Resume')
 }
 const motion=!reduceMotion.matches;
 const stepProgress=unit((p-.01)/.91);
 if(lessonMove&&lessonTime!==stepProgress)setProgress(stepProgress);
 positionCopy(p);
 if(motion){

  $('benchModel').style.setProperty('--focus',1+.025*Math.sin(stepProgress*Math.PI));
  $('workRoom').style.scale=1+.035*storyAt/storyPath.length
 }
}
story.addEventListener('scroll',()=>{
 if(guided()&&!lessonTick)syncStory()
},{passive:true});
new ResizeObserver(()=>{if(guided())storySize()}).observe(story);
const copyObserver=new ResizeObserver(()=>{if(guided())measureCopy()});
for(const id of ['storyCopy','lessonScroll'])copyObserver.observe($(id));
story.addEventListener('keydown',e=>{
 if(!paper.hidden||e.defaultPrevented||e.target.closest('input,button,a,details,#extras'))return;
 if(e.code==='Space'){e.preventDefault();$('replay').click();return}
 if(['Home','End','ArrowDown','ArrowUp'].includes(e.key))stopLesson();
 if(['PageDown','PageUp'].includes(e.key)){e.preventDefault();$(e.key==='PageDown'?'nextLesson':'priorLesson').click()}
});
function partData(i){
 if(!partsCache.has(i))partsCache.set(i,fetch('casting/'+i+'.json').then(r=>{
  if(!r.ok)throw Error(r.status);return r.json()
 }).catch(e=>{partsCache.delete(i);throw e}));
 return partsCache.get(i)
}
function setProgress(t){
 lessonTime=t;story.dataset.progress=Math.round(t*100);lessonMove?.(t)
}
// The playhead is measured in chapters, independent of viewport size.
// Keep fractional pixels so slow passages advance even on high-refresh screens.
let carry=0,lastBeat=0,chapterDuration=6000;
const playKey=$('replay');
function playerLabel(label){
 const glyph={Pause:'M4 3h4v14H4zm8 0h4v14h-4z',Replay:'M3 2v6h6L6.6 5.6A6 6 0 1 1 4 11H2a8 8 0 1 0 3.2-6.8z',Retry:'M3 2v6h6L6.6 5.6A6 6 0 1 1 4 11H2a8 8 0 1 0 3.2-6.8z'};
 playKey.querySelector('path').setAttribute('d',glyph[label]||'M4 2v16l14-8z');
 playKey.querySelector('span').textContent=label;
 playKey.setAttribute('aria-label',label);playKey.title=label;
 story.classList.toggle('running',label==='Pause')
}
reduceMotion.addEventListener('change',e=>{
 if(e.matches&&guided()){
  if(lessonTick)stopLesson('Resume');
  $('benchModel').style.removeProperty('--focus');
  $('workRoom').style.scale='';
 }
});
function stopLesson(label='Play all'){
 cancelAnimationFrame(lessonTick);lessonTick=0;lastBeat=0;
 playerLabel(label)
}
let guideDrag;
const model=$('benchModel');
model.addEventListener('pointerdown',e=>{
 if(!guided())return;
 e.stopImmediatePropagation();
 if(!e.isPrimary||e.button!==0||!lessonMove){guideDrag=null;return}
 stopLesson('Resume');interruptPose();
 guideDrag={x:e.clientX,y:e.clientY,id:e.pointerId,start:lessonTime,width:Math.max(132,model.clientWidth*.72),index:lessonIndex};
 model.setPointerCapture(e.pointerId)
},true);
model.addEventListener('pointermove',e=>{
 if(!guided())return;
 e.stopImmediatePropagation();
 const g=guideDrag;if(!g||g.id!==e.pointerId||g.index!==lessonIndex)return;
 const dx=e.clientX-g.x,dy=e.clientY-g.y;
 if(!g.lock){
  if(Math.max(Math.abs(dx),Math.abs(dy))<5)return;
  if(Math.abs(dy)>Math.abs(dx)){guideDrag=null;return}
  g.lock=true;
 }
 const t=unit(g.start+dx/g.width);
 if(t===0||t===1){g.start=t;g.x=e.clientX}
 seekStory(t)
},true);
for(const type of ['pointerup','pointercancel','lostpointercapture'])model.addEventListener(type,e=>{if(guideDrag?.id===e.pointerId)guideDrag=null},true)
model.addEventListener('keydown',e=>{
 if(!guided()||!['Home','End','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;
 e.stopImmediatePropagation();e.preventDefault();stopLesson('Resume');
 if(e.key==='ArrowUp'||e.key==='ArrowDown'){story.scrollBy(0,e.key==='ArrowUp'?-60:60);return}
 seekStory(e.key==='Home'?0:e.key==='End'?1:unit(lessonTime+(e.key==='ArrowLeft'?-.05:.05)))
},true)

function seekStory(t){
 if(!guided())return;
 story.scrollTop=(storyPath.indexOf(lessonIndex)+.01+.91*t)*storyUnit;
 syncStory();
}
function playLesson(){
 if(lessonTick){stopLesson('Resume');return}
 if(!guided())return;
 materialsView(false);
 syncStory();
 if(storyAt>=storyPath.length-.031)jumpLesson(storyPath[0]);
 carry=0;lastBeat=0;
 playerLabel('Pause');
 lessonTick=requestAnimationFrame(playBeat)
}
function playBeat(now){
 if(!guided()){stopLesson();return}
 // Do not consume a step while waiting for its model or returning from another app.
 const elapsed=lastBeat&&lessonMove?Math.max(0,Math.min(now-lastBeat,100)):0;
 lastBeat=now;
 if(lessonMove&&elapsed){
  const pixels=story.scrollTop+carry+elapsed*storyUnit/chapterDuration;
  story.scrollTop=pixels;
  carry=Math.max(-1,Math.min(1,pixels-story.scrollTop));
  syncStory();
 }
 if(!lessonTick)return;
 if(story.scrollTop>=(storyPath.length-.03)*storyUnit-.5){stopLesson('Replay');return}
 lessonTick=requestAnimationFrame(playBeat)
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&lessonTick)stopLesson('Resume')});
 bench.addEventListener('keydown',e=>{if(!guided()||!paper.hidden)return;
 const key=e.key;
 if(lessonTick&&!(e.target.closest('#replay')&&(key==='Enter'||e.code==='Space'))&&!(e.code==='Space'&&story.contains(e.target)&&!e.target.closest('input,button,a,details,#extras')))stopLesson('Resume');
 if((key==='PageDown'||key==='PageUp')&&e.target.closest('#lessonCard nav button')){
  e.preventDefault();$(key==='PageDown'?'nextLesson':'priorLesson').click()
 }},true);
 bench.addEventListener('wheel',()=>{if(lessonTick)stopLesson('Resume')},{capture:true,passive:true});
bench.addEventListener('pointerdown',e=>{if(lessonTick&&!e.target.closest('#replay'))stopLesson('Resume')},{capture:true,passive:true});
function resizeLesson(){
 if(!lessonMove)return;
 assembly?.fit(0,0);lessonMove(lessonTime);measureCopy()
}
async function showLesson(){
 const ticket=++lessonJob;
 const s=lessonList[lessonIndex];
 lessonMove=null;lastBeat=0;delete story.dataset.loaded;
 if(!lessonTick&&playKey.getAttribute('aria-label')!=='Resume')playerLabel('Play all');
 const ordinal=storyPath.indexOf(lessonIndex);
 story.dataset.step=s.id;
 $('storyFrame').textContent=s.id==='start'?roomNames[studioKey(hero)]:hero.title;
 const following=lessonList[storyPath[ordinal+1]];
 if(castParts[following?.scene])for(const i of castParts[following.scene])partData(i).catch(()=>{});
 if(!reduceMotion.matches){
  $('lessonScroll').getAnimations().forEach(a=>a.cancel());
  $('lessonScroll').animate([{opacity:.45,translate:'0 5px'},{opacity:1,translate:'0 0'}],{duration:240,easing:'cubic-bezier(.16,1,.3,1)'})
 }
 $('replay').onclick=playLesson;
 const branch=lessonRoute(s.id);
 const alt=$('branchLesson');
 const chosen=branch&&storyPath.includes(findStep(branch[1]));
 alt.hidden=!branch;
 alt.textContent=branch?(chosen?'Return to the printed version':branch[2]):'';
 alt.onclick=()=>{const n=findStep(branch[chosen?0:1]);buildStory(n,s.id);jumpLesson(n)};
 $('lessonCount').textContent=pad(ordinal+1)+' / '+pad(storyPath.length)+'    '+s.chapter;
 $('lessonName').textContent=s.title;$('lessonText').textContent=s.body;
 $('verb').textContent=s.action;$('supply').textContent=s.materials;
 $('priorLesson').disabled=ordinal===0;
 const last=ordinal===storyPath.length-1;
 $('nextLesson').setAttribute('aria-label',last?'Finish':'Next step');
 $('nextLesson').querySelector('path').setAttribute('d',last?'M2 10l2-2 4 4 8-9 2 2-10 11z':'M16 3h2v14h-2zM3 3v14l12-7z');
 $('copyLesson').textContent='Copy link';materialsView(false);
 batchGuide(s.id);const links=$('lessonLinks');links.replaceChildren();
 function link(label,href,download=false){
  const a=document.createElement('a');a.href=href;a.textContent=label;
  if(download)a.download='';else{a.target='_blank';a.rel='noopener'}
  links.append(a);return a
 }
 if(['silicone','resin','cement','size','cavity','lid','fill','close','face','seal'].includes(s.id)){
  const warning=document.createElement('strong');
  warning.textContent='Check the safety sheet for ventilation, gloves, eye and respiratory protection.';
  $('lessonText').prepend(warning,' ')
 }
 if(lessonRefs[s.ref])link(...lessonRefs[s.ref]);
 if(['tools','close'].includes(s.id)){link(...lessonRefs.silicone);link(...lessonRefs.resin)}
 if(['jig','magnets'].includes(s.id))$('supply').textContent+=' · Keep magnets away from children and pets. Seek emergency care immediately for suspected ingestion.';
 if(s.chapter==='Cast a back'||s.id==='back'){
  link('Mold tools ↓','casting/Gravity-Casting-Kit.zip',true);
  link('Materials & quantities','casting/guide.html?'+new URLSearchParams({studio:1,collection:hero.family,frame:hero.key}));
 }
 if(s.id==='start'||s.id==='print'||s.id==='tile'||s.id==='bands'){
  const notes=document.createElement('details');
  const summary=document.createElement('summary');summary.textContent='Your parts and colors';
  const list=document.createElement('div');list.style.whiteSpace='pre-wrap';list.textContent=$('workColors').textContent;
  notes.append(summary,list);links.append(notes)
 }
 if(s.ref==='cement')link('Cement safety','https://www.osha.gov/sites/default/files/publications/OSHA-3351-PORTLAND-CEMENT.pdf');
 link('Frame kit ↓',$('workKit').href,true);link('All 3D guides','journeys.html#'+(studioKey(hero)==='C01'?'tiles':studioKey(hero)));
 measureCopy();
 // Hold the final pose long enough to read the instructions.
 const words=$('lessonText').textContent.trim().split(/\s+/).length;
 chapterDuration=s.id==='start'?4200:Math.max(s.id==='fill'?15000:6200,Math.min(22000,words*(overflowCopy>1?260:235)));
 playKey.disabled=!assembly&&bench.dataset.phase==='still';
 if(playKey.disabled)stopLesson();
 if(!assembly)mount.style.visibility='hidden';
 if(!assembly){$('verb').textContent=bench.dataset.phase==='still'?'3D unavailable':'Opening 3D…';return}
 let mesh;
 const needed=castParts[s.scene];
 if(needed){
  $('verb').textContent='Loading tool…';
  try{
   mesh=Object.fromEntries(await Promise.all(needed.map(async i=>[i,await partData(i)])))
  }catch{
   if(ticket===lessonJob){
    mount.style.visibility='hidden';$('verb').textContent='Tool offline';
    stopLesson('Retry');playKey.disabled=false;playKey.onclick=showLesson
   }
   return
  }
 }
 if(ticket!==lessonJob||!assembly)return;
 $('replay').onclick=playLesson;$('verb').textContent=s.action;
 if(previousScene&&!reduceMotion.matches&&previousScene!==s.id)assembly.dissolve();
 previousScene=s.id;
 assembly.lesson(null,null,s.title);assembly.fit(0,0,0,0);
 mount.style.visibility='';$('replay').disabled=false;
 if(s.scene==='start'){
  lessonMove=t=>assembly.fit(0,0,hero.family==='space-age'?.45*Math.sin(2*Math.PI*t):-.45+.9*t,hero.family==='space-age'?-.075*Math.sin(Math.PI*t):-.075)
 }else if(['bond','photo','care'].includes(s.scene)){
  const apart=s.scene==='bond',out=s.scene==='care';
  assembly.fit(apart?1:0,0,...(apart?[2.45,-.39]:[0,0]),apart);
  lessonMove=t=>assembly.fit(apart?1-t:0,apart?0:out?Math.sin(Math.PI*t):1-t,undefined,undefined,apart)
 }else lessonMove=assembly.lesson(s.scene,mesh,s.title);
 mount.querySelector('canvas')?.setAttribute('aria-label',s.title+'. Drag horizontally or use left and right arrows to scrub this step.');
 lessonTime=-1;story.dataset.loaded=s.id;
 if(!reduceMotion.matches&&s.id==='start'&&storyAt===0&&!$('landingFront')){
  mount.animate([{opacity:.35,scale:'.94',translate:'0 10px'},{opacity:1,scale:'1',translate:'0 0'}],{duration:420,easing:'cubic-bezier(.22,1,.36,1)'})
 }
 syncStory()
}
$('journeyOpen').onclick=()=>openLesson(({castOpen:'tools',careKey:'care',printKey:'print'})[modeKey]||'start');
$('castJourney').onclick=()=>openLesson(['tools','lid','fill','jig'][castIndex]);
$('leaveLesson').onclick=leaveLesson;
$('nextLesson').onclick=()=>jumpLesson(storyPath[storyPath.indexOf(lessonIndex)+1]??-1);
$('priorLesson').onclick=()=>jumpLesson(storyPath[storyPath.indexOf(lessonIndex)-1]??-1);
$('replay').onclick=playLesson;
$('copyLesson').onclick=async()=>{
 try{await navigator.clipboard.writeText(location.href);$('copyLesson').textContent='Copied ✓'}
 catch{window.prompt('Copy this step',location.href)}
};
function materialsView(on){
 $('storyCopy').hidden=on;$('extras').hidden=!on;
 $('materialsKey').textContent=on?'Instructions':'Materials';
 $('materialsKey').setAttribute('aria-expanded',on);
 $('extras').scrollTop=0;
 if(on){if(lessonTick)stopLesson('Resume')}else measureCopy()
}
// A tap activates a button. A swipe beginning on that same button takes control.
let touchY;
story.addEventListener('touchstart',e=>{touchY=e.touches[0].clientY},{passive:true});
story.addEventListener('touchmove',e=>{
 if(lessonTick&&Math.abs(e.touches[0].clientY-touchY)>6)stopLesson('Resume')
},{passive:true});
for(const event of ['pointerdown','wheel','touchstart'])story.addEventListener(event,e=>{
 if(lessonTick&&(event==='wheel'||!e.target.closest('#replay')))stopLesson('Resume')
},{passive:true});
$('materialsKey').onclick=()=>materialsView($('extras').hidden);
function batchGuide(id){
 const box=$('mixAmounts');box.replaceChildren();
 const silicone=['silicone','cavity','lid'].includes(id);
 if(!silicone&&id!=='resin'&&id!=='cement')return;
 const [name,a,b,unit,factor,start]=silicone?['Mold Star 15 Slow','Part A','Part B','mL',1,id==='lid'?45:75]:
  id==='resin'?['EpoxAcast 690','Part A','Part B','g',.30,10]:['Jesmonite AC730','Liquid','Base','g',5,20];
 const label=document.createElement('label'),input=document.createElement('input'),output=document.createElement('output');
 label.textContent=name+' · '+a+' ('+unit+') ';
 input.type='number';input.min=.1;input.step='any';input.inputMode='decimal';input.value=start;
 input.oninput=()=>{
  const n=input.valueAsNumber,fmt=x=>Number(x.toFixed(3));
  output.textContent=n>=.1&&n<100000?b+' '+fmt(n*factor)+' '+unit+' · Total '+fmt(n*(1+factor))+' '+unit:'Enter a positive amount'
 };
 input.oninput();label.append(input);box.append(label,output);
 const note=document.createElement('small');note.textContent='Ratio example only. Follow the label for batch limits and safe handling.';box.append(note)
}
// Match fitBench's orthographic extent before the decoder is ready.
function landFront(){
 let front;
 try{
  front=JSON.parse(sessionStorage.getItem('cabin-front'));
  sessionStorage.removeItem('cabin-front')
 }catch{}
 if(!front||front.key!==hero.key||Date.now()-front.at>60000)return;
 const image=new Image(),box=$('benchModel');
 image.id='landingFront';image.alt='';image.src=front.image;
 box.append(image);
 function place(){
  const ratio=box.clientWidth/box.clientHeight;
  const span=Math.max(120,front.mm*.92);
  const extent=Math.max(span+46,(span+15)/ratio);
  box.style.setProperty('--rest',40.5*(1-front.height*front.mm/extent)+'%');
  image.style.cssText='position:absolute;top:50%;left:50%;translate:-50% -50%;pointer-events:none;height:'+100*front.mm/extent+'%;width:auto;max-width:none'
 }
 place();
 const observer=new ResizeObserver(()=>{
  if(!image.isConnected||bench.dataset.phase!=='loading'||story.dataset.step!=='start'){
   observer.disconnect();image.remove()
  }else place()
 });
 observer.observe(box);
 const changes=new MutationObserver(()=>{
  if(bench.dataset.phase!=='loading'||story.dataset.step!=='start'||!guided()){
   changes.disconnect();observer.disconnect();
   requestAnimationFrame(()=>requestAnimationFrame(()=>image.remove()))
  }
 });
 for(const node of [bench,story])changes.observe(node,{attributes:true,attributeFilter:['data-phase','data-step','class']})
}
const entryLesson=url().searchParams.get('lesson'),entryNote=url().searchParams.has('notes');
if(entryLesson){
 const u=url();u.searchParams.delete('lesson');u.searchParams.delete('notes');u.searchParams.delete('frame');
 history.replaceState({...history.state,workshop:false,lesson:false},'',u);
 queueMicrotask(()=>{
  if(!hero||!playing)return;
  $('makeEgg').click();openLesson(entryLesson);
  if(entryLesson==='start'&&hero.family==='space-age')landFront();
  if(entryNote)setNote(true)
 })
}
