import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {Reflector} from 'three/addons/objects/Reflector.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {MeshoptDecoder} from 'meshoptimizer/meshopt_decoder.module.js';
const frameData=Promise.all([
 fetch('apollo.bin').then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer()}),
 new T.TextureLoader().loadAsync('coast-tall.jpg').then(tex=>{tex.colorSpace=T.SRGBColorSpace;return tex}),
 MeshoptDecoder.ready
]);

const $=s=>document.querySelector(s),pi=Math.PI,V=T.Vector3;
const mobile=matchMedia("(pointer:coarse)").matches;
const scene=new T.Scene(),camera=new T.PerspectiveCamera(50,1,.028,120);
const gpu=new T.WebGLRenderer({canvas:$('canvas'),antialias:!mobile||devicePixelRatio<1.5,powerPreference:'high-performance'});
gpu.toneMapping=T.ACESFilmicToneMapping;
gpu.toneMappingExposure=.88;
gpu.shadowMap.enabled=true;gpu.shadowMap.autoUpdate=false;gpu.shadowMap.type=T.PCFSoftShadowMap;
scene.background=new T.Color(0x02040b);
let seed=317;
function rand(){return (seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296}
function noise(w,h,brush=false){
 const b=new Uint8Array(w*h);
 for(let y=0;y<h;y++){
  const n=rand();
  for(let x=0;x<w;x++)b[y*w+x]=255*(brush?.72*n+.28*rand():rand())
 }
 const map=new T.DataTexture(b,w,h,T.RedFormat);
 map.wrapS=map.wrapT=T.RepeatWrapping;map.generateMipmaps=true;
 map.minFilter=T.LinearMipmapLinearFilter;map.magFilter=T.LinearFilter;map.needsUpdate=true;
 return map
}
const hide=noise(256,256),grain=noise(128,512,true);
hide.repeat.set(2,5);
function metal(color,metalness=.82,roughness=.27){
 const mat=new T.MeshStandardMaterial({color,metalness,roughness});
 // Use a mip-filtered strip-light probe for the specular lobe. This avoids
 // convolving a cubemap on the phone before it can display a single frame.
 mat.onBeforeCompile=shader=>{
  shader.uniforms.cabinProbe=probe;
  shader.uniforms.probePower=power;
  shader.fragmentShader='uniform sampler2D cabinProbe;uniform float probePower;\n'+shader.fragmentShader.replace('#include <lights_fragment_maps>',`
   vec3 R=inverseTransformDirection(reflect(-geometryViewDir,geometryNormal),viewMatrix);
   radiance+=textureLod(cabinProbe,equirectUv(R),clamp(material.roughness*7.-.65,0.,6.)).rgb*probePower;
   iblIrradiance+=vec3(.9,.49,.28)*probePower;
  `)
 };
 return mat
}
const silver=metal(0x968e84,.92,.18),gold=metal(0xc3884a,.9,.25),seal=metal(0x141111,.1,.57),
 shell=metal(0x241c17,.74,.41),dark=metal(0x332923,.62,.33),trim=metal(0x70351f,.75,.27);
const leather=metal(0x59170d,.04,.37);
leather.vertexColors=true;leather.bumpMap=hide;leather.bumpScale=.0017;
silver.bumpMap=grain;silver.bumpScale=.00075;
const lit=new T.MeshBasicMaterial({color:new T.Color(7,2.75,.86)});
function put(g,m,x=0,y=0,z=0,parent=scene){
 const mesh=new T.Mesh(g,m);
 mesh.position.set(x,y,z);mesh.castShadow=mesh.receiveShadow=true;parent.add(mesh);return mesh
}
function box(w,h,d,m,x,y,z,r=.016,parent){
 return put(new RoundedBoxGeometry(w,h,d,1,r),m,x,y,z,parent)
}
function lathe(profile,m,x,y,z,parent){
 return put(new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),72),m,x,y,z,parent)
}
function ring(r,t,m,x,y,z,parent){
 const o=put(new T.TorusGeometry(r,t,8,56),m,x,y,z,parent);o.rotation.x=pi/2;return o
}
function blob(x,y,z,r,m,parent){
 return put(new T.SphereGeometry(r,10,7),m,x,y,z,parent)
}
// Broad window light, luminous overhead slots and warm reflected upholstery.
function studio(){
 const w=128,h=64,buf=new Uint8Array(w*h*4);
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
  const u=i/w,v=j/h;
  const strip=(x,y,a,b)=>Math.exp(-(((u-x)/a)**8+((v-y)/b)**8));
  const hot=strip(.75,.5,.007,.23)*6+strip(.60,.58,.01,.31)*5+strip(.9,.44,.012,.33)*4+strip(.39,.74,.06,.022)*20+strip(.32,.61,.014,.16)*6+strip(.68,.76,.13,.024)*4+strip(.84,.55,.009,.14)*3;
  const blue=strip(.18,.56,.1,.095)*1.45+strip(.54,.49,.024,.18)*.32;
  const n=.08+.17*v;
  const c=[n+hot+blue*.63,n*.53+.5*hot+.78*blue,n*.31+hot*.21+blue,1];
  for(let k=0;k<4;k++)buf[4*(w*j+i)+k]=Math.min(255,c[k]*28)
 }
 const texture=new T.DataTexture(buf,w,h,T.RGBAFormat);
 texture.generateMipmaps=true;texture.minFilter=T.LinearMipmapLinearFilter;
 texture.magFilter=T.LinearFilter;texture.wrapS=T.RepeatWrapping;texture.needsUpdate=true;
 return texture
}
const probe={value:studio()},power={value:2};
const key=new T.DirectionalLight(0xffd59e,3.5);
key.position.set(-2.8,2.2,-2.5);key.castShadow=true;
Object.assign(key.shadow.camera,{left:-2,right:2,top:2,bottom:-2,near:.1,far:10});
key.shadow.mapSize.setScalar(mobile?512:768);key.shadow.normalBias=.002;key.shadow.bias=-.00012;
const bounce=new T.HemisphereLight(0xffe2cc,0x632416,.34);
scene.add(key,bounce);
function point(color,intensity,x,y,z,range=5){
 const light=new T.PointLight(color,intensity,range);light.position.set(x,y,z);scene.add(light);return light
}
const practical=point(0xff7023,4.2,.87,2.39,-1.61),cool=point(0xa7cfff,2,-1.14,1.52,-1.99);
const kick=point(0xffab53,1.45,-.70,.69,-.29,1.4);
const edge=point(0xff9e42,1.1,-.62,.18,.42,.86);
const fill=point(0xffce94,1.6,.96,1.28,1.58);
// Local spill around the fixtures. These billboards remain depth tested.
const glowData=new Uint8Array(128*128*4);
for(let y=0;y<128;y++)for(let x=0;x<128;x++){
 const r=Math.hypot(x-63.5,y-63.5)/64;
 glowData.set([255,255,255,Math.round(255*Math.max(0,1-r)**3.5)],4*(128*y+x))
}
const gleam=new T.DataTexture(glowData,128,128);
gleam.magFilter=T.LinearFilter;gleam.needsUpdate=true;
function spill(x,y,z,w,h,power,color=0xff7c27){
 const mat=new T.SpriteMaterial({map:gleam,blending:T.AdditiveBlending,color,opacity:power,depthWrite:false,transparent:true,toneMapped:false});
 const halo=new T.Sprite(mat);halo.position.set(x,y,z);halo.scale.set(w,h,1);halo.renderOrder=4;scene.add(halo);
 return halo
}
for(const x of [-2.52,1.43]){
 spill(x,.95,-2.07,1.66,.32,.68);
 spill(x,.95,-2.05,1.44,1.32,.27)
}
spill(-2.52,2.48,-1.65,1.52,1.61,.52);
spill(.53,2.52,-1.73,1.58,1.3,.82);
spill(.53,2.55,-1.82,.88,.58,.66,0xffac55);
const sun=spill(-1.61,1.15,-2.37,1.48,1.38,.64,0xffb566);
const flare=spill(-1.61,1.15,-2.35,2.1,.059,.68,0xffd292);
const hull=new T.Group();scene.add(hull);
// Continuous rounded window aperture, double rubber seal and machined reveals.
function contour(w,h,r){
 const s=new T.Shape(),x=w/2,y=h/2;
 s.moveTo(x-r,y);s.lineTo(-x+r,y);s.absarc(-x+r,y-r,r,pi/2,pi);
 s.lineTo(-x,-y+r);s.absarc(-x+r,-y+r,r,pi,pi*1.5);
 s.lineTo(x-r,-y);s.absarc(x-r,-y+r,r,pi*1.5,pi*2);
 s.lineTo(x,y-r);s.absarc(x-r,y-r,r,0,pi/2);return s
}
const wx=-.76,wy=1.77;
function bezel(w,h,r,d,m,outer,bevel=.012){
 const shape=outer||contour(w+.11,h+.11,r+.055);
 shape.holes.push(contour(w,h,r));
 const g=new T.ExtrudeGeometry(shape,{depth:.055,bevelThickness:bevel,bevelSize:bevel,bevelSegments:3,curveSegments:6});
 const frame=put(g,m,wx,wy,d,hull);frame.castShadow=false
}
bezel(3.41,1.67,.36,-2.65,shell,contour(8,5,.5),.035);
bezel(3.38,1.64,.35,-2.56,dark);
bezel(3.21,1.47,.29,-2.51,silver,contour(3.41,1.67,.36),.034);
bezel(3.16,1.42,.28,-2.55,seal);
bezel(3.09,1.35,.26,-2.59,gold);
bezel(3.01,1.27,.23,-2.64,seal);
for(const p of contour(3.32,1.58,.33).getSpacedPoints(30).slice(0,-1)){
 const bolt=blob(wx+p.x,wy+p.y,-2.421,.014,dark,hull);
 bolt.scale.z=.46
}
box(7,.13,6,shell,0,2.91,0,.04,hull);
for(let i=-5;i<=5;i++)box(.015,.028,5.8,seal,i*.57,2.839,0,.007,hull);
for(const x of [-2.65,0.53]){
 const mount=box(.29,.15,1.15,dark,x,2.74,-1.93,.07,hull);
 mount.rotation.x=.12;
 box(.15,.085,.97,lit,x,2.659,-1.93,.042,hull).rotation.x=.12;
 for(let i=-2;i<=2;i++)box(.205,.11,.011,gold,x,2.654-i*.022,-1.93+.18*i,.005,hull)
}
// Channel-tufted banquette. Each cushion has its own tension and fine puckering.
function pad(x,y,z,w,h,parent){
 const geo=new RoundedBoxGeometry(w,h,.25,2,.095),p=geo.attributes.position;
 const phase=rand()*6.28;
 const ao=[];
 for(let i=0;i<p.count;i++){
  const a=p.getX(i)/w,b=p.getY(i)/h;
  const fold=.0027*Math.sin(81*b+phase+9*a)*Math.pow(2*Math.abs(a),3);
  const bulge=.037*Math.cos(a*pi)*Math.cos(b*pi);
  p.setZ(i,p.getZ(i)+bulge+fold+.002*Math.sin(b*13+phase));
  const value=(.86+.1*Math.sin(phase))*(1-.69*(2*Math.abs(a))**5)*(1-.68*(2*Math.abs(b))**3);
  ao.push(value,value,value)
 }
 geo.setAttribute("color",new T.Float32BufferAttribute(ao,3));geo.computeVertexNormals();put(geo,leather,x,y,z,parent)
}
function booth(x,z,angle,count,h,y){
 const row=new T.Group();row.position.set(x,y,z);row.rotation.y=angle;hull.add(row);
 box(.28*count,h+.04,.14,seal,.14*(count-1),0,-.11,.025,row);
 for(let i=0;i<count;i++)pad(i*.28,0,0,.279,h,row);
 box(count*.28,.034,.045,trim,(count-1)*.14,h/2,.025,.016,row)
}
booth(-3,-2.31,0,20,1.6,.065);
booth(1.21,-2.31,0,9,1.9,1.91);
booth(2.43,-2.02,-pi/2,10,3.37,1.02);
booth(-2.88,.44,pi/2,10,3.37,1.02);
for(let i=0;i<2;i++){
 const x=i?1.43:-2.52;
 box(.57,.119,.13,dark,x,.945,-2.22,.057,hull);
 box(.44,.044,.09,lit,x,.945,-2.15,.018,hull)
}
box(8,2,.14,dark,0,-1.16,-2.40,.01,hull);
box(5,.46,1.35,metal(0x240703,.08,.53),0,-.61,-1.32,.19,hull);
box(5,.91,1.22,seal,0,-1.25,-1.32,.08,hull);
// Batch static upholstery and hardware by material.
hull.updateMatrixWorld(true);
const batches=new Map();
hull.traverse(o=>{
 if(!o.isMesh)return;
 const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry;
 g.applyMatrix4(o.matrixWorld);
 if(!batches.has(o.material))batches.set(o.material,[]);
 batches.get(o.material).push(g)
});
scene.remove(hull);
for(const [mat,parts] of batches){
 const m=put(mergeGeometries(parts),mat);m.castShadow=false;
 for(const part of parts)part.dispose()
}
batches.clear();hull.clear();
// Intersect the view ray with the planet inside a slightly larger atmosphere.
// A single continuous altitude field gives the surface and sky the same limb.
const dusk={value:0};
// Bound ray evaluation to the aperture, just behind its machined reveal.
const earth=put(new T.PlaneGeometry(3.34,1.58),new T.ShaderMaterial({
 uniforms:{dusk,field:{value:hide}},transparent:true,depthWrite:false,
 vertexShader:`varying vec3 P,C;
 void main(){
  C=vec3(-10.,-38.18,-31.);
  P=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
 }`,
 fragmentShader:`varying vec3 P,C;
 uniform float dusk;
 uniform sampler2D field;
 // Mip selection includes a small optical footprint, even at high DPR.
 float noise(vec2 p,float blur){
  vec2 d=fwidth(p);
  return textureLod(field,(p+.5)/256.,.5*log2(1.+.18*dot(d,d)+blur*blur)).r;
 }
 float fb(vec2 p,float blur){
  float v=0.,a=.53;
  for(int i=0;i<5;i++){
   v+=a*noise(p,blur);
   p=mat2(1.64,1.23,-1.23,1.64)*p+8.;
   a*=.5;blur*=2.;
  }
  return v;
 }
 void main(){
  vec3 ray=normalize(P-cameraPosition),oc=cameraPosition-C;
  vec3 tangent=oc-ray*dot(oc,ray);
  float h=length(tangent)-46.;
  float edge=.035+fwidth(h)*1.4;
  float cover=1.-smoothstep(-edge,edge,h);
  vec3 n=(tangent-ray*sqrt(max(0.,-h*(92.+h))))/46.;
  float mu=max(0.,-dot(n,ray));
  vec2 p=n.xz*34.;
  float blur=.046+.14*exp(-mu*8.);
  float land=fb(p+11.6,blur);
  vec2 wind=vec2(fb(p*1.45,blur),fb(p+4.,blur))-.5;
  vec2 q=p*2.35+wind*2.4;
  float vapor=fb(q,blur*1.8);
  float cloud=smoothstep(.48,.74,vapor);
  float coast=smoothstep(.49,.63,land);
  vec3 ocean=mix(vec3(.005,.051,.135),vec3(.058,.122,.155),coast);
  vec3 ground=mix(ocean,vec3(.27,.18,.112),coast);
  float shade=smoothstep(.49,.74,noise(q+vec2(.13,.09),blur*2.));
  vec3 daylight=mix(ground*(1.-.63*shade),vec3(1.,.87,.74)*(.28+1.12*vapor),cloud);
  daylight*=.44*mix(1.,.48,smoothstep(-.15,.48,n.x));
  // Diffuse city glow clusters along coastlines and fades under cloud.
  float towns=noise(p*9.,blur*2.)*.58+noise(p*25.,blur*4.)*.42;
  float cities=smoothstep(.52,.91,towns)*smoothstep(.46,.57,land)*(1.-smoothstep(.57,.7,land));
  vec3 night=vec3(.001,.005,.016)+cloud*vec3(.015,.023,.044)
   +vec3(1.42,.54,.10)*cities*smoothstep(.035,.21,mu)*(1.-.91*cloud);
  vec3 surface=mix(daylight,night,dusk);
  float depth=exp(-mu*8.4);
  vec3 air=mix(vec3(.085,.31,.69),vec3(.022,.089,.29),dusk);
  vec3 c=mix(surface,air,.019+.92*depth);
  float height=max(0.,h);
  c*=exp(-height*10.);
  c+=vec3(.014,.085,.28)*exp(-height*2.9)*depth;
  c+=mix(vec3(.68,.96,1.1),vec3(.19,.46,.89),dusk)*exp(-abs(h)*22.);
  gl_FragColor=vec4(c,max(cover,1.-smoothstep(.0,1.55,h)));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`
}),wx,wy,-2.68);
earth.renderOrder=-1;earth.castShadow=false;
const stars=[];
for(let i=0;i<550;i++)stars.push(rand()*44-22,rand()*20-5,-35);
scene.add(new T.Points(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(stars,3)),new T.PointsMaterial({color:0x737784,size:.029})));
const res=mobile?192:320;
const desk=new Reflector(new T.CircleGeometry(1.59,112),{textureWidth:res,textureHeight:res,multisample:0,clipBias:.001});
if(!gpu.extensions.has('EXT_color_buffer_float')&&!gpu.extensions.has('EXT_color_buffer_half_float'))
 desk.getRenderTarget().texture.type=T.UnsignedByteType;
