import {slot} from './study/room-plan.mjs?v=278'
import {finish,contact,vignette} from './study/surfaces.mjs?v=225'
import {Renderer,Scene,Camera,V,Color,Group,Mesh,Box,Cone,Sphere,Standard,Basic,Shader,Sun,Sky,Lamp,Instances,Texture,Geometry,Attribute,Points,PointMaterial,Target,Plane,Node} from './island-engine.js?v=222'
const $=q=>document.querySelector(q),canvas=$('canvas'),mode=$('#mode')
const quiet=matchMedia('(prefers-reduced-motion: reduce)'),pi=Math.PI,tau=2*pi
let seed=39076
const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),jitter=()=>rand()*2-1
const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>clamp(x)**2*(3-2*clamp(x))
let dark=Number(window.collectionTheme.night),night=dark,clock=0,age=0
const touch=matchMedia("(pointer:coarse)").matches||innerWidth<720
import {asset} from './garden/asset.mjs?v=276'
async function optional(name){
 try{return await asset(name)}catch{return null}
}
// The camera first needs the shore. Fetch joinery details in flight.
async function finishMap(name){
 const image=new Image();image.src='./garden/'+name+'.webp'
 try{await image.decode()}catch{return null}
 const tex=new Texture(image);tex.colorSpace='srgb';tex.wrapS=tex.wrapT=1000;tex.needsUpdate=true
 return tex
}
const finishesOnSite=Promise.all([finishMap('meadow'),finishMap('linen')])
const landscape=Promise.all([finishMap('ranges'),optional('rock')])
const woodAssets=Promise.all([optional('tree'),
 fetch('./garden/buds.bin',{priority:'low'}).then(r=>r.ok?r.arrayBuffer():null).catch(()=>null)])
const buffered=await window.frameElement?.playback
// Build the frame packet during terrain fetch. Stage off-scene until
// every texture decodes so failures never expose partial work.
const gallery=new Group()
let staged
if(buffered){
 staged=import('./kumiko.js?v=262').then(api=>api.hang(gallery,()=>{})).catch(()=>null)
}
const renderer=new Renderer({canvas,antialias:!touch,alpha:false})
canvas.addEventListener('webglcontextlost',e=>{
 e.preventDefault()
 const portal=window.frameElement
 if(portal?.failIsland){
  portal.traceIsland?.('context-lost')
  portal.failIsland()
 }
})
renderer.shadowMap.enabled=true
renderer.shadowMap.autoUpdate=false
renderer.shadowMap.type=1
const scene=new Scene(),camera=new Camera(40,1,.12,450),mirror=new Camera(),target=new Target(384,384)
const sun=new Sun(0xffedcd,2.4),sky=new Sky(0xfff9f1,0x948274,1.55)
sun.castShadow=true
Object.assign(sun.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:.1,far:55})
sun.shadow.mapSize.set(touch?512:1024,touch?512:1024);sun.shadow.bias=-.00032;sun.shadow.normalBias=.023
scene.add(sun,sky)
// One direction per celestial body, shared by the sky, water and shadow camera.
const solar=new V(),lunar=new V()
const uniforms={solar:{value:solar},lunar:{value:lunar},light:{value:night},t:{value:0},reflection:{value:target.texture}}
const vertexShader=`
varying vec3 world;varying vec4 clip;
void main(){world=(modelMatrix*vec4(position,1.)).xyz;clip=projectionMatrix*viewMatrix*vec4(world,1.);gl_Position=clip;}`
const common=`
varying vec3 world;varying vec4 clip;uniform float light,t;
float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float noise(vec2 p){
 vec2 a=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(a),hash(a+vec2(1,0)),f.x),mix(hash(a+vec2(0,1)),hash(a+1.),f.x),f.y);
}
float fb(vec2 p){return noise(p)*.54+noise(p*2.17)*.27+noise(p*4.4)*.13+noise(p*9.3)*.06;}
uniform vec3 solar,lunar;
vec3 moonDir(){return lunar;}
vec3 starDir(){return solar;}
`
function surface(geo,frag){
 const mesh=new Mesh(geo,new Shader({uniforms,side:2,vertexShader,fragmentShader:common+frag}))
 scene.add(mesh);return mesh
}
const dome=surface(new Sphere(300,36,22),`
uniform sampler2D relief;
uniform bool hasRelief;
void main(){
 vec3 d=normalize(world-cameraPosition);
 float h=max(0.,d.y),a=atan(d.x,-d.z);
 vec3 mist=mix(vec3(1.,.778,.575),vec3(.185,.276,.425),light);
 vec3 high=mix(vec3(.16,.404,.67),vec3(.024,.068,.186),light);
 vec3 c=mix(mist,high,1.-exp(-h*4.7));
 vec2 p=d.xz/max(h+.065,.04)*vec2(1.,3.);
 float cloud=smoothstep(.41,.72,fb(p*vec2(1.1,.71)+vec2(t*.002,0.))+.09*(noise(p*17.)-.5));
 c=mix(c,mix(vec3(1.,.971,.936),vec3(.22,.32,.49),light),cloud*(.49-light*.34));
 vec3 moon=moonDir(),sun=starDir();
 float sunset=sin(3.14159*light);
 float disc=length(d-sun);
 float sunsetGlow=exp(-5.*h)*sunset;
 c=mix(c,vec3(1.,.49,.26),.81*sunsetGlow);
 c+=vec3(1.,.59,.23)*(1.-smoothstep(.35,.64,light))*(.39*exp(-5.*disc)+.58*exp(-29.*disc));
 c=mix(c,vec3(1.,.994,.82),(1.-smoothstep(.015,.017,disc))*(1.-smoothstep(.35,.64,light)));
 float glow=length(d-moon);
 c+=light*(vec3(.23,.41,.76)*exp(-7.*glow)+vec3(.4,.36,.25)*exp(-32.*glow));
 vec2 star=vec2(a,h)*229.;
 c+=light*step(.993,hash(floor(star)))*(1.-smoothstep(.0,.24,length(fract(star)-.5)));
 c=mix(c,vec3(1.,.985,.886)-.1*fb(d.xy*170.),step(0.,cameraPosition.y)*smoothstep(.46,.77,light)*(1.-smoothstep(.022,.024,glow)));
 // The skyline stores optical depth, not a pre-lit photograph. Offset
 // by viewpoint so both banks and the floor reflection agree at water level.
 vec3 bearing=normalize(d+cameraPosition/530.);
 float pitch=max(bearing.y,0.);
 if(pitch<.29){
  float u=atan(bearing.x,-bearing.z)/6.2831853+.5;
  // atan wraps at the lake-facing door. A derivative spanning 1 to 0
  // otherwise samples the coarsest mip and draws a vertical stripe.
  vec2 bankUV=vec2(u,pitch/.29);
  vec2 dx=dFdx(bankUV),dy=dFdy(bankUV);
  dx.x-=floor(dx.x+.5);dy.x-=floor(dy.x+.5);
  float depth=hasRelief?textureGrad(relief,bankUV,dx,dy).r:
   (pitch<.068+.038*sin(12.*a)+.022*sin(28.*a)?.42:1.);
  float scattering=clamp(depth,0.,1.);
  float radiance=clamp(1.16-1.42*mix(disc,glow,light),0.,1.);
  vec3 fir=mix(vec3(.067,.181,.206),vec3(.014,.039,.084),light);
  vec3 valley=mix(vec3(.44,.62,.664),vec3(.066,.142,.27),light);
  vec3 distanceColor=mix(vec3(.868,.786,.705),vec3(.098,.165,.31),light);
  vec3 ridge=mix(fir,valley,smoothstep(.02,.65,scattering));
  ridge=mix(ridge,distanceColor,smoothstep(.36,1.12,scattering));
  ridge+=mix(vec3(.29,.103,.015),vec3(.065,.125,.245),light)*radiance*radiance*(.3+.7*scattering);
  float fogHeight=.017+.009*sin(18.*a+1.)+.004*sin(39.*a);
  float veil=(1.-smoothstep(.0,fogHeight,pitch))*(.19+.23*scattering);
  ridge=mix(ridge,mix(mist,vec3(.22,.348,.49),light),veil);
  c=mix(ridge,c,smoothstep(.76,.998,depth));
  c=mix(c,mix(vec3(.394,.521,.549),vec3(.065,.105,.17),light),1.-smoothstep(.0,.004+.18*fogHeight,pitch));
 }
 gl_FragColor=vec4(c,1.);
}`)
// More geometry close to the lens, with continuous ripples in world space.
uniforms.ring={value:new V(0,0,-1)}
const water=surface(new Plane(2,2,touch?52:64,touch?52:64),`
uniform sampler2D reflection;
uniform vec3 ring;
varying vec2 gradient;
void main(){
 vec2 uv=clip.xy/clip.w*.5+.5,p=world.xz;
 vec3 v=normalize(cameraPosition-world);
 float d=length(cameraPosition-world);
 float detail=1.-smoothstep(1.,16.,d);
 vec2 drift=vec2(t*.11,-t*.17);
 vec2 ripple=vec2(noise(p*vec2(8.,19.)+drift*3.),noise(p*vec2(3.5,9.)-drift*2.))-.5;
 float distanceFade=1.-smoothstep(14.,74.,d);
 vec2 swell=vec2(noise(p*vec2(.54,1.62)+drift),noise(p*vec2(.87,3.3)-drift))-.5;
 vec2 slope=gradient*distanceFade+ripple*(.038+.062*detail)*distanceFade+swell*.066;
 vec2 delta=p-ring.xy;
 float radius=length(delta),age=max(0.,ring.z);
 float crest=radius-1.42*age;
 float wake=0.;
 if(ring.z>=0.&&ring.z<1.8){
  wake=exp(-6.*abs(crest)-1.45*age);
  slope+=delta/max(.001,radius)*wake*.38*sin(38.*crest);
 }
 vec3 n=normalize(vec3(-slope.x,1.,-slope.y));
 float fresnel=.08+.92*pow(1.-clamp(dot(n,v),0.,1.),4.);
 vec3 ray=reflect(-v,n);
 vec2 off=slope*vec2(.11,.28)*(.5+detail);
 off*=.2+.8*smoothstep(9.5,11.,length(p));
 vec3 r=texture2D(reflection,clamp(vec2(uv.x,1.-uv.y)+off,.002,.998)).rgb;
 // Beyond the island, the mirror sees the underside of the terrain.
 // Fade those distant samples into mist. Preserve the near tree reflection.
 float farBank=smoothstep(-2.,8.,-dot(p,normalize(cameraPosition.xz+vec2(.0001))));
 vec3 horizon=mix(vec3(.126,.34,.373),vec3(.026,.066,.139),light);
 vec3 distant=mix(horizon,mix(vec3(.703,.714,.663),vec3(.091,.153,.228),light),smoothstep(19.,130.,d));
 r=mix(r,distant*(1.+swell.x*.14+swell.y*.15),farBank);
 vec3 deep=mix(vec3(.026,.212,.234),vec3(.021,.065,.132),light);
 vec3 col=mix(deep,r,.38+.56*fresnel);
 float shine=pow(max(dot(ray,moonDir()),0.),590.)*smoothstep(.02,.12,moonDir().y);
 float sunGlint=pow(max(dot(ray,starDir()),0.),570.)*smoothstep(.015,.09,starDir().y);
 col+=mix(vec3(1.,.67,.32)*sunGlint,vec3(.8,.89,1.)*shine,light);
 col=mix(col,distant*.96,smoothstep(36.,123.,d));
 col=mix(col,mix(vec3(.394,.521,.549),vec3(.065,.105,.17),light),smoothstep(81.,164.,d));
 // Grazing sky light catches the short wave faces beyond the west veranda.
 float west=smoothstep(.68,.97,v.x)*light*distanceFade;
 col+=west*vec3(.12,.19,.29)*(.11+.28*smoothstep(.0,.082,slope.x+.3*slope.y+.11*ripple.y+.036*swell.x));
 // Cool grazing reflections visible through the south doorway.
 col+=light*smoothstep(.72,.96,-v.z)*distanceFade*vec3(.13,.23,.36)*(.17+.44*smoothstep(.02,.11,slope.y+.21*ripple.x));
 col+=wake*vec3(.68,.83,.85)*(.35+ripple.x);
 float shallows=1.-smoothstep(9.2,11.3,length(p)+.2*ripple.y);
 col=mix(col,mix(vec3(.44,.55,.42),vec3(.09,.15,.19),light),shallows*.47);
 gl_FragColor=vec4(col,1.);
}`)
water.frustumCulled=false
water.material.vertexShader=`
uniform float t;
varying vec3 world; varying vec4 clip; varying vec2 gradient;
void wave(vec2 dir,float k,float amplitude,float speed){
 float phase=dot(world.xz,dir)*k+t*speed;
 world.y+=amplitude*sin(phase);
 gradient+=dir*(amplitude*k*cos(phase));
}
void main(){
 vec2 q=position.xy;
 world=vec3(cameraPosition.x,0.,cameraPosition.z);
 world.xz+=q*(3.8+q*q*(12.+q*q*158.));
 gradient=vec2(0.);
 wave(vec2(.31,.95),4.9,.013,1.91);
 wave(vec2(-.58,.81),7.6,.007,-2.29);
 wave(vec2(.86,.51),12.1,.003,3.73);
 wave(vec2(.07,.997),22.8,.0016,-4.31);
 clip=projectionMatrix*viewMatrix*vec4(world,1.);
 gl_Position=clip;
}`
// A single instanced draw per shared geometry and finish. Timbers carry
// independent start times, then settle into their measured rest transforms.
const batches=new Map(),unit=new Box(),cylinder=new Cone(1,1,1,9),rock=new Sphere(1,6,4)
const woodTexture=document.createElement('canvas');woodTexture.width=512;woodTexture.height=128
const pen=woodTexture.getContext('2d');pen.fillStyle='#edc294';pen.fillRect(0,0,512,128)
for(let i=0;i<620;i++){
 const y=rand()*128
 pen.strokeStyle=rand()<.4?'#fffbd524':'#5f341e2b';pen.lineWidth=rand()*1.8;pen.beginPath()
 pen.moveTo(0,y);pen.bezierCurveTo(120,y+6*Math.sin(y*.34),210,y-8*Math.sin(y*.22),512,y);pen.stroke()
}
// Vary annual rings along each board rather than repeating parallel stripes.
for(let i=0;i<280;i++){
 const y=rand()*128,x=rand()*500
 pen.strokeStyle=i%3?'#41261326':'#ffda9b55'
 pen.lineWidth=.3+rand()*.9;pen.beginPath();pen.moveTo(x,y)
 pen.bezierCurveTo(x-40,y+3,x-130,y-4,x-218,y+2);pen.stroke()
}
const grain=new Texture(woodTexture);grain.colorSpace='srgb';grain.needsUpdate=true
const mat=(color,map=null,roughness=finish.linen)=>new Standard({color,map,roughness})
const cedar=mat(0xc28659,grain,finish.cedar),trim=mat(0x794635,grain,finish.lacquer)
const tile=mat(0x33404a,null,finish.firedTile),cap=mat(0x515e65,null,finish.firedTile)
const paper=mat(0xffefd7,null,finish.paper),stone=mat(0x847e73,null,finish.granite)
const bark=mat(0x53352e,null,finish.bark),lamp=mat(0xffd591,null,finish.paper)
const paperTex=document.createElement('canvas');paperTex.width=paperTex.height=256
const wash=paperTex.getContext('2d');wash.fillStyle='#fffaed';wash.fillRect(0,0,256,256)
for(let i=0;i<3000;i++){
 wash.fillStyle=i%3?'#af967323':'#ffffff77'
 wash.fillRect(rand()*256,rand()*256,.5+rand()*4,.34+rand())
}
// Eave shade and rail contact darken the fibres, including transmitted light.
vignette(wash,132,147,178,[[0,'#42210500'],[.46,'#4221050a'],[.78,'#42210533'],[1,'#29141183']])
const lintel=wash.createLinearGradient(0,0,0,256)
for(const [at,c] of [[0,'#36150cc0'],[.35,'#632a1100'],[.81,'#632a1100'],[1,'#4c1c1477']])lintel.addColorStop(at,c)
wash.fillStyle=lintel;wash.fillRect(0,0,256,256)
paper.map=new Texture(paperTex);paper.map.colorSpace='srgb';paper.map.needsUpdate=true
paper.emissiveMap=paper.map
const dummy=new Node()
function put(g,m,p,size,rot=[0,0,0],at=-1,tint=1){
 if(!batches.has(m))batches.set(m,new Map())
 const sets=batches.get(m)
 if(!sets.has(g))sets.set(g,[])
 dummy.position.set(...p);dummy.scale.set(...size)
 if(rot.isQuaternion)dummy.quaternion.copy(rot);else dummy.rotation.set(...rot)
 dummy.updateMatrix()
 sets.get(g).push({matrix:dummy.matrix.clone(),at,tint})
}
function beam(a,b,w,m,at=-1,depth=w,g=unit){
 const u=new V(...a),v=new V(...b),dir=v.clone().sub(u)
 const q=dummy.quaternion.clone().setFromUnitVectors(new V(1,0,0),dir.clone().normalize())
 put(g,m,u.lerp(v,.5).toArray(),[dir.length(),w,depth],q,at,.86+rand()*.23)
}
// Keep the building, tree root and lantern foundations level. The same
// field places each stone, grass clump and fallen petal on the irregular bank.
const height=(x,z)=>{
 const r=Math.hypot(x,z),edge=ease((r-5.2)/3.3)
 const bank=r+edge*(.57*Math.sin(.82*x-.29*z)+.27*Math.cos(1.74*z+.6*x))
 const shoulder=ease((r-3.5)/2.5)*ease((9.5-r)/2)
 const path=z>2?ease((Math.abs(x-1.35-.47*Math.sin(z*1.18))-.42)/.92):1
 const rolls=.20*Math.sin(.94*x+.39*z)+.115*Math.cos(1.67*z-.65*x)+.06*Math.sin(3.2*x+2.6*z)
 return 1.58-1.84*ease((bank-5)/5.38)+shoulder*path*rolls+
  .26*ease(1-Math.hypot(x+2,z-3.7)/2.4)-.065*(1-path)*ease((z-3)/1.5)
}
function geometry(xyz,idx,colors){
 const g=new Geometry();g.setAttribute('position',new Attribute(new Float32Array(xyz),3))
 if(idx)g.setIndex(idx)
 if(colors)g.setAttribute('color',new Attribute(new Float32Array(colors),3))
 g.computeVertexNormals();return g
}
// One continuous ballistic leap. Local +X faces the nose.
// Meshy Kohaku. Bind space is one body length, nose along +X.
// Six linked spine joints and two independently weighted pectoral fins.
const koi=new Group(),bones=[],skin=[],bind=[]
scene.add(koi);koi.scale.setScalar(.86);koi.visible=false
const pivots=[.32,.14,-.02,-.16,-.29,-.39]
function joint(parent,x,y,z){
 const bone=new Node()
 parent.add(bone);bone.position.set(x,y,z);bones.push(bone)
}
const rootBone=new Node()
pivots.forEach((x,i)=>joint(i?bones[i-1]:rootBone,i?x-pivots[i-1]:x,0,0))
for(const sign of [-1,1])joint(bones[1],.09,-.075,sign*.064)
rootBone.updateMatrixWorld(true)
for(const b of bones){bind.push(b.matrixWorld.clone().invert());skin.push(b.matrixWorld.clone().identity())}
// USGS Silver carp, 26.39–26.79s at 29.97 fps. Hand-keyed silhouette
// curvature retimed to the crossing. Signed depth is inferred from the turn.
const bends=[0,-.23,-.38,.04,.39,.84,1,.52,-.32,.25,.78,1,.82,.14,-.53,-.26,.18,0]
function bend(t){
 const u=clamp(t)*(bends.length-1),i=Math.floor(u)
 return bends[i]+((bends[i+1]??0)-bends[i])*(u-i)
}
function swim(t){
 for(let i=0;i<6;i++){
  const v=bend(t+.028*(4-i))
  bones[i].rotation.set(0,v*[-.078,.055,.16,.32,.45,.38][i],v*.025)
 }
 const tuck=.22*bend(t+.04)-.17*ease((t-.23)/.36)
 bones[6].rotation.x=tuck;bones[7].rotation.x=-tuck
 rootBone.updateMatrixWorld(true)
 for(let i=0;i<8;i++)skin[i].multiplyMatrices(bones[i].matrixWorld,bind[i])
}
let scales
async function loadKoi(){
 const reply=await fetch('./kohaku.bin')
 if(!reply.ok)throw Error('Missing koi')
 const data=await reply.arrayBuffer(),[n,count]=new Uint32Array(data,0,2)
 const geo=new Geometry(),p=new Int16Array(data,8,n*3)
 geo.setAttribute('position',new Attribute(p,3,true))
 geo.setAttribute('normal',new Attribute(new Int16Array(data,8+n*6,n*3),3,true))
 geo.setAttribute('uv',new Attribute(new Uint16Array(data,8+n*12,n*2),2,true))
 geo.setIndex(new Attribute(new Uint16Array(data,8+n*16,count),1))
 const weights=new Float32Array(n*3)
 for(let i=0;i<n;i++){
  const x=p[i*3]/32767,y=p[i*3+1]/32767,z=p[i*3+2]/32767
  let a=0
  while(a<4&&x<pivots[a+1])a++
  const fin=x>.13&&x<.29&&y<-.073?ease((Math.abs(z)-.064)/.046):0
  weights.set(fin?[1,z<0?6:7,fin]:[a,a+1,clamp((pivots[a]-x)/(pivots[a]-pivots[a+1]))],i*3)
 }
 geo.setAttribute('joints',new Attribute(weights,3))
 const url=URL.createObjectURL(new Blob([data.slice(8+n*16+count*2)],{type:'image/webp'}))
 const image=new Image();image.src=url
 try{await image.decode()}finally{URL.revokeObjectURL(url)}
 const map=new Texture(image);map.flipY=false;map.colorSpace='srgb';map.needsUpdate=true
 scales=new Standard({map,emissiveMap:map,roughness:.34,side:2})
 scales.onBeforeCompile=s=>{
  s.uniforms.pose={value:skin}
  s.vertexShader='attribute vec3 joints; uniform mat4 pose[8];\n'+s.vertexShader
   .replace('#include <beginnormal_vertex>','mat4 deform=pose[int(joints.x)]*(1.-joints.z)+pose[int(joints.y)]*joints.z; vec3 objectNormal=mat3(deform)*normal;')
   .replace('#include <begin_vertex>','vec3 transformed=(deform*vec4(position,1.)).xyz;')
 }
 const fish=new Mesh(geo,scales);fish.frustumCulled=false;koi.add(fish)
 // Compile while far from takeoff, never stall the flight for an optional asset.
 await renderer.compileAsync?.(koi,camera,scene)
}

