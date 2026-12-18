import * as T from 'three';

// Third columns of the kit print-to-installed matrices, in GLB node order.
// Repeated caps, pivots, and shutters can have opposite build directions.
const axes={
 C01:[[0.0,0.0,1.0],[0.0,-1.0,0.0],[0.0,-1.0,0.0],[0.0,0.0,1.0],[0.0,-1.0,0.0],[0.0,1.0,0.0],[0.0,-1.0,0.0],[0.0,1.0,0.0],[0.0,0.0,1.0],[-1.0,0.0,0.0],[-1.0,0.0,0.0],[0.57358,0.0,0.81915],[-0.57358,0.0,0.81915],[0.0,-1.0,0.0],[0.0,0.0,1.0]],
 C02:[[0.0,0.0,1.0],[0.0,0.0,1.0],[0.0,0.0,1.0],[0.0,-1.0,0.0],[0.0,1.0,0.0],[0.0,-1.0,0.0],[0.0,-1.0,0.0],[0.0,1.0,0.0],[0.0,-1.0,0.0],[0.0,1.0,0.0],[0.0,-1.0,0.0],[0.0,1.0,0.0],[0.0,0.0,1.0],[-1.0,0.0,0.0],[-1.0,0.0,0.0],[0.0,0.0,1.0],[0.0,0.0,1.0],[-0.57358,0.0,-0.81915],[0.57358,0.0,-0.81915],[0.57358,0.0,0.81915],[-0.57358,0.0,0.81915],[0.0,-1.0,0.0],[0.0,0.0,1.0],[0.0,0.0,1.0]],
 C03:[[1.0,0.0,0.0],[1.0,0.0,0.0],[0.0,0.0,1.0],[1.0,0.0,0.0],[0.0,0.0,1.0],[0.0,0.0,1.0],[-1.0,0.0,0.0],[-1.0,0.0,0.0],[0.0,-1.0,0.0],[0.0,0.0,1.0]],
 C04:[[0.0,0.0,1.0],[0.0,-1.0,0.0],[0.0,1.0,0.0],[0.0,-1.0,0.0],[0.0,1.0,0.0],[0.0,0.0,1.0],[0.0,0.0,1.0],[0.0,0.0,1.0],[1.0,0.0,0.0],[-1.0,0.0,0.0],[0.57358,0.0,0.81915],[-0.57358,0.0,0.81915],[0.0,-1.0,0.0],[0.0,0.0,1.0]],
 C05:[[0.0,0.0,1.0],[0.0,1.0,0.0],[0.0,-1.0,0.0],[0.0,-1.0,0.0],[0.0,1.0,0.0],[0.0,-1.0,0.0],[0.0,1.0,0.0],[0.0,-1.0,0.0],[0.0,1.0,0.0],[0.0,0.0,1.0],[-1.0,0.0,0.0],[-1.0,0.0,0.0],[-0.57358,0.0,-0.81915],[0.57358,0.0,-0.81915],[0.57358,0.0,0.81915],[-0.57358,0.0,0.81915],[0.0,-1.0,0.0],[0.0,0.0,1.0]],
 C06:[[0.0,0.0,1.0],[0.0,0.0,1.0],[0.0,0.0,1.0],[0.0,0.0,1.0],[-1.0,0.0,0.0],[-1.0,0.0,0.0],[-1.0,0.0,0.0],[-1.0,0.0,0.0],[-1.0,0.0,0.0],[-1.0,0.0,0.0],[-1.0,0.0,0.0],[-1.0,0.0,0.0],[-1.0,0.0,0.0],[-1.0,0.0,0.0],[-1.0,0.0,0.0],[-1.0,0.0,0.0],[-1.0,0.0,0.0],[-1.0,0.0,0.0],[-1.0,0.0,0.0],[0.0,-1.0,0.0],[0.0,0.0,1.0]],
 C07:[[0.0,0.0,1.0],[-1.0,0.0,0.0],[1.0,0.0,0.0],[0.0,0.0,1.0],[-1.0,0.0,0.0],[0.0,-1.0,0.0],[0.0,-1.0,0.0],[0.0,0.0,1.0],[0.0,0.0,1.0],[-1.0,0.0,0.0],[-1.0,0.0,0.0],[0.0,-1.0,0.0],[0.0,0.0,1.0]],
 C08:[[0.0,0.0,1.0],[0.0,-1.0,0.0],[0.0,0.0,1.0],[0.0,0.0,1.0],[0.0,0.0,1.0],[0.0,0.0,1.0],[0.0,0.0,1.0],[0.0,0.0,1.0],[0.0,0.0,1.0],[0.0,0.0,1.0],[0.0,-1.0,0.0],[0.0,-1.0,0.0],[0.0,1.0,0.0],[0.0,-1.0,0.0],[0.0,1.0,0.0],[0.57358,0.0,0.81915],[-0.57358,0.0,0.81915],[0.0,0.0,1.0]],
};
// Map each mesh to its own build height and a transverse pass. This is an
// animation of material deposition, not a slicer or a toolpath simulation.
function ramp(box,axis){
 const center=box.getCenter(new T.Vector3()),size=box.getSize(new T.Vector3());
 const length=Math.max(.00001,Math.abs(axis.x)*size.x+Math.abs(axis.y)*size.y+Math.abs(axis.z)*size.z);
 return new T.Vector4(axis.x,axis.y,axis.z,length*.5-center.dot(axis)).divideScalar(length)
}
export function printFinish(model,key,request,alive){
 const parts=[],directions=key.startsWith('mediterranean-')?axes[key.slice(-3)]:null;
 model.children.forEach((part,index)=>{
  const up=new T.Vector3(...(directions?.[index]||[0,0,1]));
  const pass=Math.abs(up.y)>.9?new T.Vector3(1,0,.15):new T.Vector3(.13,1,0);
  part.traverse(o=>{
   if(!o.isMesh)return;
   const m=o.material;
   if(!m.isMeshStandardMaterial)return;
   if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
   const bounds=o.geometry.boundingBox;
   const old={value:m.color.clone()},amount={value:1};
   const base=m.onBeforeCompile,program=m.customProgramCacheKey();
   m.customProgramCacheKey=()=>program+'-print';
   m.onBeforeCompile=(shader,renderer)=>{
    base.call(m,shader,renderer);
    Object.assign(shader.uniforms,{oldInk:old,inkPhase:amount,
     printHeight:{value:ramp(bounds,up)},printPass:{value:ramp(bounds,pass)}});
    shader.vertexShader='uniform vec4 printHeight,printPass; varying vec2 layerUV;\n'+
     shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
     layerUV=vec2(dot(vec4(position,1.),printHeight),dot(vec4(position,1.),printPass));`);
    shader.fragmentShader='uniform vec3 oldInk; uniform float inkPhase; varying vec2 layerUV;\n'+
     shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      float hotEdge=0.;
      if(inkPhase<1.){
       float band=floor(layerUV.x*54.)/54.;
       float pass=floor(layerUV.y*78.)/78.;
       float delta=inkPhase*1.12-.06-(.42*band+.55*pass+.03*layerUV.y);
       diffuseColor.rgb=mix(oldInk,diffuseColor.rgb,smoothstep(-.012,.012,delta));
       hotEdge=(1.-smoothstep(.002,.021,abs(delta)))*(.72+.28*cos(490.*layerUV.y));
      }`).replace('#include <opaque_fragment>',`outgoingLight+=hotEdge*vec3(.62,.38,.13);
      #include <opaque_fragment>`)
   };
   parts.push({m,old,amount,start:0,ms:0})
  })
 });
 let frame=0;
 const next=new T.Color();
 function run(now){
  frame=0;if(!alive())return;
  let more=false;
  for(const p of parts){
   if(p.amount.value===1)continue;
   const t=T.MathUtils.clamp((now-p.start)/p.ms,0,1);
   p.amount.value=t*(1.35-.35*t);more ||= t<1
  }
  request();if(more)frame=requestAnimationFrame(run)
 }
 return (map,duration=410)=>{
  if(!alive())return;
  const now=performance.now(),motion=duration>0&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
  for(const p of parts){
   const {m,old,amount}=p,hex=map[m.name];if(!hex)continue;
   next.set(hex);if(m.color.equals(next))continue;
   if(amount.value>=.5)old.value.copy(m.color);
   m.color.copy(next);
   if(m.name==='Antique gold'){
    const gold=hex.toUpperCase()==='#D39D53';
    m.metalness=gold?.57:0;m.roughness=gold?.32:.44;m.envMapIntensity=gold?1.1:.5
   }
   p.start=now;p.ms=duration;amount.value=motion&&!old.value.equals(next)?0:1
  }
  if(!frame)run(now)
 }
}
