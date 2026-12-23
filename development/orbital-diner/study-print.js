import {casting,castSteps} from './study-casting'
import {loadPaths} from './toolhead'
import {loadBack} from './mechanism'
import {fabrication} from './fabrication'
import {recipe} from './core.mjs'

// Travel is measured along the saved perimeters, in mm. The condensed path
// data omits infill and warmup, so this is not an estimate of total print time.
const travel=50
export function phases(f,front,back){
 const phases=[],plan=recipe(f.palette)
 function print(title,rows,first,last,from,to,detail){
  const ends=[]
  let distance=0
  for(let n=first;n<last;n++)ends.push(distance+=rows[n].total)
  phases.push({title,detail,duration:distance/travel,sample(t){
   const d=Math.min(distance,t*travel)
   let n=ends.findIndex(x=>x>=d)
   if(n<0)n=ends.length-1
   const fraction=1-(ends[n]-d)/rows[first+n].total
   const part=(n+fraction)/ends.length
   return {p:from+(to-from)*Math.max(.0001,Math.min(.9999,part)),layer:first+n+1,fraction,printing:true,total:rows.length}
  }})
 }
 function action(title,detail,from,to,duration){
  phases.push({title,detail,duration,sample(t){
   const u=Math.min(1,t/duration)
   return {p:from+(to-from)*u*u*(3-2*u)}
  }})
 }
 const n=f.palette.length
 for(let b=0;b<n;b++){
  const first=b?f.after[b-1]:0,last=f.after[b]??front.length
  const swap=b&&plan.steps[b]!==plan.steps[b-1]
  print(b?'Front · spool '+plan.steps[b]:'Print the front',front,first,last,1+b/n,1+(b+1)/n,
   swap?'Switch to spool '+plan.steps[b]+' after layer '+first+'.':b?'Keep the same spool loaded.':'0.18 mm first layer, then 0.08 mm. Use auto supports.')
 }
 action('Clear the bed','Remove the front. Slice the back separately.',2,2.17,4)
 print('Print the back',back,0,back.length,2.17,2.71,'Opaque PLA. Start at 0.20 mm, then use 0.08 mm without supports.')
 action('Fit the magnets','Dry-fit three 6 × 3 mm magnets in the recesses.',2.71,3.75,9)
 action('Apply adhesive','Turn the front over to expose the sockets. Apply adhesive in the back channels. Keep the inner dam and photo slot clear.',3.75,4.55,9)
 action('Join the halves','Seat the four nubs in their sockets. Press evenly and let the adhesive cure.',4.55,5,8)
 action('Insert the photo','Once cured, slide an Instax Mini print into the open edge.',5,7,10)
 return phases
}