const spray=new Instances(new Sphere(1,5,4),new Basic({color:0xc8ebee,transparent:true,opacity:.52,depthWrite:false}),34)
spray.frustumCulled=false;scene.add(spray)
const apex=1.73,span=.45
function skim(s,out){
 const brake=clamp((s-2.77)/.93)
 const u=(Math.min(2.77,s)+.93*brake*(1-.5*brake))/3.235
 return out.set(-3.4+3.8*u+.42*Math.sin(u*tau),.145+.025*Math.sin(s*4)*(1-ease((s-4.9)/.65)),42.6-30.1*u)
}
const crossing=skim(apex,new V())
function leap(s){
 const d=s-apex
 return new V(crossing.x+2.32*d,4.905*(span*span-d*d),crossing.z+1.1*d)
}
function jump(s,f){
 const d=s-apex
 koi.visible=!!scales&&Math.abs(d)<span+.095
 if(koi.visible){
  koi.position.copy(leap(s))
  koi.rotation.set(.21*Math.sin(11*d),-Math.atan2(1.1,2.32),Math.atan2(-9.81*d,2.57),'YZX')
  swim((d+span)/(2*span))
  scales?.emissive.set(0xe7efff).multiplyScalar(.025+.28*f)
 }
 spray.material.opacity=.52-.3*f
 const contact=apex+(d>span-.04?span:-span),elapsed=s-contact
 const point=leap(contact)
 uniforms.ring.value.set(point.x,point.z,scales?elapsed:-1)
 spray.visible=!!scales&&elapsed>=0&&elapsed<.72
 if(!spray.visible)return
 for(let i=0;i<spray.count;i++){
  const a=i*2.4,v=.47+1.32*(i%7)/7,h=1.25+2.05*(i%9)/9
  dummy.position.set(point.x+elapsed*(.43+Math.cos(a)*v),elapsed*(h-4.905*elapsed),point.z+elapsed*Math.sin(a)*v)
  const r=dummy.position.y>0?.003+.004*(i%3):0
  dummy.rotation.set(0,0,.38*Math.sin(a));dummy.scale.set(r,r*1.9,r);dummy.updateMatrix()
  spray.setMatrixAt(i,dummy.matrix)
 }
 spray.instanceMatrix.needsUpdate=true
}

