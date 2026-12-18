// Native text on a paper plane. Keep the WebGL model live beside the note.
const paper=$('buildNote'),noteKey=$('noteKey'),checkedSteps=new Set();
function shortStep(s){
 const tile=hero.family==='mediterranean-balconies';
 const side=filmSide(hero);
 const settings={
  'space-age':'0.18 → 0.08 mm · automatic supports',
  rococo:'0.20 → 0.08 mm · switch after layer 3 · print the mat separately',
  brutalist:'0.20 → 0.16 mm · three walls · 100% zigzag',
  'greco-roman':'0.20 → 0.08 mm · 100% zigzag',
  kumiko:'0.20 → 0.08 mm · 82 top shell layers · no supports'
 };
 return ({
  print:tile?'0.20 → 0.12 mm · no supports · follow BOM.json':settings[hero.family],
  tile:'104 mm wall · three walls · 100% zigzag',
  shutters:'Dry-fit the pins. Check the swing before gluing the shoes.',
  rail:'Fit the slab and rail together. Check clearance before gluing.',
  bands:hero.recipe.Front,mat:'Wide edge on the '+wideEdge(hero)+'. Flared side toward the carving.',
  back:'100% scale · no supports · slot for entry from '+side,
  magnets:'Three 6 × 3 mm discs, flush with the back. Keep away from children and pets.',
  bond:'Glue fixed pads only. Leave the photo out until cured.',
  photo:'Insert from '+side+', wide border on the '+wideEdge(hero)+'. Try a spare first.',
  care:'Leave the back attached. Slide the print out and dust with a soft brush.',
  tools:'Print at 100% without supports. Check the layer heights for each tool.',
  joinMat:'Dry-fit the four pegs. Bond the mat to the carving, leaving the back free.',
  linen:'Tension fine cotton with weights on a steel sheet. Test the fit before cutting.',
  cut:'Trace only the exposed band. Remove the weights before cutting.',
  release:'Lift the cores, free the forks, trim overflow and let the resin cure.',
  silicone:'Mold Star 15 Slow · equal volumes of A and B',
  cavity:'Tray 01 · about 150 mL · wet forks and rails first',
  lid:'Tray 02 · about 90 mL · wet the seven wells first',
  resin:'EpoxAcast 690 · 100 A to 30 B by weight · follow batch limits',
  fill:'Eight fork recesses, four arms, three seats, then the rail.',
  close:'Leave seven outlets open. Tighten evenly to the four stops.',
  jig:'Guide 03 pads down. Keep magnets away from children and pets.',
  cement:'AC730 · five parts base to one part liquid by weight'
 })[s.id]||s.body.match(/^.*?\.(?= [A-Z]|$)/)?.[0]||s.body
}
function renderNote(){
 const list=$('noteList'),options=$('noteOptions');
 list.replaceChildren();options.replaceChildren();
 $('noteTitle').textContent=hero.title;
 $('noteKit').href=$('workKit').href;
 const optional=lessonList.find(s=>s.chapter.startsWith('Optional'));
 function choice(label,active,branch){
  const b=document.createElement('button');b.textContent=label;
  b.setAttribute('aria-pressed',active);
  b.onclick=()=>{
   const index=findStep(branch);
   buildStory(index,branch);jumpLesson(index);renderNote();
   options.querySelectorAll('button')[branch==='back'?options.children.length-1:0].focus({preventScroll:true})
  };
  options.append(b)
 }
 if(optional)choice(optional.chapter.slice(9).replace(/^./,c=>c.toUpperCase()),includeFinish,hero.family==='rococo'?'mat':hero.family==='brutalist'?'print':'stone');
 choice('Cast a back',includeCast,'back');
 $('noteSafety').hidden=!includeCast&&!includeFinish;
 $('noteMold').hidden=!includeCast;
 const update=()=>{
  const n=list.querySelectorAll('input:checked').length;
  $('noteCount').textContent=n+' / '+list.children.length+' done'
 };
 for(const i of storyPath){
  const s=lessonList[i];
  if(s.id==='start'||includeCast&&s.id==='back')continue;
  const row=document.createElement('li'),check=document.createElement('input');
  row.id='note-'+s.id;
  check.type='checkbox';check.setAttribute('aria-label','Complete '+s.title);
  const key=hero.key+'/'+s.id;
  check.checked=checkedSteps.has(key);
  check.onchange=()=>{if(check.checked)checkedSteps.add(key);else checkedSteps.delete(key);update()};
  const copy=document.createElement('div'),title=document.createElement('b'),line=document.createElement('p');
  title.textContent=s.title;line.textContent=shortStep(s);
  const details=document.createElement('details'),more=document.createElement('summary'),body=document.createElement('p'),tools=document.createElement('p');
  more.textContent='Details';body.textContent=s.body;tools.textContent=s.materials;tools.className='tools';
  details.append(more,body,tools);
  if(lessonRefs[s.ref]){
   const link=document.createElement('a');
   [link.textContent,link.href]=lessonRefs[s.ref];link.target='_blank';link.rel='noopener';details.append(link)
  }
  copy.append(title,line,details);
  const view=document.createElement('button');view.textContent='3D';
  view.setAttribute('aria-label','Show '+s.title+' in 3D');
  view.onclick=()=>{jumpLesson(i);seekStory(.55);setNote(false)};
  row.append(check,copy,view);list.append(row)
 }
 update()
}
function setNote(open){
 if(open&&lessonTick)stopLesson('Resume');
 paper.hidden=!open;story.classList.toggle('noting',open);
 $('lessonCard').inert=open;
 noteKey.textContent=open?'3D guide':'Quick steps';
 noteKey.setAttribute('aria-expanded',open);
 if(open){
  renderNote();
  paper.scrollTop=0;
  const row=$('note-'+lessonList[lessonIndex].id);
  if(row){row.setAttribute('aria-current','step');paper.scrollTop=Math.max(0,row.offsetTop-14)}
  paper.focus({preventScroll:true})
 }else story.focus({preventScroll:true});
 history.replaceState(history.state,'',lessonURL(lessonList[lessonIndex].id))
}
noteKey.onclick=()=>setNote(paper.hidden);
paper.addEventListener('keydown',e=>{
 if(e.key==='Escape'){e.preventDefault();setNote(false)}
 e.stopPropagation()
});
