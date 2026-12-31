(()=>{
let phase=0,start,at=0,frames=[],ticks=[],errors=[],canvas
addEventListener('error',e=>{if(e.message)errors.push(e.message.slice(0,90))})
function summary(samples){
 const gaps=samples.slice(1).map((t,i)=>t-samples[i]).sort((a,b)=>a-b)
 return {n:samples.length,fps:Math.round(10000*gaps.length/(samples.at(-1)-samples[0]))/10,median:gaps[Math.floor(gaps.length/2)],p95:gaps[Math.ceil(.95*gaps.length)-1],max:gaps.at(-1),over50:gaps.filter(g=>g>50).length}
}
window.seaSample=()=>{if(phase===3)frames.push(performance.now())}
function finish(error){
 if(phase===4)return
 const result={views:window.views||[],error,errors,phase,frames:frames.length,draws:summary(frames),callbacks:summary(ticks),width:canvas?.width,height:canvas?.height,view:canvas?.dataset.view,theme:window.collectionTheme?.night,hidden:document.hidden,reduced:matchMedia('(prefers-reduced-motion:reduce)').matches}
 phase=4
 fetch('/result',{method:'POST',body:JSON.stringify(result)})
}
setTimeout(()=>finish('timeout'),73000)
function tick(){
 if(phase===4)return
 const now=performance.now()
 canvas??=document.querySelector('#cast')
 if(!phase&&canvas?.dataset.view==='gallery'){
  phase=1;document.querySelector('#tideTitle').click()
 }else if(phase===1&&canvas?.dataset.view==='picker'){
  phase=2;at=now
 }else if(phase===2&&now-at>2600){
  phase=3;start=now
 }else if(phase===3){
  ticks.push(now)
  if(now-start>=8500)return finish()
 }
 requestAnimationFrame(tick)
}
requestAnimationFrame(tick)
})()