const host=window.frameElement,fromShelf=!!host?.enterIsland,arrival=fromShelf||new URLSearchParams(location.search).has("flight")
// The miniature and flight use the same gate, including the swept lintel.
function makeTorii(){
 // A small shoreline shrine marks the destination before the house assembles.
 const vermilion=new Standard({color:0xdd3210,roughness:.48})
 const charcoal=new Standard({color:0x242123,roughness:.68})
 const bronze=new Standard({color:0xc79546,metalness:.36})
 const gate=new Group();gate.position.set(.35,.52,0);gate.rotation.y=-.21
 function piece(g,m,x,y,z){
  const obj=new Mesh(g,m);gate.add(obj);obj.position.set(x,y,z);return obj
 }
 for(const side of [-1,1]){
  const pillar=(y,a,b,h,m)=>{
   const obj=piece(new Cone(a,b,h,28),m,side*(3.52-y*.058),y,0)
   obj.rotation.z=side*.058
  }
  pillar(4,.39,.53,8.5,vermilion)
  pillar(.51,.58,.68,1.5,charcoal)
  pillar(1.3,.555,.555,.12,bronze)
  pillar(8,.63,.44,.47,charcoal)
 }
 piece(new Box(10.2,.64,.59),vermilion,0,6.14,0)
 piece(new Box(.83,1.83,.47),vermilion,0,7.23,0)
 piece(new Box(1.13,1.68,.22),bronze,0,7.36,.41)
 piece(new Box(.94,1.49,.23),charcoal,0,7.36,.44)
 for(const [w,h,y,d,m] of [[12.2,.72,8.46,1.18,vermilion],[13.2,.53,9.05,1.5,charcoal]]){
  const beam=new Box(w,h,d,56),p=beam.attributes.position
  for(let i=0;i<p.count;i++)p.setY(i,p.getY(i)+.88*(2*p.getX(i)/w)**4)
  beam.computeVertexNormals();piece(beam,m,0,y,0)
 }
 return {gate,vermilion}
}
function gateProgress(seconds){
 return Math.max(0,Math.min(1,(seconds-.62)/1.44))
}
// Reverse the house joints. Unseat the crown first, pull the crossbar,
// retract the posts from their tops, then sink the bronze and stone shoes.
function gateJoint(i){
 if(i<8){
  const stagger=i>=4?.075:0
  return [[.57,.70,0,1],[1.04,.325,-.76,0],[.96,.29,.45,0],[.45,.42,1.1,0]]
   .map(([at,length,rise,post])=>[at+stagger,length,rise,post])[i%4]
 }
 return [[.34,.49,.95,0],[.26,.39,1.36,0],[.18,.43,1.6,0],[.18,.43,1.6,0],
  [.115,.55,2.1,0],[0,.58,2.65,0]][i-8]
}
function arrivalTorii(){
 const {gate,vermilion}=makeTorii()
 const xyz=[],colors=[],red=[],indices=[],joints=[],pivots=[]
 gate.updateMatrixWorld(true)
 const point=new V()
 for(const [id,piece] of gate.children.entries()){
  const g=piece.geometry,offset=xyz.length/3,joint=gateJoint(id)
  const pivot=piece.getWorldPosition(new V())
  if(joint[3])pivot.set(0,-4.25,0).applyMatrix4(piece.matrixWorld)
  for(let i=0;i<g.attributes.position.count;i++){
   point.fromBufferAttribute(g.attributes.position,i).applyMatrix4(piece.matrixWorld)
   xyz.push(point.x,point.y,point.z)
   piece.material.color.toArray(colors,colors.length)
   red.push(piece.material===vermilion?1:0)
   joints.push(...joint);pivots.push(pivot.x,pivot.y,pivot.z)
  }
  for(const i of g.index.array)indices.push(offset+i)
  g.dispose();piece.material.dispose()
 }
 const geo=geometry(xyz,indices,colors)
 geo.setAttribute('lacquer',new Attribute(new Float32Array(red),1))
 geo.setAttribute('joint',new Attribute(new Float32Array(joints),4))
 geo.setAttribute('pivot',new Attribute(new Float32Array(pivots),3))
 const phase={value:0},glow={value:new Color()}
 const mat=new Standard({vertexColors:true,roughness:.5})
 mat.onBeforeCompile=shader=>{
  shader.uniforms.gatePhase=phase;shader.uniforms.gateGlow=glow
  shader.vertexShader='attribute float lacquer;attribute vec4 joint;attribute vec3 pivot;uniform float gatePhase;varying float paint;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   paint=lacquer;
   float t=clamp((1.44*gatePhase-joint.x)/joint.y,0.,1.);
   vec3 part=position-pivot;
   if(joint.w>.5){
    float h=1.-smoothstep(0.,1.,t);
    part.xz-=vec2(sign(pivot.x)*-.058,.0)*part.y*(1.-h);
    part.y*=h;
    part.xz*=1.-smoothstep(.85,1.,t);
   }else{
    part.y*=1.-smoothstep(.48,1.,t);
    part.xz*=1.-smoothstep(.64,1.,t);
    part.y+=joint.z*t*t;
   }
   transformed=pivot+part;
  `)
  shader.fragmentShader='uniform vec3 gateGlow;varying float paint;\n'+shader.fragmentShader.replace('#include <emissivemap_fragment>',`
   #include <emissivemap_fragment>
   totalEmissiveRadiance+=gateGlow*paint;
  `)
 }
 const mesh=new Mesh(geo,mat)
 scene.add(mesh)
 return (seconds,f)=>{
  phase.value=gateProgress(seconds)
  glow.value.set(0xc32905).multiplyScalar(.22+.39*f)
  if(phase.value<1)return true
  scene.remove(mesh);geo.dispose();mat.dispose()
  return false
 }
}
let revealGate=arrival&&!quiet.matches&&!buffered?arrivalTorii():null
if(arrival&&!quiet.matches&&!buffered)loadKoi().catch(e=>console.warn(e))
const [ridge,stepping]=await Promise.race([landscape,new Promise(resolve=>setTimeout(()=>resolve([]),3800))])
const finishes=Promise.all([optional('lantern'),optional('roof')])
if(ridge){
 ridge.colorSpace='';ridge.wrapT=1001
}
uniforms.relief={value:ridge||null}
uniforms.hasRelief={value:!!ridge}
const [meadow,linen]=await finishesOnSite
// Leave a paint opportunity between terrain, grass, joinery and canopy
// while the compositor advances the approach on constrained phones.
const breathe=()=>new Promise(resolve=>setTimeout(resolve,0))
const beds=[[-4.8,1.75,1.26],[-3.4,2.1,.78],[-2.25,3.8,.72],[-1.42,4.78,.5],
 [-.22,5.84,.41],[-.64,6.52,.62],[3.86,5.42,.84],[4.62,4.19,.67],[5.49,3.54,1.02],
 [6.16,1.18,.7],[2.99,7.23,.56],[-6.85,3.48,.68],[-6.88,-2.62,.65],[-5.58,5.95,.58],
 [-3.84,8.5,.87],[3.96,8.46,.73],[.55,9.2,.36],[7.54,-1.47,.85],[-3.22,-4.58,.82]]
// A closed polar grid replaces the scanned disc and its separate fallback.
const land=[],color=[],idx=[],uv=[]
const segments=84,rings=29
for(let j=0;j<=rings;j++)for(let i=0;i<segments;i++){
 const a=tau*i/segments,r=j<8?j*.54:4.32+(11.38-4.32)*(j-8)/(rings-8)
 const x=r*Math.cos(a),z=r*Math.sin(a),y=height(x,z)
 land.push(x,y,z)
 uv.push((x+.16*z)/3.4,(z-.16*x)/3.4)
 const k=land.length/3-1,next=i+1===segments?k-segments+1:k+1
 if(j)idx.push(k-segments,next,k)
 if(j>1)idx.push(k-segments,next-segments,next)
 const path=Math.abs(x-1.35-.47*Math.sin(z*1.18)),edge=ease((.75-y)/.72)
 const deckShadow=contact(Math.max(Math.abs(x-1.28)-3.36,Math.abs(z+.43)-2.84),1.2,.72)
 const treeShadow=contact(Math.hypot(x+6.21,z+1.15),3.7,.58)
 let occlusion=deckShadow*treeShadow
 for(const [u,v,size] of beds){
  const sq=((u-x)**2+(v-z)**2)/(size*size)
  if(sq<2.25)occlusion*=contact(Math.sqrt(sq),1.5,.76)
 }
 const shade=occlusion*(1-.5*edge)*(.88+.17*Math.cos(x*1.21)*Math.sin(z*1.43)+.13*Math.sin(z*.63-x*.75))
 const moss=.5+.5*Math.cos(x*1.81+Math.sin(z*1.9)+.53*z)*Math.sin(z*.92-x)
 const trail=z>3?1-ease((path-.33)/.49):0
 color.push(shade*(.46+.33*moss+.28*trail),shade*(.73+.24*moss-.24*edge-.35*trail),shade*(.87+.28*(1-moss)-.22*trail))
}
const terrain=geometry(land,idx,color)
terrain.setAttribute('uv',new Attribute(new Float32Array(uv),2))
const hill=new Mesh(terrain,new Standard({vertexColors:true,roughness:.93,map:meadow,color:meadow?0xffffff:0x9ca873}))
hill.receiveShadow=true;scene.add(hill)
// Preserve the construction sequence independently of the terrain tessellation.
for(let i=0;i<35*105;i++)rand()
// Use the original random stream for the house and koi. Independent
// seeded scatter keeps garden edits from moving any other part of the world.
let gardenSeed=5742
const sample=()=>((gardenSeed=Math.imul(1664525,gardenSeed)+1013904223>>>0)/4294967296)
// Fracture the silhouettes and vary the tint from the damp foot to the crown.
const outcrop=rock.clone(),surfacePoints=outcrop.attributes.position
const mineral=[]
for(let i=0;i<surfacePoints.count;i++){
 const x=surfacePoints.getX(i),y=surfacePoints.getY(i),z=surfacePoints.getZ(i)
 const r=.94+.21*Math.sin(x*13+y*4+z*9)+.08*Math.sin(z*12-x*6)
 surfacePoints.setXYZ(i,x*r+.14*y,Math.min(.65-.22*x+.13*z,y*r),z*r)
 const tone=(.55+.47*y+.15*Math.sin(z*5+x*13))*(1+.11*Math.cos(y*7-z))
 mineral.push(tone*.84,tone*1.14,tone*1.36)
}
outcrop.setAttribute('color',new Attribute(new Float32Array(mineral),3));outcrop.computeVertexNormals()
const fieldStone=stone.clone()
fieldStone.vertexColors=true
if(meadow){
 fieldStone.map=meadow
 fieldStone.color.setRGB(1.60,1.28,1.89)
}
for(let i=0;i<155;i++){
 let a=rand()*tau,r=8.99+rand()*1.04,x=Math.cos(a)*r,z=Math.sin(a)*r,s=.038+rand()**3*.31
 const slope=rand()*.3,turn=.19*jitter(),tint=.55+.58*rand()
 if(i<59)put(outcrop,fieldStone,[x,height(x,z),z],[s*1.65,s*.74,s],[slope,a,turn],-1,tint)
}
for(const [x,z,r] of beds){
 for(let k=0;k<3;k++){
  const a=sample()*tau,s=r*(k?.19+.18*sample():.52)
  const u=x+Math.sin(a)*r*(k?.6:.18),v=z+Math.cos(a)*r*(k?.6:.18)
  put(outcrop,fieldStone,[u,height(u,v)+s*.06,v],[s*1.22,s*(.38+.66*sample()),s*.78],
   [sample()*.52,a,sample()*.47-.22],-1,.41+sample()*.55)
 }

}
for(let i=0;i<12;i++){
 let z=3.45+i*.51,x=1.35+Math.sin(z*1.18)*.47
 if(stepping)put(stepping.geometry,stepping.material,[x,height(x,z)+.113,z],[.82+.23*rand(),.83,.97],[-pi/2,0,jitter()*.41],-1,2.93)
 else put(rock,stone,[x,height(x,z)+.04,z],[.43+rand()*.2,.125,.36],[.14,jitter()*.18,0],-1,1.52)
}
if(stepping)stepping.material.color.setRGB(1.65,1.82,2.54)
if(stepping)stepping.material.roughness=finish.granite
if(buffered)await breathe()
const blades=[],tips=[],flowersAt=[],flowerColor=[]
for(let i=0;i<9400;i++){
 if(buffered&&i>0&&i%1880===0)await breathe()
 let a=rand()*tau,r=Math.sqrt(rand())*9.12,x=r*Math.cos(a),z=r*Math.sin(a)
 if(z>2.8&&Math.abs(x-1.35-Math.sin(z*1.18)*.47)<.56)continue
 const s=.045+.115*rand()
 const tone=.68+.23*Math.cos(x*2+z)*Math.sin(z*1.6)+.14*Math.sin(i)
 if(r>9.03||tone<.64||i%2===1)continue
 if(Math.abs(x-1.28)<3.22&&z> -3&&z<2.4)continue
 const y=height(x,z),lean=.04*Math.sin(i*5)+.015
 blades.push(x-.019,y-.025,z,x+.016,y-.025,z,x+lean,y+s*tone*.67,z+.025)
 tips.push(.055,.086,.026,.076,.108,.028,.23*tone,.29*tone,.063*tone)
}
// Curving clumps of sedge and low azaleas share one unlit vertex buffer
// with the grass. Shade the tips here, outside the mobile render loop.
function tuft(x,z,r,flowers){
 const y=height(x,z)-.045,leafHue=sample(),sunlight=.69+.39*sample()
 if(y<.11)return
 const count=flowers?34:10
 for(let k=0;k<count;k++){
  const a=k*2.39996+sample()*.28,spread=Math.sqrt(sample()),dx=Math.cos(a),dz=Math.sin(a)
  const reach=spread*r,top=r*(flowers?.77:.99)*(1.07-.66*spread*spread)*(.83+.35*sample())
  const w=r*(flowers?.19:.075),u=x+dx*reach,v=z+dz*reach
  const p=x+dx*reach*.33,q=z+dz*reach*.33
  blades.push(p+w*dz,y,q-w*dx,p-w*dz,y,q+w*dx,u,y+top,v)
  const l=sunlight*(.48+.65*sample())
  tips.push(.009,.031,.023,.025,.054,.018,(.09+.17*leafHue)*l,.29*l,(.066+.038*leafHue)*l)
  if(flowers&&k%3===0){
   const b=.042+.035*sample()
   for(let j=0;j<4;j++){
    flowersAt.push(u+Math.cos(j*2.4+a)*b,y+top+.027*Math.sin(j*2.4+a),v+b*Math.sin(j*2.4+a))
    flowerColor.push(.70+.18*Math.sin(k),leafHue<.23?.59:.122+.058*j,leafHue<.23?.53:.21+.063*j)
   }
  }
 }
}
for(const [x,z,r] of beds){
 for(let k=0;k<9;k++){
  const a=k*2.4,d=r*(.45+.53*sample())
  tuft(x+d*Math.cos(a),z+d*Math.sin(a),(.24+.27*sample())*r,k<3)
 }
}
for(let j=0;j<68;j++){
 const z=3.42+sample()*5.28,x=1.35+.47*Math.sin(z*1.18)+(j%2?1:-1)*(.51+sample()*.28)
 tuft(x,z,.12+.17*sample(),false)
}
const turf=new Mesh(geometry(blades,null,tips),new Basic({vertexColors:true,side:2}));turf.receiveShadow=true;scene.add(turf)
if(buffered)await breathe()
// Three 1.8 m bays across, two deep. The veranda runs behind the eaves.
const cx=1.28,z0=-.62,deck=2.18
let order=0
for(let i=0;i<4;i++)for(let j=0;j<3;j++){
 const x=cx-2.7+i*1.8,z=z0-1.8+j*1.8
 put(rock,stone,[x,1.68,z],[.31,.24,.31],[0,rand(),0],order++*.03)
 if(j===1&&(i===1||i===2))beam([x,4.64,z0-1.8],[x,4.64,z0+1.8],.18,trim,1.83)
 else beam([x,1.87,z],[x,4.81,z],.15,trim,.88+order*.075)
}
for(let j=0;j<3;j++){
 const z=z0-1.8+1.8*j
 beam([cx-3.32,1.98,z],[cx+3.32,1.98,z],.20,trim,.36+j*.07)
}
for(let i=0;i<4;i++){
 const x=cx-2.7+1.8*i
 beam([x,1.98,z0-2.5],[x,1.98,z0+3.06],.18,trim,.53+i*.04)
}
for(const z of [z0-2.45,z0+3.02])beam([cx-3.32,1.98,z],[cx+3.32,1.98,z],.18,trim,.68)
for(let j=0;j<30;j++)put(unit,cedar,[cx,deck-.055,z0-2.47+j*.19],[6.76,.11,.185],[0,0,0],.75+j*.026,.8+.26*rand())
for(let i=0;i<3;i++)put(unit,cedar,[1.32,1.66+.16*i,3.01-i*.31],[2,.16,.34],[0,0,0],1.28+i*.1)
function screen(x,z,yaw,index){
 const s=1.92+index*.081
 const local=(u,y,v,w,h,d,m,t)=>put(unit,m,[x+Math.cos(yaw)*u+Math.sin(yaw)*v,y,z-Math.sin(yaw)*u+Math.cos(yaw)*v],[w,h,d],[0,yaw,0],s+t)
 local(0,3.35,0,1.77,2.32,.045,paper,0)
 // Through rails show the same joinery on both sides of the washi.
 for(let j=0;j<=8;j++)local((j-4)*.218,3.35,0,j%4?.026:.05,2.33,.103,trim,.18)
 for(let j=0;j<=9;j++)local(0,2.22+j*.252,0,1.76,j%9?.026:.07,.11,trim,.21)
 local(0,2.33,0,1.76,.24,.142,cedar,.26)
 local(0,4.63,.02,1.8,.26,.09,cedar,.28)
}
for(let i=0;i<3;i++){
 screen(cx-1.8+i*1.8,z0-1.8,pi,i)
 if(i!==1)screen(cx-1.8+i*1.8,z0+1.8,0,i+6)
}
for(const side of [-1,1])for(let i=0;i<2;i++)if(side>0)screen(cx+side*2.7,z0-.9+i*1.8,side*pi/2,i+4+side)
for(const side of [-1,1]){
 beam([cx-3.65,4.77,z0+side*1.8],[cx+3.65,4.77,z0+side*1.8],.21,trim,1.76)
 beam([cx+side*2.7,4.77,z0-2.7],[cx+side*2.7,4.77,z0+2.7],.19,trim,1.86)
 for(let j=0;j<24;j++)beam([cx-3.5+j*.304,4.96,z0+side*1.7],[cx-3.5+j*.304,4.74,z0+side*3.12],.084,cedar,2.72+j*.015)
}
// Two open west bays, with the structural centre post retained.
for(const y of [2.31,4.58])put(unit,trim,[cx-2.7,y,z0],[.19,.13,3.65],[0,0,0],2.21)
for(const y of [2.19,4.56])put(unit,trim,[cx,y,1.30],[3.6,.06,.156],[0,0,0],2.42)
// Independent shoji leaves run in front of the fixed panels.
// Close the transom above the screens and seat the rafters on a deeper fascia.
put(unit,trim,[cx,4.83,z0],[6.68,.22,4.86],[0,0,0],2.65,.62)
for(const side of [-1,1]){
 put(unit,cedar,[cx,4.69,z0+side*2.02],[6.02,.054,.15],[0,0,0],2.79,1.14)
 for(let i=0;i<4;i++){
  const x=cx+1.8*i-2.7
  put(unit,trim,[x,4.56,z0+side*1.95],[.34,.105,.52],[0,0,0],2.54,.80)
  put(unit,cedar,[x,4.615,z0+side*2.11],[.43,.052,.25],[0,0,0],2.59,1.18)
 }
}
const leaves=[-1,1].map(sign=>{
 const leaf=new Group();scene.add(leaf)
 const sheet=new Mesh(new Box(.886,2.31,.028),paper)
 leaf.add(sheet)
 const bars=new Instances(unit,trim,18)
 let slot=0
 function bar(x,y,w,h){
  dummy.position.set(x,y,.023);dummy.rotation.set(0,0,0);dummy.scale.set(w,h,.047)
  dummy.updateMatrix();bars.setMatrixAt(slot++,dummy.matrix)
 }
 for(let i=-2;i<=2;i++)bar(i*.214,0,Math.abs(i)===2?.042:.022,2.32)
 for(let i=-5;i<=5;i++)bar(0,i*.224,.883,Math.abs(i)===5?.064:.022)
 bar(0,-.94,.88,.22);bar(-sign*.36,-.12,.043,.21)
 leaf.add(bars)
 leaf.position.set(cx+sign*.44,3.38,1.307)
 return leaf
})
function slideScreens(){
 const built=ease((age-2.59)/.46)
 const open=frames.length===8?ease(automatic?(flight-.754)/.147:(flight-.5)/.232):0
 for(const [i,door] of leaves.entries()){
  door.visible=built>0
  door.scale.y=built;door.position.y=2.22+1.16*built
  door.position.x=cx+(i*2-1)*(.44+.924*open)
 }
}
// Hipped roof with curved eave courses and raised corners.
for(let j=0;j<20;j++){
 const f=j/20,w=3.98-f*3.12,d=3.12*(1-f),y=4.83+f*1.23+f*f*.76
 const at=3.08+f*1.18
 put(unit,tile,[cx,y,z0],[w*2,.155,d*2],[0,0,0],at)
 for(const side of [-1,1])for(const axis of [0,1]){
  const pt=k=>[cx+(axis?side*w:w*k),y+.17*k**8*(1-f),z0+(axis?d*k:side*d)]
  for(let n=-4;n<4;n++)beam(pt(n/4),pt((n+1)/4),.117,j%3?tile:cap,at+.05,.185)
 }
}
for(const side of [-1,1])for(const front of [-1,1]){
 const corner=f=>[cx+side*(3.98-3.12*f),5+1.06*f+.76*f*f,z0+front*3.12*(1-f)]
 for(let i=0;i<10;i++)beam(corner(i/10),corner((i+1)/10),.145,cap,3.12+i*.118)
}
beam([cx-1.35,6.82,z0],[cx+1.35,6.82,z0],.25,cap,4.34)
put(unit,trim,[cx,2.37,0],[1.48,.36,.83],[0,0,0],2.96)
put(rock,lamp,[cx+2.34,4.38,.7],[.20,.31,.20],[0,0,0],3.08)

const lamps=[]
for(const [x,z] of [[-.68,4.08],[3.12,3.8],[-6.72,2.45]]){
 const shade=lamp.clone()
 const pool=lamps.length<2?new Lamp(0xffad5e,0,2.9):null
 if(pool){pool.position.set(x,height(x,z)+1.12,z+.15);scene.add(pool)}
 lamps.push({shade,pool,x,z})
 const start=.22+lamps.length*.31
 const y=height(x,z)
 for(const [h,r,s,m] of [[.06,.36,.18,stone],[.46,.125,.78,stone],[.88,.32,.13,stone],[1.12,.195,.39,shade],[1.4,.42,.18,stone],[1.56,.18,.16,stone],[1.72,.084,.15,stone]])put(cylinder,m,[x,y+h,z],[r,s,r],[0,0,0],start+h*.22)
}
// A missing scan cannot delay the water. Use the local branching
// generator if the scan is still pending once the terrain is ready.
const [sakura,anchors]=await (arrival?Promise.race([woodAssets,new Promise(r=>setTimeout(()=>r([]),90))]):woodAssets)
const wood=sakura&&anchors?.byteLength?sakura:null
const root=wood?new V(-6.21,1.41,-1.15):new V(-5.05,1.36,-.34)
// Build a twisting trunk, bifurcating limbs and terminal sprays.
const budRoots=[],buds=[],petals=[],petalColors=[],limb=new Cone(.75,1,1,8)
function branch(start,end,r,secondary=false){
 const v=end.clone().sub(start)
 put(limb,bark,start.clone().lerp(end,.5).toArray(),[r,v.length()+.045,r],dummy.quaternion.clone().setFromUnitVectors(new V(0,1,0),v.normalize()),-1,.64+rand()*.45)
 batches.get(bark).get(limb).at(-1).secondary=secondary
}
// Wind-trained sakura. Primary boughs sweep toward open water. Only the
// root anchors to the hill, so no canopy edge has to be clipped.
if(wood){
 sakura.scale.set(7.68,12.4,7.98);sakura.material.color.setRGB(2.3,2.1,2.1);sakura.rotation.y=pi;sakura.position.set(-7.51,5.30,-1.07)
 scene.add(sakura);sakura.updateMatrix()
 const xyz=new Int16Array(anchors)
 // Bud coordinates describe the canopy envelope. Root every shoot on
 // the retained mesh, even where simplification removed its old joint.
 const positions=sakura.geometry.attributes.position
 const joints=Array.from(new Set(sakura.geometry.index.array),i=>new V().fromBufferAttribute(positions,i).applyMatrix4(sakura.matrix))
 function joint(v){
  let closest,distance=Infinity
  for(const point of joints){
   const d=point.distanceToSquared(v)
   if(d<distance){distance=d;closest=point}
  }
  return closest
 }
 const tips=[]
 // Use the terminal wood as an anchor for arching, uneven flowering twigs.
 for(let i=0;i<xyz.length;i+=3)tips.push(new V(xyz[i]/32767,xyz[i+1]/32767,xyz[i+2]/32767).applyMatrix4(sakura.matrix))
 const pale=new Color(0xfff8f5),deep=new Color(0xaa3858)
 let socket
 function spray(v,x,y,z,d){
  budRoots.push(socket)
  petals.push(v.x+x,v.y+y,v.z+z)
  const light=.54+.22*Math.sin(v.x*2+v.z)+.1*Math.sin(v.z*4.5+v.y)+.11*(v.y-5.4)+y*.33+jitter()*.13
  petalColors.push(...deep.clone().lerp(pale,clamp(light+d)).toArray())
 }
 for(let i=0;i<xyz.length;i+=3){
  const v=tips[i/3]
  socket=joint(v)
  if(i%15===0)buds.push(v)
  const a=Math.atan2(v.z+1,v.x+7.4)+jitter()*.94
  const reach=.12+.36*rand()
  const x=reach*Math.cos(a),z=reach*Math.sin(a)
  const dy=.13+jitter()*.36
  spray(v,jitter()*.22,jitter()*.19,jitter()*.23,-.06)
  if(i%6===0){
   const tip=v.clone().add(new V(x,dy,z))
   branch(socket,tip,.014)
   spray(v,.53*x,dy*.62,.53*z,.04)
   spray(tip,jitter()*.22,jitter()*.14,jitter()*.19,.08)
   if(i%12===0){
    const down=tip.clone().add(new V(x*.55,-.17-.38*rand(),z*.55))
    branch(tip,down,.008,true)
    spray(down,0,0,0,-.04)
   }
  }
 }
}else{
const trunk=[[-5.05,1.36,-.34],[-5.19,2.03,-.29],[-5.87,2.76,-.24],[-6.65,3.26,-.4],[-7.21,4.05,-.61],[-7.8,4.66,-.77],[-8.25,5.37,-.54]].map(p=>new V(...p))
if(buffered)await breathe()
for(let i=1;i<trunk.length;i++)branch(trunk[i-1],trunk[i],.51-i*.057)
for(let i=0;i<8;i++){
 const x=-5.05+1.22*Math.cos(i*.785),z=-.34+.83*Math.sin(i*.785)
 branch(trunk[1].clone().setY(1.87),new V(x,height(x,z)-.08,z),.15)
}
function sprig(p,a,rise,len,r,depth){
 const q=p.clone().add(new V(Math.cos(a)*len,rise,Math.sin(a)*len))
 branch(p,q,r)
 if(depth){
  for(const side of [-1,1])sprig(q,a+side*(.32+rand()*.67),rise*.54+jitter()*.32+(depth===2?.21:-.09),len*(.53+.23*rand()),r*.63,depth-1)
 }else{
  buds.push(q)
  for(let n=0;n<13;n++){
   const h=jitter(),an=tau*rand(),d=Math.sqrt(1-h*h)*Math.sqrt(rand())
   budRoots.push(q)
   petals.push(q.x+d*Math.cos(an)*.94,q.y+h*.46,q.z+d*Math.sin(an)*.82)
   const c=new Color(0xb75c79).lerp(new Color(0xfff6f1),clamp(.61+.31*h+jitter()*.23+(q.y-5.3)*.081))
   petalColors.push(...c.toArray())
  }
 }
}
for(const [i,a,h,l] of [[2,1.98,.58,1.22],[3,3.23,.16,2],[3,4.89,.47,1.5],[4,2.27,.84,1.64],[4,.82,1,.99],[4,5.39,.82,1.03],[5,3.67,.55,1.95],[5,1.5,.62,1.65],[5,4.85,.8,1.8],[6,2.42,.84,1.52],[6,.4,1.24,1.33],[6,3.86,1,1.42],[6,5.7,1.12,1.19]])sprig(trunk[i],a,h,l,.154,3)
}
function bouquet(){
 const c=document.createElement('canvas');c.width=c.height=128
 const ctx=c.getContext('2d')
 for(let j=0;j<78;j++){
  const a=rand()*tau,d=rand()**.71*51
  ctx.save();ctx.translate(64+d*Math.cos(a),64+d*Math.sin(a))
  const v=Math.floor(150+rand()*56+45*(1-d/55)-43*Math.sin(a)*d/55)
  ctx.fillStyle='rgb('+v+','+v+','+v+')'
  for(let i=0;i<5;i++){
   ctx.rotate(tau/5);ctx.beginPath();ctx.moveTo(0,0)
   ctx.bezierCurveTo(-6,4,-4,12,0,9);ctx.bezierCurveTo(4,12,6,4,0,0);ctx.fill()
  }
  ctx.fillStyle='#be696a';ctx.fillRect(-1,-1,3,3);ctx.restore()
 }
 return new Texture(c)
}
function cloud(xyz,colors,size,map=null){
 const g=new Geometry();g.setAttribute('position',new Attribute(new Float32Array(xyz),3))
 if(colors)g.setAttribute('color',new Attribute(new Float32Array(colors),3))
 const m=new PointMaterial({color:0xffffff,size,map,vertexColors:!!colors,alphaTest:.47})
 const obj=new Points(g,m);scene.add(obj);return obj
}
const bloom=cloud(petals,petalColors,sakura?.94:1.04,bouquet())
bloom.frustumCulled=false
// Point sprites collapse in an orthographic shadow pass. Use the same
// branch tips to cast clustered shadows without drawing solid foliage.
const shadeCloud=new Instances(new Sphere(1,4,3),new Basic({colorWrite:false,depthWrite:false}),buds.length)
buds.forEach((v,i)=>{
 dummy.position.copy(v);dummy.scale.set(.74,.49,.63);dummy.rotation.set(.15,i,.13)
 dummy.updateMatrix();shadeCloud.setMatrixAt(i,dummy.matrix)
})
shadeCloud.castShadow=true;scene.add(shadeCloud)
const petal=document.createElement('canvas');petal.width=petal.height=64
const petalPen=petal.getContext('2d')
petalPen.fillStyle='#fffbfe';petalPen.beginPath()
petalPen.ellipse(32,32,14,28,.62,0,tau);petalPen.fill()
const drift=cloud(new Float32Array(208*3),null,.118,new Texture(petal))
const florets=flowersAt.length/3,scattered=flowersAt
for(let i=0;i<1350;i++){
 const x=-5.85+jitter()*3.55,z=-.4+jitter()*3.9
 scattered.push(x,height(x,z)+.055,z);flowerColor.push(1,.79,.84)
}
const fallen=cloud(scattered,flowerColor,.058,drift.material.map)
// The bank is already in flower. Only the carpet under the cherry
// accumulates during the bloom, in the same point buffer.
const petalCount=fallen.geometry.attributes.position.count-florets
function groundFlowers(phase){
 fallen.geometry.setDrawRange(0,florets+Math.round(petalCount*ease((phase-.78)/1.12)))
}
groundFlowers(0)
// Azalea florets and fallen petals use the same texture and draw call.
fallen.material.onBeforeCompile=shader=>{
 shader.uniforms.florets={value:florets}
 shader.vertexShader='uniform float florets;\n'+shader.vertexShader.replace('gl_PointSize = size;',`
  gl_PointSize = size * (float(gl_VertexID)<florets?2.07:1.);`)
}
function flutter(){
 const pos=drift.geometry.attributes.position
 for(let i=0;i<pos.count;i++){
  const b=buds[(i*47)%buds.length],u=(i*.618034+clock*(.062+.002*(i%15)))%1
  const gust=.5+.5*Math.sin(clock*1.13+i%5*.42)
  const x=b.x+(3.6+1.7*gust)*u+.48*Math.sin(10*u+i),z=b.z+u*(1.9+1.1*gust)+Math.sin(i+u*7)*.68
  pos.setXYZ(i,x,b.y*(1-u)+u*Math.max(0,height(x,z)),z)
 }
 pos.needsUpdate=true
}
drift.frustumCulled=false
if(buffered)await breathe()
// The ridge cap and the last spray settle together. Measure growth in
// construction time so a camera hold never runs the canopy ahead.
function buildAge(seconds){
 return .45+(4.48/1.15)*Math.max(0,(seconds-.72)/4.78)
}
const opening={value:0}
const rest=wood?.geometry.attributes.position
const branchTips=[]
if(wood){
 // Deform the low-poly wood itself so reflections and shadows agree.
 const point=new V(),out=new Float32Array(rest.count*3)
 for(let i=0;i<rest.count;i++){
  point.fromBufferAttribute(rest,i).applyMatrix4(wood.matrix)
  const reach=Math.hypot(point.x-root.x,point.z-root.z)
  branchTips.push([point.x,point.y,point.z,clamp((point.y-1.55)*.094+reach*.085)])
 }
 const normals=wood.geometry.attributes.normal
 for(let i=0;i<normals.count;i++){
  point.fromBufferAttribute(normals,i).divide(wood.scale).applyQuaternion(wood.quaternion).normalize()
  normals.setXYZ(i,point.x,point.y,point.z)
 }
 wood.geometry.setAttribute('position',new Attribute(out,3))
 wood.position.set(0,0,0);wood.rotation.y=0;wood.scale.setScalar(1)
 wood.frustumCulled=false
}
// Tint shaded clusters once from their positions in the canopy.
const petalsRGB=bloom.geometry.attributes.color
for(let i=0;i<petalsRGB.count;i++){
 const light=clamp(.76+(petals[i*3+1]-3.4)*.105-petals[i*3+2]*.087+.088*petals[i*3]+.13*Math.sin(petals[i*3+2]*4))
 petalsRGB.setXYZ(i,petalsRGB.getX(i)*(.53+.56*light),petalsRGB.getY(i)*(.38+.65*light),petalsRGB.getZ(i)*(.53+.57*light))
}
const openingOrder=new Float32Array(petals.length/3)
for(let i=0;i<openingOrder.length;i++){
 const x=petals[3*i],y=petals[3*i+1],z=petals[3*i+2]
 openingOrder[i]=clamp(.46+.22*Math.sin(x*1.9+z)+.17*Math.sin(y*2.3+z*2)+.15*Math.cos(z-x)+.04*Math.sin(i*71))
}
bloom.geometry.setAttribute('flush',new Attribute(openingOrder,1))
bloom.material.onBeforeCompile=shader=>{
 shader.uniforms.opening=opening
 shader.vertexShader='attribute float flush;uniform float opening;\n'+shader.vertexShader.replace('gl_PointSize = size;',`
 float u=clamp((opening-.56*flush)/1.55,0.,1.);
 float spread=u<.68?1.16*smoothstep(0.,.68,u):1.16-.16*smoothstep(.68,1.,u);
 gl_PointSize = size * spread * (.52+.92*flush);
 if(u<=0.)gl_Position=vec4(2.,2.,2.,1.);`)
}
let twigBatch,lastGrowth=-1
function growGarden(s){
 const woodTime=clamp((s-.1)/2.35)
 opening.value=Math.max(0,(s-.79)*.67)
 bloom.visible=opening.value>0
 // Carry clusters on the same growth field as the boughs. Never reveal a
 // detached spray in front of the approaching camera.
 const sprays=bloom.geometry.attributes.position
 if(lastGrowth!==woodTime&&bloom.visible){
  for(let j=0;j<petals.length;j+=3){
   const socket=budRoots[j/3],spread=socket?ease((woodTime-.48)/.52):1
   const x=spread*petals[j]+(1-spread)*(socket?.x||0)
   const y=spread*petals[j+1]+(1-spread)*(socket?.y||0)
   const z=spread*petals[j+2]+(1-spread)*(socket?.z||0)
   const lag=clamp((y-1.55)*.094+Math.hypot(x-root.x,z-root.z)*.085)
   const fan=wood?ease((woodTime-.15*lag)/(.32+.53*lag)):ease((s-.1)/2.4)
   const lift=wood?ease(woodTime/(.31+.69*lag)):fan
   sprays.setXYZ(j/3,root.x+(x-root.x)*fan,root.y+(y-root.y)*lift,root.z+(z-root.z)*fan)
  }
  sprays.needsUpdate=true
 }
 shadeCloud.visible=opening.value>.61
 groundFlowers(opening.value)
 if(wood){
  wood.visible=woodTime>0
  if(lastGrowth!==woodTime){
   const points=wood.geometry.attributes.position
   for(let i=0;i<branchTips.length;i++){
    const [x,y,z,lag]=branchTips[i]
    const lift=ease(woodTime/(.31+.69*lag))
    const fan=ease((woodTime-.15*lag)/(.32+.53*lag))
    points.setXYZ(i,root.x+(x-root.x)*fan,root.y+(y-root.y)*lift,root.z+(z-root.z)*fan)
   }
   points.needsUpdate=true
   lastGrowth=woodTime
  }
 }
 if(twigBatch){
  const k=wood?clamp((s-2.47)/1.26):ease((s-.1)/2.4)
  twigBatch.visible=k>0
  if(wood){
   // Extend small shoots from their join instead of floating detached.
   if(twigBatch.userData.growth!==k){
    twigBatch.userData.growth=k
    const data=batches.get(bark).get(limb)
    for(let i=0;i<data.length;i++){
     dummy.matrix.copy(data[i].matrix)
     const m=dummy.matrix.elements
     const growth=data[i].secondary?ease((k-.62)/.38):ease(k/.62)
     for(let j=0;j<3;j++){m[12+j]-=.5*(1-growth)*m[4+j];m[4+j]*=growth}
     if(!growth)m.fill(0,0,12)
     twigBatch.setMatrixAt(i,dummy.matrix)
    }
    twigBatch.instanceMatrix.needsUpdate=true
   }
  }else{
   twigBatch.scale.setScalar(k)
   twigBatch.position.copy(root).multiplyScalar(1-k)
  }
 }
}

const exteriorBatches=[],building=[],construction=[],roofFallback=[],lampFallback=[],courses=[]
// The frame packet starts after the first water pass. Never age the
// assembly while the source world still occupies the viewport.
let lakeArrival=true,uncovered=false,hold=0,automatic=false,returning=null
const openingTime=8.75,shore=3.45,entry=.746

for(const [m,sets] of batches)for(const [g,parts] of sets){
 const group=new Instances(g,m,parts.length)
 if(g===limb)twigBatch=group
 if(m===fieldStone||m===stone||m===stepping?.material)exteriorBatches.push(group)
 if(m===tile||m===cap)roofFallback.push(group)
 if(g===cylinder)lampFallback.push(group)
 group.castShadow=group.receiveShadow=true;group.frustumCulled=false
 if(parts.every(p=>p.at>=0))construction.push([group,Math.min(...parts.map(p=>p.at))])
 parts.forEach(({matrix,tint,at},i)=>{
  group.setMatrixAt(i,matrix);group.setColorAt(i,new Color().setScalar(tint))
  if(at>=0){
   const e=matrix.elements
   // Stagger equal-time joins around the pavilion. Opposite eaves land together.
   const delay=at<3.08?.055*(1+Math.sin(e[12]*2+e[14]*.9)):.016*(i%3)
   building.push({group,matrix,i,at:at+delay,drop:at<.36?.25:at>=3.08?.21:.74})
  }
 })
 scene.add(group)
}
// Every course has its own transform and range of triangles. The original
// post, joist, shoji and rafter batches remain independent of this finish.
function seatDetails(s){
 for(const [i,o] of courses.entries()){
  const u=ease((s-3.04-i*.072)/.072)
  o.visible=u>0
  // Grow each course from its bottom seam, so the previous rows
  // support it throughout the build.
  const seam=-.21+.03125*i
  o.position.y=5.44+seam*3.36*(1-u)
  o.scale.y=3.36*Math.max(.001,u)
  }
 if(courses.length)for(const item of roofFallback)item.visible=false
 lamps.forEach(({model,x,z},i)=>{
  if(!model)return
  const u=ease((s-.5-i*.29)/.52)
  model.visible=u>0
  model.scale.setScalar(1.87*u)
  model.position.set(x,height(x,z)-.045+u*.935,z)
 })
 if(lamps[0].model)for(const item of lampFallback)item.visible=false
}
finishes.then(([stoneLamp,roof])=>{
 if(roof){
  for(const group of roofFallback)group.userData.superseded=true
  // Tiles stay registered to their local course as it seats. Fade the
  // narrow barrel highlights at subpixel widths to avoid shimmer.
  roof.material.color.setRGB(1.05,1.16,1.28);roof.material.roughness=finish.firedTile
  roof.material.onBeforeCompile=shader=>{
   shader.vertexShader='varying vec3 tilePoint;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n tilePoint=position;')
   shader.fragmentShader='varying vec3 tilePoint;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
    #include <map_fragment>
    float col=(abs(normalize(cross(dFdx(tilePoint),dFdy(tilePoint))).z)>.3?tilePoint.x:tilePoint.z)*44.;
    float line=fract((tilePoint.y+.21)*32.);
    float rib=pow(.5+.5*cos(col*6.283),3.);
    float rel=(1.-smoothstep(.19,.61,fwidth(col)))*smoothstep(-.18,-.13,tilePoint.y);
    diffuseColor.rgb*=1.+rel*(.55*rib-.27+.33*smoothstep(.68,.98,line));`)
  }
  const source=roof.geometry
  let offset=0
  for(const count of source.userData.ranges){
   const geo=new Geometry()
   for(const [key,attr] of Object.entries(source.attributes))geo.setAttribute(key,attr)
   geo.setIndex(source.index);geo.setDrawRange(offset,count);offset+=count
   const course=new Mesh(geo,roof.material)
   course.position.set(cx,5.44,z0);course.scale.set(8.15,3.36,9.64)
   course.castShadow=course.receiveShadow=true
   courses.push(course);scene.add(course)
  }
 }
 if(stoneLamp){
  for(const l of lamps){
   const o=l.model=stoneLamp.clone()
   o.material=stoneLamp.material.clone()
   o.material.emissiveMap=o.material.map
   o.material.onBeforeCompile=shader=>{
    shader.vertexShader='varying float lanternY;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n lanternY=position.y;')
    shader.fragmentShader='varying float lanternY;\n'+shader.fragmentShader.replace('#include <emissivemap_fragment>',`
      #include <emissivemap_fragment>
      totalEmissiveRadiance*=step(.002,lanternY)*step(lanternY,.281)*smoothstep(.14,.53,diffuseColor.r);`)
   }
   scene.add(o)
  }
 }
 seatDetails((age-.45)*1.15);dirty=true;request()
})