export function printerDemo(base,model,frames,wake,reduced){
 // The printer clips at the current build height. The original in the
 // jukebox must always retain its full geometry and its own transport scan.
 const heightLimit={value:999}
 const parts=new Map()
 const source={keys:[],heightLimit,exhibit(i){
  const copy=model.exhibit(i),front=copy.children[0]
  if(!parts.has(i)){
   const original=front.material,mat=original.clone()
   mat.onBeforeCompile=shader=>{
    original.onBeforeCompile(shader)
    shader.vertexShader=shader.vertexShader.replace('transformed.z=min(position.z,heightLimit);','')
    shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nif(layerZ>heightLimit)discard;')
    shader.uniforms.heightLimit=heightLimit
    shader.uniforms.transportCut={value:{x:1,y:0,z:1}}
   }
   mat.customProgramCacheKey=()=>'printer-preview'
   parts.set(i,mat)
  }
  front.material=parts.get(i)
  return copy
 }}
 const backing=loadBack()
 const bay=fabrication(base,source,{frames,colors:i=>frames[i].palette},backing,wake,loadPaths,true)
 let steps=[],index=0,time=0,last=null,selected=-1,paused=reduced.matches,done=false,version=0
 const panel=document.querySelector?.('#guide')
 const buttons=panel?.querySelectorAll('div button')
 let label=''
 let mold,loading,cast=false,printed=[],request=0
 const methods=panel?.querySelectorAll('[data-method]')
 function configure(){
  steps=printed.slice()
  if(!steps.length)return
  const at=printed.length-5
  if(cast){
   const sequence=castSteps.map(([title,detail,duration],phase)=>({title,detail,duration,
    sample:t=>({p:2.17,phase,ratio:Math.min(1,t/duration)})}))
   steps.splice(at,1,...sequence)
   const fit=steps.length-4
   steps[fit]={...printed[at+1],detail:'Dry-fit three 6 × 3 mm magnets in the inner pockets of the cured solid back.',sample:t=>({p:3.12+.63*smooth(t/9)})}
   steps[fit+1]={...steps[fit+1],detail:"Turn the front over. Dab adhesive in all four sockets and along the recessed back channels. Keep the photo slot clear."}
  }
  label=''
  if(methods){
   methods[0].setAttribute('aria-pressed',String(!cast))
   methods[1].setAttribute('aria-pressed',String(cast))
   panel.querySelector('a').hidden=!cast
  }
 }
 async function method(useCast,phase=0){
  const token=++request
  if(useCast&&!mold){
   try{
    if(methods)methods[1].textContent='Loading…'
    loading??=casting(base)
    mold=await loading
   }catch(e){
    loading=null
    if(methods)methods[1].textContent='Retry mold'
    console.error(e)
    return
   }
   if(methods)methods[1].textContent='Cast back'
  }
  if(token!==request||!printed.length)return
  cast=useCast
  configure()
  index=printed.length-5+(cast?Math.max(0,Math.min(castSteps.length-1,phase)):0)
  time=paused?steps[index].duration*.52:0
  done=false;last=null
  paint();wake()
 }
 function smooth(x){return x*x*(3-2*x)}
 if(methods){
  methods[0].onclick=()=>method(false)
  methods[1].onclick=()=>method(true)
 }

 function show(sample){
  if(!panel)return
  const phase=steps[index]
  const stamp=[selected,index,sample.layer,paused,done].join('/')
  if(stamp===label)return
  label=stamp
  panel.querySelector('small').textContent='Step '+(index+1)+' / '+steps.length+(sample.printing?'   ·   Layer '+sample.layer+' / '+sample.total:[1,2,4].includes(sample.phase)?'   ·   Illustrated pour':'')
  panel.querySelector('h2').textContent=phase.title
  panel.querySelector('p').textContent=phase.detail
  buttons[0].disabled=!index
  buttons[1].textContent=done?'Replay':paused?'Play':'Pause'
  buttons[2].disabled=index===steps.length-1
 }
 function seek(delta){
  if(!steps.length)return
  const next=Math.max(0,Math.min(steps.length-1,index+delta))
  if(next===index)return
  index=next
  time=0;last=null;done=false
  // A direct jump to magnets starts after the printed back reaches the bench.
  // Continuous playback still shows the entire trip from the plate.
  if(!cast&&index===steps.length-4)time=steps[index].duration*.52
  else if(paused)time=steps[index].duration*(index===steps.length-1?1:index===steps.length-3?.68:.52)
  paint();wake()
 }
 if(buttons){
  buttons[0].onclick=()=>seek(-1)
  buttons[2].onclick=()=>seek(1)
  buttons[1].onclick=()=>{
   if(done){index=0;time=0;done=false;paused=false}
   else paused=!paused
   last=null;paint();wake()
  }
 }
 let parked=0,showParts=false
 function receive(amount){
  if(parked!==amount){
   parked=amount
   paint()
  }
  bay.loading(amount>0||!steps.length)
  bay.payload.visible=showParts
 }
 function paint(){
  if(!steps.length)return
  const sample=parked?steps[0].sample(0):steps[index].sample(time)
  sample.parked=parked
  mold?.update(sample.phase??-1,sample.ratio)
  if(cast&&sample.p>=3.12){sample.solid=mold.solid;sample.resin=mold.resin}
  bay.update(selected,sample.p,time*1000,true,false,true,null,false,0,sample.p,sample)
  showParts=!parked&&sample.p>2.045
  bay.payload.visible=showParts
  if(!parked)show(sample)
 }
 async function select(i){
  const rev=++version
  request++;steps=[];printed=[];last=null;done=false;showParts=bay.payload.visible=false;mold?.update(-1)
  const [front,back]=await Promise.all([loadPaths(i),loadPaths('back'),backing])
  if(rev!==version)return
  selected=i;printed=phases(frames[i],front,back);configure();index=0;time=0;done=false;label=''
  if(paused)time=steps[0].duration*.5
  paint()
  await Promise.resolve()
  paint();wake()
 }
 function tick(now,focused){
  if(!focused||paused||done||!steps.length){last=null;return}
  const dt=last===null?0:Math.min(.12,Math.max(0,(now-last)/1000))
  last=now
  time+=dt
  if(time>=steps[index].duration){
   if(index===steps.length-1){done=true;time=steps[index].duration}
   else{time-=steps[index].duration;index++}
  }
  paint()
 }
 return {bay,receive,select,tick,seek,method,get finished(){return done||index===steps.length-1&&steps[index].sample(time).p>=6.5},get assembling(){return steps.length>0&&index>=printed.length-(cast?5:4)},get running(){return steps.length&&!paused&&!done},get state(){return {index,time,count:steps.length}}}
}
