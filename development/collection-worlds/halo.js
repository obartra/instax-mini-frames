import {counterGLSL,workshopGLSL} from './counter'
import * as T from 'three'
const {smoothstep:s,clamp}=T.MathUtils
const query=new URLSearchParams(location.search)
const still=query.get('shot')
import {loungeLens} from './framing.mjs'
// A high dynamic range studio for the rolled chrome and glossy polymer.
// Long strips on either side and the cool window are visible in the bevels.
export function lightBox(){
 const W=512,H=256,data=new Uint16Array(W*H*4)
 const bell=(a,w)=>Math.exp(-a*a/(w*w))
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const u=x/W,v=y/H
  const warm=.035+bell(v-.255,.12)*.54+bell(v-.73,.036)*2.2+
   (bell(u-.522,.009)+bell(u-.935,.015)+bell(u-.308,.006))*bell(v-.54,.17)*13+
   bell(v-.51,.006)*3+bell(v-.89,.062)*4
  const sky=bell(v-.6,.115)*(bell(u-.244,.094)+bell(u-.85,.053))
  const silk=bell(u-.69,.032)*bell(v-.64,.085)*4
  const i=(y*W+x)*4
  ;[warm+sky*.2+silk,warm*.63+sky*.72+silk,warm*.37+sky*1.74+silk,1].forEach((n,k)=>data[i+k]=T.DataUtils.toHalfFloat(n))
 }
 const map=new T.DataTexture(data,W,H,T.RGBAFormat,T.HalfFloatType)
 map.mapping=T.EquirectangularReflectionMapping;map.needsUpdate=true;return map
}

