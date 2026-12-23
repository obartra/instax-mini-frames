import * as T from 'three'
const rad=Math.PI/180

// Both openings sit just above the metal. The inner disc tapers into darkness.
export function aperture(parent,radius){
 const ring=new T.Group()
 parent.add(ring)
 const disk=(r,y,mat)=>{
  const m=new T.Mesh(new T.CylinderGeometry(r,r,.016,80),mat)
  ring.add(m);m.position.y=y
 }
 disk(radius+.014,.002,new T.MeshStandardMaterial({color:0x251914,roughness:.64}))
 disk(radius,.01,new T.MeshStandardMaterial({color:0xc0af99,metalness:.92,roughness:.19}))
 disk(radius*.93,.022,new T.MeshBasicMaterial({color:0x07191d}))
 const glow=new T.Mesh(new T.TorusGeometry(radius*.83,radius*.035,8,80),new T.MeshBasicMaterial({color:0x85ffe0}))
 glow.position.y=.035;glow.rotation.x=-Math.PI/2;ring.add(glow)
 const pool=new T.Mesh(new T.PlaneGeometry(radius*3.8,radius*3.8),new T.ShaderMaterial({
  transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec2 v;void main(){float r=length(v-.5)*3.8;gl_FragColor=vec4(.14,.96,.72,.62*exp(-3.*r*r)+.31*exp(-6.*abs(r-.83)));}'
 }))
 pool.rotation.x=-Math.PI/2;pool.position.y=.044;ring.add(pool)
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
 flash.rotation.x=-Math.PI/2;flash.position.y=.052;base.add(flash)
 const fan=new T.Mesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({
  uniforms:{power:{value:0}},transparent:true,blending:T.AdditiveBlending,depthWrite:false,
  vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`uniform float power;varying vec2 v;void main(){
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
   float beam=fade*(.12+focus*(.23+.46*threads+.65*core));
   vec3 tint=mix(vec3(.24,1.,.9),vec3(1.,.85,.49),focus*exp(-8.*v.y));
   gl_FragColor=vec4(tint,smoothstep(0.,.19,power)*(beam+sparks*(.25+focus)));
  }`
 }))
 flash.visible=fan.visible=false
 base.add(fan)
 fan.frustumCulled=false
 // Convert both ends of the light shaft to the same camera plane. The plane
 // may shear as the view turns, but its centre line always ends at the pane.
 const foot=new T.Vector3(),tip=new T.Vector3(),side=new T.Vector3()
 function align(camera,panel,progress,width,height){
  camera.updateMatrixWorld()
  base.updateWorldMatrix(true,false)
  foot.set(0,.052,0).applyMatrix4(base.matrixWorld).project(camera)
  const x=(1+foot.x)*width/2,y=(1-foot.y)*height/2
  const rise=T.MathUtils.smoothstep(progress,.11,.56)
  const left=panel.offsetLeft+(shared?panel.offsetWidth/2:0),top=shared?panel.getBoundingClientRect().bottom-panel.offsetHeight*.23:panel.offsetTop
  const dx=(left-x)*rise,dy=(top-y)*rise
  panel.style.setProperty('--cx',x+dx-left+'px')
  panel.style.setProperty('--cy',y+dy-top+'px')
  const point=fan.geometry.attributes.position
  tip.set(foot.x+2*dx/width,foot.y-2*dy/height,foot.z)
  side.set(foot.x+Math.min(.38,340/width),foot.y,foot.z)
  for(const v of [foot,tip,side])base.worldToLocal(v.unproject(camera))
  side.sub(foot)
  for(let i=0;i<4;i++){
   const center=i<2?tip:foot,k=i%2?1:-1
   point.setXYZ(i,center.x+k*side.x,center.y+k*side.y,center.z+k*side.z)
  }
  point.needsUpdate=true
 }
 return {
  power(progress,stationYaw,halfWidth,camera,panel,width,height,assemblyWeight=0){
   // Keep the emitter beneath the guide at its resting bearing. The narrow
   // layout projects over the machine from the free space beside its shell.
   if(!shared&&stationYaw!==undefined&&width>height){
    base.parent.rotation.y=-(stationYaw*rad+Math.atan(.54*halfWidth))
   }
   if(!shared&&width<=height)base.parent.rotation.y=-(68+64*assemblyWeight)*rad
   flash.material.uniforms.amount.value=T.MathUtils.smoothstep(progress,0,.16)*(1-T.MathUtils.smoothstep(progress,.21,.82))
   flash.visible=progress>0&&progress<.82
   fan.visible=progress>.11
   if(progress>0)align(camera,panel,progress,width,height)
   fan.material.uniforms.power.value=progress
  },
  place(aspect){
   const compact=aspect<1.52
   base.parent.rotation.y=-(compact?68:94)*rad
   base.position.z=-5.25

  }
 }
}
