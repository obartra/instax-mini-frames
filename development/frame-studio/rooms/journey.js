const lessonRefs={
 silicone:['Silicone instructions','https://www.smooth-on.com/products/mold-star-15-slow/'],
 resin:['Resin instructions','https://www.smooth-on.com/products/epoxacast-690/'],
 magnets:['Magnet safety','https://www.cpsc.gov/Safety-Education/Safety-Education-Centers/Magnets'],
 cement:['AC730 technical sheet','https://jesmonite.com/wp-content/uploads/2024/12/AC730-Technical-Data-Sheet-TDSAC730-25-EW.pdf'],
 leaf:['Gilding notes','https://www.goldleafsupplies.co.uk/media/catalog/product/g/u/guide_to_gilding.pdf']
};
let lessonTrail=[],lessonOrigin;
const castParts={tools:[0],cavity:[0,4],lid:[1,5],fill:[4,9],close:[2,4,5,6,7],release:[2,4],jig:[8,9,10,11]};
const routes={
 mat:['joinMat','linen','Try fabric and leaf'],stone:['back','patina','Try a painted finish'],
 back:['magnets','tools','Cast a resin back instead'],jig:['photo']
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
 ++lessonJob;cancelAnimationFrame(lessonTick);lessonTick=0;lessonMove=null;
 bench.classList.remove('guided');$('journey').hidden=true;
}
function openLesson(id,record=true){
 if(!bench.open)return;
 interruptPose();++castRequest;
 if(!$('benchList').hidden)checklist(false);
 if(bench.classList.contains('casting'))switchCasting(false);
 mount.style.visibility='';$('castFallback').hidden=true;
 bench.classList.add('guided');$('journey').hidden=false;
 lessonOrigin=modeKey;lessonTrail=[];
 lessonList=makeLessons(hero,filmSide(hero),wideEdge(hero));lessonIndex=Math.max(0,lessonList.findIndex(l=>l.id===id));
 const menu=$('chapterMenu');menu.replaceChildren();
 let category;
 lessonList.forEach((s,i)=>{
  if(category?.label!==s.chapter){category=document.createElement('optgroup');category.label=s.chapter;menu.append(category)}
  category.append(new Option(s.title,s.id))
 });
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
function jumpLesson(n,back=false){
 if(n<0||n>=lessonList.length){leaveLesson();return}
 if(!back&&n!==lessonIndex)lessonTrail.push(lessonIndex);
 lessonIndex=n;history.replaceState(history.state,'',lessonURL(lessonList[n].id));showLesson()
}
function setProgress(t){
 lessonTime=t;progress3d.value=Math.round(t*100);lessonMove?.(t)
}
function stopLesson(){
 cancelAnimationFrame(lessonTick);lessonTick=0;$('replay').textContent='▶';$('replay').setAttribute('aria-label','Play demonstration')
}
function playLesson(){
 if(lessonTick){stopLesson();return}
 if(!lessonMove)return;
 const duration=lessonList[lessonIndex].id==='fill'?11500:5000;
 const start=performance.now()-duration*(lessonTime>=.99?0:lessonTime);
 $('replay').textContent='Ⅱ';$('replay').setAttribute('aria-label','Pause demonstration');
 function update(t){
  const p=Math.max(0,Math.min(1,(t-start)/duration));setProgress(p);
  if(p===1)stopLesson();else lessonTick=requestAnimationFrame(update)
 }
 lessonTick=requestAnimationFrame(update)
}
function resizeLesson(){if(lessonMove){assembly?.fit(0,0);lessonMove(lessonTime)}}
async function showLesson(){
 const ticket=++lessonJob;
 const s=lessonList[lessonIndex];
 stopLesson();lessonMove=null;
 $('chapterMenu').value=s.id;
 $('replay').onclick=playLesson;
 const branch=lessonRoute(s.id);
 const alt=$('branchLesson');
 alt.hidden=!branch?.[1];alt.textContent=branch?.[2]||'';
 alt.onclick=()=>jumpLesson(findStep(branch[1]));
 $('lessonCount').textContent=hero.title+' · '+s.chapter;
 $('lessonName').textContent=s.title;$('lessonText').textContent=s.body;
 $('verb').textContent=s.action;$('supply').textContent=s.materials;
 $('priorLesson').textContent=lessonIndex||lessonTrail.length?'← Back':'‹ Exit';
 $('nextLesson').textContent=lessonIndex===lessonList.length-1?'Finish ✓':s.id==='back'?'Use print →':'Next →';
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
 if(s.id==='print'||s.id==='tile'||s.id==='bands'){
  const notes=document.createElement('details');
  const summary=document.createElement('summary');summary.textContent='Your parts and colors';
  const list=document.createElement('div');list.style.whiteSpace='pre-wrap';list.textContent=$('workColors').textContent;
  notes.append(summary,list);links.append(notes)
 }
 if(s.ref==='cement')link('Cement safety','https://www.osha.gov/sites/default/files/publications/OSHA-3351-PORTLAND-CEMENT.pdf');
 link('Frame kit ↓',$('workKit').href,true);link('All 3D guides','journeys.html');
 $('lessonScroll').scrollTop=0;requestAnimationFrame(scrollCue);
 progress3d.disabled=$('replay').disabled=true;
 mount.style.visibility='hidden';
 if(!assembly){$('verb').textContent=bench.dataset.phase==='still'?'3D unavailable':'Opening 3D…';return}
 let mesh;
 const needed=castParts[s.scene];
 if(needed){
  $('verb').textContent='Loading tool…';
  try{
   mesh=Object.fromEntries(await Promise.all(needed.map(async i=>{
    const res=await fetch('casting/'+i+'.json');
    if(!res.ok)throw Error(res.status);
    return [i,await res.json()]
   })))
  }catch{
   if(ticket===lessonJob){
    $('verb').textContent='Tool offline';
    const retry=$('replay');retry.disabled=false;retry.textContent='↻';
    retry.setAttribute('aria-label','Retry loading tool');retry.onclick=showLesson
   }
   return
  }
 }
 if(ticket!==lessonJob||!assembly)return;
 $('replay').onclick=playLesson;$('verb').textContent=s.action;
 assembly.lesson(null,null,s.title);assembly.fit(0,0,0,0);
 mount.style.visibility='';progress3d.disabled=$('replay').disabled=false;
 if(['bond','photo','care'].includes(s.scene)){
  const apart=s.scene==='bond',out=s.scene==='care';
  assembly.fit(apart?1:0,0,...(apart?[2.45,-.39]:[0,0]),apart);
  lessonMove=t=>assembly.fit(apart?1-t:0,apart?0:out?t:1-t,undefined,undefined,apart)
 }else lessonMove=assembly.lesson(s.scene,mesh,s.title);
 setProgress(reduceMotion.matches?(['fill','cut','size','seal','leaf','cement','silicone','resin'].includes(s.scene)?.55:1):0);
 if(!reduceMotion.matches)playLesson()
}
$('journeyOpen').onclick=()=>openLesson(({castOpen:'tools',careKey:'care',printKey:'print'})[modeKey]||'print');
$('castJourney').onclick=()=>openLesson(['tools','lid','fill','jig'][castIndex]);
$('leaveLesson').onclick=leaveLesson;
$('nextLesson').onclick=()=>{
 const target=lessonRoute(lessonList[lessonIndex].id)?.[0];
 jumpLesson(target?findStep(target):lessonIndex+1)
};
$('priorLesson').onclick=()=>{
 const id=lessonList[lessonIndex].id;
 const from={magnets:'back',joinMat:'mat',back:({brutalist:'print','greco-roman':'stone'})[hero.family]}[id];
 jumpLesson(lessonTrail.pop()??(from?findStep(from):lessonIndex-1),true)
};
$('chapterMenu').onchange=e=>jumpLesson(lessonList.findIndex(s=>s.id===e.target.value));
$('replay').onclick=playLesson;
progress3d.oninput=()=>{stopLesson();setProgress(progress3d.value/100)};
$('copyLesson').onclick=async()=>{
 try{await navigator.clipboard.writeText(location.href);$('copyLesson').textContent='Copied ✓'}
 catch{window.prompt('Copy this step',location.href)}
};
function scrollCue(){
 const el=$('lessonScroll');
 const content=$('extras').hidden?$('lessonText'):$('extras');
 $('moreStep').hidden=content.getBoundingClientRect().bottom<=el.getBoundingClientRect().bottom+2
}
$('lessonScroll').onscroll=scrollCue;
new ResizeObserver(scrollCue).observe($('lessonScroll'));
$('moreStep').onclick=()=>{const el=$('lessonScroll');el.scrollBy(0,el.clientHeight*.74)};
function materialsView(on){
 $('branchLesson').hidden=on||!lessonRoute(lessonList[lessonIndex].id)?.[1];
 requestAnimationFrame(scrollCue);
 $('extras').hidden=!on;$('motionRow').hidden=$('lessonText').hidden=on;
 $('materialsKey').textContent=on?'Show step':'Materials';
 $('materialsKey').setAttribute('aria-expanded',on);$('lessonScroll').scrollTop=0
}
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