export async function lounge(){
 const loader=new T.TextureLoader()
 async function loadBay(id){
  const map=await loader.loadAsync(id+'-bay.webp')
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=4
  return map
 }
 const bg=await loadBay('earth')
 const clip=new T.Plane(new T.Vector3(0,-1,0),-1.74)
 const stage=new T.Scene(),screen=new T.Camera()
 let tex=new T.WebGLRenderTarget(2,2,{colorSpace:T.SRGBColorSpace,samples:devicePixelRatio<1.45?4:0,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter})
 const spots=Array.from({length:4},()=>new T.Vector4())
 const swatches=spots.map(()=>new T.Color())
 // Intersect the eye-to-foot rays with the counter. The imported
 // housings have different pivots, so keep the two feet independent.
 const printerPads=new T.Vector4(-1.2,.85,1.2,.85),filePads=new T.Vector4(-1,0,1,0)
 const pad=new T.Vector3()
 function supports(root,files=false){
  const mount=root?.userData.support
  if(!mount)return
  const {node,x,y,z}=mount
  const out=files?filePads:printerPads
  for(let i=0;i<2;i++){
   pad.set(i?x:-x,y,z).multiply(node.scale).applyQuaternion(node.quaternion)
   pad.y+=node.position.y
   const k=-1.74/pad.y
   out.setComponent(2*i,pad.x*k)
   out.setComponent(2*i+1,6.4+(pad.z-6.4)*k)
  }
 }
 const U={printerPads:{value:printerPads},filePads:{value:filePads},spots:{value:spots},swatches:{value:swatches}}
 let count=0
 function shadow(x,y,d,color){
  if(count>=4)return
  spots[count].set(x,y,d,1)
  swatches[count++].set(color)
 }
 for(const [k,value] of Object.entries({room:bg,moonBay:bg,barBay:bg,night:0,objects:tex.texture,outgoing:tex.texture,slide:-1,span:1,lens:new T.Vector4(),build:new T.Vector3(0,1,.5),dolly:0,aperture:0,port:new T.Vector4(),shot:0,pulse:0,level:0,land:0,focus:0,sparkTime:0,tint:0}))U[k]={value}
 let dirty
 for(const name of ['moon','bar'])loadBay(name).then(map=>{
  U[name+'Bay'].value=map;dirty?.()
 }).catch(err=>console.warn('Diner wall unavailable',err))
 const mat=new T.ShaderMaterial({depthWrite:false,depthTest:false,uniforms:U,vertexShader:`
 varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
 varying vec2 v;
 uniform sampler2D room,objects,outgoing;
 uniform float slide,span;
 vec4 plate(vec2 uv,float lod){
  if(slide<0.)return textureLod(objects,uv,lod);
  vec2 left=uv+vec2(span*slide,0.);
  vec2 right=uv-vec2(span*(1.-slide),0.);
  vec4 a=left.x>=0.&&left.x<=1.?textureLod(outgoing,left,lod):vec4(0.);
  vec4 b=right.x>=0.&&right.x<=1.?textureLod(objects,right,lod):vec4(0.);
  return a*(1.-b.a)+b;
 }
 uniform vec4 port,lens,spots[4];uniform vec3 swatches[4];
 uniform vec3 build;
 uniform float dolly,aperture,shot,pulse,level,land,focus,sparkTime,tint;
 float sq(float k){return k*k;}
 float bell(float x){return exp(-x*x);}
 float hash(vec2 a){return fract(52.982*fract(dot(a,vec2(.06711,.005837))));}
 ${counterGLSL}
 void main(){
  float a=lens.x,z=lens.y;vec2 center=lens.zw;
  vec2 xy=(v-center)*vec2(a,1.)*z;
  ${workshopGLSL}
  if(v.y<.303){
   for(int j=0;j<4;j++){
    vec4 spot=spots[j];
    if(spot.w==0.)continue;
    float dy=.18+.064*(.6-spot.y);
    float off=(v.x-spot.x)*a/max(.01,spot.z);
    float low=smoothstep(.23,.72,spot.y);
    col*=1.-(.12+.55*low)*bell(off*2.53)*bell((v.y-dy)*54.);
    col+=swatches[j]*.22*low*bell(off*3.)*bell((v.y-dy+.087)*19.);
   }
  }
  float r=length(table*vec2(.87,1.));
  col+=vec3(1.,.36,.044)*metal*pulse*(.65*bell((r-1.58)*32.)+.19*bell((r-1.58)*2.)+.15*bell(table.y-.5));
  vec4 fg=plate(v,0.);
  if(build.y<1.&&build.x!=0.&&abs(v.x-build.z)<.53){
   float band=build.y*1.14-.055-v.y;
   float light=bell(34.*band)*sin(3.14159*build.y);
   float outline=abs(dFdx(fg.a))+abs(dFdy(fg.a));
   vec3 neon=build.x>0.?vec3(.34,1.,.95):vec3(1.,.59,.18);
   float show=smoothstep(-.05,.044,band);
   fg.rgb=mix(neon*fg.a,fg.rgb,smoothstep(-.035,.11,band));
   fg*=show;
   col+=neon*(light*.065+min(1.,outline)*(1.-show)*sin(3.14159*build.y)*.65);
  }
  if(fg.a>.0){
   fg.rgb=pow(fg.rgb,vec3(1.14))*vec3(1.,.92,.83);
   fg.rgb*=1.-pulse*.55*(1.-smoothstep(-1.,-.78,xy.y*5.64))*(1.-smoothstep(1.,1.3,w));
  }
  // Resolve the case outward from the receiver in two induction bands.
  // Restrict the reveal to the cabinet render target, never the live frames.
  if(pulse>.001){
   float localY=xy.y*(6.4-clamp(faceDepth,.12,1.22))-.24;
   float field=level-abs(localY)-.067*sq(xy.x*5.84);
   float scan=.5+.5*cos(localY*188.+sparkTime*8.);
   float energy=bell(field*6.)*(.38+.62*scan);
   fg.rgb=mix(fg.rgb,vec3(1.,.52,.13)*fg.a,energy*.65);
   fg*=smoothstep(-.024,.02,field+(.5-grain)*.039);
  }
  // A machined collar set into the counter. The far wall catches the
  // lamp, the front bevel catches the window, and the bore stays dark.
  vec2 uv=(v-port.xy)*vec2(a,1.)/max(port.z,.01);
  if(aperture>.001&&abs(uv.x)<.92&&abs(uv.y)<.48){
   vec2 e=uv*vec2(1.54,7.7);
   float r=length(e),angle=atan(e.y,e.x+.00001);
   float aa=clamp(fwidth(r)*.54,.006,.085);
   float hot=port.w;
   vec3 amber=vec3(1.,.265,.032),gold=vec3(1.,.63,.29);
   float glint=pow(abs(cos(angle*3.+.28)),16.)+.7*bell((e.x+.38)*13.);
   vec3 collar=vec3(.058,.022,.012)+gold*(.07+.19*cos(angle*5.)*.5+glint*.63);
   collar*=.42+bell((r-.939)*32.)+.26*cos(78.*r);
   collar+=vec3(1.,.91,.76)*(.34+glint)*bell((r-.976)*44.);
   collar+=gold*.44*bell((r-.825)*48.);
   collar+=gold*(.29+hot)*smoothstep(.90,.995,cos(32.*angle))*bell((r-.881)*30.);
   float pit=length(e-vec2(0.,-.33));
   vec3 bore=vec3(.004,.001,.001)+amber*(.066+.17*glint)*smoothstep(.66,.87,pit);
   bore+=amber*(.34+hot*2.)*bell((pit-.874)*25.);
   bore+=gold*hot*bell(e.y*7.)*bell(e.x*1.46)*2.;
   vec3 metal=mix(bore,collar,smoothstep(.807-aa,.807+aa,r));
   vec3 desk=col*(1.-.74*bell(length(e+vec2(0.,.21))*.94));
   desk=mix(desk,metal,1.-smoothstep(1.-aa,1.+aa,r));
   desk+=amber*hot*(.27*bell(r*1.6)+.21*bell(uv.x*4.)*bell((uv.y+.16)*7.));
   col=mix(col,desk,aperture);
  }
  col=col*(1.-fg.a)+fg.rgb;
  if(pulse>.001){
   float x=xy.x*5.86;
   float depth=6.4-clamp(faceDepth,.12,1.22);
   float h=(abs(xy.y*depth-.24)+.067*x*x-level)/depth;
   float back=(abs(xy.y*7.1-.24)+.067*x*x-level)/7.1;
   float band=1.-smoothstep(1.41,1.49,abs(x+.22*abs(tint)));
   float rear=bell(back*520.)*(1.-fg.a);
   float heat=(2.9*bell(h*625.)+1.2*rear+.95*bell(h*188.)+.47*bell(h*48.)+.105*bell(h*14.))*band;
   float side=abs(x-.5*sin(tint))/cos(tint);
   float edge=bell((side-1.245)*18.);
   float trace=bell((side-1.23)*490.)*smoothstep(-.001,.01,h)*exp(-max(0.,h)*28.);
   vec2 grid=vec2(x*41.,h*84.-sparkTime*.91);
   vec2 cell=floor(grid);
   float seed=hash(cell);
   vec2 local=fract(grid)-vec2(.14+.72*seed,.5);
   float spark=exp(-dot(local,local)*36.)*step(.908,seed)*exp(-abs(h)*23.);
   heat+=band*step(0.,h)*(spark*4.+.53*step(.88,hash(vec2(cell.x,11.)))*bell(local.x*21.)*exp(-abs(h)*39.));
   heat+=trace+edge*bell(h*20.)*.84+.12*bell(h*154.)*bell(x*.52);
   col+=pulse*vec3(1.,.39,.052)*heat;
   col+=pulse*vec3(1.,.92,.67)*band*bell(h*590.);
   col+=pulse*vec3(.55,.147,.023)*edge*fg.a;
  }
  col+=.005*(grain-.5);
  gl_FragColor=vec4(col,1.);
  #include <colorspace_fragment>
 }`})
 const quad=new T.Mesh(new T.PlaneGeometry(2,2),mat);quad.frustumCulled=false;stage.add(quad)
 const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
 let skip=reduced||!!location.hash&&location.hash!=='#gallery'||still==='end'
 let start,last,time=0,p=skip?1:0,shift=0,crop=.72,rise=0,opening=false
 let fast=false
 try{fast=sessionStorage.getItem('haloSeen')==='yes'&&!query.has('replay')}catch{}
 for(const type of ['wheel','pointerdown','keydown'])window.addEventListener(type,()=>{skip=true},{capture:true,once:true,passive:true})
 const size=new T.Vector2(),pos=new T.Vector3()
 function update(cam,v,h,redraw,zoom=1,x=0,l=.72,y=0){
  shift=x;crop=l;rise=y
  cam.position.set(0,0,6.4);cam.lookAt(0,0,0)
  cam.setViewOffset(cam.aspect,1,-x*cam.aspect,y,cam.aspect,1)
  cam.fov=2*Math.atan(l/2)*180/Math.PI;cam.updateProjectionMatrix()
  opening=false;U.tint.value=0;U.aperture.value=0
  return 1
 }
 // Recompose the live shot after world-space placements have been resolved.
 // The counter aperture, shadows and lens all follow the same transform.
 function reframe(cam,amount,orbit=false){
  if(!amount)return
  const a=cam.aspect,wide=a>=1.2
  const fit=wide?Math.min(.87,(orbit?.50:.54)*a):orbit?Math.min(.91,.45/a):Math.min(.68,.42/a)
  const scale=1-amount*(1-fit)
  const dx=wide?(orbit?.176:.092)*amount:0,dy=wide?0:.235*amount
  const x=v=>.5+(v-.5)*scale+dx,y=v=>.5+(v-.5)*scale+dy
  shift=shift*scale+dx;rise=rise*scale+dy;crop/=scale
  cam.setViewOffset(a,1,-shift*a,rise,a,1)
  cam.fov=2*Math.atan(crop/2)*180/Math.PI;cam.updateProjectionMatrix()
  const port=U.port.value
  port.set(x(port.x),y(port.y),port.z*scale,port.w)
  for(let j=0;j<count;j++){
   const spot=spots[j]
   spot.set(x(spot.x),y(spot.y),spot.z*scale,spot.w)
  }
 }
 function arrive(cam,now,cancel){
  if(skip){p=1;return false}
  if(!start)start=now
  if(cancel)skip=true
  if(last&&!document.hidden)time+=Math.min(now-last,245)
  last=now
  p=skip?1:still==='mid'?.565:still==='rise'?.816:Math.min(1,time/(fast?1520:4070))
  if(p>=1){try{if(!skip)sessionStorage.setItem('haloSeen','yes')}catch{}skip=true;return false}
  const k=s(p,.035,.94),lens=loungeLens(cam.aspect)
  update(cam,1,1,null,1,lens.shift*k,lens.crop*(1.13-.13*k),.046*s(cam.aspect,.86,1.48)*k)
  opening=true
  clip.constant=5
  return true
 }
 // The orbit, cursor and shadows move independently of the lit enclosure.
 let cache=null
 function compose(gpu,cam,cabinet,show=true,key=null,renderSeats=null){
  if(key===null&&!opening&&!show)U.tint.value=0
  const u=opening?p:1,beam=s(u,.12,.29)*(1-s(u,.57,.68))
  const previous=gpu.getRenderTarget()
  gpu.getDrawingBufferSize(size)
  if(previous)size.set(previous.width,previous.height)
  if(tex.width!==size.x||tex.height!==size.y){cache=null;tex.setSize(size.x,size.y)}
  const a=cam.aspect
  const ratio=clamp(shift/loungeLens(a).shift,0,1)
  if(key===null||key!==cache){
   cache=key
   gpu.setRenderTarget(tex)
   gpu.setClearColor(0,0);gpu.clear()
   if(show&&u>.24){
    if(!opening)clip.constant=5
    gpu.clippingPlanes=[clip]
    if(renderSeats)renderSeats()
    else gpu.render(cabinet,cam)
    gpu.clippingPlanes=[]
   }
  }
  gpu.setRenderTarget(previous)
  gpu.setClearColor(0,1);gpu.clear()
  U.lens.value.set(a,crop,.5+shift,.5+rise)
  U.shot.value=s(u,.035,.94);U.pulse.value=beam;U.level.value=2.37*s(u,.24,.655)
  U.land.value=s(u,.48,.63);U.focus.value=1-clamp(ratio,0,1)
  U.sparkTime.value=reduced?0:time*.00175
  for(let j=count;j<4;j++)spots[j].w=0
  count=0
  gpu.render(stage,screen);gpu.clearDepth()
 }
 // The final full-screen pass never needs MSAA. Keep full resolution
 // when slow devices drop the extra render-target samples.
 function reduceSamples(){
  if(!tex.samples||query.get('quality')==='ultra')return
  tex.dispose();tex.samples=0;cache=null
 }
 // Keep the empty cabinet and destination in separate GPU buffers for the
 // duration of the move. The diner travels at its own, slower parallax rate.
 function beginPan(reverse=false){
  const left=tex,origin=U.lens.value.clone(),yaw=U.tint.value
  tex=left.clone();tex.samples=0;cache=null
  U.objects.value=tex.texture;U.outgoing.value=left.texture
  const token={}
  return {
   paint(gpu,cam,scene,t){
    const lens=new T.Vector4(cam.aspect,crop,.5+shift,.5+rise)
    const saved=[shift,crop,rise]
    lens.lerpVectors(origin,lens,t)
    shift=lens.z-.5;crop=lens.y;rise=lens.w-.5
    U.span.value=reverse?-1.02:1.02
    U.slide.value=t;U.dolly.value=reverse?1-t:t;U.tint.value=yaw*(1-t)
    compose(gpu,cam,scene,true,token)
    ;[shift,crop,rise]=saved
   },
   end(){
    U.slide.value=-1;U.dolly.value=reverse?0:1;U.tint.value=0;cache=null
    tex.dispose();tex=left;U.objects.value=U.outgoing.value=left.texture
   }
  }
 }
 return {supports,onWall(fn){dirty=fn},lighting(k){U.night.value=k;cache=null},scan(n,u,center=.5){U.build.value.set(n,u,center)},reframe,beginPan,reduceSamples,traverse(k){U.dolly.value=k},gate(x,y,r,k,amount){U.aperture.value=amount;U.port.value.set(x,y,r,k)},yaw(v){U.tint.value=v},invalidate(){cache=null},shadow,update,arrive,clip,compose,get progress(){return p},get freeze(){return !skip&&(still==='mid'||still==='rise')},get opening(){return opening}}
}