function assemble(s){
 for(const {group,matrix,i,at,drop} of building){
  if(group.userData?.superseded)continue
  const t=clamp((s-at)/.41)
  dummy.matrix.copy(matrix)
  const e=dummy.matrix.elements
  // Keep the final joint fixed horizontally. Posts rise from their feet,
  // planks fall level and each roof course seats above its predecessor.
  if(!t)e[13]-=35
  else if(t<1){
   if(Math.abs(e[1])>2.5){
    const h=e[1];e[1]*=ease(t);e[13]-=(h-e[1])*.5
   }else{
    e[13]+=drop*(1-t)**2
    const u=ease(t*2.2)
    // Compress only the thickness. Keep the rail spanning its supports.
    const axis=Math.abs(e[1])>Math.abs(e[5])?0:4
    for(let k=axis;k<axis+3;k++)e[k]*=u
   }
  }
  group.setMatrixAt(i,dummy.matrix);group.instanceMatrix.needsUpdate=true
 }
}
let previousShadow=-1
let yaw=.14,pitch=.073,zoom=1,last=0,dirty=true,raf=0,previous=-1
// Broken fibres and a soft occlusion patch at each mounting point.
function fibreMap(shadow){
 const paper=document.createElement('canvas');paper.width=paper.height=512
 const ctx=paper.getContext('2d')
 if(shadow){
  ctx.filter='blur(19px)';ctx.fillStyle='#100b07aa';ctx.fillRect(54,54,404,404)
 }else{
  ctx.fillStyle='#fff';ctx.fillRect(0,0,512,512)
  for(let i=0;i<4500;i++){
   ctx.fillStyle='rgba(65,40,24,'+rand()*.16+')'
   const x=rand()*512,y=rand()*512
   ctx.fillRect(x,y,rand()<.8?1:6,rand()*4)
  }
 }
 const tex=new Texture(paper);tex.needsUpdate=true;tex.colorSpace='srgb';return tex
}
// Bake the projected silhouette once. A bounding rectangle fills the open
// steps on Masu and the clipped corners of the other joinery patterns.
function contactMaterial(frame,center,size){
 const mask=document.createElement('canvas');mask.width=mask.height=256
 const ctx=mask.getContext('2d')
 const x=v=>128+202*(v-center.x)/size.x,y=v=>128-202*(v-center.y)/size.y
 ctx.beginPath()
 for(const {geometry,position} of frame.children){
  const p=geometry.attributes.position,indices=geometry.index.array
  for(let i=0;i<indices.length;i+=3){
   const a=indices[i],b=indices[i+1],c=indices[i+2]
   const ax=p.getX(a),ay=p.getY(a),bx=p.getX(b),by=p.getY(b),cx=p.getX(c),cy=p.getY(c)
   // Keep a single winding so opposite faces cannot cancel one another.
   if((bx-ax)*(cy-ay)<=(by-ay)*(cx-ax))continue
   ctx.moveTo(x(ax+position.x),y(ay+position.y))
   ctx.lineTo(x(bx+position.x),y(by+position.y))
   ctx.lineTo(x(cx+position.x),y(cy+position.y))
   ctx.closePath()
  }
 }
 ctx.fillStyle='#100b0788';ctx.filter='blur(8px)';ctx.fill()
 const map=new Texture(mask);map.colorSpace='srgb';map.needsUpdate=true
 return new Basic({map,transparent:true,depthWrite:false})
}
const panel=new Mesh(new Box(1.79,1.87,.06),mat(0x72938c,linen||fibreMap(false)))
if(linen)linen.repeat.set(1.35,1.4)
gallery.position.set(cx,3.38,-2.16);panel.position.z=-.065;gallery.add(panel);scene.add(gallery)
// Keep light count fixed across bay transitions to avoid shader recompilation.
const taskLight=new Lamp(0xffdfbd,0,2);taskLight.position.set(cx+1.51,3.98,z0+.24)
const bayLight=new Lamp(0xffe3b0,0,5.7)
bayLight.position.set(cx-1.73,3.88,-.86);scene.add(bayLight)
// Light filtered by the west post and eave falls across the linen.
const daylight={value:0}
panel.material.onBeforeCompile=shader=>{
 shader.uniforms.dusk=daylight
 shader.vertexShader='varying vec2 wall;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nwall=position.xy;')
 shader.fragmentShader='varying vec2 wall;uniform float dusk;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
  float lane=wall.x+.48*wall.y+.12-.34*dusk;
  float wash=smoothstep(-.97,-.7,lane)*(1.-smoothstep(.23,.54,lane));
  wash*=.28+.72*smoothstep(.025,.104,abs(lane+.38));
  float vignette=1.-.33*smoothstep(.57,1.13,length(wall));
  outgoingLight*=vignette*(.79+wash*mix(vec3(.76,.52,.24),vec3(.32,.44,.74),dusk));
  #include <opaque_fragment>`)
}
const glow=new Lamp(0xffdfb3,0,3.2);glow.position.set(cx,3.9,-1.03);scene.add(glow)
let frames=[],index=0,inspect=false,flight=0,goal=0,cruise=false,selection=0,closeUp=0,loading
import {editFilm} from './study/instant.mjs?v=254'
const photoButton=$('#changePhoto')
photoButton.onclick=editSelected
function editSelected(){
 if(!inspect||closeUp<.999||selection!==index||!hanging)return
 const {pivot}=hanging,portrait=pivot.children[0].children.at(-1)
 const wide=portrait.geometry.parameters.width>.05
 const material=portrait.material,photo=material.map
 pivot.quaternion.identity()
 request()
 editFilm({
  photo,frame:{loading:wide?'left':'bottom',wideRight:true},
  refresh(){dirty=true;hanging.current=false;request()},render:request,
  exchange(image){
   const axis=wide?'x':'y',origin=portrait.position[axis]
   const paper=new Mesh(new Plane(wide?.086:.054,wide?.054:.086),new Standard({color:0xfff6df,side:2}))
   paper.position.z=-.0002
   paper.position[axis]=-.007
   portrait.add(paper)
   const next=new Texture(image)
   next.colorSpace='srgb';next.needsUpdate=true
   portrait.material=material.clone()
   return {
    duration:3.3,
    pose(t){
     const turn=ease(t/.72)-ease((t-2.6)/.7)
     const pull=ease((t-.7)/.92)-ease((t-1.68)/.94)
     pivot.rotation.y=turn*2.88
     pivot.scale.setScalar(1-.55*turn)
     portrait.position[axis]=origin-.125*pull
     portrait.visible=pull<.995
     portrait.material.map=t<1.65?photo:next
    },
    dispose(){
     portrait.remove(paper);paper.geometry.dispose();paper.material.dispose()
     portrait.material.dispose();next.dispose();portrait.material=material
     portrait.visible=true;portrait.position[axis]=origin
     pivot.scale.setScalar(1);pivot.quaternion.identity()
    }
   }
  }
 })
}

