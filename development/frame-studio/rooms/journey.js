const lessonRefs={
 silicone:['Silicone instructions','https://www.smooth-on.com/products/mold-star-15-slow/'],
 resin:['Resin instructions','https://www.smooth-on.com/products/epoxacast-690/'],
 magnets:['Magnet safety','https://www.cpsc.gov/Safety-Education/Safety-Education-Centers/Magnets'],
 cement:['AC730 technical sheet','https://jesmonite.com/wp-content/uploads/2024/12/AC730-Technical-Data-Sheet-TDSAC730-25-EW.pdf'],
 leaf:['Gilding notes','https://www.goldleafsupplies.co.uk/media/catalog/product/g/u/guide_to_gilding.pdf']
};
let lessonOrigin,previousScene;
const castParts={tools:[0],cavity:[0,4],lid:[1,5],fill:[4,9],close:[2,4,5,6,7],release:[2,4],jig:[8,9,10,11]};
const routes={
 mat:['joinMat','linen','Try fabric and leaf'],stone:['back','patina','Try a painted finish'],
 back:['magnets','tools','Cast a resin back instead']
};
const lessonRoute=id=>id==='print'&&hero.family==='brutalist'?['back','master','Try a cement sample']:routes[id];
const findStep=id=>lessonList.findIndex(s=>s.id===id);
let lessonList=[],lessonIndex=0,lessonTick=0,lessonMove,lessonJob=0,lessonTime=0;
const guided=()=>bench.classList.contains('guided'),progress3d=$('progress3d');
function lessonURL(id){
 const u=new URL(location.href);u.hash='';
 u.searchParams.set('collection',hero.family);u.searchParams.set('frame',hero.key);u.searchParams.set('lesson',id);return u
}
function resetLesson(){
 ++lessonJob;stopLesson();lessonMove=null;
 cancelAnimationFrame(storyRAF);storyRAF=0;
 $('benchBar').before($('benchModel'));
 $('workRoom').style.scale='';previousScene=null;assembly?.stopDissolve();
 bench.classList.remove('guided');$('journey').hidden=true;
}
function openLesson(id,record=true){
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
 showLesson();if(!assembly&&bench.dataset.phase==='still'&&lite())enableLesson3D();$('leaveLesson').focus({preventScroll:true})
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
 if(history.state?.lesson)history.back();else closeLesson()
}
function closeLesson(){
 resetLesson();mount.style.visibility="";assembly?.lesson(null);modeKey=null;workMode(lessonOrigin||'assembleKey');workReady();$(lessonOrigin==='castOpen'?'castJourney':'journeyOpen').focus()
}
function lessonHistory(){
 if(!bench.open)return false;
 if(history.state?.lesson){openLesson(url().searchParams.get('lesson'),false);return true}
 if(guided()){closeLesson();return !!history.state?.workshop}
 return false
}
// One native scroll surface carries every step in the selected build.
const story=$('journey'),partsCache=new Map();
let includeCast=false,includeFinish=false;
let storyPath=[],storyUnit=1,storyRAF=0,storyAt=0,overflowCopy=0;
const unit=x=>Math.max(0,Math.min(1,x));
function storySize(){
 storyUnit=Math.max(410,Math.round(story.clientHeight*.88));
 $('storyLength').style.height=Math.ceil((storyPath.length-.12)*storyUnit)+'px';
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
 playPosition=storyAt;lastBeat=0;
 syncStory()
}
function measureCopy(){
 overflowCopy=Math.max(0,$('storyCopy').scrollHeight-$('lessonScroll').clientHeight);
}
function syncStory(){
 if(!guided()||!storyPath.length)return;
 storyAt=Math.max(0,Math.min(storyPath.length-.12,story.scrollTop/storyUnit));
 const i=Math.floor(storyAt),n=storyPath[i],p=storyAt-i;
 if(n!==lessonIndex){
  lessonIndex=n;
  history.replaceState(history.state,'',lessonURL(lessonList[n].id));
  showLesson()
 }
 const motion=!reduceMotion.matches;
 const stepProgress=unit((p-.035)/.72);
 if(lessonMove&&(motion||p>.02||lessonTick)&&lessonTime!==stepProgress)setProgress(stepProgress);
 const reveal=unit((p-.1)/.67);
 $('storyCopy').style.transform='translate3d(0,'+(-overflowCopy*reveal)+'px,0)';
 $('lessonScroll').classList.toggle('longCopy',overflowCopy>1&&reveal<.98);
 $('storyMeter').style.transform='scaleX('+((i+unit(p/.86))/storyPath.length)+')';
 if(motion){
  const exit=i===storyPath.length-1?0:unit((p-.86)/.14);
  const enter=i===0?0:unit((.12-p)/.12);
  $('storyCopy').style.opacity=1-.42*exit;
  $('benchModel').style.setProperty('--focus',1+.045*Math.sin(stepProgress*Math.PI)-.055*exit-.035*enter);
  $('workRoom').style.scale=1+.035*storyAt/storyPath.length
 }
}
story.addEventListener('scroll',()=>{
 if(!guided()||storyRAF||lessonTick)return;
 storyRAF=requestAnimationFrame(()=>{storyRAF=0;syncStory()})
},{passive:true});
new ResizeObserver(()=>{if(guided())storySize()}).observe(story);
new ResizeObserver(()=>{if(guided())measureCopy()}).observe($('storyCopy'));
story.addEventListener('keydown',e=>{
 if(e.defaultPrevented||e.target.closest('input,button,a,details,#extras'))return;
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
 lessonTime=t;progress3d.value=Math.round(t*100);progress3d.style.setProperty('--played',progress3d.value+'%');lessonMove?.(t)
}
// The playhead is measured in chapters, independent of viewport size.
// Keep fractional pixels so slow passages advance even on high-refresh screens.
let playPosition=0,lastBeat=0,chapterDuration=6000;
const playKey=$('replay');
function playerLabel(label){
 const glyph={Pause:'M4 3h4v14H4zm8 0h4v14h-4z',Replay:'M3 2v6h6L6.6 5.6A6 6 0 1 1 4 11H2a8 8 0 1 0 3.2-6.8z',Retry:'M3 2v6h6L6.6 5.6A6 6 0 1 1 4 11H2a8 8 0 1 0 3.2-6.8z'};
 playKey.querySelector('path').setAttribute('d',glyph[label]||'M4 2v16l14-8z');
 playKey.querySelector('span').textContent=label;
 playKey.setAttribute('aria-label',label);
 story.classList.toggle('running',label==='Pause')
}
function stopLesson(label='Play all'){
 cancelAnimationFrame(lessonTick);lessonTick=0;lastBeat=0;
 playerLabel(label)
}
function seekStory(t){
 story.scrollTop=(storyPath.indexOf(lessonIndex)+.035+.72*t)*storyUnit;
 if(reduceMotion.matches)setProgress(t)
}
function playLesson(){
 if(lessonTick){stopLesson('Resume');return}
 if(!guided())return;
 materialsView(false);
 if(storyAt>=storyPath.length-.23)jumpLesson(storyPath[0]);
 playPosition=storyAt;lastBeat=0;
 playerLabel('Pause');
 lessonTick=requestAnimationFrame(playBeat)
}
function playBeat(now){
 if(!guided()){stopLesson();return}
 // Do not consume a step while waiting for its model or returning from another app.
 const elapsed=lastBeat&&lessonMove?Math.max(0,Math.min(now-lastBeat,100)):0;
 lastBeat=now;
 const end=storyPath.length-.12;
 playPosition=Math.min(end,playPosition+elapsed/chapterDuration);
 if(lessonMove){
  story.scrollTop=Math.round(playPosition*storyUnit);
  syncStory()
 }
 if(!lessonTick)return;
 if(playPosition>=end){stopLesson('Replay');return}
 lessonTick=requestAnimationFrame(playBeat)
}
document.addEventListener('visibilitychange',()=>{lastBeat=0});
function resizeLesson(){
 if(!lessonMove)return;
 assembly?.fit(0,0);lessonMove(lessonTime);measureCopy()
}
async function showLesson(){
 const ticket=++lessonJob;
 const s=lessonList[lessonIndex];
 lessonMove=null;lastBeat=0;
 if(!lessonTick)playerLabel('Play all');
 const ordinal=storyPath.indexOf(lessonIndex);
 story.dataset.step=s.id;
 $('storyFrame').textContent=s.id==='start'?roomNames[studioKey(hero)]:hero.title;
 const following=lessonList[storyPath[ordinal+1]];
 if(castParts[following?.scene])for(const i of castParts[following.scene])partData(i).catch(()=>{});
 if(!reduceMotion.matches){
  $('lessonScroll').animate([{opacity:.2,translate:'0 14px'},{opacity:1,translate:'0 0'}],{duration:380,easing:'cubic-bezier(.16,1,.3,1)'})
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
  warning.textContent='Before mixing or applying, check the safety sheet for ventilation, gloves, eye and respiratory protection.';
  $('lessonText').prepend(warning,' ')
 }
 if(lessonRefs[s.ref])link(...lessonRefs[s.ref]);
 if(['tools','close'].includes(s.id)){link(...lessonRefs.silicone);link(...lessonRefs.resin)}
 if(['linen','jig','magnets'].includes(s.id))$('supply').textContent+=' · Keep magnets away from children and pets. Seek emergency care immediately for suspected ingestion.';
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
 chapterDuration=s.id==='start'?4200:Math.max(s.id==='fill'?15000:6200,Math.min(22000,words*235));
 progress3d.disabled=true;playKey.disabled=!assembly&&bench.dataset.phase==='still';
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
 mount.style.visibility='';progress3d.disabled=$('replay').disabled=false;
 if(s.scene==='start'){
  assembly.fit(0,0,-.28,-.12);
  lessonMove=t=>assembly.reveal(t)
 }else if(['bond','photo','care'].includes(s.scene)){
  const apart=s.scene==='bond',out=s.scene==='care';
  assembly.fit(apart?1:0,0,...(apart?[2.45,-.39]:[0,0]),apart);
  lessonMove=t=>assembly.fit(apart?1-t:0,apart?0:out?Math.sin(Math.PI*t):1-t,undefined,undefined,apart)
 }else lessonMove=assembly.lesson(s.scene,mesh,s.title);
 setProgress(reduceMotion.matches&&!lessonTick?(['fill','cut','size','seal','leaf','cement','silicone','resin'].includes(s.scene)?.55:1):0);
 if(!reduceMotion.matches&&s.id==='start'&&storyAt===0){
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
progress3d.oninput=()=>{stopLesson('Resume');seekStory(progress3d.value/100)};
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
for(const event of ['pointerdown','wheel','touchstart'])story.addEventListener(event,e=>{
 if(lessonTick&&(event==='wheel'||!e.target.closest('button,a')))stopLesson('Resume')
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
const entryLesson=url().searchParams.get('lesson');
if(entryLesson){
 const u=url();u.searchParams.delete('lesson');u.searchParams.delete('frame');
 history.replaceState({...history.state,workshop:false,lesson:false},'',u);
 queueMicrotask(()=>{
  if(!hero||!playing)return;
  $('makeEgg').click();openLesson(entryLesson)
 })
}
