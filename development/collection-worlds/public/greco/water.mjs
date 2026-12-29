import {Mesh,Plane,Shader,Texture,V,Standard,Group} from '../island-engine.js?v=222'
import {batch} from '../cast/foundry.mjs?v=275'

// Periodic slopes and curvature. Integer wave numbers keep the texture
// seamless. Two moving samples give the short waves a changing profile.
function ripples(){
 const canvas=document.createElement('canvas'),n=256
 canvas.width=canvas.height=n
 const ctx=canvas.getContext('2d'),image=ctx.createImageData(n,n)
 const h=new Float32Array(n*n)
 for(const [x,y,a] of [[2,3,1],[-3,4,.83],[1,6,.68],[5,4,.49],[-6,7,.37],[3,11,.27],[-4,13,.18],[11,8,.16],[6,19,.11],[-13,17,.08],[9,27,.05]]){
  const cycle=Float32Array.from({length:n},(_,i)=>a*Math.sin(2*Math.PI*i/n+x))
  for(let j=0;j<n;j++)for(let i=0;i<n;i++)h[j*n+i]+=cycle[(i*x+j*y)&255]
 }
 for(let i=0;i<h.length;i++){
  const l=h[i%256?i-1:i+255],r=h[i%256===255?i-255:i+1]
  const u=h[(i-256)&65535],d=h[(i+256)&65535]
  image.data.set([128+180*(r-l),128+120*(d-u),128+880*(4*h[i]-l-r-u-d),255],4*i)
 }
 ctx.putImageData(image,0,0)
 const map=new Texture(canvas)
 map.wrapS=map.wrapT=1000
 map.needsUpdate=true
 return map
}
const common=`
 uniform sampler2D slopes;
 uniform float t,night;
 uniform vec3 beam,radiance,source;
 varying vec2 v;
 varying vec3 eye;
 vec3 waves(vec2 p){
  vec3 a=texture2D(slopes,p+vec2(.024,-.042)*t).rgb;
  vec3 b=texture2D(slopes,mat2(.81,.69,-.69,.81)*p*1.41+vec2(-.035,.051)*t).rgb;
  return a+b-1.;
 }
 float glitter(vec2 normal,vec2 dir,float spread){
  float offset=dot(dir,vec2(-beam.y,beam.x))+normal.x*spread;
  float width=mix(.108,.038,beam.z);
  float mask=width*width/(width*width+offset*offset);
  return mask*smoothstep(.72,1.,dot(dir,beam.xy))*source.z;
 }
`
const vertex=`
 uniform float t;
 varying vec2 v;
 varying vec3 eye;
 void main(){
  v=position.xy;
  vec3 relative=cameraPosition-modelMatrix[3].xyz;
  eye=vec3(relative.x,-relative.z,relative.y);
  vec3 p=position;
  #ifdef OPEN_SEA
   p.z=.038*sin(dot(v,vec2(.84,1.51))-t*1.42)+.019*sin(dot(v,vec2(-1.65,2.1))+t*1.94);
  #else
   p.z=.005*sin(v.x*6.+t)*cos(v.y*7.-t);
  #endif
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }`