import {paletteStore,tray,sample as tintSample} from './study/materials.mjs?v=253'
const sampleBox=$('#materialBox')
const samples=[
 ['Wood tone',[['Cedar','#bd7536'],['Cypress','#e0b980'],['Walnut','#623a2a'],['Charred','#363532'],['Bamboo','#b99b52']]],
 ['Washi tone',[['Ivory','#fff0ce'],['Mist','#b9d1db'],['Blush','#efbeba'],['Sage','#bdc6a9'],['Rice','#f4f3e8']]]
]
const materials=paletteStore('kumiko.finishes.v1',['#bd7536','#fff0ce'],get=>{
 for(const frame of frames){
  const [wood,paper]=get(frame.name)
  frame.children[0].material.color.set(paper)
  frame.children[1].material.color.set(wood)
  frame.children[2].material.color.set(wood)
 }
 if(kit?.userData.design!==undefined){
  const front=kit.children[0],source=frames[kit.userData.design]
  front.children.forEach((p,i)=>p.material.color.copy(source.children[i].material.color))
  kit.children[1].material.color.copy(source.children[2].material.color)
  printer?.userData.setPair(get(source.name))
 }
 tintSample(sampleBox,get(inspect?frames[index]?.name:null))
 dirty=true
 if(hanging)hanging.current=false
 request()
})
const chooseMaterials=tray({brand:'joinery',rows:samples,sets:[['Nara',0,0],['Mist',1,1],['Sakura',2,2]],store:materials,control:sampleBox,
 preview(open){document.body.classList.toggle('choosing',open);request()}})
sampleBox.onclick=()=>chooseMaterials(inspect?frames[index].name:null,inspect?frames[index].name:null)
function updateSamples(){
 const view=canvas.dataset.view
 sampleBox.hidden=!['gallery','frame'].includes(view)||!frames.length
 document.body.classList.toggle('inspecting',view==='frame')
 tintSample(sampleBox,materials.get(view==='frame'?frames[index]?.name:null))
}
function selectedTones(){
 return materials.get(frames[index].name).map((hex,i)=>samples[i][1].find(p=>p[1]===hex)?.[0]||hex)
}

