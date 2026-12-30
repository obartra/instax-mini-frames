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
