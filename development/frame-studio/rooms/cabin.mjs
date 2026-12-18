import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {Reflector} from 'three/addons/objects/Reflector.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {sceneModel,assemble} from './viewer.js';

const $=s=>document.querySelector(s),pi=Math.PI,V=T.Vector3;
const mobile=matchMedia("(pointer:coarse)").matches;
const scene=new T.Scene(),camera=new T.PerspectiveCamera(50,1,.028,120);
const gpu=new T.WebGLRenderer({canvas:$('canvas'),antialias:!mobile||devicePixelRatio<1.5,powerPreference:'high-performance'});
gpu.toneMapping=T.ACESFilmicToneMapping;
gpu.toneMappingExposure=.88;
gpu.shadowMap.enabled=true;gpu.shadowMap.type=T.PCFSoftShadowMap;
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
 return new T.MeshStandardMaterial({color,metalness,roughness})
}
const silver=metal(0xe2ded6,.87,.2),gold=metal(0xc3884a,.9,.25),seal=metal(0x141111,.1,.57),
 shell=metal(0x695544,.68,.42),dark=metal(0x332923,.62,.33),trim=metal(0x70351f,.75,.27);
const leather=metal(0x65190f,.09,.34);
leather.vertexColors=true;leather.bumpMap=hide;leather.bumpScale=.0017;
silver.bumpMap=grain;silver.bumpScale=.00075;
const lit=new T.MeshBasicMaterial({color:new T.Color(7,2.75,.86)});
function put(g,m,x=0,y=0,z=0,parent=scene){
 const mesh=new T.Mesh(g,m);
 mesh.position.set(x,y,z);mesh.castShadow=mesh.receiveShadow=true;parent.add(mesh);return mesh
}
function box(w,h,d,m,x,y,z,r=.016,parent){
 return put(new RoundedBoxGeometry(w,h,d,2,r),m,x,y,z,parent)
}
function lathe(profile,m,x,y,z,parent){
 return put(new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),72),m,x,y,z,parent)
}
function ring(r,t,m,x,y,z,parent){
 const o=put(new T.TorusGeometry(r,t,10,72),m,x,y,z,parent);o.rotation.x=pi/2;return o
}
function blob(x,y,z,r,m,parent){
 return put(new T.SphereGeometry(r,20,14),m,x,y,z,parent)
}
// Broad window light, luminous overhead slots and warm reflected upholstery.
function studio(){
 const w=512,h=256,buf=new Uint16Array(w*h*4);
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
  const u=i/w,v=j/h;
  const strip=(x,y,a,b)=>Math.exp(-(((u-x)/a)**8+((v-y)/b)**8));
  const hot=strip(.75,.5,.007,.23)*6+strip(.60,.58,.01,.31)*5+strip(.9,.44,.012,.33)*4+strip(.39,.74,.06,.022)*20+strip(.32,.61,.014,.16)*6+strip(.68,.76,.13,.024)*4+strip(.84,.55,.009,.14)*3;
  const blue=strip(.18,.56,.1,.095)*1.45+strip(.54,.49,.024,.18)*.32;
  const n=.08+.17*v;
  const c=[n+hot+blue*.63,n*.53+.5*hot+.78*blue,n*.31+hot*.21+blue,1];
  for(let k=0;k<4;k++)buf[4*(w*j+i)+k]=T.DataUtils.toHalfFloat(c[k])
 }
 const texture=new T.DataTexture(buf,w,h,T.RGBAFormat,T.HalfFloatType);
 texture.mapping=T.EquirectangularReflectionMapping;texture.needsUpdate=true;
 scene.environment=texture
}
studio();
const key=new T.DirectionalLight(0xffd59e,3.5);
key.position.set(-3,3.9,-1.2);key.castShadow=true;
Object.assign(key.shadow.camera,{left:-2,right:2,top:2,bottom:-2,near:.1,far:10});
key.shadow.mapSize.setScalar(1024);key.shadow.normalBias=.002;key.shadow.bias=-.00012;
const bounce=new T.HemisphereLight(0xffe2cc,0x632416,.34);
scene.add(key,bounce);
function point(color,intensity,x,y,z,range=5){
 const light=new T.PointLight(color,intensity,range);light.position.set(x,y,z);scene.add(light);return light
}
const practical=point(0xff943d,4.2,1.21,2.32,-1.48),cool=point(0xa7cfff,2,-1.14,1.52,-1.99);
const kick=point(0xffb658,1.45,-.57,.73,-.31,1.4);
const edge=point(0xff9e41,2,-.38,.29,.24,.86);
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
for(const x of [-2.52,1.56]){
 spill(x,.795,-2.07,1.66,.32,.68);
 spill(x,.795,-2.05,1.44,1.32,.27)
}
spill(-2.52,2.48,-1.65,1.52,1.61,.52);
spill(1.42,2.47,-1.65,1.67,1.5,.5);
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
const wx=-.78,wy=1.63;
function bezel(w,h,r,d,m,outer,bevel=.012){
 const shape=outer||contour(w+.11,h+.11,r+.055);
 shape.holes.push(contour(w,h,r));
 const g=new T.ExtrudeGeometry(shape,{depth:.055,bevelThickness:bevel,bevelSize:bevel,bevelSegments:4,curveSegments:12});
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
for(const x of [-2.65,1.43]){
 const mount=box(.29,.15,1.15,dark,x,2.74,-1.93,.07,hull);
 mount.rotation.x=.12;
 box(.15,.085,.97,lit,x,2.659,-1.93,.042,hull).rotation.x=.12;
 for(let i=-2;i<=2;i++)box(.205,.11,.011,gold,x,2.654-i*.022,-1.93+.18*i,.005,hull)
}
// Channel-tufted banquette. Each cushion has its own tension and fine puckering.
function pad(x,y,z,w,h,parent){
 const geo=new RoundedBoxGeometry(w,h,.25,6,.095),p=geo.attributes.position;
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
booth(-3,-2.31,0,20,1.42,-.009);
booth(1.23,-2.31,0,6,1.97,1.71);
booth(2.43,-2.02,-pi/2,19,3.37,1.02);
booth(-2.88,2.96,pi/2,19,3.37,1.02);
for(let i=0;i<2;i++){
 const x=i?1.56:-2.52;
 box(.57,.119,.13,dark,x,.79,-2.22,.057,hull);
 box(.44,.044,.09,lit,x,.79,-2.15,.018,hull)
}
box(5,.46,1.35,metal(0x48140e,.08,.38),0,-.61,-1.32,.19,hull);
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
// The blue limb is a spherical atmosphere. Cloud banks are evaluated in
// object coordinates so the horizon moves correctly with the camera.
const dusk={value:0};
const earth=put(new T.SphereGeometry(33,144,96),new T.ShaderMaterial({
 uniforms:{dusk},vertexShader:`varying vec3 N,P;
 void main(){N=normal;P=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,
 fragmentShader:`varying vec3 N,P;uniform float dusk;
 float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 float fb(vec2 p){float v=0.,a=.53;for(int i=0;i<7;i++){v+=a*noise(p);p=mat2(1.64,1.23,-1.23,1.64)*p+8.;a*=.5;}return v;}
 void main(){
 vec3 n=normalize(N);float facing=max(0.,dot(n,normalize(cameraPosition-P)));
 vec2 p=n.xz*55.;float land=fb(p+11.6);
 float cloud=fb(p*2.4+vec2(fb(p*2.),fb(p+4.))*3.85);
 vec3 c=mix(vec3(.006,.047,.116),vec3(.23,.163,.107),smoothstep(.52,.56,land));
 c=mix(c,vec3(.99,.89,.81),smoothstep(.52,.825,cloud));
 c*=mix(.69,.029,dusk)*mix(1.,.34,smoothstep(-.08,.41,n.x));
 c+=vec3(1.,.43,.095)*dusk*pow(hash(floor(p*90.)),13.)*smoothstep(.5,.64,land);
 c+=vec3(.05,.38,1.65)*exp(-facing*12.)+vec3(.52,1.13,2.)*exp(-facing*25.);
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`
}),-8,-30.2,-19);
earth.castShadow=false;
// Thin moving cloud veil above the terrain.
const clouds=put(earth.geometry,new T.ShaderMaterial({
 uniforms:{dusk},transparent:true,depthWrite:false,
 vertexShader:earth.material.vertexShader,
 fragmentShader:earth.material.fragmentShader.split('void main()')[0]+`
 void main(){
  vec2 uv=normalize(N).xz*74.;
  float haze=fb(uv+vec2(fb(uv*1.6),fb(uv*2.))*2.);
  gl_FragColor=vec4(vec3(1.,.96,.89),smoothstep(.54,.83,haze)*.6*(1.-dusk));
 }`
}),...earth.position.toArray());
clouds.scale.setScalar(1.0018);clouds.castShadow=false;
const halo=put(new T.SphereGeometry(33.78,152,92),new T.ShaderMaterial({
 uniforms:{dusk},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
 vertexShader:`varying vec3 N,P;
 void main(){N=normal;P=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,
 fragmentShader:`varying vec3 N,P;uniform float dusk;
 void main(){
 float f=dot(normalize(N),normalize(cameraPosition-P));
 float v=pow(smoothstep(.01,.215,f),5.)*(1.-smoothstep(.215,.27,f));
 gl_FragColor=vec4(vec3(.13,.52,1.),v*(1.-.4*dusk));
 }`
}),...earth.position.toArray());
halo.castShadow=false;
const stars=[];
for(let i=0;i<550;i++)stars.push(rand()*44-22,rand()*20-5,-35);
scene.add(new T.Points(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(stars,3)),new T.PointsMaterial({color:0x737784,size:.029})));
const res=mobile?384:512;
const desk=new Reflector(new T.CircleGeometry(1.59,112),{textureWidth:res,textureHeight:res,multisample:0,clipBias:.001});
if(!gpu.extensions.has('EXT_color_buffer_float')&&!gpu.extensions.has('EXT_color_buffer_half_float'))
 desk.getRenderTarget().texture.type=T.UnsignedByteType;
desk.position.set(0,0,.46);desk.rotation.x=-pi/2;
desk.material.fragmentShader=desk.material.fragmentShader.replace('gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );',`
 vec2 p=vUv.xy/vUv.w;
 float n=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
 vec3 tot=vec3(0.);
 for(int i=0;i<10;i++){
  float k=(float(i)+n)*.1-.5;
  tot+=texture2D(tDiffuse,p+vec2(k*.013,k*.107)).rgb;
 }
 float line=fract(42.7*fract(gl_FragCoord.y*.783));
 gl_FragColor=vec4((.68+n*.33+line*.25)*(.047*tot+.055*base.rgb+vec3(.043,.035,.026)),1.);`);
scene.add(desk);
ring(1.586,.023,silver,0,.003,.46);ring(1.56,.004,gold,0,.003,.46);
lathe([[1.56,-.11],[1.59,-.08],[1.59,0]],trim,0,0,.46);
// A vertical lip and narrow polished inlay around the tabletop.
ring(1.534,.003,silver,0,.002,.46);
const shadow=put(new T.CircleGeometry(1.58,90),new T.ShadowMaterial({opacity:.49}),0,.001,.46);
shadow.rotation.x=-pi/2;shadow.castShadow=false;
// Spun steel demitasse and a small stream detached from the rim.
const cup=new T.Group();scene.add(cup);
const coffee=new T.MeshPhysicalMaterial({color:0x862a06,metalness:.1,roughness:.145,clearcoat:1,clearcoatRoughness:.1});
const brushed=new T.MeshPhysicalMaterial({color:0xc9d4e0,metalness:.92,roughness:.20,anisotropy:.54,anisotropyRotation:Math.PI/2});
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
contact(.33,.003,.27,.71,.29,.84);
contact(-.22,.003,.635,.94,.84,.91);
contact(-.22,.026,.635,.65,.53,.79);
const plate=new T.Group();scene.add(plate);plate.position.set(-.22,.003,.635);
const porcelain=metal(0xffefd2,.05,.25);
lathe([[0,.003],[.26,.003],[.385,.045],[.388,.053],[.377,.061],[.26,.021],[0,.021]],porcelain,0,0,0,plate);
ring(.362,.008,trim,0,.055,0,plate);ring(.379,.004,gold,0,.061,0,plate);
// Rolled puff pastry. Overlapping turns taper toward the ends.
const pastry=new T.Group();plate.add(pastry);pastry.rotation.y=.72;
const crust=metal(0xffffff,.015,.39);crust.vertexColors=true;crust.bumpMap=hide;crust.bumpScale=.0038;
function bake(){
 const verts=[],uv=[],color=[],index=[],rows=mobile?168:252,sides=mobile?40:56;
 for(let i=0;i<=rows;i++){
  const t=i/rows*2-1,f=Math.abs(t),curve=1-f**1.6;
  for(let j=0;j<=sides;j++){
   const a=j/sides*2*pi,roll=f*3.6+.24*Math.cos(a+2*t)+.035*Math.sin(4*a+21*t);
   const layer=roll-Math.floor(roll),flake=.5+.5*Math.cos(39*roll+2*Math.sin(a*5));
   const radius=(.039+.096*curve)*(.81+.133*layer+.033*flake+.066*rand()+.041*Math.sin(55*t+3*Math.sin(a*3))+.035*Math.sin(5*a+7*t));
   verts.push(.321*t,.054+.081*curve+radius*Math.sin(a),.125*f*f-.065+radius*Math.cos(a));
   uv.push(t,a*.15);
   const cooked=.34+.42*layer+.22*flake+.16*rand()+.11*Math.sin(a*4+23*t)-.23*Math.max(0,Math.sin(a));
   const col=new T.Color(0x572008).lerp(new T.Color(0xffae4a),cooked*cooked).multiplyScalar(layer<.05?.49:1);
   color.push(col.r,col.g,col.b);
   const k=i*(sides+1)+j;
   if(i&&j)index.push(k,k-1,k-sides-2,k,k-sides-2,k-sides-1)
  }
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setAttribute('color',new T.Float32BufferAttribute(color,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(index);g.computeVertexNormals();
 crust.side=T.DoubleSide;put(g,crust,0,0,0,pastry)
}
bake();
const crumbs=new T.InstancedMesh(new T.DodecahedronGeometry(1),metal(0xcd732a,.01,.57),60);
for(let i=0;i<60;i++){
 const o=new T.Object3D(),s=.003+.008*rand();
 o.scale.set(1.7*s,s*.4,s);o.rotation.set(rand(),rand(),rand());o.position.set(rand()*.58-.29,.032+rand()*.029,rand()*.4-.15);
 if(i<11)o.position.set(.01+rand()*.12,.18+rand()*.22,.04-rand()*.11);
 o.updateMatrix();crumbs.setMatrixAt(i,o.matrix)
}
plate.add(crumbs);
const frame=new T.Group();scene.add(frame);
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let night=matchMedia('(prefers-color-scheme:dark)').matches,dx=0,dy=0,queued=false;
let light=Number(night),lastTime=0,tx=0,ty=0;
const warm=new T.Color(0xffd29b),moon=new T.Color(0x79adff);
function render(now){
 queued=false;
 const dt=Math.min(.055,(now-lastTime)*.001);lastTime=now;
 function follow(value,target,speed){
  return reduce.matches||Math.abs(value-target)<.002?target:T.MathUtils.damp(value,target,speed,dt)
 }
 light=follow(light,Number(night),8);
 dx=follow(dx,tx,14);dy=follow(dy,ty,14);
 const level=(day,dark)=>T.MathUtils.lerp(day,dark,light);
 const a=innerWidth/innerHeight,t=T.MathUtils.clamp(scrollY/(document.documentElement.scrollHeight-innerHeight),0,1);
 const m=reduce.matches?.65:T.MathUtils.smoothstep(t,0,1);
 const wide=a>1.1;
 camera.aspect=a;camera.fov=wide?47:Math.max(60,T.MathUtils.radToDeg(2*Math.atan(.255/a)));camera.updateProjectionMatrix();
 camera.position.set((wide?.93:.61)-m*.95+dx*.09,1.03-.36*m+dy*.07,(wide?2.71:2.74)-m*(wide?.75:1.13));
 camera.lookAt((wide?-.03:.005)+m*(wide?.25:.323),.695-m*.265,-.48+m*.74);
 camera.rotateZ(reduce.matches?0:(1-m)*.035);
 cup.position.set((wide?-.423:-.29)+dx*.018,.735+dy*.017,-.18);cup.rotation.set(.004,.34,-.55+.05*dx);
 cup.scale.setScalar(.88);
 frame.position.set(.33,.417,.27);frame.rotation.set(-.085,.028-.41*m,0);
 drops.forEach((o,i)=>{o.position.copy(o.userData.rest);o.position.x+=dx*.043*Math.cos(i);o.position.y+=dy*.048+Math.sin(i+4*m)*.012;o.rotation.z=dx;o.scale.y=1.12+.14*dy});
 sun.material.opacity=level(.61,0);flare.material.opacity=level(.52,0);
 edge.intensity=level(1.28,.25);kick.intensity=level(1.39,.5);
 clouds.rotation.y=m*.004;dusk.value=light;key.intensity=level(3.75,.3);key.color.copy(warm).lerp(moon,light);
 practical.intensity=level(4.3,2.6);cool.intensity=level(1.73,.76);fill.intensity=level(1.45,.8);
 scene.environmentIntensity=level(.33,.18);
 $('#hint').hidden=t>.6;$('#make').hidden=t<=.6;$('button').textContent=night?'☾':'☼';
 $('button').setAttribute('aria-label',night?'Switch to daylight':'Switch to night');
 gpu.render(scene,camera);$('#status').hidden=true;
 if(light!==Number(night)||tx!==dx||ty!==dy)request()
}
function request(){if(!queued){queued=true;requestAnimationFrame(render)}}
function resize(){
 gpu.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(1360000/(innerWidth*innerHeight))));
 gpu.setSize(innerWidth,innerHeight,false);request()
}
async function open(){
 const photo=new Image();photo.src='coast-tall.jpg';
 const [model]=await Promise.all([sceneModel(apollo.key+'.glb',new AbortController().signal,apollo.key),photo.decode()]);
 const size=assemble(frame,model,apollo,apollo.colors,photo);
 frame.scale.setScalar(.83/size.y);
 frame.traverse(o=>{if(o.material?.name==='Warm ivory'||o.material?.name==='Tangerine'){
  const old=o.material;
  o.material=new T.MeshPhysicalMaterial({color:old.color,roughness:.36,clearcoat:.24,clearcoatRoughness:.21,side:old.side});
  old.dispose()
 }});
 frame.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true});
 $('button').onclick=()=>{night=!night;request()};
 addEventListener('scroll',request,{passive:true});addEventListener('resize',resize);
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