export function waters(room,orbit,night,radius,floor){
 const {source,radiance,beam}=orbit
 const uniforms={t:{value:0},night,source,radiance,beam,slopes:{value:ripples()},
  poolRadius:{value:radius},tiles:{value:null},elevation:{value:null},moonlit:{value:null},
  nearShip:{value:new V()},farShip:{value:new V()}}
 const pool=new Shader({uniforms,vertexShader:vertex,fragmentShader:common+`
 uniform float poolRadius;
 uniform sampler2D tiles,elevation,moonlit;
 void main(){
  if(length(v)>poolRadius)discard;
  vec3 wave=waves(v*.32);
  vec3 N=normalize(vec3(wave.xy*.108,1.));
  vec3 view=normalize(eye-vec3(v,0.));
  vec3 ray=refract(-view,N,.7519);
  // Intersect the refracted ray with the floor or the cylindrical lining.
  float depth=.73;
  float a=max(dot(ray.xy,ray.xy),.00001),b=dot(v,ray.xy);
  float side=(sqrt(b*b+a*(poolRadius*poolRadius-dot(v,v)))-b)/a;
  float bottom=depth/max(.01,-ray.z);
  float path=min(side,bottom);
  vec3 hit=vec3(v,0.)+ray*path;
  vec2 uv=hit.xy*.25;
  if(side<bottom)uv=vec2(atan(hit.y,hit.x)*1.114,hit.z*.25);
  vec3 stone=texture2D(tiles,uv).rgb;
  float sky=smoothstep(.02,.94,night),dusk=sin(3.14159*night);
  float focus=waves((hit.xy+hit.z*beam.xy*.32)*.32).z;
  float caustic=pow(max(0.,1.-abs(focus-.23)*2.6),4.);
  vec3 trans=exp(-path*vec3(1.38,.42,.31));
  vec3 water=mix(vec3(.012,.43,.38),stone*vec3(1.3,1.98,1.21),trans);
  water*=.82+.31*focus+.91*caustic;
  water*=mix(.32,1.,smoothstep(0.,.48,poolRadius-length(v)));
  water*=mix(vec3(1.),vec3(.11,.23,.36),sky)*mix(vec3(1.),vec3(1.,.63,.47),dusk);
  vec3 refl=reflect(-view,N);
  vec2 wallHit=v+refl.xy*(5.115-v.y)/max(.001,refl.y);
  float y=refl.z*(5.115-v.y)/max(.001,refl.y);
  vec2 wall=clamp(vec2(.5+wallHit.x/10.2,y/5.49),vec2(.16,0.),vec2(.84,1.));
  float face=(1.-smoothstep(2.5,3.8,abs(wallHit.x)))*(1.-smoothstep(4.5,5.48,y))*step(.01,refl.y);
  vec3 tile=mix(texture2D(elevation,wall).rgb,texture2D(moonlit,wall).rgb,sky);
  vec3 env=mix(vec3(.38,.66,.91),vec3(.024,.043,.1),sky);
  env=mix(env,vec3(.12,.21,.23)*(1.-.85*sky),smoothstep(.59,.87,refl.z));
  float fresnel=.055+.68*pow(1.-clamp(dot(N,view),0.,1.),4.);
  vec3 col=mix(water,mix(env,tile,face),fresnel+.13*face);
  col+=radiance*glitter(wave.xy,normalize(v-eye.xy),.21)*smoothstep(.2,.82,1.-view.z)*(.07+.64*smoothstep(-.1,.4,wave.y));
  gl_FragColor=vec4(col,1.);
  #include <colorspace_fragment>
 }`})
 const sea=new Shader({uniforms,defines:{OPEN_SEA:1},vertexShader:vertex,fragmentShader:common+`
 uniform vec3 nearShip,farShip;
 void wake(inout vec3 c,vec3 ship,vec2 slope,float day){
  vec2 axis=normalize(ship.xy);
  vec2 delta=v-ship.xy;
  float x=dot(delta,vec2(axis.y,-axis.x))*ship.z;
  float z=dot(delta,axis);
  float tail=max(0.,-x);
  float foam=abs(abs(z+slope.y*.16)-(.21+.21*tail));
  float trail=(1.-smoothstep(.02,.17,foam))*(1.-smoothstep(.35,5.,tail))*(1.-smoothstep(.6,1.,x));
  c*=1.-.74*exp(-x*x-5.*z*z);
  c+=vec3(.58,.8,.86)*trail*(.32+.31*slope.x)*day;
  // Project the reflected ray to the mast, breaking the sails into
  // separate shards with the local wave slope.
  vec2 dir=normalize(v-eye.xy);
  float dist=length(v-eye.xy);
  float run=-z/max(.01,dot(axis,dir));
  float height=run*eye.z/dist+slope.y*.36;
  float across=x+run*dot(dir,vec2(axis.y,-axis.x))*ship.z+slope.x*(.18+.36*height);
  float sail=1.-smoothstep(.0,.13,abs(across+.09)-.8*(1.-height/1.94));
  sail*=smoothstep(.08,.47,height)*(1.-smoothstep(1.45,1.94,height))*step(0.,run);
  c=mix(c,vec3(.92,.73,.47)*day,sail*.39*(.74+slope.x*.48));
 }
 void main(){
  vec2 dir=normalize(v-eye.xy);
  float range=length(v-eye.xy);
  vec3 swell=waves(v*.046);
  vec3 w=swell*.76+waves(v*.18)*.49;
  float sky=smoothstep(.02,.94,night),dusk=sin(night*3.14159);
  float day=1.-.93*sky;
  float slope=dot(w.xy,dir);
  float f=clamp(.24+.78*slope+.29*swell.z,.0,1.);
  vec3 deep=mix(vec3(.008,.113,.199),vec3(.002,.009,.025),sky);
  vec3 light=mix(vec3(.19,.46,.74),vec3(.018,.04,.089),sky);
  vec3 c=mix(deep,light,f);
  c=mix(c,mix(vec3(.09,.31,.59),vec3(.005,.016,.045),sky),smoothstep(27.,132.,range)*.88);
  c=mix(c,c*vec3(1.,.54,.48)+vec3(.23,.067,.041),dusk*dusk);
  c+=radiance*glitter(w.xy,dir,.19)*(.06+1.6*smoothstep(.045,.41,slope+.08*swell.z));
  wake(c,nearShip,w.xy,day);
  wake(c,farShip,w.xy,day);
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
 }`})
 function surface(geometry,material,y){
  const mesh=new Mesh(geometry,material)
  mesh.rotation.x=-Math.PI/2
  mesh.position.y=y
  room.add(mesh)
 }
 const level=floor-.18
 function build(){
  surface(new Plane(radius*2,radius*2,36,36),pool,floor-.085)
  const g=new Plane(1,1,160,52),{position,uv}=g.attributes
  for(let i=0;i<position.count;i++){
   const angle=uv.getX(i)*Math.PI*2,r=9.54*Math.pow(15.8,uv.getY(i))
   position.setXYZ(i,r*Math.sin(angle),r*Math.cos(angle),0)
  }
  surface(g,sea,level)
 }
 return {pool,build,level}
}