const hint=$('#hint')
function refresh(){
 const inside=flight===1&&!cruise&&(!buffered||uncovered)
 photoButton.hidden=!inspect
 photoButton.disabled=closeUp<.999||selection!==index
 $('#worldTitle').disabled=!inside
 if(!hint.onclick)hint.textContent=inspect?frames[index]?.name:''
 canvas.dataset.view=working?'workshop':inspect?'frame':inside?'gallery':cruise?'flight':'island'
 updateSamples()
}
function prepare(){
 if(!loading){hint.onclick=null;hint.style.pointerEvents='';refresh()}
 if(!loading)loading=(staged||import('./kumiko.js?v=262').then(api=>api.hang(gallery,()=>{}))).then(async list=>{
  staged=null
  if(list.length!==8||!await list.painted)throw Error("Incomplete frame wall")
  frames=list;materials.paint();host?.traceIsland?.("frames")
  for(const frame of frames){
   const min=new V(Infinity,Infinity,Infinity),max=new V(-Infinity,-Infinity,-Infinity)
   for(const part of frame.children.slice(0,2)){
    const g=part.geometry
    g.computeBoundingBox();min.min(g.boundingBox.min);max.max(g.boundingBox.max)
   }
   // The timber extends asymmetrically around several photo apertures.
   const size=max.clone().sub(min),center=min.add(max).multiplyScalar(.5)
   frame.userData.center=center.clone().multiplyScalar(frame.scale.x)
   const shadow=new Mesh(new Plane(size.x*512/404,size.y*512/404),contactMaterial(frame,center,size))
   shadow.position.set(center.x+.001,center.y-.003,-.010);frame.add(shadow)
  }
  hint.onclick=null;hint.tabIndex=-1;hint.onkeydown=null;hint.style.pointerEvents='';dirty=true;refresh();request()
 }).catch(()=>{gallery.clear();gallery.add(panel);loading=null;hint.style.opacity='1';hint.textContent='Frames unavailable. Tap to retry.';hint.style.pointerEvents='auto';hint.onclick=prepare;hint.tabIndex=0;hint.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')prepare()}})
 return loading
}
function tour(inward){
 if(inward){
  dirty=true;prepare()
  if(!flight){origin.copy(camera.position);lookStart.set(0,3.7,0)}
 }
 goal=Number(inward);inspect=false;cruise=flight!==goal;refresh();request()
}
const origin=new V(),lookStart=new V(),aim=new V()
function spline(points,u,out){
 const h=clamp(u)*(points.length-1),i=Math.min(points.length-2,Math.floor(h)),s=h-i
 const a=points[Math.max(0,i-1)],b=points[i],c=points[i+1],d=points[Math.min(points.length-1,i+2)]
 for(const k of ['x','y','z'])out[k]=b[k]+.5*s*((c[k]-a[k])+s*((2*a[k]-5*b[k]+4*c[k]-d[k])+s*(3*(b[k]-c[k])+d[k]-a[k])))
}
// Along the stepping stones the ground breaks the lake at z=9.4.
// Give the eye just enough lead to clear the first tuft of grass.
function bankRise(z){
 return 2.34*ease((10.77-z)/3.57)+.985*ease((9.4-z)/4.2)
}
// Integral of a smoothstep velocity ramp. No stationary keys over water.
function glide(s,start,length){
 const t=clamp((s-start)/length)
 return length*t*t*t*(1-.5*t)+Math.max(0,s-start-length)
}
const walkSpeed=3.55
function lakePose(t){
 const s=t*openingTime,u=clamp((s-shore)/(entry*openingTime-shore))
 skim(s,camera.position)
 const speed=30.1/3.235
 camera.position.z=42.6-speed*s+(speed-1.65)*glide(s,2.2,1.32)-(walkSpeed-1.65)*glide(s,4.65,1.65)
 camera.position.x+=.88*ease(u)+.34*Math.sin(hold*1.25)
 camera.position.y+=bankRise(camera.position.z)
 const reveal=ease((s-2.08)/1.56)*(1-ease((s-5.22)/1.3075))
 camera.fov+=(Math.max(0,Math.min(102,Math.atan(.578/camera.aspect)*360/pi))-camera.fov)*reveal*ease((1.07-camera.aspect)/.33)
 camera.updateProjectionMatrix()
 const lift=ease((s-2.81)/1.52),roof=ease((u-.28)/.6)
 const framing=ease((s-4.1)/2.32)
 const sweep=ease((s-2.23)/1.18)*(1-ease((s-4.58)/1.72))
 aim.set(-1.1+2.38*framing-2.20*sweep,1.2+1.48*lift+1.15*roof+.72*sweep,0)
 const tilt=ease((s-1.26)/.46)*(1-ease((s-1.72)/.62))
 camera.lookAt(aim)
 camera.rotateY(.087*ease((s-1.13)/.27)*(1-ease((s-1.44)/.32)))
 camera.rotateX(.465*tilt)
 camera.rotateZ(-.044*Math.sin(pi*s/shore)*(1-ease(u)))
}
// Kakejiku. The cloth unwinds at its lower edge. The wall stays intact.
let hanging
function makeScroll(){
 const mount=new Group(),sheet=document.createElement('canvas')
 sheet.width=640;sheet.height=960
 const ctx=sheet.getContext('2d')
 ctx.fillStyle='#224442';ctx.fillRect(0,0,640,960)
 ctx.strokeStyle='#b99b5e88';ctx.lineWidth=1.5
 for(let y=0;y<990;y+=16)for(let x=y%32?0:-24;x<684;x+=48){
  for(let r=6;r<=24;r+=6){
   ctx.beginPath();ctx.arc(x,y,r,pi,2*pi);ctx.stroke()
  }
 }
 ctx.fillStyle='#b38d50';ctx.fillRect(26,61,588,838)
 ctx.fillStyle='#ebdaba';ctx.fillRect(29,70,582,820)
 let n=214
 const grain=()=>((n=Math.imul(1664525,n)+1013904223>>>0)/4294967296)
 for(let i=0;i<22000;i++){
  ctx.fillStyle=i%2?'#6b421617':'#fffdea33'
  ctx.fillRect(grain()*640,grain()*960,grain()*5,1)
 }
 ctx.fillStyle='#a23322';ctx.fillRect(296,113,48,48)
 ctx.strokeStyle='#ffe8c2';ctx.strokeRect(300,117,40,40)
 ctx.beginPath()
 for(let i=0;i<6;i++){
  const x=Math.cos(i*pi/3),y=Math.sin(i*pi/3)
  ctx.moveTo(320,137);ctx.lineTo(320+x*17,137+y*17)
  ctx.lineTo(320+Math.cos((i+1)*pi/3)*17,137+Math.sin((i+1)*pi/3)*17)
 }
 ctx.stroke()
 const map=new Texture(sheet);map.colorSpace='srgb';map.needsUpdate=true
 const surface=new Mesh(new Plane(.426,.639),mat(0xffffff,map))
 mount.add(surface)
 const rod=new Cone(.008,.008,.456,16)
 const rollers=[1,-1].map(sign=>{
  const bar=new Mesh(rod,trim)
  for(const side of [-1,1]){
   const cap=new Mesh(new Cone(.010,.010,.014,16),cedar)
   cap.position.y=side*.222;bar.add(cap)
  }
  bar.rotation.z=pi/2;bar.position.set(0,.3195*sign,.005);mount.add(bar)
  return bar
 })
 const label=ctx.getImageData(40,734,560,142)
 // Independent presentation layers share the renderer and geometry. Clearing
 // only depth lets a frame turn all the way around without hitting the paper.
 const view=new Camera(40,1,.05,10),sheetScene=new Scene(),objectScene=new Scene()
 const ground=new Target(1,1)
 ground.texture.colorSpace='srgb'
 const shadeScreen=new Mesh(new Plane(1,1),new Basic({map:ground.texture,depthWrite:false}))
 shadeScreen.position.z=-.35
 sheetScene.add(shadeScreen,mount)
 const contact=new Group()
 contact.scale.z=.001
 contact.position.set(.004,-.008,.001)
 objectScene.add(contact)
 const pivot=new Group()
 objectScene.add(pivot)
 const lights=[sheetScene,objectScene].map(stage=>{
  const fill=new Sky(0xfff9ed,0xc2aa92,1.55),key=new Sun(0xffedcf,2.2)
  key.position.set(-2,4,4);stage.add(fill,key)
  return {fill,key}
 })
 return {mount,map,surface,rollers,ctx,label,last:-1,view,sheetScene,objectScene,pivot,shadeScreen,lights,ground,contact}
}
function mountCopy(active){
 const {pivot,ctx,label,map}=hanging
 const source=frames[active]
 const copy=source.clone()
 copy.remove(copy.children.at(-1)) // wall contact shadow
 copy.position.copy(source.userData.center).multiplyScalar(-1)
 pivot.clear();pivot.add(copy);pivot.quaternion.identity()
 const shadow=source.children.at(-1).clone()
 shadow.scale.copy(source.scale)
 shadow.position.set(0,0,0)
 hanging.shadowMaterial??=shadow.material.clone()
 hanging.shadowMaterial.map=shadow.material.map
 shadow.material=hanging.shadowMaterial
 shadow.material.side=2
 hanging.contact.clear();hanging.contact.add(shadow)
 hanging.shadow=shadow
 hanging.last=active
 ctx.putImageData(label,40,734)
 ctx.textAlign='center';ctx.fillStyle='#3a2c23';ctx.font='35px Georgia,serif'
 ctx.fillText(source.name,320,814,520)
 ctx.font='19px Georgia,serif';ctx.fillStyle='#815036';ctx.fillText('K '+String(active+1).padStart(2,'0'),320,855)
 map.needsUpdate=true
}
function showScroll(dt){
 if(!inspect&&!closeUp){selection=index;return}
 hanging??=makeScroll()
 const {mount,map,surface,rollers,view,shadeScreen,lights,pivot}=hanging
 // Change copies only once the lower roller has covered the artwork.
 if(!closeUp||quiet.matches)selection=index
 if(!closeUp){hanging.last=-1;hanging.current=false}
 const swapping=inspect&&selection!==index
 const target=inspect?(swapping?.18:1):0
 const speed=quiet.matches?1:dt*(swapping?4.8:inspect?2.05:2.65)
 closeUp+=Math.sign(target-closeUp)*Math.min(Math.abs(target-closeUp),speed)
 if(!closeUp){selection=index;hanging.ground.setSize(1,1);return}
 if(closeUp<=.18&&inspect)selection=index
 if(hanging.last!==selection)mountCopy(selection)
 const unavailable=closeUp<.999||selection!==index
 if(photoButton.disabled!==unavailable)photoButton.disabled=unavailable
 const drop=ease(closeUp),f=daylight.value
 view.aspect=camera.aspect
 const raised=document.body.classList.contains('choosing')&&innerWidth<950&&innerHeight>innerWidth
 view.position.set(0,raised?-.087:.012,Math.max(1.14,.667/view.aspect))
 view.updateProjectionMatrix()
 mount.position.y=.25*(1-ease(closeUp/.38))
 const height=.728*(view.position.z+.35)
 shadeScreen.scale.set(height*view.aspect,height,1)
 shadeScreen.position.y=view.position.y
 shadeScreen.material.color.setScalar(1-.954*ease(closeUp/.68))
 surface.scale.y=drop;surface.position.y=.3195*(1-drop)
 map.repeat.y=drop;map.offset.y=1-drop
 rollers[1].position.y=.3195-.639*drop
 rollers[1].rotation.set(0,0,pi/2)
 rollers[1].rotateY(drop*20)
 for(const {fill,key} of lights){
  fill.intensity=1.68-.91*f;key.intensity=2.2-1.39*f
  key.color.set(0xffedcf).lerp(new Color(0xa7c8ff),f)
 }
 pivot.position.set(0,0,.033)
 hanging.shadow.quaternion.copy(pivot.quaternion)
 hanging.contact.scale.set(pivot.scale.x,pivot.scale.y,.001)
 const q=pivot.quaternion
 const tilt=1-2*(q.x*q.x+q.y*q.y)
 hanging.shadowMaterial.opacity=.21+.48*Math.abs(tilt)
}
function renderScroll(changing){
 const {view,sheetScene,objectScene,rollers,ground}=hanging
 // Reuse the stationary wall while the user turns a copy. Keep the
 // background current through dusk, orientation changes and re-entry.
 if(!hanging.current||changing||dirty||ground.width!==canvas.width||ground.height!==canvas.height){
  ground.setSize(canvas.width,canvas.height)
  renderer.setRenderTarget(ground)
  renderer.render(scene,camera)
  renderer.setRenderTarget(null)
  hanging.current=true
 }
 renderer.clear()
 const old=renderer.autoClear
 renderer.autoClear=false
 try{
  renderer.clearDepth()
  renderer.render(sheetScene,view)
  // Clip the whole copy, including its shadow, to the exposed paper.
  const edge=rollers[1].getWorldPosition(new V()).project(view)
  const bottom=Math.max(0,Math.ceil((edge.y+1)*innerHeight*.5+innerHeight*.009))
  if(bottom>=innerHeight)return
  renderer.setScissor(0,bottom,innerWidth,innerHeight-bottom)
  renderer.setScissorTest(true)
  renderer.clearDepth()
  renderer.render(objectScene,view)
 }finally{
  renderer.setScissorTest(false)
  renderer.autoClear=old
 }
}
function travel(dt){
 if(returning){
  const p=returning
  p.time+=dt
  const u=quiet.matches?1:ease(p.time/1.18)
  camera.position.lerp(p.eye,1-u)
  camera.quaternion.slerp(p.orientation,1-u)
  camera.fov=40+(p.fov-40)*(1-u)
  camera.updateProjectionMatrix()
  gallery.visible=frames.length===8&&age>=3.25&&(!automatic||flight>=entry-.025)
  if(u===1){returning=null;cruise=false;refresh()}
  return
 }
 if(cruise){
  const waiting=goal&&(quiet.matches||flight>=(automatic?entry:.485))&&!frames.length
  if(waiting){hold+=dt;if(hint.onclick&&arrival)host?.failIsland?.()}
  else flight=quiet.matches?goal:flight+Math.sign(goal-flight)*Math.min(Math.abs(goal-flight),dt/(automatic?openingTime:5.15))
  if(flight===goal){
   if(!goal){automatic=false;hold=0}
   cruise=false;refresh()
  }
 }
 const wide=automatic||lakeArrival?(lakeArrival||goal?1:ease(flight/.34))*(1-ease((flight-entry)/.19)):0
 camera.fov=40+wide*(15+24*ease((1.02-camera.aspect)/.45))
 // The shelf camera is square. Fit its horizontal field on wide displays
 // and smoothly recover the normal lens before the koi appears.
 if(fromShelf&&!buffered&&(lakeArrival||automatic&&goal)){
  const fit=2*Math.atan(.82/Math.max(1,camera.aspect))*180/pi
  camera.fov+=(Math.min(fit,camera.fov)-camera.fov)*(1-ease(flight*openingTime/1.15))
 }
 camera.updateProjectionMatrix()
 gallery.visible=frames.length===8&&age>=3.25&&(!automatic||flight>=entry-.025)
 if(lakeArrival&&!quiet.matches){lakePose(0);return}
 if(automatic&&flight<entry&&!quiet.matches){
  document.body.classList.remove('indoors')
  const overview=camera.position.clone()
  lakePose(flight)
  if(!goal){
   const blend=ease(1-flight/.34)
   camera.position.lerp(overview,blend)
   camera.lookAt(aim.lerp(new V(0,3.7,0),blend))
  }
  return
 }
 document.body.classList.toggle('indoors',flight>.43)
 if(!flight)return
 const portrait=camera.aspect<.94
 const progress=automatic?ease((flight-entry)/(1-entry)):ease(flight),endZ=gallery.position.z+(portrait?Math.max(3,1.38/camera.aspect):Math.max(1.85,2.92/camera.aspect))
 for(const [i,f] of frames.entries()){
  const x=portrait?(i%2-.5)*.436:(i%4-1.5)*.417
  const y=portrait?(1.5-Math.floor(i/2))*.37:i<4?.205:-.205
  f.position.set(x-f.userData.center.x,y-f.userData.center.y,0)
 }
 if(flight===1){
  camera.position.set(cx,3.47,endZ)
  if(frames.length)showScroll(dt)
  return
 }
 if(automatic){
  // Match the incoming velocity at the bank and ease to rest at the
  // gallery wall. The eye follows the same slope across the handoff.
  const u=clamp((flight-entry)/(1-entry))
  lakePose(entry)
  const eye=camera.position
  eye.z+=(endZ-eye.z)*progress-walkSpeed*openingTime*(1-entry)*u*(1-u)**2
  eye.y=.145+bankRise(eye.z)
  eye.x+=(cx-eye.x)*progress
  aim.lerp(gallery.position,ease((u-.06)/.84))
 }else{
  const start=origin.clone()
  const track=[start,new V(-4.6,4.2,21),new V(-2.2,3.5,12),new V(.73,3.48,6.2),new V(cx,3.48,Math.max(2.75,endZ+.44)),new V(cx,3.47,endZ)]
  if(Math.abs(Math.atan2(start.x,start.z))>.72||start.z<13){
   const az=Math.atan2(start.x,start.z),r=Math.max(16,Math.hypot(start.x,start.z))
   track.splice(1,0,...[.8,.58,.36,.15].map(t=>new V(Math.sin(az*t)*r,Math.max(5,start.y*t),Math.cos(az*t)*r)))
  }
  spline(track,progress,camera.position)
  aim.copy(lookStart).lerp(gallery.position,ease((progress-.1)/.66))
 }
 if(frames.length)showScroll(dt)
 camera.lookAt(aim)
 if(!automatic)camera.rotateZ(Math.sin(progress*2*pi)*Math.sin(progress*pi)*.085)
}
function returnOutside(){
 if(lakeArrival)return
 if(returning)return
 if(automatic&&goal&&flight<entry){
  returning={time:0,eye:camera.position.clone(),orientation:camera.quaternion.clone(),fov:camera.fov,seconds:flight*openingTime}
  flight=goal=0;hold=0;automatic=false
  refresh();request();return
 }
 if(automatic&&goal&&flight===1){
  automatic=false
  const r=zoom*Math.max(30,34/camera.aspect)
  origin.set(r*Math.sin(yaw),3.7+pitch*r,r*Math.cos(yaw))
  lookStart.set(0,3.7,0)
 }
 tour(!goal)
}
if(fromShelf){
 host.readLight=()=>!!dark
 addEventListener('keydown',e=>{if($('#instant,.samples[open]'))return;if(!e.defaultPrevented&&e.key==='Escape'){e.preventDefault();host.leaveIsland(!!dark)}})
}
// A quarter turn remains one unit. The west window has no stop.
let salonMini,windowFrame,departing=false,heading=0,destination=0,dragRoom,roomTurning=false,roomShelf
const quarter=pi/2
const wrapRoom=t=>((t%4)+4)%4
const separation=(a,b)=>Math.abs(wrapRoom(a-b+2)-2)
function nextBay(from,dir){
 const next=dir>0?Math.floor(from+.055)+1:Math.ceil(from-.055)-1
 return wrapRoom(next)===3?next+dir:next
}
function faceRoom(t){
 destination=t
 if(quiet.matches)heading=t
 else last=performance.now()
 roomTurning=true;request()
}
function returnGallery(){faceRoom(4*Math.round(heading/4))}
$('#worldTitle').onclick=()=>{
 if(flight!==1)return
 if(inspect){inspect=false;refresh()}
 faceRoom(2+4*Math.round((heading-2)/4))
}
const entrances=['Space Age','Rococo']
const globes=[]
function makeShelf(){
 if(roomShelf)return
 roomShelf=new Group()
 roomShelf.position.set(cx,3.38,.27);roomShelf.rotation.y=pi
 scene.add(roomShelf)
 // A low sill, timber lintel and sliding shoji at the sides of the west bay.
 windowFrame=new Group();windowFrame.position.set(cx-2.63,3.35,z0)
 windowFrame.rotation.y=quarter;scene.add(windowFrame)
 const rails=[]
 function slat(x,y,w,h,d){rails.push([x,y,w,h,d])}
 for(const y of [-.81,.9])slat(0,y,3.6,.082,.17)
 for(const side of [-1,1]){
  const sideX=side*1.165
  const panel=new Mesh(new Box(1.26,1.72,.03),paper)
  panel.position.set(sideX,.05,-.04);windowFrame.add(panel)
  for(let j=0;j<=7;j++)slat(side*(.535+.18*j),.05,j%7?.013:.046,1.72,.052)
  for(let j=0;j<=7;j++)slat(sideX,-.8+j*.24,1.26,.017,.059)
 }
 for(let j=-9;j<=9;j++)slat(j*.18,1.045,.016,.26,.067)
 for(const y of [-1.07,-.93,1.06])slat(0,y,3.6,.022,.075)
 const grid=new Instances(unit,trim,rails.length)
 rails.forEach(([x,y,w,h,d],i)=>{
  dummy.rotation.set(0,0,0);dummy.scale.set(w,h,d);dummy.position.set(x,y,0);dummy.updateMatrix()
  grid.setMatrixAt(i,dummy.matrix)
 })
 windowFrame.add(grid)
 for(const sources of [['station-side-0','station-side-1'],['salon-orb']]){
  const globe=new Mesh(new Plane(2,2),new Basic({transparent:true,depthWrite:false,toneMapped:false}))
  globe.visible=false;globe.userData.maps=[];globe.userData.station=globes.length===0
  roomShelf.add(globe);globes.push(globe)
  sources.forEach((name,j)=>{
   const image=new Image()
   image.onload=()=>{
    const tex=new Texture(image);tex.colorSpace='srgb';tex.needsUpdate=true
    globe.userData.maps[j]=tex;request()
   }
   image.src='./study/'+name+'.webp'+(name.startsWith('station-side')?'?v=243':'')
  })
 }
}
// Intersect the resting camera ray with the timber shelf. This keeps the
// globes attached to the room while turning and aligned with slot() at rest.
function shelfAnchor(x,y,w,h){
 const f=2*Math.tan(Math.min(78,Math.max(42,Math.atan(.405*h/w)*360/pi))*pi/360)
 const slope=(.5-y/h)*f,s=Math.sin(.038),c=Math.cos(.038)
 const depth=(.27-z0+1.17)/(c+s*slope)
 return [(x-w/2)/h*f*depth,3.44-3.38+depth*(c*slope-s)]
}
function placeOrbs(){
 globes.forEach((g,i)=>{
  const [x,y]=slot('island',innerWidth,innerHeight,i?'rococo':'study')
  const [u,v]=shelfAnchor(x,y,innerWidth,innerHeight)
  g.position.set(u,v,0)
  if(!i&&(!navigator.connection?.saveData||departing))window.OrbMotion.warmStation(g,!!dark)
  const maps=g.userData.maps,map=maps[+!!dark]||maps[0]||maps[1]
  g.visible=!!map
  if(map&&g.material.map!==map){g.material.map=map;g.material.needsUpdate=true}
  if(i&&map){
   if(!salonMini&&!navigator.connection?.saveData){
    salonMini=()=>{}
    import('./study/miniature.mjs?v=243').then(({portraitSalon})=>{
     salonMini=portraitSalon(g,()=>request());request()
    }).catch(()=>{salonMini=null})
   }
   if(salonMini)salonMini(1,1-.8*night,performance.now())
   else g.material.color.setRGB(1-.15*night,1-.33*night,1-.46*night)
  }
 })
}
function worldPoint(i){
 const p=globes[i].getWorldPosition(new V()).project(camera)
 return [(p.x+1)*innerWidth/2,(1-p.y)*innerHeight/2]
}
function orbSize(){
 return slot('island',innerWidth,innerHeight,'study')[2]
}
function resetDeparture(){
 departing=false;document.body.classList.remove('leaving')
 request()
}
if(host)host.resetDeparture=resetDeparture
// A direct island link has no parent portal. Give it the same destination
// callbacks, without replacing the shelf until the destination can draw.
import {directVisit as visit,carryOrb as carry} from './study/visit.mjs?v=277'
function directVisit(name,paint){visit(name,paint,{quiet,dark,resetDeparture})}
function carryOrb(i,step){return carry(globes[i],step,camera,renderer,scene)}
function goWorld(i){
 if(separation(heading,2)>.08||!globes[i]||departing)return
 departing=true;document.body.classList.add('leaving')
 const name=i?'rococo':'space'
 const [x,y]=worldPoint(i)
 if(host?.visitWorld)host.visitWorld(name,x,y,step=>carryOrb(i,step))
 else directVisit(name,step=>carryOrb(i,step))
}
const links=entrances.map((name,i)=>{
 const link=document.createElement('button')
 link.className='destination';link.hidden=true;link.ariaLabel='Enter '+name
 window.OrbMotion.watch(link,()=>{if(!departing)request()})
 link.onclick=()=>goWorld(i)
 document.body.append(link)
 return link
})
function drawRoom(dt){
 if(!dragRoom&&heading!==destination){
  // Keep the camera at the cached gallery pose until the paper rolls up.
  const gap=destination-heading
  const speed=Math.min(3.55,Math.abs(gap)*11)
  const delta=closeUp&&!inspect?0:Math.min(.05,dt)*speed
  heading=quiet.matches||Math.abs(gap)<Math.max(delta,.003)?destination:heading+Math.sign(gap)*delta
  if(heading!==destination)request()
 }
 const t=wrapRoom(heading),east=separation(t,1),west=separation(t,3),south=separation(t,2)
 const aligned=!dragRoom&&heading===destination
 const atPrinter=aligned&&east<.025
 if(atPrinter!==working){workshop(atPrinter);updateSamples()}
 if(!pendingTools&&!working&&east<.95)warmTools()
 const bay=east<.025?'workshop':south<.025?'entrance':separation(t,0)<.025?'gallery':'room'
 if(!inspect&&!closeUp&&canvas.dataset.view!==bay){
  canvas.dataset.view=bay;updateSamples()
  if(!hint.onclick)hint.textContent=({gallery:'Frame gallery',workshop:'Printer',entrance:'Other collections'})[bay]||''
 }
 if(!station&&east<.97)buildStation()
 if(station&&frames.length&&kit.userData.design!==index)prepareKit()
 if(uncovered&&!roomShelf){
  makeShelf()
  const warm=()=>{
   if(!station)buildStation()
   if(kit.userData.design!==index)prepareKit()
   warmTools();loadPrinter()
  }
  if(!navigator.connection?.saveData){
   if(window.requestIdleCallback)requestIdleCallback(warm,{timeout:950})
   else setTimeout(warm,240)
  }
 }
 if(station)station.visible=east<1.15
 if(roomShelf)roomShelf.visible=south<.4
 if(windowFrame)windowFrame.visible=west<1.15

 gallery.visible=frames.length===8&&separation(t,0)<1.16
 const home=camera.position.clone()
 const upright=new V(cx,3.44,z0)
 const focus=ease(1-separation(t,0))
 camera.position.copy(upright).lerp(home,focus)
 const outlet=ease(1-south)
 camera.position.z-=1.17*outlet
 // Frame the lake with both door jambs, including on tall phones.
 const doorFov=Math.min(78,Math.max(42,Math.atan(.405/camera.aspect)*360/pi))
 camera.fov+=(doorFov-camera.fov)*outlet
 camera.updateProjectionMatrix()

 pan=ease(1-east)
 if(station&&pan)atBench(dt)
 const pitchDown=focus*Math.atan2(home.y-gallery.position.y,home.z-gallery.position.z)+outlet*.038+pan*benchTilt
 camera.rotation.set(-pitchDown,-heading*quarter,0,'YXZ')
 camera.updateMatrixWorld()
 // One entrance anchor per destination. Billboard only the face, so
 // the centre stays pinned to its actual point in the doorway.
 if(roomShelf?.visible){
  placeOrbs()
  roomShelf.updateWorldMatrix(true,false)
  for(const g of globes){
   g.quaternion.copy(roomShelf.quaternion).invert().multiply(camera.quaternion)
   const center=g.getWorldPosition(new V()).applyMatrix4(camera.matrixWorldInverse)
   if(center.z>=-.05){g.visible=false;continue}
   // Compensate for depth and changing FOV while turning past the doorway.
   const r=orbSize()/innerHeight*ease(Math.min(1,(.4-south)/.20))
   g.scale.setScalar(-center.z*r/camera.projectionMatrix.elements[5])
   center.applyMatrix4(camera.projectionMatrix)
   if(Math.abs(center.x)>1+r/camera.aspect||Math.abs(center.y)>1+r)g.visible=false
  }
 }
 for(const [i,link] of links.entries()){
  link.hidden=!aligned||south>.025
  if(!link.hidden){
   const [x,y]=worldPoint(i)
   link.style.left=x+'px';link.style.top=y+'px';link.style.width=link.style.height=orbSize()+'px'
  }
 }
 if(roomTurning&&aligned&&south<1.2)previous=clock-.3
 roomTurning=!aligned
}
// One workbench in the right-hand cedar bay. Keep the gallery meshes shared.
let station,printer,kit,magnets,step=0,working=false,pan=0,progress=0,zoomStep=0,printerLoading=false
const guide=$('#notes')
let lessons,poseKit,benchTilt=.36,printingFocus=0,pendingTools
function warmTools(){
 if(pendingTools)return
 pendingTools=import('./cedar-bench.js?v=280').then(api=>{
  if(!station)buildStation()
  lessons=api.lessons;poseKit=api.tools(station,{feed:(...args)=>printer?.userData.feed(...args)})
  renderer.localClippingEnabled=true
  if(working)notes()
  request()
 }).catch(()=>{
  pendingTools=null
  if(working){$('#lesson').textContent='Workshop unavailable.';$('#loadPrinter').hidden=false}
 })
}
function notes(){
 $('#caption').textContent='K'+(index+1)+' · '+frames[index].name
 if(!lessons){
  $('#stage').textContent='Workshop';$('#lesson').textContent='Preparing the tools…'
  $('#backStep').disabled=$('#nextStep').disabled=true;warmTools();return
 }
 $('#nextStep').disabled=false
 $('#stage').textContent=(step+1)+' / '+lessons.length+'   '+lessons[step][0]
 const [wood,paperTone]=selectedTones()
 $('#lesson').textContent=step===0?'Print the '+paperTone+' panel and '+wood+' lattice as one front. The wood and washi effects are printed.':step===1?'Start with '+paperTone+' filament. Continue in '+wood+' on the same plate.':lessons[step][1].replace('K#','K'+(index+1))
 $('#backStep').disabled=!step
 $('#nextStep').textContent=step===lessons.length-1?'Done':'Next'
 progress=quiet.matches||!lessons[step][2]?1:0
 dirty=true;request()
}
function buildStation(){
 if(station)return
 station=new Group();station.rotation.y=-quarter;station.position.set(cx+1.99,2.92,z0);scene.add(station)
 function plank(x,y,z,w,h,d,material){
  const m=new Mesh(unit,material);m.position.set(x,y,z);m.scale.set(w,h,d);station.add(m)
 }
 // Back the bench with a cedar screen in the right bay.
 const strips=new Instances(unit,trim,14)
 for(let i=0;i<14;i++){
  dummy.position.set(-.786+i*.121,.52,-.634);dummy.scale.set(.014,1.68,.024)
  dummy.rotation.set(0,0,0);dummy.updateMatrix();strips.setMatrixAt(i,dummy.matrix)
 }
 station.add(strips)
 for(const h of [.17,.26,.96,1.05])plank(0,h,-.634,1.67,.018,.03,trim)
 plank(0,-.044,0,1.47,.088,.86,trim)
 plank(0,-.012,0,1.48,.025,.88,cedar)
 for(const x of [-.61,.61])for(const z of [-.32,.32])plank(x,-.39,z,.075,.69,.075,trim)
 plank(.3,.004,.04,.58,.008,.64,mat(0x779588,linen))

 kit=new Group();station.add(kit)
 magnets=new Group();kit.add(magnets)
 const nickel=new Standard({color:0xd1d1cc,metalness:.36,roughness:.31})
 for(const [x,y] of [[-36,18],[-36,-18],[36,0]]){
  const disc=new Mesh(new Cone(.003,.003,.003,32),nickel)
  disc.rotation.x=pi/2;disc.position.set(x*.001,y*.001,-.00481);magnets.add(disc)
 }
 const shadeMat=new Basic({map:fibreMap(true),transparent:true,opacity:.92,depthWrite:false})
 const foot=new Mesh(new Plane(.83,.71),shadeMat)
 foot.rotation.x=-pi/2;foot.position.set(-.302,.002,0);station.add(foot)
}
async function loadPrinter(){
 if(printer||printerLoading)return
 printerLoading=true
 try{
  const [body,rack]=await Promise.all([optional('printer'),import('./garden/reels.mjs?v=263').then(m=>m.rack())])
  if(body){
   rack.position.y=-.041
   rack.userData.setPair(materials.get(frames[index].name))
   body.add(rack);body.userData.feed=rack.userData.feed;body.userData.setPair=rack.userData.setPair;printer=body
  }
 }catch{printer=null}finally{printerLoading=false}
 $('#loadPrinter').hidden=!!printer
 if(printer){
  printer.scale.setScalar(.42);printer.position.set(-.302,.401,0)
  station.add(printer);dirty=true;request()
 }
}
function prepareKit(){
  kit.remove(magnets)
  kit.traverse(o=>o.material?.dispose())
  kit.clear()
  const front=new Group();front.name='Printed front';kit.add(front)
  for(const [i,source] of frames[index].children.slice(0,4).entries()){
   const part=source.clone();part.material=source.material.clone()
   if(i<2)front.add(part)
   else kit.add(part)
  }
  kit.add(magnets)
  kit.userData.photo=kit.children[2].position.clone()
  step=0;progress=1;kit.userData.design=index
  kit.visible=!!poseKit
  printer?.userData.setPair(materials.get(frames[index].name))
}
function workshop(show){
 working=show
 canvas.dataset.view=show?"workshop":"gallery"
 if(show){
  buildStation()
  station.visible=true
  if(kit.userData.design!==index)prepareKit()
  const saved=progress
  warmTools();notes();loadPrinter()
  progress=saved
 }
 guide.hidden=!show;updateSamples()
 if(!show&&guide.contains(document.activeElement))canvas.focus({preventScroll:true})
 dirty=true;request()
}
function atBench(dt){
 const move=(a,b,d)=>quiet.matches?b:a+Math.sign(b-a)*Math.min(Math.abs(b-a),dt*d)
 if(!poseKit||!kit.children.length)return
 kit.visible=true
 const printing=step===1||step===2
 const targetZoom=step>0&&pan>.6?1:0
 zoomStep=move(zoomStep,targetZoom,1.8)
 printingFocus=move(printingFocus,+printing,1.8)
 if(working&&progress<1)progress=move(progress,1,1/(lessons[step][2]||1))
 const zoom=ease(zoomStep),press=ease(printingFocus),aspect=camera.aspect,wide=aspect>1.35
 const overview=Math.min(3.8,Math.max(wide?1.76:1.88,1.85/aspect))
 const detail=(.72+.21*press)/Math.min(1,aspect)
 const d=overview*(1-zoom)+detail*zoom
 const raised=step===5?1-ease(progress):0
 const tilt=benchTilt=.36+zoom*(.74-.59*press-.39*raised)
 const center=(wide?.24:0)*(1-zoom)+zoom*(.30-.602*press+(wide?.15*d:0))
 const aimY=(wide?.34:.098)*(1-zoom)+zoom*(.049+.16*press-(wide?0:.139*d/Math.cos(tilt)))
 const dest=new V(cx+1.99-Math.cos(tilt)*d,2.92+aimY+Math.sin(tilt)*d,z0+center+.04*zoom*(1-press))
 camera.position.lerp(dest,pan)
 poseKit(kit,step,progress)
 if(zoomStep!==targetZoom||printingFocus!==+printing||working&&progress!==1)request()
}

$('#loadPrinter').onclick=()=>{warmTools();loadPrinter()}
$('#backStep').onclick=()=>{if(step){step--;notes()}}
$('#nextStep').onclick=()=>{if(step===lessons.length-1)returnGallery();else{step++;notes()}}
addEventListener('keydown',e=>{if($('#instant,.samples[open]'))return;if(working&&e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();returnGallery()}},true)

function size(){
 if(!innerWidth||!innerHeight)return
 camera.aspect=innerWidth/innerHeight
 if(flight||cruise){
  const distance=zoom*Math.max(30,34/camera.aspect)
  origin.set(distance*Math.sin(yaw),3.7+pitch*distance,distance*Math.cos(yaw))
 }
 turnResolution()
 renderer.setSize(innerWidth,innerHeight,false)
 const w=Math.min(touch?320:580,Math.round(innerWidth*(touch?.386:.5)))
 target.setSize(w,Math.min(900,Math.round(w/camera.aspect)))
 dirty=true;request()
}
function label(){

 document.body.classList.toggle('night',!!dark)
}
function illuminate(f){
 turf.material.color.setScalar(.78-.54*f)
 uniforms.light.value=f
 sky.intensity=1.36-f*.63
 sky.color.set(0xfff6e8).lerp(new Color(0x95bdff),f)
 sun.intensity=3.52-2.11*f-1.36*Math.sin(f*pi)
 sun.color.set(0xffd39b).lerp(new Color(0xa6c8ff),f)
 sun.color.lerp(new Color(0xff914b),Math.sin(f*pi)*.84)
 solar.set(.49-.23*f,.285-.51*ease(f/.65),-1).normalize()
 lunar.set(.71-.19*f,-.12+.46*ease((f-.25)/.75),-1).normalize()
 sun.position.copy(solar).lerp(lunar,ease((f-.31)/.36)).setLength(24)
 fallen.material.color.setScalar(1-.74*f)
 bloom.material.color.set(0xffffff).lerp(new Color(0x939bcc),f)
 for(const obj of [drift,fallen])obj.material.color.set(0xffcadc).lerp(new Color(0x574e73),f)
 drift.material.transparent=true;drift.material.alphaTest=0;drift.material.opacity=1-ease(f);drift.visible=f<1
}
let ceiling,rippleTick,turnScale=1
function turnResolution(){
 const ratio=Math.min(turnScale===2?2:touch?1:1.42,devicePixelRatio,Math.sqrt(1500000/(innerWidth*innerHeight)))
 renderer.setPixelRatio(ratio*Math.min(1,turnScale))
}
let assemblingFirstView=!!buffered
function request(){if(!assemblingFirstView&&!raf&&!document.hidden)raf=requestAnimationFrame(draw)}
function draw(now){
 if(window.castCovered)return
 raf=0
 if(departing)return
 // Hold one prepainted lake behind the shelf. Frame decoding may continue
 // without submitting a second animation loop before the reveal.
 if(!uncovered&&previous>=0&&!dirty)return
 const seconds=flight*openingTime
 const slow=automatic&&goal?ease((seconds-.82)/.47)*(1-ease((seconds-1.85)/.55)):0
 const dt=last?Math.min(.085,(now-last)*.001)*(1-.28*slow):0;last=now
 const before=age,changing=night!==dark
 if(!quiet.matches)clock+=dt
 age=quiet.matches?6:age+(uncovered?dt:0)
 if(automatic&&goal&&!quiet.matches&&before<5.1)age=buildAge(flight*openingTime+dt)
 const moving=(age!==before&&before<5.1)||previous<0||(age===0&&dirty)
 if(moving){
  const build=(age-.45)*1.15
  for(const [group,start] of construction)group.visible=build>start
  growGarden(lakeArrival&&!quiet.matches?0:automatic?build:4.48)
  assemble(build)
  seatDetails(build)
 }
 if(changing)night=quiet.matches?dark:night+Math.sign(dark-night)*Math.min(Math.abs(dark-night),dt*.30)
 const f=ease(night)
 if(changing||dirty)illuminate(f)
 const warmth=ease((age-1.02)/2.82)
 daylight.value=f
 if(changing||dirty||previous<0){
  for(const frame of frames){
   // Shared wood and inlay materials receive a soft local bounce.
   for(const part of frame.children.slice(0,-2)){
    const m=part.material
    m.emissive.copy(m.color).multiplyScalar(.235*f)
   }
   const portrait=frame.children.at(-2).material
   if(portrait.map){
    portrait.emissiveMap=portrait.map
    portrait.emissive.set(0xfff1e1).multiplyScalar(.38*f)
   }
  }
 }
 const indoors=ease((flight-.88)/.12)
 bayLight.color.set(0xffefd5).lerp(new Color(0x7faaff),f)
 bayLight.intensity=(3.7-.52*f)*warmth
 glow.color.set(0xffdfb3).lerp(new Color(0xf3b786),f)
 glow.intensity=(1.47-1.08*f)*warmth

 paper.emissive.set(0xff9949).multiplyScalar((1.14-1.07*indoors)*f*warmth+.225*(1-f))
 lamp.emissive.set(0xff882c).multiplyScalar(1.8*f*warmth)
 lamps.forEach(({shade,pool,model},i)=>{
  const strength=ease((age-.95-i*.23)/2.18)
  shade.emissive.set(0xffa04c).multiplyScalar((.07+2.14*f)*strength)
  if(model)model.material.emissive.copy(shade.emissive).multiplyScalar(1.45)
  if(pool)pool.intensity=5.2*f*strength
 })
 uniforms.t.value=clock
 if((flight<.83)&&f<1)flutter()
 const distance=zoom*Math.max(30,34/camera.aspect)*(1+.12*(1-ease(age/5)))
 const a=yaw+.075*(1-ease(age/5))
 camera.position.set(distance*Math.sin(a),3.7+pitch*distance,distance*Math.cos(a));camera.lookAt(0,3.7,0)
 camera.updateProjectionMatrix()
 travel(dt)
 slideScreens()
 if(flight===1&&!cruise)drawRoom(dt)
 if(revealGate&&!revealGate(quiet.matches||returning?3:flight*openingTime,f))revealGate=null
 jump(returning?returning.seconds+returning.time:automatic&&goal&&!quiet.matches?flight*openingTime:-1,f)
 dome.position.copy(camera.position)
 drift.visible=(flight<.83)&&f<1&&opening.value>1.12
 // Once indoors, cull everything beyond the back wall.
 sky.intensity=(1.36-f*.63)*(1-.41*indoors*f)
 sun.intensity=(3.52-2.11*f-1.36*Math.sin(f*pi))*(1-.69*indoors*f)
 const insideRoom=flight===1&&!cruise
 const outside=insideRoom&&separation(heading,2.52)<(camera.aspect>1.35?1.44:1.13)
 // Reduce fill rate only during a sustained turn. Restore fine detail at rest.
 const scale=insideRoom&&roomTurning&&!quiet.matches?(touch?.76:.82):insideRoom&&!working&&!outside?2:1
 if(scale!==turnScale){turnScale=scale;turnResolution()}
 const gardenVisible=!insideRoom||outside
 for(const object of [dome,hill,turf,bloom,wood,twigBatch,shadeCloud,fallen,...exteriorBatches]){
  if(object)object.layers.set(gardenVisible?0:1)
 }
 // Keep one continuous roof over the occupied room. The animated tile
 // courses all reference the same vertex and index buffers.
 if(courses.length===20&&insideRoom&&!ceiling){
  const first=courses[0]
  const geometry=new Geometry()
  for(const [key,attr] of Object.entries(first.geometry.attributes))geometry.setAttribute(key,attr)
  geometry.setIndex(first.geometry.index)
  ceiling=new Mesh(geometry,first.material);ceiling.position.set(cx,5.44,z0)
  ceiling.scale.set(8.15,3.36,9.64);ceiling.castShadow=ceiling.receiveShadow=true;scene.add(ceiling)
 }
 if(ceiling){
  // Looking squarely at the display, the roof is above the frustum
  // and occluded by the wall. Keep its silhouette on all outward turns.
  ceiling.visible=insideRoom&&(separation(heading,0)>.16||camera.fov>42||camera.aspect>2.3)
  for(const course of courses)course.layers.set(insideRoom?1:0)
 }
 if(insideRoom){
  if(!taskLight.parent)scene.add(taskLight)
  taskLight.intensity=2.1*pan
 }
 if(!insideRoom){
  if(taskLight.parent)scene.remove(taskLight)
  if(windowFrame)windowFrame.visible=false
  if(roomShelf)roomShelf.visible=false
  if(station)station.visible=false
 }
 const far=buffered&&flight===1&&!outside&&separation(heading,0)<.07?camera.position.distanceTo(gallery.position)+.6:450
 if(camera.far!==far){camera.far=far;camera.updateProjectionMatrix()}
 renderer.shadowMap.enabled=!(buffered&&flight===1)
 if(dirty||previous<0||((moving||changing)&&(!touch||clock-previousShadow>.115||night===dark&&changing||moving&&age>=5.1))){
  renderer.shadowMap.needsUpdate=true;previousShadow=clock
 }
 const seeWater=outside||flight<(automatic?.87:.71)
 if((!roomTurning||previous<0)&&(dirty||moving||changing||cruise||previous<0||outside&&!roomTurning&&clock-previous>.22)&&seeWater){
  mirror.copy(camera);mirror.position.y*=-1;const reflected=camera.getWorldDirection(new V());reflected.y*=-1
  mirror.up.set(0,1,0).applyQuaternion(camera.quaternion);mirror.up.x*=-1;mirror.up.z*=-1
  mirror.lookAt(reflected.add(mirror.position))
  const show=gallery.visible
  // From the bank the roof is occluded by the mound in the water pass.
  const hideRoof=!insideRoom&&automatic&&goal&&camera.position.z<9.4&&!renderer.shadowMap.needsUpdate
  if(hideRoof)for(const o of courses)o.layers.disable(0)
  gallery.visible=turf.visible=fallen.visible=drift.visible=false
  const showShelf=roomShelf?.visible
  if(roomShelf)roomShelf.visible=false
  water.visible=false;dome.position.copy(mirror.position)
  renderer.setRenderTarget(target);renderer.render(scene,mirror);renderer.setRenderTarget(null)
  if(roomShelf)roomShelf.visible=showShelf
  if(hideRoof)for(const o of courses)o.layers.enable(0)
  gallery.visible=show;turf.visible=true;fallen.visible=true;drift.visible=(flight<.83)&&f<1&&opening.value>1.12
  dome.position.copy(camera.position);water.visible=true;previous=clock
 }
 water.visible=seeWater
 if(closeUp)renderScroll(changing)
 else{
  if(hanging)hanging.current=false
  const undo=roomShelf?.visible&&!departing?globes.map((g,i)=>OrbMotion.accent(links[i],g)):null
  try{renderer.render(scene,camera)}finally{if(undo)for(const restore of undo)restore?.()}
 }
 if(insideRoom&&!outside)previous=clock
 clearTimeout(rippleTick)
 if(outside&&!quiet.matches&&!roomTurning&&!document.hidden)rippleTick=setTimeout(request,touch?100:65)
 dirty=false;$('#notice').hidden=true
 if((!quiet.matches&&(flight<1))||night!==dark||cruise||Math.abs(closeUp-Number(inspect))>.0005||Math.abs(index-selection)>.0005)request()
}
window.collectionTheme.bind(mode,value=>{dark=Number(value);label();request();host?.syncLight?.(value)})
const fingers=new Map()
let tapped,turning
function overCopy(x,y){
 if(!inspect||closeUp<.98||!hanging)return false
 const unit=innerHeight/(.728*hanging.view.position.z)
 return Math.abs(x-innerWidth*.5)<.18*unit&&Math.abs(y-innerHeight*.5-.012*unit)<.175*unit
}
function spin(x,y){
 const pivot=hanging.pivot
 pivot.rotateOnWorldAxis(new V(0,1,0),x)
 pivot.rotateOnWorldAxis(new V(1,0,0),y)
 request()
}
canvas.addEventListener('pointerup',e=>{
 if(!tapped||cruise||lakeArrival)return
 const dx=tapped[0]-e.clientX,dy=tapped[1]-e.clientY
 if(turning?.id===e.pointerId){
  if(turning.moved)return
  if(Math.hypot(dx,dy)<=9)editSelected()
  return
 }
 if(dragRoom){
  const d=dragRoom;dragRoom=null
  // Slow drags can rest between views. A confident flick from an
  // aligned view lands on the adjacent one, even with sparse events.
  const velocity=performance.now()-d.time<115?d.speed:0
  const travelled=heading-d.start
  if(Math.abs(d.start-Math.round(d.start))<.025&&Math.abs(travelled)>.22&&Math.abs(travelled)<1.3&&
     (Math.abs(velocity)>.13||Math.abs(travelled)>.57)){
   faceRoom(nextBay(Math.round(d.start),Math.sign(travelled)));return
  }
  const end=heading+velocity
  const nearest=Math.round(end)
  faceRoom(wrapRoom(nearest)!==3&&Math.abs(end-nearest)<.31?nearest:end)
  return
 }
 if(inspect&&flight===1&&Math.abs(dx)>Math.max(29,Math.abs(dy)*1.25)){across(Math.sign(dx));return}
 if(working||Math.hypot(dx,dy)>9)return
 if(!flight){tour(true);return}
 if(flight!==1)return
 if(inspect){inspect=false;refresh();request();return}
 if(separation(heading,2)<.08&&roomShelf){
  for(let i=0;i<2;i++){
   const [x,y]=worldPoint(i)
   if(Math.hypot(x-e.clientX,y-e.clientY)<orbSize()*.52)return goWorld(i)
  }
  return
 }
 if(separation(heading,0)>.24)return
 let distance=Infinity,id=-1
 frames.forEach((frame,i)=>{
  const p=gallery.localToWorld(frame.position.clone().add(frame.userData.center)).project(camera)
  const d=Math.hypot((1+p.x)*innerWidth/2-e.clientX,(1-p.y)*innerHeight/2-e.clientY)
  if(d<distance){distance=d;id=i}
 })
 if(id>=0&&distance<Math.min(innerHeight*.11,innerWidth*.21)){
  index=id;inspect=true;refresh();request()
 }
})
function measure(){
 const [[x,y],[u,v]=[x,y]]=fingers.values()
 return [(x+u)/2,(y+v)/2,Math.hypot(u-x,v-y)]
}
function orbit(dx,dy,scale=1){
 if(flight||cruise||lakeArrival)return
 yaw-=dx*.006;pitch=Math.max(.02,Math.min(.78,pitch+dy*.003))
 zoom=Math.max(.33,Math.min(1.55,zoom*scale,95/Math.max(30,34/camera.aspect)))
 dirty=true;request()
}
canvas.onpointerdown=e=>{
 if(departing)return
 canvas.setPointerCapture(e.pointerId)
 fingers.set(e.pointerId,[e.clientX,e.clientY])
 tapped=fingers.size===1?[e.clientX,e.clientY]:null
 turning=tapped&&overCopy(...tapped)?{id:e.pointerId,moved:false}:null
}
canvas.onpointermove=e=>{
 if(!fingers.has(e.pointerId))return
 const [x,y,d]=measure();fingers.set(e.pointerId,[e.clientX,e.clientY]);const [u,v,r]=measure()
 if(turning?.id===e.pointerId&&inspect){
  if(!turning.moved&&Math.hypot(u-tapped[0],v-tapped[1])<4)return
  const gain=2*pi/Math.max(230,Math.min(innerWidth,innerHeight)*.96)
  spin((u-x)*gain,(v-y)*gain);turning.moved=true
  return
 }
 if(flight===1&&uncovered&&!cruise&&!inspect&&!closeUp&&tapped&&fingers.size===1){
  if(!dragRoom&&Math.abs(u-tapped[0])<Math.max(6,Math.abs(v-tapped[1])))return
  const now=performance.now(),delta=(x-u)/Math.min(innerWidth*.67,470)
  const elapsed=Math.max(16,now-(dragRoom?.time??now))
  dragRoom={start:dragRoom?.start??heading,time:now,speed:Math.max(-.34,Math.min(.34,delta*90/elapsed+(dragRoom?.speed??0)*.28))}
  destination=heading+=delta;request();return
 }
 orbit(u-x,v-y,d&&r?d/r:1)
}
canvas.onpointercancel=canvas.onlostpointercapture=canvas.onpointerup=e=>{fingers.delete(e.pointerId);if(dragRoom){dragRoom=null;faceRoom(heading)}if(turning?.id===e.pointerId)turning=null}
function across(direction){
 if(cruise||lakeArrival||!uncovered)return
 if(!flight){if(direction>0)tour(true);return}
 if(inspect){
  index=(index+direction+frames.length)%frames.length
  dirty=true;refresh();request()
 }else if(!closeUp){
  faceRoom(nextBay(destination,direction))
 }
}
// A horizontal stroke over the instruction card still turns the room.
// Keep vertical scrolling and taps on its step controls native.
let cardTouch
guide.addEventListener('pointerdown',e=>{cardTouch=[e.clientX,e.clientY]})
guide.addEventListener('pointercancel',()=>cardTouch=null)
guide.addEventListener('pointermove',e=>{
 if(!cardTouch||!e.isPrimary||fingers.size)return
 const dx=cardTouch[0]-e.clientX,dy=cardTouch[1]-e.clientY
 if(Math.abs(dx)<Math.max(9,Math.abs(dy)*1.3))return
 // Transfer the gesture before hiding the card so subsequent motion
 // and release use the same room inertia as a drag on the scene.
 canvas.setPointerCapture(e.pointerId)
 tapped=cardTouch;cardTouch=null
 fingers.set(e.pointerId,tapped)
 canvas.onpointermove(e)
})
guide.addEventListener('pointerup',e=>{
 if(!cardTouch)return
 const dx=cardTouch[0]-e.clientX,dy=cardTouch[1]-e.clientY
 cardTouch=null
 if(Math.abs(dx)>Math.max(45,Math.abs(dy)*1.3)){
  const blockClick=event=>{event.preventDefault();event.stopPropagation()}
  guide.addEventListener('click',blockClick,{capture:true,once:true})
  setTimeout(()=>guide.removeEventListener('click',blockClick,true),350)
  across(Math.sign(dx))
 }
})
guide.addEventListener('wheel',e=>{
 if(Math.abs(e.deltaX)>Math.abs(e.deltaY))canvas.onwheel(e)
},{passive:false})
let wheelX=0,wheelDone=false,resetWheel
canvas.onwheel=e=>{
 e.preventDefault()
 if(!flight&&Math.abs(e.deltaY)>Math.abs(e.deltaX)){orbit(0,0,Math.exp(.001*e.deltaY));return}
 clearTimeout(resetWheel)
 resetWheel=setTimeout(()=>{wheelDone=false;wheelX=0},165)
 if(wheelDone)return
 wheelX+=(Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY)*(e.deltaMode?18:1)
 if(Math.abs(wheelX)>32){wheelDone=true;across(Math.sign(wheelX))}
}
addEventListener('keydown',e=>{if($('#instant,.samples[open]'))return;
 if(e.defaultPrevented||e.altKey||e.metaKey||e.ctrlKey)return
 if(inspect&&hanging&&window.RoomControls.inspect(e,spin,()=>{
  hanging.pivot.quaternion.identity();request()
 }))return
 if(e.key==='Escape'&&!inspect&&flight===1&&separation(heading,2)<.08){
  e.preventDefault();returnGallery();canvas.focus({preventScroll:true});return
 }
 if(e.key==='Escape'&&inspect){
  e.stopImmediatePropagation();e.preventDefault();inspect=false;refresh();request();return
 }
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
  e.preventDefault();across(e.key==='ArrowRight'?1:-1)
 }else if(e.key==='Enter'&&e.target===canvas){
  e.preventDefault()
  if(!flight)tour(true)
  else if(working)returnGallery()
  else if(separation(heading,2)<.08)links[0].focus()
  else if(separation(heading,0)>.24)return
  else if(!cruise){inspect=!inspect;refresh();request()}
 }
},true)

canvas.onkeydown=e=>{
 if(e.defaultPrevented)return
 const dir={ArrowLeft:[20,0],ArrowRight:[-20,0],ArrowUp:[0,14],ArrowDown:[0,-14],'+':[0,0,.91],'-':[0,0,1.1]}[e.key]
 if(dir){e.preventDefault();orbit(...dir)}
}
addEventListener('resize',size)
document.addEventListener('visibilitychange',()=>{last=0;request()})
quiet.addEventListener('change',()=>{dirty=true;request()})
canvas.addEventListener('webglcontextrestored',()=>{dirty=true;request()})
if(buffered){
 // Render the interactive destination during playback. Do not run two
 // copies of the same camera flight or wait on a hidden lake pass.
 await prepare()
 if(!frames.length){host?.failIsland?.();throw Error("Frame packet unavailable")}
 flight=goal=1;automatic=true;age=6
 assemblingFirstView=false
}
lakeArrival=arrival&&!buffered
uncovered=!arrival
if(arrival)document.body.classList.add('flying')
label();size()
requestAnimationFrame(()=>{
 if(!navigator.connection?.saveData||arrival)prepare()
 if(arrival)requestAnimationFrame(async()=>{
  if(fromShelf&&!await host.enterIsland())return
  document.body.classList.remove('flying')
  lakeArrival=false;uncovered=true;automatic=true;last=0
  if(buffered){refresh();request()}else tour(true)
 })
})
// Temporary CI selection probe, removed in the next commit.
