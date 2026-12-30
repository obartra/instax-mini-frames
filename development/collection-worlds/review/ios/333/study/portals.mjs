import {unavailable} from './visit.mjs?v=277'
import {others,slot} from './room-plan.mjs?v=278'
const worlds=await (window.roomManifest??=fetch('./worlds.json').then(r=>r.json()))
const host=worlds.find(w=>document.querySelector(w.title))
const projections=[]
// A delayed preview must never claim the room after a second choice.
let pending,entered=false
function clearPending(keep){
 if(pending&&pending!==keep)pending.abortMount()
 pending?.stopApproach?.()
 pending?.removeAttribute('aria-busy')
 pending=null
}
addEventListener('click',event=>{if(!pending||!pending.contains?.(event.target))clearPending()},true)
addEventListener('keydown',event=>{if(event.key==='Escape')clearPending()},true)
const projected=['study','brutalist','greco-roman'].includes(host?.id)
if(projected)window.castSlot=point=>projections.forEach(fn=>fn(point))
if(host)for(const target of others(worlds,host.id).filter(w=>['brutalist','greco-roman'].includes(w.id))){
 const greek=target.id==='greco-roman'
 const button=document.createElement('button'),layer=document.createElement('iframe')
 button.id=greek?'tide-orb':'cast-orb';button.ariaLabel='Enter '+target.name
 button.style.cssText='position:fixed;z-index:51;backdrop-filter:none;-webkit-backdrop-filter:none;box-shadow:none;padding:0;border:0;background:transparent;cursor:pointer;transform:none;pointer-events:auto'
 layer.style.cssText='position:fixed;inset:0;width:100%;height:100%;border:0;background:transparent;pointer-events:none;z-index:5;transform:none'
 layer.title=target.name;layer.inert=true
 // This exact first frame is ready while the live WebGL context starts.
 const cover=new Image()
 cover.alt='';cover.draggable=false
 cover.style.cssText='position:absolute;left:-16%;top:-16%;width:132%;height:132%;max-width:none;pointer-events:none'
 button.portalLayer=layer
 button.append(cover)
 function firstFrame(){
  cover.src=(greek?'./greco/icon-':'./cast/entry-'+host.id+'-')+(collectionTheme.night?'night':'day')+'.webp?v=341'
 }
 firstFrame()
 let external=false,active=false,shown=false,loaded=false,deadline
 window.OrbMotion.watch(button,r=>{
  if(active||pending===button)return
  if(loaded)layer.contentWindow.previewPose?.(r)
  else{
   cover.style.scale=r.still?'':String(1+.05*r.lift)
   cover.style.filter='brightness('+(1+.15*r.lift)+')'
  }
 })
 function mount(){
  if(layer.isConnected||entered)return
  deadline=setTimeout(fail,45000)
  layer.onerror=fail
  layer.style.visibility='hidden'
  layer.src='./'+target.id+'.html?v=341&host='+host.id+'&sky='+document.documentElement.dataset.theme
  document.body.append(layer)
 }
 button.abortMount=()=>{
  clearTimeout(deadline)
  layer.onerror=null
  layer.remove()
  loaded=false
  cover.hidden=false
 }
 function fail(){
  if(loaded||!layer.isConnected)return
  clearTimeout(deadline);layer.remove()
  if(pending===button){
   clearPending()
   unavailable(target.name,button)
  }
 }
 function position(){
  const [x,y,d]=slot(host.id,innerWidth,innerHeight,target.id)
  Object.assign(button.style,{width:d+'px',height:d+'px',left:x-d/2+'px',top:y-d/2+'px'})
 }
 function show(value){
  if(active)return
  shown=value
  layer.style.visibility=value&&loaded?'visible':'hidden'
  cover.hidden=loaded
  if(value){
   position()
   if(!button.isConnected)document.body.append(button)
  }else{button.remove();if(pending===button)clearPending()}
 }
 if(projected){
  projections.push(point=>{
   if(active)return
   if(!point||document.body.classList.contains('boarding')){
    if(shown)show(false)
    return
   }
   const [x,y,d]=slot(host.id,innerWidth,innerHeight,target.id)
   const dx=point.x-(host.id==='study'?innerWidth/2:x),dy=point.y-y
   const visible=x+dx>-d&&x+dx<innerWidth+d
   if(visible!==shown)show(visible)
   if(!visible)return
   for(const el of [layer,button]){
    el.style.translate=dx+'px '+dy+'px'
    el.style.opacity=point.opacity
   }
   button.disabled=!!point.disabled||point.opacity<.95
  })
 }
 function update(){
  if(active||projected)return
  const visible=!!(host.id==='island'?document.querySelector('canvas[data-view=entrance]')&&document.querySelector('.destination:not([hidden])'):
    host.id==='rococo'?document.querySelector('body.inside[data-wall="3"] main:not([inert])'):external)
  if(visible!==shown)show(visible)
 }
 layer.ready=()=>{
  if(!layer.isConnected)return
  clearTimeout(deadline);layer.onerror=null
  loaded=true
  layer.contentWindow.collectionTheme.apply(collectionTheme.night)
  show(shown)
  if(pending===button){
   if(!entered&&shown&&!button.disabled)button.onclick()
   else clearPending()
  }
 }
 button.onclick=()=>{
  if(entered||!shown||button.disabled)return
  if(greek){
   layer.setAttribute('data-requested','')
   layer.contentWindow?.prepareTide?.()
  }
  if(!loaded){
   if(pending===button)return
   pending=button
   button.setAttribute('aria-busy','true')
   mount()
   if(greek&&cover.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    const lift=Number(cover.style.scale)||1
    // Ease toward the handoff throughout a slow transfer. Each key uses
    // the same transform primitive so the compositor can interpolate it.
    const approach=cover.animate([0,.45,1.8,5,12,25,45].map(t=>({
     offset:t/45,transform:'scale('+(1+.32*t/(t+1.65))+')'
    })),{duration:45000,fill:'forwards'})
    const light=cover.animate([{filter:cover.style.filter||'brightness(1)'},{filter:'brightness(1)'}],{duration:450,fill:'forwards'})
    button.stopApproach=()=>{
     layer.entryScale=lift*new DOMMatrix(getComputedStyle(cover).transform).a
     light.cancel()
     approach.cancel()
     button.stopApproach=null
    }
   }
   return
  }
  clearPending(button)
  entered=true
  active=true;observer.disconnect();layer.style.translate="none";layer.style.opacity=1;button.remove();layer.inert=false
  Object.assign(layer.style,{zIndex:2147483646,pointerEvents:'auto'})
  layer.focus();layer.contentWindow.enterCast()
 }
 // The preview can be ready before the gallery has fetched its frames.
 // Until coverage the host is still intact. Discard the entire failed
 // browsing context so a late asset cannot mutate the next attempt.
 layer.cancelCast=()=>{
  if(!active||window.castCovered)return
  layer.remove()
  active=entered=loaded=false
  layer.inert=true
  Object.assign(layer.style,{zIndex:5,pointerEvents:'none'})
  observe()
  show(shown)
  button.focus({preventScroll:true})
 }
 layer.covered=()=>{
  if(window.castCovered)return
  window.castCovered=true
  for(const node of document.body.children){
   if(node!==layer&&node instanceof HTMLElement){node.inert=true;node.style.display='none'}
  }
  layer.title=target.name
 }
 new MutationObserver(()=>{firstFrame();if(loaded)layer.contentWindow.collectionTheme.apply(collectionTheme.night)}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']})
 addEventListener('world-picker',event=>{external=event.detail?.visible===true;update()})
 addEventListener('resize',position)
 const observer=new MutationObserver(update)
 function observe(){if(!projected)observer.observe(document.body,{attributes:true,subtree:true,attributeFilter:['data-view','data-wall','inert','hidden','class']})}
 observe()
 update()
}
