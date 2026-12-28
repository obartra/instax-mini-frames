import * as T from 'three'
import {glide} from './inertia.mjs'
import {layout} from './grid-layout.mjs'
const {lerp,clamp,smoothstep}=T.MathUtils

// Freeze just the diner and cabinet during the focus pull. The fifteen
// exhibits stay in the live foreground scene, with their own depth buffer.
export function focusPull(gpu){
 const scene=new T.Scene()
 const camera=new T.OrthographicCamera(-1,1,1,-1,0,2)
 const uniforms={plate:{value:null},amount:{value:0},radius:{value:0}}
 const material=new T.ShaderMaterial({uniforms,depthWrite:false,depthTest:false,
  vertexShader:'varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`varying vec2 st;
   uniform sampler2D plate;
   uniform float amount,radius;
   void main(){
    vec2 pixel=1./vec2(textureSize(plate,0));
    float lod=max(0.,log2(max(1.,radius*.56)));
    vec3 c=textureLod(plate,st,lod).rgb*2.;
    for(int i=0;i<8;i++){
     float a=float(i)*.785398;
     vec2 d=vec2(sin(a),cos(a))*radius*.55*pixel;
     c+=textureLod(plate,st+d,lod).rgb;
    }
    float edge=smoothstep(.23,.72,length(st-.5));
    gl_FragColor=vec4(c*.1*mix(1.,.27-.13*edge,amount),1.);
    #include <colorspace_fragment>
   }`})
 scene.add(new T.Mesh(new T.PlaneGeometry(2,2),material))
 let target
 function reset(){target?.dispose();target=null;uniforms.plate.value=null}
 function draw(u,paint){
  if(!u){if(target)reset();paint();return}
  if(!target){
   const size=gpu.getDrawingBufferSize(new T.Vector2())
   const k=Math.min(1,1250/Math.max(size.x,size.y))
   target=new T.WebGLRenderTarget(Math.floor(size.x*k),Math.floor(size.y*k),{
    colorSpace:T.SRGBColorSpace,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter})
   gpu.setRenderTarget(target);paint();gpu.setRenderTarget(null)
   uniforms.plate.value=target.texture
  }
  uniforms.amount.value=u
  uniforms.radius.value=u*Math.min(target.width,target.height)*.029
  gpu.clear();gpu.render(scene,camera)
 }
 return {reset,draw}
}

export function overview(buttons,reduce){
 let layoutNow,phase=0,direction=0,start=0,from=0,hover=-1,settling=0
 let velocity=0,lastTick=0
 const lift=buttons.map(()=>0)
 const bar=document.querySelector('#gridbar')
 for(const b of buttons){
  const tag=document.createElement('span');tag.textContent=b.ariaLabel
  b.append(tag)
 }
 function size(w,h){
  const tools=HALO&&document.querySelector('#view-tools')
  const pad=tools?Math.max(52,tools.getBoundingClientRect().bottom+3):0
  layoutNow=layout(w,h,pad||bar.offsetHeight||56)
  if(pad)for(const cell of layoutNow.cells)cell.y+=pad
  document.documentElement.style.setProperty('--grid-font',layoutNow.font+'px')
 }
 function move(open,instant=false){
  if(!open&&!phase&&!direction)return
  if(!direction)lastTick=performance.now()
  from=phase;start=performance.now();direction=open?1:-1
  if(instant||reduce.matches){phase=+open;direction=velocity=0}
  hover=-1
  if(open){
   bar.hidden=false
   size(innerWidth,innerHeight)
  }
  document.body.classList.toggle('in-grid',open||HALO&&phase>0)
  bar.inert=!open
 }
 function tick(now,dt){
  if(direction){
   if(HALO){
    const goal=Number(direction>0)
    const step=clamp((now-lastTick)/1000,0,.05);lastTick=now
    ;[phase,velocity]=glide(phase,velocity,goal,step,11.8)
    phase=clamp(phase,0,1)
    if(Math.abs(goal-phase)<.003&&Math.abs(velocity)<.04){phase=goal;velocity=0}
   }else phase=clamp(from+direction*(now-start)/(direction>0?570:470),0,1)
   if(phase===(direction===1?1:0)){direction=0;settling=now}
  }
  if(!phase&&!direction&&!bar.hidden){
   bar.hidden=true
   if(HALO)document.body.classList.remove('in-grid')
  }
  const amount=smoothstep(phase,0,1)
  let moving=false
  for(let i=0;i<15;i++){
   const goal=+(hover===i&&phase===1)
   lift[i]=reduce.matches||Math.abs(lift[i]-goal)<.006?goal:lerp(lift[i],goal,1-Math.exp(-dt*16))
   if(lift[i]!==goal)moving=true
  }
  return {amount,active:direction!==0||moving||phase===1&&!reduce.matches&&now-settling<440}
 }
 function place(i,obj,now,unit,shift,w,h,chosen,cy=h*.5,ready=1){
  const {cells,width,height}=layoutNow
  const {x,y,delay,diameter}=cells[i]
  const t=smoothstep(phase,delay,.86+delay)*ready
  const arc=Math.sin(Math.PI*t),sign=i%2?1:-1
  const time=(now-settling)/1000
  const wobble=!HALO&&phase===1&&!reduce.matches&&time<.44?Math.sin(time*21)*Math.exp(-time*10):0
  const depth=1.47+.08*Math.sin(i*1.9)+.16*lift[i]
  const k=unit*(6.4-depth)
  const dx=(x-w*(.5+shift))*k,dy=(cy-y)*k
  obj.position.set(lerp(obj.position.x,dx,t)+arc*.15*sign,lerp(obj.position.y,dy,t)+arc*.22,lerp(obj.position.z,depth,t)+arc*.32)
  const scale=diameter*k/1.55*(1+.084*lift[i]+.025*wobble)
  obj.scale.setScalar(lerp(obj.scale.x,scale,t))
  // Face the eye at the off-axis projection, leaving just a hint of edge.
  obj.rotation.set(lerp(obj.rotation.x,Math.atan2(dy,6.4-depth)-.044,t)+.18*arc,
   lerp(obj.rotation.y,Math.atan2(-dx,6.4-depth)+sign*(.055+.11*lift[i]),t)+sign*(.36*arc+.12*wobble),
   lerp(obj.rotation.z,0,t)+sign*(.085*arc+.04*wobble))
  const b=buttons[i]
  b.style.width=width+'px';b.style.height=height+'px'
  b.style.transform='translate3d('+x+'px,'+y+'px,0) translate(-50%,-50%)'
  b.style.pointerEvents=phase>.97&&direction>=0&&ready===1?'auto':'none'
  b.style.zIndex='3'
  b.firstChild.style.opacity=smoothstep(phase,.68,1)
  b.tabIndex=direction>=0?0:chosen?0:-1
 }
 return {size,move,tick,place,get phase(){return phase},get open(){return direction===1||phase===1&&direction===0},
  get cols(){return layoutNow?.cols||3},
  highlight(n){if(hover===n)return false;hover=n;return true}}
}
