import * as T from 'three';


// A collection shares one setting. Only crossfade at a collection boundary.
export function passage(renderer,frames,request){

 const quadCamera=new T.OrthographicCamera(-1,1,1,-1,0,2);
 // Render just the moving silhouettes into a small mip chain. Two penumbra
 // widths keep even the pierced woodwork and irregular mouldings legible.
 const mask=new T.WebGLRenderTarget(1,1,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,depthBuffer:false});
 const ink=new T.MeshBasicMaterial({depthTest:false});
 const uniforms={cropA:{value:new T.Vector2()},cropB:{value:new T.Vector2()},dusk:{value:0},travel:{value:0},silhouette:{value:mask.texture},leftRoom:{value:null},rightRoom:{value:null},progress:{value:0},landscape:{value:0}};
 const material=new T.ShaderMaterial({
  depthTest:false,depthWrite:false,uniforms,
  vertexShader:`varying vec2 coord;
   void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}`,
  fragmentShader:`varying vec2 coord;
   uniform sampler2D silhouette,leftRoom,rightRoom;
   uniform float progress,landscape,dusk,travel;
   uniform vec2 cropA,cropB;
   vec3 backdrop(sampler2D art,vec2 crop){
    vec2 uv=.5+crop*((coord-.5)*.964+vec2(travel*.013,0.));
    vec3 c=texture2D(art,uv).rgb;
    float glow=smoothstep(.25,.9,c.r-c.b*.45);
    return c*mix(vec3(1.),mix(vec3(.21,.30,.52),vec3(.84,.57,.32),glow),dusk);
   }
   void main(){
    float y=1.-coord.y;
    vec3 c=mix(backdrop(leftRoom,cropA),backdrop(rightRoom,cropB),progress);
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
 const loader=new T.TextureLoader();
 let displayed;
 renderer.autoClear=false;
 function load(src){
  if(rooms.has(src))return;
  if(rooms.size===2){
   const old=[...rooms.keys()].find(k=>k!==displayed);
   rooms.get(old).dispose();rooms.delete(old)
  }
  const map=loader.load(src,request,undefined,()=>{map.failed=true;request()});
  map.colorSpace=T.SRGBColorSpace;rooms.set(src,map)
 }
 function crop(map,aspect,v){
  const ratio=map.image.width/map.image.height;
  v.set(Math.min(1,aspect/ratio),Math.min(1,ratio/aspect))
 }
 renderer.domElement.addEventListener('webglcontextrestored',request);
 return (position,night,wide,reduce,scene,cam)=>{
  const start=Math.floor(position),offset=position-start;
  const aspect=renderer.domElement.width/renderer.domElement.height;
  const art=i=>worldArt(frames[i].family,aspect>=1.15,night);
  const a=art(start),b=art(Math.min(start+1,frames.length-1));
  const key=offset<.5?a:b;
  load(key);
  if(rooms.get(key).image){
   displayed=key;
   if(a!==b&&!reduce)load(key===a?b:a)
  }
  renderer.clear();
  if(!displayed||rooms.get(key).failed)return false;
  const both=a!==b&&!reduce&&rooms.get(a)?.image&&rooms.get(b)?.image;
  const left=rooms.get(both?a:displayed),right=both?rooms.get(b):left;
  const mix=both?T.MathUtils.smoothstep(offset,0,1):0;
  crop(left,aspect,uniforms.cropA.value);crop(right,aspect,uniforms.cropB.value);
  uniforms.dusk.value=night;
  uniforms.travel.value=reduce?0:Math.sin(position*.34);
  mask.setSize(Math.round(320*Math.min(1,aspect)),Math.round(320*Math.min(1,1/aspect)));
  renderer.setRenderTarget(mask);renderer.clear();
  scene.overrideMaterial=ink;
  renderer.render(scene,cam);
  scene.overrideMaterial=null;
  renderer.setRenderTarget(null);
  uniforms.leftRoom.value=left;
  uniforms.rightRoom.value=right;
  uniforms.progress.value=mix;
  uniforms.landscape.value=Number(wide);
  renderer.render(quad,quadCamera);
  renderer.clearDepth();return true
 }
}
