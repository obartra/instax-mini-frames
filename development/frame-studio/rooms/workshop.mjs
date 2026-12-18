import * as T from 'three';
// Back edge of the bench, portrait focus, visible width and location of the near prop.
const views={
 'space-age':[.69,.5,.78,.74,.11],rococo:[.68,.46,.68,.17,.36],
 brutalist:[.60,.62,.76,.79,.53],kumiko:[.57,.43,.72,.21,.48],
 'greco-roman':[.59,.45,.80,.1,.27],
 C01:[.64,.59,.72,.77,.55],C02:[.66,.55,.73,.85,.48],
 C03:[.74,.58,.84,.17,.3],C04:[.61,.39,.72,.13,.48],
 C05:[.71,.42,.83,.90,.49],C06:[.59,.59,.76,.85,.35],
 C07:[.66,.40,.72,.16,.46],C08:[.60,.39,.75,.10,.47]
};
let load;
export function mountWorkshop(key){
 if(!views[key])return;
 load??=createRoom();
 load(key)
}
function createRoom(){
const $=id=>document.getElementById(id), room=$('workRoom'),bench=$('bench'),journey=$('journey'),studio=$('studio');
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
const renderer=new T.WebGLRenderer({powerPreference:'low-power',antialias:false});
const scene=new T.Scene(),camera=new T.PerspectiveCamera(44,1,.1,20);
const images=new T.TextureLoader(), U={dayTex:{value:null},nightTex:{value:null},mixLight:{value:0},eye:{value:0}};
const geo=new T.PlaneGeometry(1,1,160,96);
const mat=new T.ShaderMaterial({uniforms:U,vertexShader:`
varying vec2 coord;
void main(){coord=vec2(uv.x,uv.y*1.17);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
`,fragmentShader:`
uniform sampler2D dayTex,nightTex;
uniform float mixLight,eye;
varying vec2 coord;
void main(){
 vec2 p=coord; p.y=1.-abs(1.-p.y);
 float top=1.-smoothstep(.974,1.093,coord.y);
 vec3 d=texture2D(dayTex,p).rgb,n=texture2D(nightTex,p).rgb;
 vec3 c=mix(d,n,mixLight);
 float desk=1.-smoothstep(.27,.30,p.y);
 float line=p.x-.54+.16*eye;
 c+=vec3(.15,.092,.045)*exp(-line*line*80.)*desk*(1.-mixLight*.65)*c;
 gl_FragColor=vec4(c*top,1.);
 #include <colorspace_fragment>
}`});
scene.add(new T.Mesh(geo,mat));
const lerp=T.MathUtils.lerp,smooth=T.MathUtils.smoothstep;
let key,active=false,frame=0,x=0,y=0,tx=0,ty=0,target=0,ready=false;
function request(){if(!frame&&active&&ready)frame=requestAnimationFrame(draw)}
function draw(){
 frame=0;if(!active||!bench.open||document.hidden||!room.clientHeight)return;
 x=lerp(x,tx,reduced.matches?1:.16);y=lerp(y,ty,reduced.matches?1:.16);
 const light=U.mixLight;light.value=lerp(light.value,target,reduced.matches?1:.11);
 camera.position.set(x*.128,y*.065,0);camera.setViewOffset(1,1,-camera.position.x/(camera.aspect*3.25),camera.position.y/3.25,1,1);
 camera.aspect=room.clientWidth/room.clientHeight;camera.updateProjectionMatrix();
 U.eye.value=x;renderer.render(scene,camera);
 if(Math.abs(x-tx)+Math.abs(y-ty)+Math.abs(target-light.value)>.002)request()
}
function resize(){
 const w=room.clientWidth,h=room.clientHeight;if(!key||!w||!h)return;
 const a=w/h,portrait=matchMedia('(orientation:portrait) and (max-width:840px)').matches;
 camera.aspect=a;
 const ratio=Math.min(2,devicePixelRatio,Math.sqrt(980000/(w*h)));
 renderer.setSize(Math.round(w*ratio),Math.round(h*ratio),false);
 const [edge,focus,span,propX,propY]=views[key];
 const {uv,position}=geo.attributes;
 for(let i=0;i<uv.count;i++){
  const u=uv.getX(i),v=1-1.17*uv.getY(i);
  const lamp=1-smooth(Math.hypot((u-propX)*1.64,v-propY),.16,.23);
  const wall=3.95+1.14*(1-smooth(Math.hypot((u-focus)*2,v-edge),.54,.77))+.65*(1-smooth(u,.12,.25));
  const depth=lerp(lerp(wall,3.41,lamp),4.12-(v-edge)*3.6,smooth(v,edge-.05,edge+.045));
  let sx=u,sy=v;
  if(portrait&&key!=='space-age'){
   const width=Math.min(span,.90*a);
   const center=T.MathUtils.clamp(focus,width/2+.02,.98-width/2);
   sx=.5+(u-center)/width;
   const horizon=Math.min(.66,edge+.052);
   sy=v<edge?.07+(horizon-.07)*v/edge:horizon+(1.04-horizon)*(v-edge)/(1-edge);
  }else if(portrait){
   sx=.5+(u-.5)*1.55-.17*(smooth(u,.22,.735)-.5)*2;
   sx=lerp(sx,.5+(u-.5)*1.29,smooth(v,.71,.83));
   sy=.09+v*.834+.11*smooth(v,.67,1)-.046*Math.max(0,Math.sin(v*4.5))*(1-smooth(v,.48,.67))*smooth(u,.32,.67);
  }else{
   sx=u*Math.max(1,1.68/a);sy=(v-.5)*Math.max(1,a/2.04)+.5;
  }
  position.setXYZ(i,(sx-.5)*.80805*a*depth,(.5-sy)*.80805*depth,-depth);
 }
 position.needsUpdate=true;geo.computeBoundingSphere();request()
}
function sync(){target=Number(studio.dataset.light==='night');if(!active)U.mixLight.value=target;request()}
new ResizeObserver(resize).observe(room);
new MutationObserver(sync).observe(studio,{attributes:true,attributeFilter:['data-light']});
document.addEventListener('visibilitychange',request);
bench.addEventListener('pointermove',e=>{if(active&&!reduced.matches&&e.pointerType==='mouse'){tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1;request()}},{passive:true});
bench.addEventListener('pointerleave',()=>{tx=ty=0;request()});
journey.addEventListener('scroll',()=>{if(active&&!reduced.matches){tx=.73*Math.sin(journey.scrollTop/490);ty=.45*Math.sin(journey.scrollTop/310);request()}},{passive:true});
room.appendChild(renderer.domElement)
let ticket=0;
renderer.domElement.addEventListener('webglcontextlost',()=>bench.classList.remove('orbit'))
renderer.domElement.addEventListener('webglcontextrestored',()=>{if(active){bench.classList.add('orbit');resize()}})
new MutationObserver(()=>{
 if(!bench.open||bench.dataset.room!==key){
  active=false;bench.classList.remove('orbit')
 }else if(ready){active=true;bench.classList.add('orbit');resize();sync()}
}).observe(bench,{attributes:true,attributeFilter:['open','data-room']})
return async roomKey=>{
 if(key===roomKey&&ready){active=true;bench.classList.add('orbit');resize();sync();return}
 const requestId=++ticket;key=roomKey;ready=active=false;
 bench.classList.remove('orbit');
 x=y=tx=ty=0;
 const pair=await Promise.all(['day','night'].map(name=>images.loadAsync('hours/work/'+key+'-'+name+'.webp').catch(()=>null)))
 if(requestId!==ticket||pair.includes(null)){pair.forEach(tex=>tex?.dispose());return}
 for(const [i,name] of ['dayTex','nightTex'].entries()){
  U[name].value?.dispose();pair[i].colorSpace=T.SRGBColorSpace;U[name].value=pair[i]
 }
 ready=true;sync()
 if(bench.open&&bench.dataset.room===key){
  active=true;resize();bench.classList.add('orbit')
 }
}
}
