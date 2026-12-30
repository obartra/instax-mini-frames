import {guide} from './guide'
import {orbit} from './orbit'
export function gallery(frames,choose,active,onOpen,click,view){
 const book=document.querySelector('#book'),trigger=document.querySelector('#browse'),q=s=>book.querySelector(s)
 const rack=q('.stack'),readout=q('.readout'),status=q('.loading')
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 let linkTimer,pending=false,preview=0,session=0
 const tiles=frames.map((f,i)=>{
  const b=document.createElement('button')
  b.type='button';b.setAttribute('aria-label',f.title)
  b.onclick=e=>{if(!e.detail&&!pending){if(i===preview)launch();else ring.exchange(i)}}
  rack.append(b);return b
 })
 function light(i){
  preview=i
  tiles.forEach((b,j)=>{b.setAttribute('aria-current',i===j);b.tabIndex=i===j?0:-1})
  readout.querySelector('b').textContent=String(i+1).padStart(2,'0')+' / 15'
  readout.querySelector('span').textContent=frames[i].title
  readout.setAttribute('aria-label','Open '+frames[i].title+' in jukebox')
  if(tiles.includes(document.activeElement))tiles[i].focus({preventScroll:true})
  clearTimeout(linkTimer)
  linkTimer=setTimeout(()=>{
   if(!book.open||pending)return
   const url=new URL(location.href)
   url.searchParams.set('frame',i+1);url.hash='gallery'
   try{history.replaceState(null,'',url)}catch{}
  },200)
 }
 const ring=orbit(view,rack,tiles,(i,quiet)=>{if(!quiet)click();light(i)},reduce,id=>{if(id===4)close();else if(id===2)launch(true);else step(id===1?-1:1)})
 const notes=guide(frames,()=>book.open?preview:active(),view,click)
 readout.onclick=()=>launch()
 const step=n=>{if(!pending){ring.exchange((preview+n+15)%15)}}
 q('.prev').onclick=()=>step(-1)
 q('.next').onclick=()=>step(1)
 book.onkeydown=e=>{
  if(pending)return
  const delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-1,ArrowDown:1,Home:-preview,End:14-preview}[e.key]
  if(delta!==undefined){e.preventDefault();step(delta)}
 }
 async function dismiss(){
  book.classList.add('leaving')
  await ring.leave()
  session++;status.textContent='';book.close();book.classList.remove('leaving')
  document.body.classList.remove('orbiting')
  const url=new URL(location.href)
  url.hash='';url.searchParams.set('frame',preview+1)
  history.replaceState(null,'',url)
  view.restore()
 }
 async function launch(dye=false){
  if(pending)return
  pending=true;click()
  try{await choose(preview,dismiss)}finally{pending=false}
  if(dye)await view.color()
 }
 async function open(direct=false){
  if(pending||book.open||trigger.disabled)return
  onOpen()
  const token=++session
  document.body.classList.add('orbiting')
  book.showModal();light(active());ring.start(preview,direct)
  const wait=setTimeout(()=>{if(session===token&&!pending)status.innerHTML='Still loading · <a style="color:inherit;pointer-events:auto" href="lite.html">Still gallery</a>'},5000)
  const order=frames.map((_,j)=>(preview+(j%2?(j+1)/2:-j/2)+15)%15)
  let errors=0
  async function worker(){
   while(token===session&&order.length){
    const i=order.shift()
    try{await ring.load(i)}catch{errors++}
   }
  }
  await Promise.all([worker(),worker(),worker()])
  clearTimeout(wait)
  if(token===session)status.textContent=errors?'Some frames could not load. Reopen to retry.':''
 }
 async function close(){
  if(pending)return
  pending=true;click()
  const wait=setTimeout(()=>{status.textContent='Preparing the diner…'},300)
  try{
   await Promise.race([view.film.ready,new Promise((_,fail)=>setTimeout(()=>fail(Error('Film timeout')),15000))])
   await choose(preview,dismiss)
   view.exit()
  }catch{status.textContent='Diner unavailable. Press OUT to retry.'}
  finally{clearTimeout(wait);pending=false}
 }
 q(".outKey").onclick=close
 book.oncancel=e=>{e.preventDefault();close()}
 trigger.onclick=()=>{click();open()}
 return {notes,open,book,trigger,wake:ring.wake}
}