// Local +X is the bow. Lofts taper the hull at both ends and bow the
// linen across the wind. Only the two rigid assemblies move each frame.
export function cutters(room,pool,level){
 const wood=new Standard({color:0x74391d,side:2})
 const canvas=new Standard({color:0xffe6b9,side:2,roughness:1})
 const trim=new Standard({color:0xd59942,side:2})
 const fleet=[1,-1].map((sign,index)=>{
  const boat=new Group()
  room.add(boat)
  function loft(material,cols,rows,point){
   const g=new Plane(1,1,cols,rows),{position,uv}=g.attributes
   for(let j=0;j<position.count;j++)position.setXYZ(j,...point(uv.getX(j),uv.getY(j)))
   g.computeVertexNormals()
   boat.add(new Mesh(g,material))
  }
  for(const s of [-1,1]){
   const hull=(u,v)=>{
    const x=2*u-1
    return [x*(.79+.23*v),-.18+v*.39+.15*x**4,s*.32*Math.sin(Math.PI*u)*Math.sqrt(v)]
   }
   loft(wood,16,5,hull)
   loft(trim,16,1,(u,v)=>{const [x,y,z]=hull(u,.81+.11*v);return [x,y,z+s*.003]})
  }
  loft(wood,16,1,(u,v)=>[2.04*u-1.02,.21+.15*(2*u-1)**4,(2*v-1)*.32*Math.sin(Math.PI*u)])
  loft(wood,8,1,(u,v)=>[.09+.021*Math.sin(u*6.283),.21+1.91*v,.021*Math.cos(u*6.283)])
  loft(canvas,9,7,(u,v)=>[.05-(1-u)*(.98-.87*v),.39+v*1.6+.1*(1-u),.31*(1-u)*(1-v)+.23*Math.sin(Math.PI*u)*(1-v)])
  loft(canvas,7,5,(u,v)=>[.15+.81*u*(1-v),.41+1.34*v-.06*u*(1-v),(.18*Math.sin(Math.PI*u)-.11*u)*(1-v)])
  loft(trim,4,1,(u,v)=>[.09-.39*u,2.1-.16*v*(1-u)-.072*u,.046*Math.sin(5*u)])
  batch(boat)
  return {boat,sign,r:index?31:21,track:index?pool.uniforms.farShip:pool.uniforms.nearShip}
 })
 return t=>{
  pool.uniforms.t.value=t
  for(const {boat,sign,r,track} of fleet){
   const angle=(sign===1?101+(99+t*2.15)%264:365-(121+t*1.43)%264)*Math.PI/180
   const x=r*Math.sin(angle),y=r*Math.cos(angle)
   const a=x*.84+y*1.51-t*1.42,b=-x*1.65+y*2.1+t*1.94
   boat.position.set(x,level+.038*Math.sin(a)+.019*Math.sin(b),-y)
   boat.rotation.set(.065*Math.sin(b),-angle+(sign<0?Math.PI:0),sign*.035*Math.cos(a),'YXZ')
   track.value.set(x,y,sign)
  }
 }
}