desk.position.set(0,0,.46);desk.rotation.x=-pi/2;
desk.material.vertexShader='varying vec3 surface;\n'+desk.material.vertexShader.replace('void main() {','void main() {surface=position;');
desk.material.uniforms.dusk=dusk;
desk.material.fragmentShader='uniform float dusk;varying vec3 surface;\n'+desk.material.fragmentShader.replace('gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );',`
 vec2 p=vUv.xy/vUv.w;
 float n=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
 vec3 tot=vec3(0.);
 for(int i=0;i<10;i++){
  float k=(float(i)+n)*.1-.5;
  tot+=texture2D(tDiffuse,p+vec2(k*.013,k*.107)).rgb;
 }
 float line=fract(42.7*fract(gl_FragCoord.y*.783));
 vec2 table=surface.xy;
 // Align brushed highlights with the reflected light direction.
 float along=(cameraPosition.z-.46+table.y)/(cameraPosition.z+1.35);
 vec2 rays=mix(vec2(cameraPosition.x),vec2(-.14,.59),along);
 vec2 streak=abs(table.xx-rays);
 float pool=exp(-streak.x*(24.+11.*n)-abs(table.y+.13)*1.1);
 pool+=.82*exp(-streak.y*(19.+12.*n)-abs(table.y+.28)*1.6);
 pool+=.12*exp(-min(streak.x,streak.y)*5.);
 float scuff=fract(97.*fract(dot(floor(table*vec2(42.,2100.)),vec2(.027,.326))));
 tot+=mix(vec3(178.,46.,8.32),vec3(43.,12.,4.),dusk)*pool*(.55+scuff);
 gl_FragColor=vec4((.645+n*.06+line*.04+.1*scuff)*(.026*tot+.029*base.rgb+mix(vec3(.038,.019,.011),vec3(.014,.012,.018),dusk)),1.);`);
