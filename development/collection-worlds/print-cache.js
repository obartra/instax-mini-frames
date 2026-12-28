import * as T from 'three'

// Keep one shot in memory. The WebGL camera still projects each moving
// component. Only rebuild the enamel, room, lights and sprite atlas when
// their inputs change. Never persist a custom palette or image to disk.
export function printCache(gpu,scene,cam,film){
 const source=gpu.domElement
 const make=()=>document.createElement('canvas')
 const base=make(),motion=make()
 for(const c of [base,motion]){
  c.hidden=true;c.setAttribute('aria-hidden','true')
  c.style.cssText='position:fixed;inset:0;width:100%;height:100dvh;pointer-events:none'
 }
 source.before(base,motion)
 const ctx=motion.getContext('2d')
 let key,headStamp,spools,W,H,port,projector,priorRows
 const slices=new Map()
 const vec=new T.Vector3()
 function project(obj,x=0,y=0,z=0){
  vec.set(x,y,z).applyMatrix4(obj.matrixWorld).project(cam)
  return [(1+vec.x)*W/2,(1-vec.y)*H/2]
 }
 function unit(obj){
  const v=vec.setFromMatrixPosition(obj.matrixWorld)
  return H*cam.projectionMatrix.elements[5]*.5/(cam.position.z-v.z)
 }
 function stamp(obj,halfW,halfH,scale,y=.0){
  const [x0,y0]=project(obj,0,y,0),u=unit(obj)*scale
  const c=make(),w=Math.ceil(u*halfW),h=Math.ceil(u*halfH)
  c.width=2*w;c.height=2*h
  c.getContext('2d').drawImage(source,w-x0,h-y0)
  return (x,y,size,angle=0)=>{
   const ratio=size/u
   ctx.save();ctx.translate(x,y);ctx.rotate(angle)
   ctx.drawImage(c,-w*ratio,-h*ratio,2*w*ratio,2*h*ratio);ctx.restore()
  }
 }
 function bake(b){
  W=source.width;H=source.height
  for(const c of [base,motion]){c.width=W;c.height=H}
  slices.clear()
  port=new Path2D()
  const left=project(b.machine,-1.2,.515,1.03),right=project(b.machine,1.2,.515,1.03)
  port.moveTo(...left);port.lineTo(...right)
  port.lineTo(W,H);port.lineTo(0,H);port.closePath()
  const hidden=[b.work,b.strand,b.head,b.trolley,b.tube.pipe,b.wire.pipe,b.payload,b.projection,...b.lamps,
   ...b.bank.flatMap(s=>[s.pivot,s.feed.pipe,s.glint])]
  const states=hidden.map(x=>x.visible)
  try{
   hidden.forEach(x=>x.visible=false)
   const shift=b.bed.position.z
   b.bed.position.z=0
   try{film.compose(gpu,cam,scene)}finally{b.bed.position.z=shift}
   b.bed.updateWorldMatrix(false,true)
   base.getContext('2d').drawImage(source,0,0)
  }finally{hidden.forEach((x,i)=>x.visible=states[i])}
  // Capture the floating outline from the same geometry, even on a direct
  // link into the rear half of the sequence.
  const outline=b.projection.children[0],power=outline.material.uniforms.power
  const vis=b.projection.visible,alpha=power.value
  b.projection.visible=true;power.value=1
  // Gather the actual shaded nozzle and reels with a single transparent pass.
  const mask=cam.layers.mask,items=[b.head,b.projection,...b.bank.filter(s=>s.pivot.visible).map(s=>s.pivot)]
  const members=[]
  for(const o of items)o.traverse(k=>members.push(k))
  scene.traverse(o=>{if(o.isLight)members.push(o)})
  const old=members.map(o=>o.layers.mask)
  try{
   members.forEach(o=>o.layers.enable(7));cam.layers.set(7)
   gpu.setClearColor(0,0);gpu.clear();gpu.render(scene,cam)
   projector=stamp(b.dock,b.narrow?.79:1.39,b.narrow?.77:1.26,1)
   headStamp=stamp(b.head,.32,.36,1,.23)
   spools=b.bank.filter(s=>s.pivot.visible).map(({pivot})=>{
    const paint=stamp(pivot,.636,.685,pivot.scale.x),angle=pivot.rotation.z
    return ()=>paint(...project(pivot),unit(pivot)*pivot.scale.x,angle-pivot.rotation.z)
   })
  }finally{
   b.projection.visible=vis;power.value=alpha
   cam.layers.mask=mask;members.forEach((o,i)=>o.layers.mask=old[i])
   gpu.setClearColor(0,1)
  }
 }
 function dot(x,y,r,color){
  ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()
 }
 function line(a,b,width,color){
  ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke()
 }
 function foreground(b){
  // Composite just the moving geometry into the transparent WebGL canvas.
  // Its own depth buffer resolves the magnets, print, border and slot.
  gpu.setClearColor(0,0);gpu.clear()
  if(b.p>2.045){
   const mask=cam.layers.mask
   b.payload.traverse(o=>o.layers.enable(6))
   scene.traverse(o=>{if(o.isLight)o.layers.enable(6)})
   cam.layers.set(6)
   try{gpu.render(scene,cam)}finally{cam.layers.mask=mask}
  }
  gpu.setClearColor(0,1)
 }
 function tray(b){
  const shift=b.bed.position.z
  if(!shift)return
  const a=project(b.machine,-1.19,b.bedY,.97),z=project(b.machine,1.19,b.bedY,.97)
  const q=project(b.machine,1.19,b.bedY,.97+shift),v=project(b.machine,-1.19,b.bedY,.97+shift)
  ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...z);ctx.lineTo(...q);ctx.lineTo(...v);ctx.closePath()
  ctx.fillStyle='#473329';ctx.fill()
  for(let j=1;j<16;j++){
   const x=-1.19+j*2.38/16
   line(project(b.machine,x,b.bedY,.97),project(b.machine,x,b.bedY,.97+shift),1,'#937352')
  }
  line(v,q,unit(b.machine)*.059,'#1f1613')
  line(v,q,unit(b.machine)*.017,'#fbb465')
 }
 function part(b){
  const {rows,layer,k,center,bedY,machine,pal,f,reverse}=b
  if(!b.printing)return
  const surface=(j,z)=>{
   if(!b.bed.position.z&&slices.has(j))return slices.get(j)
   const path=new Path2D()
   for(const a of rows[j].lines){
    const xy=project(machine,(a.x-center.x)*k,bedY+z,.04+b.bed.position.z-(a.y-center.y)*k)
    if(a.travel)path.moveTo(...xy);else path.lineTo(...xy)
   }
   if(!b.bed.position.z)slices.set(j,path);
   return path
  }
  // Network contours are the same coordinates the print head uses.
  // Always include both sides of each color boundary and the current pass.
  const top=layer-1,indices=new Set([0,top])
  for(let j=top-1;j>0;j-=8)indices.add(j)
  if(!reverse)for(const n of f.after){
   if(n<=top)indices.add(n)
   if(n-1<=top)indices.add(n-1)
  }
  const y=project(machine,0,bedY,0)[1],r=unit(machine)*.62
  const sheen=ctx.createLinearGradient(0,y-r,0,y+r)
  sheen.addColorStop(0,'#ffca7e44');sheen.addColorStop(.36,'#ffffff06')
  sheen.addColorStop(.63,'#ffdfad24');sheen.addColorStop(1,'#3013094a')
  for(const j of [...indices].sort((a,b)=>a-b)){
   const path=surface(j,(j*.08+(reverse?.2:.18))*k)
   const band=reverse?0:f.after.filter(a=>a<=j).length
   ctx.fillStyle=pal[band]||pal[0];ctx.fill(path,'evenodd')
   ctx.fillStyle=j===top?sheen:'#200f0a2a';ctx.fill(path,'evenodd')
   ctx.lineWidth=j===top?1.15:.55;ctx.strokeStyle=j===top?'#fff2d6ba':'#36160838';ctx.stroke(path)
  }
  if(b.strand.visible){
   const trace=b.strand.geometry,xyz=trace.attributes.position.array
   ctx.beginPath()
   for(let j=0;j<trace.drawRange.count*3;j+=6){
    ctx.moveTo(...project(machine,xyz[j],xyz[j+1],xyz[j+2]))
    ctx.lineTo(...project(machine,xyz[j+3],xyz[j+4],xyz[j+5]))
   }
   ctx.strokeStyle='#fff4bf95';ctx.lineWidth=1;ctx.stroke()
  }
 }
 function paint(b){
  b.root.updateMatrixWorld(true)
  const signature=[source.width,source.height,b.index,b.pal.join(),b.ready,b.narrow,b.lang,b.keys[1][1].userData.disabled,b.keys[2][1].userData.disabled].join('/')
  if(key!==signature){bake(b);key=signature}
  if(priorRows!==b.rows){priorRows=b.rows;slices.clear()}
  base.hidden=motion.hidden=false
  ctx.clearRect(0,0,W,H)
  ctx.lineCap='round'
  const u=unit(b.machine)
  for(const [n,draw] of spools.entries()){
   const s=b.bank[n],a=project(s.pivot,n<(spools.length-1)/2?.302:-.302,-.16,.04),z=project(s.collar)
   ctx.beginPath();ctx.moveTo(...a)
   ctx.bezierCurveTo(a[0]+Math.sign(z[0]-a[0])*.1*u,a[1]+.25*u,z[0],z[1]-.17*u,...z)
   ctx.strokeStyle=b.colors[n];ctx.lineWidth=Math.max(1.5,.024*u);ctx.stroke()
   if(s.glint.visible)dot(...project(s.glint),.026*u,'#ffdb91')
   dot(...z,.05*u,b.slot===n?'#9effed':'#342021')
   draw()
  }
  if(b.projection.visible){
   ctx.globalAlpha=b.projection.children[0].material.uniforms.power.value
   projector(...project(b.dock),unit(b.dock));ctx.globalAlpha=1
  }
  b.lamps.forEach((lamp,i)=>dot(...project(lamp),u*.019,i>b.p*2?'#281617':i%3?'#ffdc8a':'#92ffec'))
  tray(b)
  part(b)
  const h=b.head,[x,y]=project(h),hu=unit(h)
  const pivot=project(b.trolley,0,.19,-.29)
  line(pivot,project(h,0,.21,0),hu*.075,'#b69165')
  line(pivot,project(h,0,.21,0),hu*.035,'#ffedce')
  dot(...pivot,.08*u,'#c84a1b')
  ctx.save();ctx.clip(port)
  const a=project(b.machine,0,.52,-.17),z=project(h,0,.44,0)
  ctx.beginPath();ctx.moveTo(...a);ctx.bezierCurveTo(a[0],a[1]+.14*u,z[0]+.15*u,z[1]-.23*u,...z)
  ctx.lineWidth=.049*u;ctx.strokeStyle='#291d1a';ctx.stroke()
  ctx.lineWidth=.017*u;ctx.strokeStyle=b.colors[b.slot];ctx.stroke()
  headStamp(...project(h,0,.23,0),hu)
  dot(x,y,hu*.018,'#ffde93')
  ctx.restore()
  if(b.p>2.76){
   const fade=T.MathUtils.smoothstep(b.p,2.76,3.15)
   const grad=ctx.createLinearGradient(0,0,0,project(b.keys[0][1])[1]);grad.addColorStop(0,"rgba(13,5,2,0)");grad.addColorStop(.28,"rgba(13,5,2,"+fade*.67+")");grad.addColorStop(.81,"rgba(13,5,2,"+fade*.7+")");grad.addColorStop(.99,"rgba(13,5,2,0)");ctx.fillStyle=grad
   ctx.fillRect(0,0,W,H)
  }
  foreground(b)
  for(const [,cap,w] of b.keys)if(!cap.userData.disabled&&cap.position.z<.105){
   const [cx,cy]=project(cap,0,0,.06)
   ctx.fillStyle='#41231269';ctx.fillRect(cx-w*u,cy-.1*u,w*2*u,.2*u)
  }
 }
 function hide(){base.hidden=motion.hidden=true}
 return {paint,hide,clear(){hide();key=null;slices.clear();base.width=motion.width=1;headStamp=spools=null}}
}
