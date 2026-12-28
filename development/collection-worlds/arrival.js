import {galleryLens,workLens} from './framing.mjs'
// The first pass uses the empty Cycles plate and a temporary foreground.
// Ray / plane intersections use the same camera as the live cabinet.
const cover=document.querySelector('#rescue'),cv=cover.querySelector('canvas'),img=cover.querySelector('img')
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches
const hash=location.hash.slice(1),gallery=!hash||['gallery','all'].includes(hash)
let end=0,frame,disposed=false,draw
const gl=cv.getContext('webgl2',{alpha:true,antialias:false,premultipliedAlpha:false})
function init(){
 const program=gl.createProgram()
 function shader(type,src){
  const s=gl.createShader(type);gl.shaderSource(s,'#version 300 es\n'+src);gl.compileShader(s)
  gl.attachShader(program,s)
 }
 shader(gl.VERTEX_SHADER,`out vec2 uv;void main(){
  uv=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));
  gl_Position=vec4(uv*2.-1.,0,1);
 }`)
 shader(gl.FRAGMENT_SHADER,`precision highp float;
 uniform vec4 lens;uniform float now,arrival;uniform sampler2D plate;
 in vec2 uv;out vec4 outColor;
 void main(){
  vec2 p=(uv-.5-lens.xy)*lens.zw;
  vec2 st=p*vec2(.75,-1.)+.5;
  vec2 safe=clamp(st,0.,1.);
  vec3 color=textureLod(plate,safe,1.15).rgb*exp(-length(st-safe)*10.5);
  float u=smoothstep(.0,1.,arrival);
  float y=mix(-1.74,2.35,u);
  float floorD=1.74/max(.001,-p.y);
  vec2 ground=vec2(p.x*floorD,6.4-floorD);
  float r=length(ground);
  float a=atan(ground.y,ground.x);
  float hot=1.-smoothstep(.52,1.,arrival);
  float tick=pow(max(0.,cos(a*36.+now*3.)),5.);
  float ring=exp(-abs(r-1.48)*48.)+exp(-abs(r-1.64)*70.)*(.25+tick);
  float spark=pow(max(0.,cos(a*3.-now*2.6)),12.);
  float glow=(ring*(.35+spark)+exp(-abs(r-1.48)*4.)*.24)*hot;
  float sweep=p.y*6.-y;
  float beam=exp(-abs(sweep)*29.)+.28*exp(-abs(sweep)*4.);
  float mask=1.-smoothstep(1.3,1.8,abs(p.x)*6.);
  float activeBeam=smoothstep(0.,.17,arrival)*(1.-smoothstep(.79,1.,arrival));
  color+=vec3(.95,.45,.13)*glow+vec3(1.,.82,.44)*beam*mask*activeBeam;
  float alpha=mix(1.,smoothstep(-.12,.0,sweep),smoothstep(.0,.14,arrival));
  alpha*=1.-smoothstep(.8,1.,arrival);
  outColor=vec4(color,alpha);
 }`)
 gl.linkProgram(program)
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))return
 gl.useProgram(program)
 const loc=k=>gl.getUniformLocation(program,k),lens=loc('lens'),now=loc('now'),u=loc('arrival')
 gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,img)
 gl.generateMipmap(gl.TEXTURE_2D)
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)
 for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE)
 draw=(ms,f)=>{
  const w=innerWidth,h=innerHeight,a=w/h,d=Math.min(1.5,devicePixelRatio,Math.sqrt(1100000/(w*h)))
  if(cv.width!==Math.round(w*d)||cv.height!==Math.round(h*d)){
   cv.width=Math.round(w*d);cv.height=Math.round(h*d);gl.viewport(0,0,cv.width,cv.height)
  }
  const final=hash==='finish'?1:0
  const {shift,crop}=gallery?galleryLens(a):{shift:0,crop:workLens(a,final)}
  gl.uniform4f(lens,shift,gallery?0:.012+.046*final,crop*a,crop)
  gl.uniform1f(now,calm?0:ms*.001);gl.uniform1f(u,f)
  gl.drawArrays(gl.TRIANGLES,0,3)
 }
}
function finish(){
 if(disposed)return
 removeEventListener("resize",matchPlate);disposed=true;cancelAnimationFrame(frame);cover.hidden=true
 gl?.getExtension('WEBGL_lose_context')?.loseContext()
}
function tick(ms){
 if(disposed)return
 if(end===-1)end=ms
 const f=end?Math.min(1,(ms-end)/740):0
 if(f>=1)return finish()
 draw?.(ms,Math.max(f,0))
 frame=requestAnimationFrame(tick)
}
window.landCabinet=()=>{
 if(disposed||end)return
 if(!draw||calm||!gallery||hash==='all')return finish()
 end=-1
 cover.style.background='transparent'
 cover.querySelector('a').hidden=true
}
function matchPlate(){
 const a=innerWidth/innerHeight,final=hash==='finish'?1:0
 const {shift,crop}=gallery?galleryLens(a):{shift:0,crop:workLens(a,final)}
 Object.assign(img.style,{visibility:'visible',opacity:1,width:innerHeight*4/3/crop+'px',height:innerHeight/crop+'px',left:innerWidth*(.5+shift)+'px',top:innerHeight*(gallery?.5:.488-.046*final)+'px',transform:'translate(-50%,-50%)',objectFit:'fill'})
}
matchPlate()
addEventListener('resize',matchPlate)
img.decode().then(()=>{
 if(disposed||!gl)return
 init()
 if(!draw)return
 img.hidden=true
 tick(performance.now())
}).catch(()=>{})
window.addEventListener('pointerdown',()=>{if(end)finish()},{capture:true})
window.addEventListener('pagehide',finish,{once:true})
