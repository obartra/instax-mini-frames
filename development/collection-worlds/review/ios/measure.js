(()=>{
const target=new URLSearchParams(location.search).get('test')
const names={study:'Space Age',rococo:'Rococo',island:'Kumiko',brutalist:'Brutalist','greco-roman':'Greco-Roman'}
const errors=[]
let step='host',start,last,frame,deadline,first,visible,doc,stop=false,clickedAt
const gaps=[]
addEventListener('unhandledrejection',e=>errors.push(String(e.reason).slice(0,160)))
addEventListener('error',e=>{if(e.target?.tagName==='SCRIPT')errors.push('script '+e.target.src)},true)
setTimeout(()=>{if(step==='host'||step==='turn')finish('setup timeout')},30000)
addEventListener('error',e=>errors.push(String(e.message).slice(0,160)))
function finish(error){
 if(stop)return
 stop=true
 const sorted=gaps.map(x=>x[1]).sort((a,b)=>a-b)
 const pct=p=>sorted[Math.ceil(sorted.length*p)-1]
 const result={diagnostic:window.diagnostic,trace:window.trace?.sort((a,b)=>b[1]-a[1]).slice(0,20),target,step,error,errors,debug:error?{host:document.querySelector('#cast')?.dataset.view,room:window.castRoom,hidden:document.hidden,
   text:document.body?.innerText.slice(0,120),last:performance.getEntriesByType('resource').slice(-5).map(e=>e.name),child:frame?.contentDocument?.body?.innerText.slice(0,120)}:undefined,viewport:[innerWidth,innerHeight,devicePixelRatio],ua:navigator.userAgent,
   video:window.kumikoPerformance?.video,mediaGap:window.kumikoPerformance?.videoGap,events:window.kumikoPerformance?.events,
   first,doc,visible,land:performance.now()-start,frames:gaps.length,p50:pct(.5),p95:pct(.95),max:pct(1),
   over50:sorted.filter(x=>x>50).length,over100:sorted.filter(x=>x>100).length,
   worst:gaps.sort((a,b)=>b[1]-a[1]).slice(0,5)}
 fetch('/result',{method:'POST',body:JSON.stringify(result)})
}
setTimeout(()=>finish('timeout'),74000)
function tick(){
 if(stop)return
 const now=performance.now()
 try{
 if(step==='host'){
  if(document.querySelector('#cast[data-view=gallery]')){
   document.querySelector('#castTitle,#tideTitle').click()
   step='turn'
  }
 }else if(step==='turn'){
  const b=document.querySelector('[aria-label="Enter '+names[target]+'"]')
  if(document.querySelector('#cast[data-view=picker]')&&b&&!b.disabled&&b.getBoundingClientRect().width){
   clickedAt??=now+500
   if(now>=clickedAt){
    step='flight';start=last=performance.now()
    window.shaderFailures=errors;window.trace=[];window.tripStart=start;b.click()
   }
  }
 }else{
  const gap=now-last
  gaps.push([Math.round(last-start),gap]);first??=now-start;last=now
  frame??=document.querySelector('iframe[title="'+names[target]+'"]')
  if(frame?.contentDocument?.body){
   const d=frame.contentDocument,w=frame.contentWindow
   if(d.URL!=='about:blank')doc??=now-start
   if(!frame.inert&&frame.style.opacity!=='0'&&frame.style.visibility!=='hidden')visible??=now-start
   const state=w.dinerState?.()
   const done=target==='study'?state?.ready&&!state.entering&&!d.querySelector('body.loading'):
    target==='rococo'?d.querySelector('body.inside main:not([inert])'):
    d.querySelector('canvas[data-view=gallery]')
   if(done&&visible!=null){
    if(step==='landed')return finish(null)
    step='landed'
   }
  }
 }
 requestAnimationFrame(tick)
 }catch(e){finish(String(e))}
}
requestAnimationFrame(tick)
})()