scene.add(desk);
ring(1.586,.023,silver,0,.003,.46);ring(1.56,.004,gold,0,.003,.46);
lathe([[1.56,-.11],[1.59,-.08],[1.59,0]],trim,0,0,.46);
// A vertical lip and narrow polished inlay around the tabletop.
ring(1.534,.003,silver,0,.002,.46);
const shadow=put(new T.CircleGeometry(1.58,90),new T.ShadowMaterial({opacity:.49}),0,.001,.46);
shadow.rotation.x=-pi/2;shadow.castShadow=false;
// Spun steel demitasse and a small stream detached from the rim.
const cup=new T.Group();scene.add(cup);
const coffee=metal(0x8d3209,.18,.16);
const brushed=metal(0xb8ccd6,.87,.2);
brushed.bumpMap=grain;brushed.bumpScale=.0011;
lathe([[0,-.146],[.113,-.146],[.124,-.142],[.128,-.13],[.156,.114],[.158,.146],[.152,.15],[.147,.14],[.136,.025],[0,.025]],brushed,0,0,0,cup);
ring(.154,.006,gold,0,.146,0,cup);ring(.119,.005,gold,0,-.144,0,cup);
ring(.147,.003,trim,0,.05,0,cup);
lathe([[.147,.131],[.144,.127],[0,.126]],coffee,0,0,0,cup);
const tube=(points,r,m,parent)=>put(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new V(...p))),30,r,12),m,0,0,0,parent);
tube([[-.143,.094,0],[-.23,.087,0],[-.25,.03,0],[-.22,-.052,0],[-.129,-.088,0]],.017,silver,cup);
const path=new T.CatmullRomCurve3([[.022,.121,0],[.011,.222,.04],[-.006,.313,.012],[-.062,.399,-.035],[-.155,.437,-.061]].map(a=>new V(...a)));
const stream=new T.TubeGeometry(path,52,.023,16);
for(let i=0;i<stream.attributes.position.count;i++){
 const t=stream.attributes.uv.getX(i),v=new V().fromBufferAttribute(stream.attributes.position,i),base=path.getPointAt(t);
 v.sub(base).multiplyScalar(.59+.24*Math.cos(t*14)+Math.exp(-t*16)*2+.21*t).add(base);
 stream.attributes.position.setXYZ(i,...v.toArray())
}
stream.computeVertexNormals();put(stream,coffee,0,0,0,cup);
blob(-.155,.437,-.061,.025,coffee,cup);
const drops=[[-.212,.463,-.06,.015],[-.175,.56,-.04,.03],[-.27,.62,-.02,.014],[-.135,.38,.045,.011],[-.27,.53,.04,.009]].map(([x,y,z,r])=>blob(x,y,z,r,coffee,cup));
for(const drop of drops)drop.userData.rest=drop.position.clone();
// Small, soft contact regions supplement the cast shadow and planar reflection.
function contact(x,y,z,width,depth,opacity){
 const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,
 vertexShader:`varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec2 q;void main(){gl_FragColor=vec4(.026,.008,.002,${opacity}*pow(max(0.,1.-dot(q,q)),2.));}`
 });
 const patch=put(new T.PlaneGeometry(width,depth),mat,x,y,z);
 patch.castShadow=false;patch.rotation.x=-pi/2;patch.renderOrder=2;return patch
}
contact(.72,.003,.22,.68,.24,.9);
const biscuitShadows=[contact(-.36,.003,.70,.77,.74,.91),contact(-.36,.026,.70,.47,.46,.9)];
const plate=new T.Group();scene.add(plate);plate.position.set(-.36,.003,.70);plate.scale.setScalar(.85);
const porcelain=metal(0xffefd2,.05,.25);
lathe([[0,.003],[.26,.003],[.385,.045],[.388,.053],[.377,.061],[.26,.021],[0,.021]],porcelain,0,0,0,plate);
ring(.362,.008,trim,0,.055,0,plate);ring(.379,.004,gold,0,.061,0,plate);
// One pressed Danish butter ring. The slightly uneven flutes continue
// across the crown and into the centre, with toasted edges and a pale base.
const cookie=metal(0xffffff,.015,.67);
cookie.vertexColors=true;cookie.bumpMap=hide;cookie.bumpScale=.0011;
const dough=new T.TorusGeometry(.146,.074,24,176);
const pos=dough.attributes.position,tones=[];
for(let i=0;i<pos.count;i++){
 const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i),r=Math.hypot(x,y);
 const a=Math.atan2(y,x),b=Math.atan2(z,r-.146);
 const swirl=22*a-1.34*Math.cos(b)+.21*Math.sin(a*3);
 const ridge=Math.pow(.5+.5*Math.cos(swirl),.38);
 const size=.066+.013*ridge+.0017*rand()+.002*Math.sin(a*5);
 const radius=.145+size*Math.cos(b)+.003*Math.sin(3*a);
 pos.setXYZ(i,radius*Math.cos(a),radius*Math.sin(a),Math.max(-.032,.65*size*Math.sin(b)));
 const brown=.26+.35*(1-ridge)+.26*Math.abs(Math.cos(b))+.11*rand()+.065*Math.cos(a*4);
 const c=new T.Color(0xffdb89).lerp(new T.Color(0x7c3009),Math.min(1,brown));
 tones.push(c.r,c.g,c.b)
}
dough.setAttribute('color',new T.Float32BufferAttribute(tones,3));dough.computeVertexNormals();
const biscuit=put(dough,cookie,.005,.055,0,plate);biscuit.rotation.x=-pi/2;
const frame=new T.Group();scene.add(frame);
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let night=matchMedia('(prefers-color-scheme:dark)').matches,dx=0,dy=0,queued=false;
let light=Number(night),lastTime=0,tx=0,ty=0;
const warm=new T.Color(0xffd29b),moon=new T.Color(0x79adff);
function render(now){
 queued=false;
 size();
 const dt=Math.min(.22,(now-lastTime)*.001);lastTime=now;
 function follow(value,target,speed){
  return reduce.matches||Math.abs(value-target)<.002?target:T.MathUtils.damp(value,target,speed,dt)
 }
 light=follow(light,Number(night),8);
 dx=follow(dx,tx,14);dy=follow(dy,ty,14);
 const level=(day,dark)=>T.MathUtils.lerp(day,dark,light);
 const a=innerWidth/innerHeight,t=T.MathUtils.clamp(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight),0,1);
 const m=reduce.matches?1:T.MathUtils.smoothstep(t,0,1);
 const wide=a>=1.1;
 plate.position.x=wide?-.78:-.62;
 edge.position.x=plate.position.x-.2;
 kick.position.x=wide?-1.12:-.86;
 for(const mark of biscuitShadows)mark.position.x=plate.position.x;
 camera.aspect=a;camera.fov=wide?47:Math.max(60,T.MathUtils.radToDeg(2*Math.atan(.265/a)));camera.updateProjectionMatrix();
 camera.position.set((wide?-1.11:-.39)*(1-m)+.24*m+dx*.09,.59+.08*m+dy*.07,(wide?2.59:2.64)-m*(wide?.63:.97));
 camera.lookAt((wide?-.095:-.33)*(1-m)+(wide?.72:.718)*m,.655-m*.225,-.48+m*.74);
 camera.rotateZ(reduce.matches?0:(1-m)*.103);
 cup.position.set((wide?-.89:-.625)+dx*.018,.49+dy*.017,-.17);cup.rotation.set(.27,.34,-.57+.05*dx);
 cup.scale.setScalar(.83);
 frame.position.set(.73,.417,.22);frame.rotation.set(-.085,-.46+.14*m,0);
 drops.forEach((o,i)=>{o.position.copy(o.userData.rest);o.position.x+=dx*.043*Math.cos(i);o.position.y+=dy*.048+Math.sin(i+4*m)*.012;o.rotation.z=dx;o.scale.y=1.12+.14*dy});
 sun.position.x=flare.position.x=wide?-1.18:-.87;sun.material.opacity=level(.8,0);flare.material.opacity=level(.74,0);
 edge.intensity=level(1.6,.43);kick.intensity=level(4.1,1.18);
 dusk.value=light;key.intensity=level(5.2,.46);key.color.copy(warm).lerp(moon,light);
 practical.intensity=level(5.1,2.1);cool.intensity=level(1.15,.58);fill.intensity=level(.76,.55);
 power.value=level(2.2,1.36);
 $('#hint').hidden=t>.6;$('#make').hidden=t<=.6;$('button').textContent=night?'☾':'☼';
 $('button').setAttribute('aria-label',night?'Switch to daylight':'Switch to night');
 // Reuse the depth pass through a swipe. Refresh on settle or resize.
 gpu.shadowMap.needsUpdate=shadowDirty||!moving;
 shadowDirty=false;gpu.render(scene,camera);
 if(!$('#status').hidden){
  $('#status').hidden=true;
  requestAnimationFrame(()=>{
   document.body.classList.add('live');
   setTimeout(()=>document.querySelector('picture')?.remove(),240)
  })
 }
 if(light!==Number(night)||tx!==dx||ty!==dy)request()
}
// Use the full drawing buffer at rest and a smaller one during a gesture.
let moving=false,settle,shadowDirty=true;
function scroll(){
 if(!reduce.matches)moving=true
 clearTimeout(settle);
 settle=setTimeout(()=>{if(moving){moving=false;resize()}},160);
 request()
}
function request(){if(!queued){queued=true;requestAnimationFrame(render)}}
function resize(){shadowDirty=true;request()}
function size(){
 const ratio=Math.min(devicePixelRatio,2,Math.sqrt((moving?320000:850000)/(innerWidth*innerHeight)));
 const w=Math.round(innerWidth*ratio),h=Math.round(innerHeight*ratio);
 if(gpu.domElement.width!==w||gpu.domElement.height!==h)gpu.setSize(w,h,false)
}
// The steel scatters the reflections. Render only the foreground silhouettes
// into the mirror, with direct light and the actual photo, skipping the
// second PBR pass for the entire room, Earth and atmosphere.
function polish(){
 desk.camera.layers.set(1);
 const proxy=new T.Mesh(new T.SphereGeometry(1,24,16),new T.MeshBasicMaterial({color:0xa97751}));
 proxy.scale.set(.34,.41,.048).divideScalar(frame.scale.x);proxy.layers.set(1);proxy.castShadow=true;frame.add(proxy);
 // Shadow casters must also be on the primary camera layer.
 const caster=proxy.clone();caster.layers.set(0);
 caster.material=new T.MeshBasicMaterial({colorWrite:false,depthWrite:false});frame.add(caster);
 const reflected=new Map();
 for(const group of [plate,cup,frame]){
  const visible=[];
  group.traverse(o=>{if(o.isMesh)visible.push(o)});
  for(const mesh of visible){
   if(mesh===proxy||mesh===caster)continue;
   const mat=mesh.material;
   if(!reflected.has(mat)){
    const color=mat.color.clone().multiplyScalar(mat.metalness>.5?.33:.64);
    reflected.set(mat,new T.MeshBasicMaterial({color,map:mat.map,vertexColors:mat.vertexColors,side:mat.side}))
   }
   // Use the outer silhouette for the blurred reflection and shadow.
   if(group===frame&&!mat.isMeshBasicMaterial){
    mesh.castShadow=false;
    continue
   }
   const echo=new T.Mesh(mesh.geometry,reflected.get(mat));
   echo.layers.set(1);mesh.add(echo)
  }
 }
}
async function mountFrame(){
 const [buffer,photo]=await frameData;
 const center=new V(),bounds=new T.Box3();
 const colors=['Warm ivory','Tangerine','back:Charcoal'];
 const input=new DataView(buffer);
 for(let at=0;at<buffer.byteLength;){
  const [slot,count,length,vs,is]=[0,4,8,12,16].map(k=>input.getUint32(at+k,true));at+=20;
  const bytes=new Uint8Array(count*8),index=new Uint32Array(length);
  MeshoptDecoder.decodeVertexBuffer(bytes,count,8,new Uint8Array(buffer,at,vs));at+=vs;
  MeshoptDecoder.decodeIndexBuffer(new Uint8Array(index.buffer),length,4,new Uint8Array(buffer,at,is));at+=is;
  const data=new DataView(bytes.buffer),positions=new Float32Array(count*3),normals=new Float32Array(count*3);
  const n=new V();
  for(let i=0;i<count;i++){
   for(let j=0;j<3;j++)positions[3*i+j]=data.getInt16(i*8+2*j,true)/400000;
   const x=data.getInt8(i*8+6)/127,y=data.getInt8(i*8+7)/127;
   const z=1-Math.abs(x)-Math.abs(y);
   n.set(x,y,z);
   if(z<0)n.set(Math.sign(x||1)*(1-Math.abs(y)),Math.sign(y||1)*(1-Math.abs(x)),z);
   n.normalize().toArray(normals,i*3)
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.BufferAttribute(positions,3));g.setAttribute('normal',new T.BufferAttribute(normals,3));
  g.setIndex(new T.BufferAttribute(index,1));
  g.computeBoundingBox();bounds.union(g.boundingBox);
  put(g,metal(apollo.colors[colors[slot]],.03,.32),0,0,0,frame)
 }
 bounds.getCenter(center);
 for(const mesh of frame.children)mesh.position.sub(center);
 for(const [rect,picture] of [[apollo.sheet,false],[apollo.photo,true]]){
  const [x,y,z,w,h]=rect;
  const mat=new T.MeshBasicMaterial({color:picture?0xffffff:0xfffcf4});
  if(picture)mat.map=photo;
  const print=put(new T.PlaneGeometry(w/1000,h/1000),mat,x/1000,y/1000,(z-.15)/1000,frame);
  print.position.sub(center);print.castShadow=false
 }
 frame.scale.setScalar(.83/bounds.getSize(new V()).y)
}
async function open(){
 await mountFrame();polish();
 $('button').disabled=false;
 $('button').onclick=()=>{night=!night;request()};
 addEventListener('scroll',scroll,{passive:true});addEventListener('resize',resize);
 function lean(e){
  if(reduce.matches||e.target.closest('a,button'))return;
  tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5;request()
 }
 function rest(){tx=ty=0;request()}
 addEventListener('pointermove',lean,{passive:true});addEventListener('pointerdown',lean,{passive:true});
 addEventListener('pointerup',rest);addEventListener('pointercancel',rest);
 document.addEventListener('pointerleave',rest);reduce.addEventListener('change',rest);
 gpu.domElement.addEventListener('webglcontextrestored',resize);
 resize()
}
open().catch(e=>{console.error(e);$('#status').textContent='Could not open the café. Reload to try again.'})
