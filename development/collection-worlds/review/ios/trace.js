(()=>{
const host=window.top,now=()=>host.performance.now(),room=location.pathname.split('/').pop().split('.')[0]
function save(t,n,detail){
 if(!host.tripStart)return
 let delta=now()-t
 if(delta>=40)host.trace.push([Math.round(t-host.tripStart),Math.round(delta),room,n,detail])
}
for(const proto of [WebGLRenderingContext.prototype,WebGL2RenderingContext.prototype,CanvasRenderingContext2D.prototype,HTMLCanvasElement.prototype]){
 for(const key of ['getActiveAttrib','getActiveUniform','getShaderInfoLog','getProgramInfoLog','getContext','getImageData','drawImage','getShaderParameter','getProgramParameter','linkProgram','compileShader','createProgram','readPixels','texImage2D','texSubImage2D','generateMipmap','bufferData','drawElements','drawArrays','getUniformLocation','getError','checkFramebufferStatus','getParameter','finish','clear','flush','useProgram','toDataURL']){
 let fn=proto[key];if(!fn)continue
 proto[key]=function(...args){let t=now();try{const result=fn.apply(this,args);if(key==="getProgramParameter"&&args[1]===this.LINK_STATUS&&result===false)host.shaderFailures.push(this.getProgramInfoLog(args[0]).slice(0,180));return result}finally{if(now()-t>39)save(t,key,(new Error()).stack.split('\n').slice(1,5).map(s=>s.replace(/http.*\//,'').replace(/\?.*?:/,':')).join(' ').slice(0,160))}}
 }
}
const raf=requestAnimationFrame
window.requestAnimationFrame=fn=>raf.call(window,t=>{let start=now();try{fn(t)}finally{if(now()-start>39)save(start,'raf',fn.toString().slice(0,66))}})
})()
;(()=>{
 if(location.pathname.split('/').pop()!=='study.html')return
 const top=window.top,gl=WebGL2RenderingContext.prototype,source=new WeakMap(),programs=new WeakMap()
 const clock=()=>Math.round(top.performance.now()-top.tripStart)
 let id=0
 top.diagnostic={parallel:null,programs:[],marks:[]}
 const report=top.diagnostic
 function wrap(k,fn){const old=gl[k];gl[k]=function(...args){return fn(this,old,args)}}
 wrap('getExtension',(ctx,old,args)=>{
  const v=old.apply(ctx,args)
  if(args[0]==='KHR_parallel_shader_compile')report.parallel=!!v
  return v
 })
 wrap('shaderSource',(ctx,old,args)=>{
  source.set(args[0],args[1])
  return old.apply(ctx,args)
 })
 wrap('attachShader',(ctx,old,args)=>{
  const [p,s]=args,d=source.get(s)||''
  if(!programs.has(p)){
   const r={id:++id,tag:'',made:clock()}
   programs.set(p,r);report.programs.push(r)
  }
  const r=programs.get(p)
  if(d.includes('gl_FragColor')||d.includes('pc_fragColor')){
   r.tag=(d.match(/#define SHADER_TYPE (\w+)/)||[])[1]||'custom'
   if(d.includes('stationFinish'))r.tag='station'
   if(d.includes('galleryLocal'))r.tag='galleryLocal'
   if(d.includes('sampler2D frame,shelf'))r.tag='motion'
   if(d.includes('stationLive'))r.tag='miniature'
   if(d.includes('CUBEUV_MAX_MIP')&&d.includes('weights['))r.tag='environment-blur'
   r.name=(d.match(/#define SHADER_NAME ([^\r\n]+)/)||[])[1]?.slice(0,42)
   r.len=d.length
   r.bits=['USE_MAP','USE_MORPHTARGETS','USE_COLOR','USE_ENVMAP','DOUBLE_SIDED','OPAQUE','USE_SHADOWMAP'].filter(k=>d.includes('#define '+k+'\n')).join(',')
  }
  return old.apply(ctx,args)
 })
 wrap('linkProgram',(ctx,old,args)=>{
  let r=programs.get(args[0])
  r.link=clock()
  const stack=new Error().stack
  r.stage=stack.includes('compileAsync')?'async':stack.includes('compile@')?'compile':stack.includes('boarding@')?'boarding':stack.includes('draw@')?'draw':'other'
  return old.apply(ctx,args)
 })
 wrap('getProgramParameter',(ctx,old,args)=>{
  let r=programs.get(args[0])
  const v=old.apply(ctx,args)
  if(r&&args[1]===0x91b1){r.polls=(r.polls||0)+1;if(v)r.done??=clock()}
  return v
 })
 wrap('getProgramInfoLog',(ctx,old,args)=>{
  const r=programs.get(args[0]),t=clock(),v=old.apply(ctx,args)
  if(r){r.inspect=t;r.wait=clock()-t}
  return v
 })
 const raf=window.requestAnimationFrame
 window.requestAnimationFrame=f=>raf(t=>{
  const a=clock()
  f(t)
  const b=clock()
  if(b-a>=100)report.marks.push([a,b,f.name,window.dinerState?.().flightMs])
 })
})()
