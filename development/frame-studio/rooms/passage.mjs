import * as T from 'three';
import {makeInterior} from './interiors.mjs';

// One context for the frame and the rooms. Keep the background slightly out of
// focus, and reuse its last render until the camera or lighting changes.
export function passage(renderer,frames,request){
 const camera=new T.PerspectiveCamera(51,1,.05,28);
 const quadCamera=new T.OrthographicCamera(-1,1,1,-1,0,2);
 // Render just the moving silhouettes into a small mip chain. Two penumbra
 // widths keep even the pierced woodwork and irregular mouldings legible.
 const mask=new T.WebGLRenderTarget(1,1,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,depthBuffer:false});
 const ink=new T.MeshBasicMaterial({depthTest:false});
 const uniforms={silhouette:{value:mask.texture},leftRoom:{value:null},rightRoom:{value:null},progress:{value:0},landscape:{value:0}};
 const material=new T.ShaderMaterial({
  depthTest:false,depthWrite:false,uniforms,
  vertexShader:`varying vec2 coord;
   void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}`,
  fragmentShader:`varying vec2 coord;
   uniform sampler2D silhouette,leftRoom,rightRoom;
   uniform float progress,landscape;
   void main(){
    float y=1.-coord.y;
    float reveal=smoothstep(-.20,.20,progress*1.4-.20-coord.y);
    vec3 c=mix(texture2D(leftRoom,coord).rgb,texture2D(rightRoom,coord).rgb,reveal);
    float top=smoothstep(0.,.23,y);
    float bottom=1.-smoothstep(.54,.92,y);
    float side=1.-smoothstep(.36,.72,coord.x);
    float shade=mix(bottom,side,landscape)*(.1+.9*top);
    vec2 drop=vec2(.009,.014);
    float nearShade=textureLod(silhouette,coord+drop,2.1).a;
    float farShade=textureLod(silhouette,coord+drop*2.4,3.6).a;
    c*=1.-.47*nearShade-.34*farShade;
    gl_FragColor=vec4(mix(vec3(.011,.005,.003),c,.039+.79*shade),1.);
    #include <colorspace_fragment>
   }`
 });
 const quad=new T.Mesh(new T.PlaneGeometry(2,2),material);
 quad.frustumCulled=false;
 const rooms=new Map();
 let timer,desired='',displayed,revision=0;
 renderer.autoClear=false;
 renderer.shadowMap.enabled=true;
 renderer.shadowMap.autoUpdate=false;
 renderer.shadowMap.type=T.PCFShadowMap;
 function remove(key){
  const item=rooms.get(key);
  item.interior.dispose();item.target.dispose();rooms.delete(key)
 }
 function load(key){
  if(rooms.has(key))return;
  if(rooms.size===2)remove([...rooms.keys()].find(k=>k!==displayed));
  const item={interior:makeInterior(key,'tour'),target:new T.WebGLRenderTarget(1,1),ready:false};
  rooms.set(key,item);
  item.interior.ready.then(ok=>{
   if(rooms.get(key)!==item)return;
   item.ready=ok;
   if(!ok)item.failed=true;
   request()
  })
 }
 function prepare(key){
  if(desired===key)return;
  desired=key;clearTimeout(timer);
  if(!key||rooms.has(key))return;
  if(!rooms.size)load(key);
  else timer=setTimeout(()=>load(key),85)
 }
 function paint(key,night,wide){
  const item=rooms.get(key),target=item.target;
  const w=renderer.domElement.width,h=renderer.domElement.height;
  const ratio=Math.min(1,Math.sqrt(1100000/(w*h)));
  const stamp=[w,h,night,wide,revision].join('/');
  if(item.stamp===stamp)return target.texture;
  const shadow=item.revision!==revision;
  item.stamp=stamp;item.revision=revision;
  target.setSize(Math.round(w*ratio),Math.round(h*ratio));
  camera.aspect=w/h;item.interior.compose(camera);
  item.interior.light(night);
  renderer.setRenderTarget(target);
  renderer.shadowMap.needsUpdate=shadow;
  renderer.clear();renderer.render(item.interior.room,camera);
  renderer.setRenderTarget(null);
  return target.texture
 }
 renderer.domElement.addEventListener('webglcontextrestored',()=>{revision++;request()});
 return (position,night,wide,reduce,scene,cam)=>{
  const start=Math.floor(position),offset=position-start;
  const a=frames[start].room,b=frames[Math.min(start+1,frames.length-1)].room;
  const key=offset<.5?a:b;
  const other=key===a?b:a;
  if(rooms.get(key)?.ready)displayed=key;
  prepare(!rooms.has(key)?key:a!==b&&rooms.get(key)?.ready?other:'');
  const both=a!==b&&!reduce&&rooms.get(a)?.ready&&rooms.get(b)?.ready;
  const mix=both?T.MathUtils.smoothstep(offset,0,1):0;
  const left=both&&mix<1?a:both?b:displayed;
  const right=mix>0&&mix<1?b:left;
  renderer.clear();
  if(!left||rooms.get(key)?.failed)return false;
  const aspect=renderer.domElement.width/renderer.domElement.height;
  mask.setSize(Math.round(320*Math.min(1,aspect)),Math.round(320*Math.min(1,1/aspect)));
  renderer.setRenderTarget(mask);renderer.clear();
  scene.overrideMaterial=ink;
  renderer.render(scene,cam);
  scene.overrideMaterial=null;
  renderer.setRenderTarget(null);
  uniforms.leftRoom.value=paint(left,night,wide);
  uniforms.rightRoom.value=left===right?uniforms.leftRoom.value:paint(right,night,wide);
  uniforms.progress.value=mix;
  uniforms.landscape.value=Number(wide);
  renderer.render(quad,quadCamera);
  renderer.clearDepth();return true
 }
}
