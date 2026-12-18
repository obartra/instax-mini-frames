// Stay over the film. Closing without choosing leaves its camera and palette alone.
const glass=$('glass'),grid=$('glassGrid'),glassScroll=$('glassScroll');
let glassJob,glassLevel,glassMode,glassAction,glassResume;
function closeGlass(action){
 if(!glass.open)return;
 glassAction=action;
 if(history.state?.gallery)history.back();else finishGlass()
}
function finishGlass(){
 glassJob?.abort();glassJob=null;
 glass.close();grid.replaceChildren();
 const action=glassAction;glassAction=null;
 if(action)action();else if(glassResume&&live)play()
}
function openGlass(){
 if(glass.open||!playing||!hero)return;
 quickStop();leaveReel();clearCover();
 glassResume=running;if(running)pauseFilm();
 glassMode=mode;glassLevel=level;
 if(!history.state?.gallery)history.pushState({...history.state,gallery:true},'',location.href);
 glass.showModal();populateGlass();
 if(animated())glass.animate([{opacity:0,scale:'.98'},{opacity:1,scale:'1'}],{duration:235,easing:ease})
}
window.addEventListener('popstate',()=>{
 if(glass.open&&!history.state?.gallery)finishGlass();
 else if(history.state?.gallery&&!glass.open)openGlass()
});
glass.oncancel=e=>{e.preventDefault();closeGlass()};
$('glassExit').onclick=()=>closeGlass();
$('glassPrev').onclick=()=>moveGlass(-1);
$('glassNext').onclick=()=>moveGlass(1);
function moveGlass(dir){
 glassLevel=(glassLevel+dir+sets.length)%sets.length;
 populateGlass()
}
$('glassPlan').onclick=()=>{
 const u=new URL('planner.html',location.href),f=sets[glassLevel][0];
 u.searchParams.set('collection',f);u.searchParams.set('view','grid');
 if(f===family)u.searchParams.set('frame',hero.key);
 location.replace(u)
};
function chooseGlass(r,index){
 closeGlass(()=>{
  const changed=mode!==glassMode;
  if(changed){mode=glassMode;store('mode',mode);prev={};refreshState()}
  remembered[r.family]=index;
  if(r.family!==family)route(r.family,null,'replace');
  else if(changed){drawReel();pick(index)}
  else if(hero!==r||committing)preview(index,true);
  else if(glassResume&&live)play()
 })
}
async function populateGlass(){
 glassJob?.abort();glassJob=new AbortController();
 const {signal}=glassJob;
 const [f,title]=sets[glassLevel],list=all.filter(r=>r.family===f);
 const at=remembered[f]??-1;
 $('glassTitle').textContent=title;
 $('glassCount').textContent=pad(glassLevel+1)+'  /  '+list.length+' frames';
 grid.style.setProperty('--cols',list.length>8?5:4);
 const colors=$('glassPalette');colors.replaceChildren();
 const options=[['design','Design'],['shelf',state.stock.length?'My spools · '+state.stock.length:'Add spools']];
 if(mode==='planner'||mode==='trial')options.push([mode,mode==='trial'?'My looks':'Plan']);
 for(const [id,name] of options)btn(colors,name,()=>{
  if(id==='shelf'&&!state.stock.length){closeGlass(()=>{if(f!==family)route(f,null,'replace');spools.click()});return}
  if(id===glassMode)return;
  glassMode=id;
  [...colors.children].forEach((b,i)=>b.setAttribute('aria-pressed',options[i][0]===id));
  for(const item of items)item.recolor();
  repaint?.()
 },glassMode===id);
 let repaint;
 const paletteFor=r=>{
  if(glassMode===mode)return palette(r);
  if(glassMode==='design')return idmap(r);
  const saved=shelfEdits[r.key];
  return saved&&Object.values(saved).every(owned)?saved:solve(r,state.stock)[0].map
 };
 grid.replaceChildren();
 const items=list.map((r,index)=>{
  const b=btn(grid,'',()=>chooseGlass(r,index));
  b.dataset.slot=index;b.setAttribute('aria-current',String(index===at));
  const slot=document.createElement('span'),label=document.createElement('span');
  slot.className='modelSlot';slot.setAttribute('aria-hidden','true');
  label.className='modelName';label.textContent=r.title;b.append(slot,label);
  let m=paletteFor(r);
  const placeholder=document.createElement('canvas');
  slot.append(placeholder);
  const fallback=()=>{if(signal.aborted)return;b.dataset.render='still';slot.replaceChildren(placeholder);tint(placeholder,r,m,'small')};
  const c=f===family?reel.children[index]?.firstChild:null;
  if(c?.dataset.done===r.key&&glassMode===mode){
   placeholder.width=placeholder.height=c.width;placeholder.getContext('2d').drawImage(c,0,0)
  }else tint(placeholder,r,m,'icon');
  return {slot,meta:assets[r.key],photo:()=>getPhoto(r),colors:hexes(m),fallback,
   recolor(){
    m=paletteFor(r);this.colors=hexes(m);
    if(placeholder.isConnected)tint(placeholder,r,m,b.dataset.render==='still'?'small':'icon')
   },
   show(){placeholder.remove();b.dataset.render='3d'}}
 });
 glassScroll.scrollTop=0;
 grid.dataset.size=list.length;
 if(sets[glassLevel][0]!==family){
  const art=getComputedStyle(destinations).getPropertyValue('--world'+glassLevel);
  glass.style.setProperty('--visit',art)
 }else glass.style.removeProperty('--visit');
 try{
  if(lite())throw Error('Lightweight mode');
  await loadViewer();if(signal.aborted)return;
  repaint=window.mountGallery($('glassStage'),items,{signal,reduce:()=>reduceMotion.matches,night:daylight==='night'})
 }catch{for(const item of items)item.fallback()}
}
