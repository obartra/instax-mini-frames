import * as T from 'three'

// All dimensions are in the cabinet's local coordinates. A 1.54-unit pitch
// carries the two frames through a fixed gate, one above the other.
export function transport({well,group,box,circle,ring,batch,glow,brass,ebony,chrome,lamp,paint,flat,colors}){
 const root=group(well),pi=Math.PI,ease=T.MathUtils.smoothstep
 const reels=[],racks=[],shoes=[],feeds=[],drive=[]
 // Turned profiles reflect the diner windows, ceiling strips and dark counter.
 const steel=new T.MeshStandardMaterial({color:0xe1d7c9,metalness:.94,roughness:.185})
 const bronze=new T.MeshStandardMaterial({color:0xb96c34,metalness:.89,roughness:.23})
 const recess=new T.MeshStandardMaterial({color:0x130e0d,roughness:.45})
 for(const metal of [steel,bronze]){
  metal.onBeforeCompile=shader=>{
   shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
     vec3 ray=reflect(-normalize(vViewPosition),normal);
     float band=ray.y+.32*ray.x;
     float light=pow(max(0.,1.-abs(band-.38)*4.9),3.)+0.52*pow(max(0.,1.-abs(ray.x+.48)*7.),2.);
     float edge=pow(max(0.,1.-abs(band+.45)*5.),3.);
     outgoingLight=outgoingLight*(.26+.52*smoothstep(-.18,.33,band))
        +diffuse*vec3(1.08,.94,.83)*light+vec3(.39,.54,.67)*edge;
     #include <opaque_fragment>`)
  }
 }
 function lathe(p,mat,profile){
  const g=new T.LatheGeometry(profile.map(([r,z])=>new T.Vector2(r,z)),48)
  g.rotateX(pi/2)
  p.add(new T.Mesh(g,mat))
 }
 const mounts=[]
 const enamel=new T.MeshStandardMaterial({color:0x732413,roughness:.27,metalness:.45})
 const thread=new T.MeshStandardMaterial({roughness:.38,metalness:.05})
 const light=flat(0xffba64)
 const platen=group(root,0,0,.39)
 box(platen,ebony,1.65,.112,.032,.015,0,0,0)
 for(const s of [-1,1])box(platen,chrome,1.64,.014,.024,.006,0,s*.045,.021)
 for(let j=-3;j<=3;j++)box(platen,brass,.073,.013,.012,.005,j*.103,0,.025)
 const head=group(root,0,0,.43)
 const rail=group(head)
 box(rail,chrome,1.70,.022,.024,.009,0,.004,0)
 box(rail,light,1.59,.009,.012,.003,0,-.014,.005)
 const shuttle=group(head)
 box(shuttle,ebony,.225,.085,.055,.019,0,.032,.008)
 box(shuttle,brass,.181,.068,.052,.016,0,.031,.025)
 box(shuttle,thread,.106,.023,.018,.008,0,.032,.05)
 circle(shuttle,lamp,.016,.016,0,-.012,.046)
 const spark=glow(shuttle,.28,.19,0,-.014,.06,'#fff4bf')
 spark.material.blending=T.AdditiveBlending
 for(const s of [-1,1]){
  const bank=group(root,s*.876,0,.136)
  box(bank,ebony,.107,1.29,.058,.03,0,0,0)
  for(const d of [-1,1])box(bank,chrome,.016,1.26,.03,.007,d*.046,0,.025)
  const teeth=group(bank,0,0,.038)
  for(let j=-11;j<=11;j++)box(teeth,brass,.054,.017,.016,.005,0,j*.05,0)
  racks.push(teeth)
  const wheel=group(bank,0,-.579,.045),spindle=group(bank,-s*.049,.611,.062)
  mounts.push({wheel,spindle})
  for(const [housing,r] of [[wheel,.121],[spindle,.151]]){
   circle(housing,recess,r+.006,.067,0,0,.004)
   lathe(housing,steel,[[r-.005,.006],[r+.003,.032],[r+.001,.05],[r-.004,.057],[r-.011,.061],[r-.019,.057],[r-.024,.047],[r-.024,.022]])
   ring(housing,bronze,r-.015,.0035,0,0,.06)
   circle(housing,recess,r-.022,.015,0,0,.031)
   const shadow=glow(housing,r*3,r*3,0,-.023,-.034,'#090302')
   shadow.material.opacity=.88
  }
  const gear=group(wheel,0,0,.056)
  for(let i=0;i<12;i++){
   const a=2*pi*i/12
   box(gear,bronze,.022,.027,.029,.005,Math.sin(a)*.082,Math.cos(a)*.082,0).rotation.z=-a
  }
  lathe(gear,bronze,[[.083,-.011],[.082,.01],[.075,.018],[.063,.016],[.056,.009],[.057,-.009]])
  for(let i=0;i<3;i++)box(gear,bronze,.129,.016,.019,.005,0,0,0).rotation.z=i*pi/3
  drive.push(gear)
  circle(spindle,thread,.121,.026,0,0,.051)
  for(let n=0;n<6;n++)ring(spindle,thread,.053+n*.0118,.006,0,0,.064)
  const reel=group(spindle,0,0,.085)
  lathe(reel,steel,[[.127,-.024],[.127,.001],[.124,.009],[.119,.013],[.112,.012],[.107,.006],[.107,-.012]])
  for(let j=0;j<3;j++){
   const a=2*pi*j/3+.24
   box(reel,steel,.031,.1,.029,.009,.075*Math.sin(a),.075*Math.cos(a),0).rotation.z=-a
   circle(reel,recess,.007,.006,.091*Math.sin(a),.091*Math.cos(a),.015)
  }
  for(const rotor of [gear,reel]){
   lathe(rotor,steel,[[.044,-.008],[.043,.017],[.037,.026],[.026,.027],[.021,.019],[.021,.006]])
   circle(rotor,ebony,.022,.031,0,0,.005)
   circle(rotor,bronze,.015,.016,0,0,.024)
   box(rotor,recess,.024,.004,.003,.001,0,0,.033).rotation.z=.66
  }
  reels.push(reel)
  const wire=group(root)
  box(wire,thread,.017,1,.016,.007,0,0,0)
  feeds.push(wire)
  const shoe=group(root,s*.857,0,.425)
  box(shoe,chrome,.143,.136,.053,.024,0,0,0)
  box(shoe,enamel,.121,.096,.026,.012,0,0,.029)
  circle(shoe,brass,.034,.017,0,0,.051)
  circle(shoe,light,.016,.01,0,0,.063)
  shoes.push(shoe)
 }
 batch(root)
 const lips=[]
 for(const side of [-1,1]){
  const slot=group(root,0,.736*side,.391)
  box(slot,ebony,1.675,.082,.055,.02,0,0,0)
  box(slot,brass,1.65,.04,.03,.012,0,-side*.008,.028)
  box(slot,chrome,1.576,.014,.02,.005,0,-side*.021,.047)
  for(const end of [-1,1]){
   circle(slot,ebony,.03,.023,end*.794,0,.044)
   circle(slot,brass,.016,.022,end*.794,0,.056)
  }
  batch(slot);lips.push(slot)
 }
 const pitch=1.54
 function run(open,t,fx,index,teleporting){
  root.visible=open
  if(!root.visible)return
  const {id,u,dir,from,to}=fx||{u:0,dir:1}
  const coloring=id===2
  const lift=ease(t,.27,.89)
  // The rail stays seated. Only the axles move in their bearings.
  root.position.z=-.098*(1-lift)
  const crank=ease(t,.41,.9)+.019*Math.sin(pi*ease(t,.89,.99))
  const winding=ease(u,.09,.84),snap=Math.sin(pi*ease(u,.82,.98))
  const takeup=Math.sin(pi*ease(u,0,.17))
  const progress=ease(u,.125,.832)+.013*snap-.012*takeup
  const shift=dir*pitch*progress
  const scan=-.75+1.5*winding
  const y=coloring?scan:shift-dir*pitch/2
  const travel=coloring?1.5*winding:shift
  const active=!!fx&&!teleporting
  const slide=ease(u,.01,.13)*(1-ease(u,.84,.98))
  const engage=slide*ease(t,.87,1)
  for(const lip of lips){
   lip.visible=active&&!coloring
   lip.scale.y=ease(u,0,.095)*(1-ease(u,.89,1))
  }
  const c=thread.color.set(colors[index][1])
  if(coloring)c.set(colors[from][1]).lerp(new T.Color(colors[to][1]),ease(u,.015,.149))
  thread.emissive.copy(c).multiplyScalar(.026+.17*engage)
  light.color.set(0xffbd68).lerp(c,coloring?.7:0)
  platen.visible=active&&!coloring
  platen.position.y=y;platen.scale.x=engage
  head.visible=coloring;head.position.y=y;head.scale.x=engage
  shuttle.position.x=.655*Math.sin(winding*5*pi)
  spark.material.opacity=.67+.29*Math.cos(winding*10*pi)
  for(let i=0;i<2;i++){
   const side=2*i-1
   const {spindle,wheel}=mounts[i]
   spindle.position.z=.035+.027*crank
   spindle.rotation.y=-side*(.085+.07*(1-crank))
   wheel.rotation.y=-side*.075
   racks[i].position.y=(travel+.10*crank)%.05
   drive[i].rotation.z=side*((coloring?1:dir)*progress*6*pi+crank*pi/2)
   reels[i].rotation.z=side*((coloring?4*pi*winding:dir*2*pi*progress)-crank*2*pi/3)
   const shoe=shoes[i]
   shoe.position.y=y;shoe.visible=active
   shoe.position.x=side*(.954-.105*engage)
   shoe.scale.setScalar(engage)
   const wire=feeds[i],dy=.611-y,dx=.082*side
   wire.visible=coloring
   wire.position.set(side*.89,(.611+y)/2,.392)
   wire.rotation.z=-Math.atan2(dx,dy)
   wire.scale.y=Math.hypot(dx,dy);wire.scale.x=engage
  }
  return {shift,scan,progress,engage}
 }
 return run
}
