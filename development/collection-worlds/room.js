import * as T from 'three'
// Reconstruct the diner from the hero view. Distances in camera space.
// Booth back, horizon, second table and the sweeping edge of the counter.
function depth(u,v){
 const table=.51+.28*Math.pow(Math.abs(u-.43)*1.75,3)
 const floor=7.1/Math.max(.36,v+.07)
 const wall=Math.min(28,12/(.34+u*u))
 const rear=Math.min(wall,8.4/Math.max(.3,v+.17))
 const a=T.MathUtils.smoothstep(v,table-.025,table+.015)
 return rear+(floor-rear)*a
}
export function build(mode,plate){
 const scene=new T.Scene()
 const W=640,H=360
 const uniforms={screenPx:{value:new T.Vector2()},blur:{value:0},image:{value:plate},cover:{value:new T.Vector2()},eye:{value:new T.Vector3()},f:{value:1}}
 const splat=mode===2
 let geo
 if(splat){
  geo=new T.BufferGeometry()
  const points=new Float32Array(W*H*3),order=new Uint32Array(W*H)
  for(let i=0;i<order.length;i++){
   const x=(i%W+.5)/W,y=(Math.floor(i/W)+.5)/H
   points.set([x,1-y,depth(x,y)],i*3);order[i]=i
  }
  order.sort((a,b)=>points[3*b+2]-points[3*a+2])
  const sorted=new Float32Array(points.length)
  order.forEach((j,i)=>{for(let k=0;k<3;k++)sorted[3*i+k]=points[3*j+k]})
  geo.setAttribute('xyz',new T.BufferAttribute(sorted,3));geo.setAttribute('position',geo.attributes.xyz)
 }else{
  geo=new T.PlaneGeometry(2,2,mode?1:240,mode?1:136)
  const uv=geo.attributes.uv,a=[]
  for(let i=0;i<uv.count;i++)a.push(uv.getX(i),uv.getY(i),mode?17:depth(uv.getX(i),1-uv.getY(i)))
  geo.setAttribute('xyz',new T.Float32BufferAttribute(a,3))
 }
 const mat=new T.ShaderMaterial({uniforms,transparent:splat,depthTest:false,depthWrite:false,
 vertexShader:`uniform vec2 screenPx; uniform float blur; uniform vec2 cover; uniform vec3 eye; uniform float f; uniform sampler2D image;
 attribute vec3 xyz; varying vec2 coord; varying vec3 tint;
 void main(){
 vec2 center=(xyz.xy*2.-1.)*cover;
 float z=xyz.z-eye.z;
 vec2 p=(center*xyz.z-eye.xy)*f;
 ${splat?`
 tint=textureLod(image,xyz.xy,1.25+blur).rgb;
 // Project a diagonal 3D covariance along the two screen axes
 vec2 sigma=cover*xyz.z*vec2(1.50/640.,1.50/360.);
 vec2 radius=sqrt(sigma*sigma+pow(abs(p/z)*.004,vec2(2.)));
 vec2 px=radius*f*screenPx*.5/z;
 gl_PointSize=5.*max(px.x,px.y);
 coord=gl_PointSize/px;`:'coord=xyz.xy;'}
 gl_Position=vec4(p,0.,z);}`,
 fragmentShader:`uniform float blur; uniform sampler2D image; varying vec2 coord; varying vec3 tint;
 void main(){${splat?'vec2 d=(gl_PointCoord-.5)*coord;float q=dot(d,d);if(q>6.25)discard;gl_FragColor=vec4(tint,exp(-.5*q));':'gl_FragColor=texture2D(image,coord,blur);'}
 #include <colorspace_fragment>
 }`})
 const mesh=splat?new T.Points(geo,mat):new T.Mesh(geo,mat);mesh.frustumCulled=false;scene.add(mesh)
 return {scene,update(aspect,t,w,h,x){
 uniforms.screenPx.value.set(w,h)
 uniforms.blur.value=t*1.35+Math.sin(Math.PI*t)*.88
 let a=16/9/aspect
 uniforms.cover.value.set(Math.max(1,a)*1.085,Math.max(1,1/a)*1.085)
 uniforms.eye.value.set(x/aspect,.12*t,2.45*t)
 uniforms.f.value=1+.065*t
 }}
}
