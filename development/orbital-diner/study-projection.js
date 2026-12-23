import * as T from 'three'
const rad=Math.PI/180

// Both openings sit just above the metal. The inner disc tapers into darkness.
export function aperture(parent,radius){
 const ring=new T.Group()
 parent.add(ring)
 const metal=(color,roughness)=>new T.MeshStandardMaterial({color,metalness:.82,roughness})
 const brass=metal(0xe0ac67,.29),chrome=metal(0xf6e6ce,.2),shell=metal(0x43302b,.37)
 const lit=new T.MeshBasicMaterial({color:0x79ffe1})
 const lathe=(profile,material)=>{
  const path=profile.map(([x,y])=>new T.Vector2(radius*x,radius*y))
  ring.add(new T.Mesh(new T.LatheGeometry(path,80),material))
 }
 // A rolled metal lip over a dark housing. The luminous lens sits below it.
 lathe([[.84,0],[1.06,0],[1.06,.022],[1.02,.045],[1.01,.117],[.99,.15],[.82,.15],[.79,.12],[.79,.02]],shell)
 lathe([[1.055,.025],[1.06,.035],[1.04,.056],[1.015,.065]],brass)
 lathe([[1.014,.091],[1.018,.12],[1.003,.146],[.975,.164],[.945,.168],[.935,.15]],chrome)
 lathe([[.94,.15],[.885,.15],[.88,.16],[.85,.16],[.832,.14],[.818,.069]],brass)
 lathe([[.84,.13],[.81,.131],[.795,.11],[.79,.087]],lit)
 lathe([[.81,.08],[.76,.08],[.61,.059],[.31,.054],[0,.064]],metal(0x063836,.24))
 for(const r of [.24,.43,.62,.74]){
  lathe([[r+.008,.081],[r,.084],[r-.008,.081]],r===.24?lit:brass)
 }
 const rim=new T.Mesh(new T.TorusGeometry(radius*.82,radius*.024,10,80),lit)
 rim.position.y=.15*radius
 rim.rotation.x=-Math.PI/2
 ring.add(rim)
 const stud=new T.SphereGeometry(radius*.018,10,6)
 for(let i=0;i<12;i++){
  const m=new T.Mesh(stud,chrome),a=Math.PI*i/6
  m.position.set(.912*radius*Math.cos(a),.15*radius,.912*radius*Math.sin(a))
  m.scale.y=.52;ring.add(m)
 }
 const pool=new T.Mesh(new T.PlaneGeometry(radius*3.8,radius*3.8),new T.ShaderMaterial({
  transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec2 v;void main(){float r=length(v-.5)*3.8;gl_FragColor=vec4(.14,.96,.72,.52*exp(-4.*r*r)+.32*exp(-7.*abs(r-.81)));}'
 }))
 pool.rotation.x=-Math.PI/2;pool.position.y=.178*radius;ring.add(pool)
 return ring
}

