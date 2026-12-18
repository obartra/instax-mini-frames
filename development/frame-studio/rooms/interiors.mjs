import * as T from 'three';
import {softboxes} from './scenery.mjs';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';

// Calibrated in the source photograph. Back edge of bench, portrait focal
// point, left and right reveals, opening sill and height of the featured prop.
const sets={
 C01:[.71,.426,.47,.82,.60,.33],
 C02:[.72,.495,.59,.89,.56,.32],
 C03:[.72,.36,.43,.79,.60,.27],
 C04:[.72,.46,.52,.83,.59,.35],
 C05:[.73,.34,.46,.79,.61,.41],
 C06:[.70,.66,.49,.85,.56,.34],
 C07:[.70,.57,.53,.81,.60,.31],
 C08:[.72,.40,.46,.82,.57,.34],
 'space-age':[.70,.632,.14,.87,.66,.18],
 rococo:[.69,.319,.32,.74,.63,.36],
 kumiko:[.66,.295,.55,.85,.46,.29],
 brutalist:[.65,.665,.27,.80,.55,.30],
 'greco-roman':[.69,.42,.34,.78,.60,.34]
};
export const roomNames=Object.keys(sets);
const aspect=1254/619,depth=5;

// Intersect rays from the original camera with the worktop, side returns,
// back wall and inset. Reproject in the fragment shader so the grain stays
// continuous across corners when the viewing camera moves.
function architecture([edge,,left,right,sill]){
 const surface=new T.PlaneGeometry(1,1,128,80),p=surface.attributes.position;
 const ramp=(x,a,b)=>T.MathUtils.smoothstep(x,a,b);
 for(let i=0;i<p.count;i++){
  const u=p.getX(i)+.5,v=.5-p.getY(i);
  const side=Math.max(0,.18-u,u-.82);
  const opening=ramp(u,left-.035,left)*(1-ramp(u,right,right+.035))*(1-ramp(v,sill-.035,sill));
  const d=v>=edge?depth*(edge-.5)/(v-.5):
    depth+(opening*1.05-side*7)* (1-ramp(v,sill,edge));
  p.setXYZ(i,(u-.5)*aspect*d,(.5-v)*d,-d)
 }
 return surface
}
export function makeInterior(key,view="guide"){
 const exhibit=view==='exhibit',orbit=key==='space-age'&&view!=='guide';
 const config=orbit?[.75,.195,.06,.44,.47,.28]:sets[key],[edge,focus,,,,height]=config;
 const room=new T.Scene();
 let disposed=false,done;
 const ready=new Promise(resolve=>{done=resolve});
 const manager=new T.LoadingManager(()=>done(true));
 manager.onError=()=>done(false);
 const loader=new T.TextureLoader(manager);
 function plate(time){
  const map=loader.load((orbit?'hours/orbit':'hours/work/'+key)+'-'+time+'.webp',t=>{if(disposed)t.dispose()});
  map.colorSpace=T.SRGBColorSpace;
  return map
 }
 const uniforms={day:{value:plate('day')},night:{value:plate('night')},level:{value:0}};
 const material=new T.ShaderMaterial({uniforms,
  vertexShader:`varying vec3 point;
   void main(){point=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec3 point;
   uniform sampler2D day,night;
   uniform float level;
   void main(){
    vec2 uv=.5+point.xy/(-point.z*vec2(${aspect},1.));
    vec3 paint=mix(texture2D(day,uv).rgb,texture2D(night,uv).rgb,level);
    gl_FragColor=vec4(paint,1.);
    #include <colorspace_fragment>
   }`
 });
 const set=new T.Mesh(architecture(config),material);
 room.add(set);
 const floor=-depth*(edge-.5),distance=-floor/(edge-.43);
 const center=orbit?.087:0;
 let sun,sky,fill;
 if(exhibit){
  room.environment=softboxes();
  sun=new T.DirectionalLight(0xffe3ba,2);
  sun.position.set(key==='space-age'?3:-3,4,-2);
  sun.target.position.set(center*distance,floor,-distance);
  sun.castShadow=true;sun.shadow.mapSize.setScalar(512);
  Object.assign(sun.shadow.camera,{left:-2,right:2,top:2,bottom:-2,near:.1,far:14});
  sun.shadow.normalBias=.006;sun.shadow.bias=-.0003;
  sky=new T.HemisphereLight(0xfff2db,0xb07e61);
  fill=new T.PointLight(0xffb566,2,7);fill.position.set(1,1,-2);
  const shadow=new T.Mesh(new T.PlaneGeometry(9,6),new T.ShadowMaterial({opacity:.42}));
  shadow.rotation.x=-Math.PI/2;shadow.position.set(0,floor,-distance);shadow.receiveShadow=true;
  room.add(sun,sun.target,sky,fill,shadow);
  new GLTFLoader(manager).load('hours/work/'+key+'.glb',({scene})=>{
   if(disposed){release(scene);return}
   if(key==='brutalist')scene.rotation.y=2.64;
   if(orbit)scene.rotation.set(.94,-.29,-.29);
   const bounds=new T.Box3().setFromObject(scene),size=bounds.getSize(new T.Vector3()),mid=bounds.getCenter(new T.Vector3());
   const scale=distance*Math.min(height/size.y,.268/size.x);
   scene.scale.setScalar(scale);
   scene.position.set(center*distance-mid.x*scale,orbit?-mid.y*scale-.1:floor-bounds.min.y*scale,-distance-mid.z*scale);
   scene.traverse(o=>{
    if(!o.isMesh)return;
    o.castShadow=o.receiveShadow=true;
    if(key==='greco-roman'){
     o.material.map?.image?.close?.();o.material.map?.dispose();o.material.map=null;
     o.material.color.set(0xf1dfc9);o.material.roughness=.72;o.material.metalness=0
    }
   });
   room.add(scene)
  })
 }
 const day=new T.Color(0xffe3ba),moon=new T.Color(0x9bbcff);
 function light(t){
  uniforms.level.value=t;
  if(!sun)return;
  room.environmentIntensity=.42-.23*t;
  sun.color.copy(day).lerp(moon,t);sun.intensity=2.1-t;
  sky.intensity=1.32-.83*t;fill.intensity=1.1+3*t
 }
 function compose(camera,pan=0,tilt=0,zoom=0){
  const a=camera.aspect;
  const span=Math.min(exhibit?.82:.94,(exhibit?1.68:1.91)/a)*(1-.12*zoom);
  const offset=exhibit?0:(focus-.5)*Math.max(0,1-a/1.65)*aspect;
  camera.fov=T.MathUtils.radToDeg(2*Math.atan(span/2));
  // Aim at a point on the bench. Keep verticals straight with lens shift.
  const horizontal=exhibit&&orbit?.035:exhibit?T.MathUtils.clamp(center,span*a/2-.92,.92-span*a/2):offset;
  const down=exhibit&&!orbit?Math.min(.48-span/2,edge-.43-height*.47):0;
  const travel=pan*(exhibit?.39:.13);
  camera.position.set(travel,tilt*.065,-.18*zoom);
  camera.lookAt(0,0,-distance);
  camera.updateProjectionMatrix();
  camera.projectionMatrix.elements[8]=2*horizontal/(span*a);
  camera.projectionMatrix.elements[9]=-2*down/span;
  camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
 }
 function release(root){
  root.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.map?.image?.close?.();o.material.map?.dispose();o.material.dispose()}})
 }
 return {room,light,compose,ready,dispose(){
  disposed=true;release(room);sun?.shadow.dispose();
  uniforms.day.value.dispose();uniforms.night.value.dispose()
 }}
}
