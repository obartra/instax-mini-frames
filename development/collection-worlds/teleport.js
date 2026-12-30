import * as T from 'three'

// One field in cabinet units cuts through both the printed relief and the photo.
const field=`
 float distanceField(vec2 p){
  return length(p*vec2(.94,1.06))+.028*sin(18.*p.x+sin(23.*p.y))+.02*sin(22.*p.y-6.*p.x);
 }
`
export function teleport(well,glow){
 const phase={value:0},clock={value:0},sign={value:1}
 const uniforms={phase,clock,travelSign:sign}
 function bind(shader,mesh,scale){
  Object.assign(shader.uniforms,{phase,origin:{value:mesh.position},unitScale:{value:scale}})
  shader.vertexShader='uniform vec3 origin;uniform float unitScale;varying vec2 site;\n'+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
  site=(position.xy+origin.xy)*unitScale;`)
  shader.fragmentShader='uniform float phase;varying vec2 site;\n'+field+shader.fragmentShader.replace('#include <opaque_fragment>',`
  if(phase>0.){
   vec3 grain=fract(vec3(floor(site*218.).xyx)*vec3(.1031,.103,.0973));
   grain+=dot(grain,grain.yzx+33.33);
   float noise=fract((grain.x+grain.y)*grain.z);
   float d=1.22-1.52*phase-distanceField(site)+.099*(noise-.5);
   if(d<0.)discard;
   float edge=exp(-d*33.);
   outgoingLight+=vec3(.09,.68,1.)*(edge*2.+.19*exp(-d*10.))+vec3(2.,1.8,1.45)*edge*edge;
  }
  #include <opaque_fragment>`)
 }
 const material=new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  vertexShader:`uniform float clock,phase,travelSign;varying float light,seed;
  ${field}
  void main(){
   float i=float(gl_VertexID);
   seed=fract(i*.61803399);
   float q=fract(i*.75487766),h=fract(i*.438579);
   float released=1.52*phase-1.22+distanceField(position.xy);
   float fly=smoothstep(-.04,.42,released);
   float fold=smoothstep(.48,.985,phase);
   float a=6.283185*q+travelSign*(clock-.5)*8.;
   vec3 orbit=vec3(cos(a),sin(a)*.47+.16*cos(a),sin(a)*.38)*(.14+.48*seed);
   vec3 p=position+fly*vec3(.12*cos(a),.17*sin(a),.16*h);
   p=mix(p,orbit,fold);
   p.xy*=1.-.84*smoothstep(.91,1.,phase);

   light=max(smoothstep(-.045,.04,released),fold)*(.34+.66*h)*(.74+.26*sin(q*52.+clock*31.));
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   gl_PointSize=(2.+6.*pow(h,6.))*clamp(projectionMatrix[1][1]*170./gl_Position.w,.65,2.3);
  }`,
  fragmentShader:`varying float light,seed;
  void main(){
   vec2 uv=gl_PointCoord*2.-1.;
   float d=dot(uv,uv);
   vec3 tint=seed>.84?vec3(1.,.68,.28):vec3(.31,.88,1.);
   gl_FragColor=vec4(tint,light*(exp(-d*7.)+.16*exp(-d*3.)));
  }`})
 function attach(m,face,img){
  const scale=m.scale.x
  img.material.onBeforeCompile=s=>bind(s,img,scale)
  img.material.customProgramCacheKey=()=>'telephoto'
  const geo=new T.BufferGeometry(),arr=new Float32Array(1900*3)
  const attr=face.geometry.attributes.position
  for(let i=0;i<arr.length/3;i++){
   const j=Math.floor(i*.61803398875%1*attr.count)
   const v=new T.Vector3().fromBufferAttribute(attr,j).add(face.position)
   if(i%5===0)v.set((i*.31919%1-.5)*img.geometry.parameters.width,(i*.75487%1-.5)*img.geometry.parameters.height,0).add(img.position)
   v.multiplyScalar(scale).toArray(arr,i*3)
  }
  geo.setAttribute('position',new T.BufferAttribute(arr,3))
  const motes=new T.Points(geo,material)
  motes.scale.setScalar(1/scale);
  motes.frustumCulled=false;motes.renderOrder=7;motes.visible=false
  m.add(motes);m.userData.motes=motes
 }
 const burst=[glow(well,1.83,.12,0,0,.49,'#c9ffff'),glow(well,1.35,1.35,0,0,.48,'#44caff')]
 for(const o of burst){o.material.blending=T.AdditiveBlending;o.renderOrder=8;o.visible=false}
 let prev
 function animate(fx,m){
  if(prev)prev.visible=false
  clock.value=fx?.u??0;sign.value=fx?.dir??1
  const v=1-Math.abs(2*clock.value-1)
  phase.value=T.MathUtils.smoothstep(v,.045,1)
  if(fx){prev=m.userData.motes;prev.visible=v>.04}
  burst.forEach((o,i)=>{
   o.visible=v>.18
   o.material.opacity=i?.32*Math.pow(v,3):.76*Math.pow(v,7)
   o.scale.x=.35+.65*v
  })
  return phase.value
 }
 return {bind,attach,animate}
}