export function projector(base,shared=false){
 if(!shared)aperture(base,.31)
 const flash=new T.Mesh(new T.PlaneGeometry(2.8,2.8),new T.ShaderMaterial({
  transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{amount:{value:0}},
  vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec2 v;uniform float amount;void main(){
   float r=length(v-.5);
   gl_FragColor=vec4(1.,.69,.28,amount*(exp(-30.*r*r)+1.7*exp(-320.*r*r)));
  }`
 }))
 flash.rotation.x=-Math.PI/2;flash.position.y=shared?.084:.052;base.add(flash)
 const fan=new T.Mesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({
  uniforms:{gain:{value:1},power:{value:0},compact:{value:0}},transparent:true,blending:T.AdditiveBlending,depthWrite:false,
  vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`uniform float gain,power,compact;varying vec2 v;void main(){
   float spread=.13+v.y*(.36+.57*smoothstep(.22,.68,power));
   float x=(v.x-.5)/spread;
   float focus=1.-smoothstep(.36,.94,power);
   float fade=(1.-smoothstep(.05,.5,abs(x)))*(1.-smoothstep(.14,1.,v.y));
   float threads=pow(.5+.5*cos(87.*x+3.*power),12.);
   float core=exp(-42.*abs(x));
   float sparks=0.;
   for(int i=0;i<18;i++){
    float n=float(i);
    vec2 seed=vec2(.5+.24*sin(n*41.3)*v.y,fract(n*.618+power*.87));
    sparks+=1.-smoothstep(.0006,.004,length(v-seed));
   }
   float beam=fade*(.12+compact*(.18+.32*threads+.24*core)+focus*(.23+.46*threads+.65*core));
   vec3 tint=mix(vec3(.24,1.,.9),vec3(1.,.85,.49),focus*exp(-8.*v.y));
   gl_FragColor=vec4(tint,gain*smoothstep(0.,.19,power)*(beam+sparks*(.25+focus)));
  }`
 }))
 flash.visible=fan.visible=false
 base.add(fan)
 fan.frustumCulled=false
 // Convert both ends of the light shaft to the same camera plane. The plane
 // may shear as the view turns, but its centre line always ends at the pane.
 const foot=new T.Vector3(),tip=new T.Vector3(),side=new T.Vector3()
 function align(camera,panel,progress,width,height,anchor){
  camera.updateMatrixWorld()
  base.updateWorldMatrix(true,false)
  foot.set(0,shared?.084:.052,0).applyMatrix4(base.matrixWorld).project(camera)
  const x=(1+foot.x)*width/2,y=(1-foot.y)*height/2
  const rise=T.MathUtils.smoothstep(progress,.11,.56)
  const left=panel.offsetLeft+(shared?panel.offsetWidth/2:0)
  const top=width<=height?panel.offsetTop+panel.offsetHeight-5:
   shared?panel.getBoundingClientRect().bottom-panel.offsetHeight*.23:panel.offsetTop
  const dx=(left-x)*rise,dy=(top-y)*rise
  if(anchor)panel.style.setProperty('--cx',x+dx-left+'px')
  if(anchor)panel.style.setProperty('--cy',y+dy-top+'px')
  const point=fan.geometry.attributes.position
  tip.set(foot.x+2*dx/width,foot.y-2*dy/height,foot.z)
  side.set(foot.x+Math.min(width<=height?.22:.38,340/width),foot.y,foot.z)
  for(const v of [foot,tip,side])base.worldToLocal(v.unproject(camera))
  side.sub(foot)
  for(let i=0;i<4;i++){
   const center=i<2?tip:foot,k=i%2?1:-1
   point.setXYZ(i,center.x+k*side.x,center.y+k*side.y,center.z+k*side.z)
  }
  point.needsUpdate=true
 }
 return {
  power(progress,stationYaw,halfWidth,camera,panel,width,height,gain=1,anchor=true){
   if(!shared)base.position.z=width<=height?-3.38:-5.25
   if(!shared&&stationYaw!==undefined&&width>height){
    base.parent.rotation.y=-(stationYaw*rad+Math.atan(.54*halfWidth))
   }
   if(!shared&&width<=height)base.parent.rotation.y=-(stationYaw??55)*rad
   fan.material.uniforms.gain.value=gain
   if(!gain){fan.visible=flash.visible=false;return}
   flash.material.uniforms.amount.value=gain*T.MathUtils.smoothstep(progress,0,.16)*(1-T.MathUtils.smoothstep(progress,.21,.82))
   flash.visible=progress>0&&progress<.82
   fan.visible=progress>.11
   if(progress>0)align(camera,panel,progress,width,height,anchor)
   fan.material.uniforms.power.value=progress
   fan.material.uniforms.compact.value=width<=height?1:0
  },
  place(aspect){
   const compact=aspect<1.52
   base.parent.rotation.y=-(compact?68:94)*rad
   base.position.z=-5.25

  }
 }
}
