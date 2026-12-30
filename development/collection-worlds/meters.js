// No synchronous readbacks. GPU samples are discarded when the driver reports a disjoint event.
export function meters(gl){
 const ext=gl.getExtension('EXT_disjoint_timer_query_webgl2')
 let queries=[],target=null,active=null
 function poll(){
  if(!ext)return
  if(gl.getParameter(ext.GPU_DISJOINT_EXT)){
   queries.forEach(q=>{q.data.length=0;gl.deleteQuery(q.id)});queries=[];return
  }
  while(queries.length&&gl.getQueryParameter(queries[0].id,gl.QUERY_RESULT_AVAILABLE)){
   const {data,id}=queries.shift(),ms=gl.getQueryParameter(id,gl.QUERY_RESULT)/1e6
   if(ms>0&&Number.isFinite(ms))data.push(ms)
   gl.deleteQuery(id)
  }
 }
 return {supported:!!ext,poll,set(data){target=data},
 begin(){if(!target||!ext)return;poll();if(queries.length>=12)return
 active=gl.createQuery();if(active)gl.beginQuery(ext.TIME_ELAPSED_EXT,active)},
 end(){if(!active)return
 gl.endQuery(ext.TIME_ELAPSED_EXT);queries.push({id:active,data:target});active=null}}
}
export const q=(arr,p=.5)=>arr.length?[...arr].sort((a,b)=>a-b)[Math.max(0,Math.ceil(arr.length*p)-1)]:0
export function footprint(...scenes){
 const arrays=new Set(),textures=new Set()
 let bytes=0
 function add(a){if(a&&!arrays.has(a.buffer)){arrays.add(a.buffer);bytes+=a.buffer.byteLength}}
 function tex(t){
  if(!t||!t.image||textures.has(t))return
  textures.add(t);bytes+=t.image.width*t.image.height*4*(t.generateMipmaps?4/3:1)
 }
 for(let root of scenes){
  root.traverseVisible(o=>{
   if(o.geometry){add(o.geometry.index?.array);Object.values(o.geometry.attributes).forEach(x=>add(x.array))}
   tex(o.material?.map)
   for(let v of Object.values(o.material?.uniforms||{}))if(v.value?.isTexture)tex(v.value)
  })
 }
 return bytes
}
