import {preferences,storePrefs} from './personal'
import {recipe} from './core.mjs'
import {downloadDialog} from './downloads'

export function jobsFor(frames,selected,whole,{mode,format}){
 const jobs=(whole?frames:[frames[selected]]).map(f=>{
  const notes=[f.title+' · '+f.mm.join(' × ')+' mm',...recipe(f.palette).changes.map(({slot,i})=>
   (i?'After layer '+f.after[i-1]:'Start')+' · Spool '+slot+' · '+f.palette[i])]
  return {key:f.key,notes:notes.join('\n')}
 })
 const index=['Space Age · '+format.toUpperCase(),'Print the front. Print the shared back or cast the aligned solid back using the separate mold kit. Slice printed parts at 100%.',
 'Opaque PLA · 0.4 mm nozzle · 3 walls · Arachne · 15% gyroid · arc fitting off.',
 'Front · 0.18 mm first layer, then fixed 0.08 mm. Auto supports. Apollo Egg needs 20 top shell layers.',
 'Back · 0.20 mm first layer, then 0.08 mm. Any opaque PLA. No supports.',
 'Changes are not programmed. '+(mode==='auto'?'Assign spools in the slicer and insert filament changes after the listed layers.':'Add pauses after the listed layers. Swap filament and resume.'),
 'Dry-fit three 6 × 3 mm magnets per back. Use the recessed glue channels and four alignment nubs. Keep the slot clear. Let cure before inserting the photo.',
 ...jobs.map(j=>j.notes)].join('\n\n')
 return {jobs,index,format}
}
function save(payload,announce){
 return new Promise((resolve,reject)=>{
  const worker=new Worker('kit-worker.js?v=38')
  const {jobs,format}=payload
  let count=0
  announce('0 / '+jobs.length)
  worker.onerror=()=>{worker.terminate();reject()}
  worker.onmessage=({data})=>{
   if(data.key)return announce(++count+' / '+jobs.length)
   worker.terminate()
   if(data.error)return reject()
   const link=document.createElement('a')
   link.href=URL.createObjectURL(new Blob([data.bytes],{type:'application/zip'}))
   link.download=(jobs.length>1?'Space-Age-'+jobs.length:jobs[0].key)+'-'+format+'.zip'
   document.body.append(link);link.click();link.remove()
   setTimeout(()=>URL.revokeObjectURL(link.href),60000)
   resolve()
  }
  worker.postMessage(payload)
 })
}
export function exportControls(frames,current){
 const dock=document.querySelector('#exports')
 for(const key of dock.querySelectorAll('[data-scope]')){
  key.onclick=()=>{
   const whole=key.dataset.scope==='collection',i=current(),prefs=preferences()
   const box=downloadDialog({t:s=>s,count:frames.length,collectionOnly:whole,format:prefs.format,mode:prefs.mode||'manual',sound:{click(){}},
    onChange:p=>storePrefs({...preferences(),...p}),
    run:(_,p,announce)=>save(jobsFor(frames,i,whole,p),announce)})
   if(!box)return
   box.classList.add('lightfield')
   const close=box.querySelector('.kit-head button'),leave=close.onclick
   close.onclick=()=>{
    if(box.classList.contains('closing'))return
    if(matchMedia('(prefers-reduced-motion: reduce)').matches)return leave()
    box.classList.add('closing')
    setTimeout(leave,195)
   }
   box.oncancel=e=>{e.preventDefault();close.click()}
   box.querySelector('#kits-title').textContent=whole?'All '+frames.length+' frames':'This frame'
   if(!whole)box.querySelector('[data-scope=collection]').remove()
   box.querySelector('.kit-actions span').textContent='Download ZIP'
  }
 }
}
