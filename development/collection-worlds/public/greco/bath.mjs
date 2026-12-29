import {horizon} from './sky.mjs?v=303'
import {Basic,Standard,Mesh,Plane,Cone,Torus,Shader} from '../island-engine.js?v=222'
import {batch} from '../cast/foundry.mjs?v=275'
import {smooth,clamp,seal} from '../cast/path.mjs?v=269'
export async function bath({cube,room,solid,add,group,texture,light,mid,dark,white,map}){
 const gold=new Standard({color:0xd5a14a,roughness:.35,metalness:.21})
 const lapis=new Standard({color:0x10526b,roughness:.48})

 const ring=(p,m,x,y,z,r,h,R=r,n=28)=>solid(p,m,x,y,z,1,1,1,new Cone(R,r,h,n))
 const doors=[]
 const bronze=new Standard({color:0x25413e,roughness:.44,metalness:.29})
 const [relief,facade]=await Promise.all(['doors','portico'].map(name=>texture('./greco/'+name+'.webp')))
 for(const t of [relief,facade])t.anisotropy=4
 const cast=new Standard({map:relief,roughness:.53,metalness:.07})
 const carving=new Standard({map:facade,alphaTest:.46,roughness:.81})
 // Project the carved surround onto separate pieces. Leave the opening empty.
 function panel(parent,x,y,w,h,u,v,du,dv,z,m=carving){
  const g=new Plane(w,h),uv=g.attributes.uv
  for(let j=0;j<uv.count;j++)uv.setXY(j,u+du*uv.getX(j),v+dv*uv.getY(j))
  return add(parent,new Mesh(g,m),x,y,z)
 }
 const stair=group(cube)
 ring(stair,bronze,0,-.752,0,1.025,.17,1.115,64)
 ring(stair,gold,0,-.696,0,1.096,.034,1.096,64)
 ring(stair,light,0,-.656,0,1.113,.078,1.1,64)
 for(let i=0;i<3;i++)ring(stair,i===2?light:mid,0,-.62+i*.047,-.11,1.01-i*.107,.052,1.01-i*.107,64)
 batch(stair)
 panel(cube,0,.966,2.08,.744,0,.639,1,.361,.14)
 // Recessed masonry behind the carved keystone, with a deep reveal on each jamb.
 solid(cube,mid,0,.906,-.054,1.85,.619,.34)
 for(const dir of [-1,1]){
  const side=dir===1
  solid(cube,mid,.793*dir,-.003,-.067,.34,1.235,.356)
  panel(cube,.821*dir,-.003,.438,1.22,side?.79:0,0,.21,.64,.141)
  panel(cube,.793*dir,-.003,.235,1.215,side?.819:.068,0,.113,.64,.177)
  const door=group(cube,.642*dir,0,-.009);doors.push(door)
  solid(door,bronze,-dir*.321,0,-.039,.642,1.26,.075)
  panel(door,-dir*.321,0,.643,1.255,side?.5:0,0,.5,1,.002,cast)
  for(const k of [-1,1])ring(door,gold,0,k*.465,.014,.018,.129,.018,12)
  batch(door)
 }
 batch(cube)
 const fleet=[]
 const sailcloth=new Basic({transparent:true,depthWrite:false,side:2})
 const mirage=new Basic({transparent:true,depthWrite:false,side:2,opacity:.21})
 function boat(parent,i){
  const b=group(parent)
  fleet.push(b)
  b.scale.setScalar(i?.49:.7)
  add(b,new Mesh(new Plane(.96,.94),sailcloth),0,.457,0)
  const glimmer=add(b,new Mesh(new Plane(.96,.31),mirage),0,-.156,0)
  glimmer.scale.y=-1
 }
 function sail(t){
  fleet.forEach((b,i)=>{
   const u=(t/(i?163:117)+(i?.674:.397))%1
   const theta=Math.PI*2*(u-.5)*.74*(i?-1:1),r=i?10.81:9.52
   b.position.set(r*Math.sin(theta),i?-.862:-1.13,-r*Math.cos(theta))
   b.position.y+=.01*Math.sin(1.7*t+i)
   b.rotation.set(0,-theta+(i?Math.PI:0),.014*Math.sin(1.45*t+i))
  })
 }
 function fit(body,bench,shade,patch){
  // Keep the scanned machine. Seat machined brass edging over the blurred trim.
  const fittings=group(body)
  for(let i=-1;i<=1;i+=2){
   solid(bench,bronze,i*.48,-.376,0,.083,.53,.52)
   solid(bench,gold,i*.48,-.156,0,.099,.024,.58)
  }
  solid(bench,lapis,0,-.084,.421,1.5,.102,.012)
  solid(bench,gold,0,-.043,.43,1.51,.008,.009)
  for(const dir of [-1,1]){
   for(const z of [-.214,.214]){
    patch(body,shade,dir*.22,.002,z,.164,.146)
    ring(fittings,bronze,dir*.22,.012,z,.025,.023)
   }
   solid(fittings,lapis,dir*.232,.176,0,.043,.009,.391)
   solid(fittings,gold,dir*.234,.181,0,.003,.003,.374)
   solid(fittings,gold,0,.178,dir*.221,.402,.004,.002)
  }
  solid(fittings,lapis,0,.176,.222,.419,.008,.053)
  for(const z of [.204,.241])solid(fittings,gold,0,.181,z,.405,.002,.002)
  for(let j=-11;j<=11;j++)solid(fittings,gold,j*.017,.181,.222,.007,.002,.007).rotation.y=.785
  // A soft footprint beneath the housing, kept separate from the mold.
  patch(body,shade,0,.0016,.147,.77,.36)
  // Machined frieze with continuous returns around both sides.
  for(const side of [-1,0,1]){
   const rail=group(body,side*.252,.692,side?0:.253)
   rail.rotation.y=side*Math.PI/2
   solid(rail,light,0,0,0,.507,.051,.008)
   for(const k of [-1,1])solid(rail,gold,0,k*.024,.004,.509,.004,.005)
   const line=[[0,0],[0,6],[6,6],[6,2],[3,2],[3,4],[4,4]]
   for(let i=0;i<12;i++){
    const x=(i-6)*.042
    for(let j=1;j<line.length;j++){
     const [a,b]=line[j-1],[c,d]=line[j]
     solid(rail,lapis,x+(a+c)*.002625,(b+d-6)*.0025,.005,Math.abs(a-c)*.00525+.004,Math.abs(b-d)*.005+.004,.002)
    }
    solid(rail,lapis,x+.021,-.015,.005,.042,.004,.002)
   }
   batch(rail)
  }
  batch(fittings)
 }
 const phase={value:0}

 const halo=new Shader({
  transparent:true,depthWrite:false,uniforms:{phase},
  vertexShader:`varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 v;uniform float phase;void main(){
   float glow=exp(-22.*dot(v,v))*smoothstep(.46,.83,phase);
   gl_FragColor=vec4(1.,.64,.22,glow*.32);
   #include <colorspace_fragment>
  }`
 })
 const fresco=horizon(true,phase),vista=horizon(false,phase),marble=new Standard({map,color:0xf4e1c7})
 const mosaic=new Standard({color:0x829ca6,roughness:.68})
 const ocean=new Shader({
  uniforms:{t:{value:0},water:{value:null},elevation:{value:null},moonlit:{value:null},night:phase},
  vertexShader:'varying vec2 v; void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec2 v;uniform float t,night;uniform sampler2D water,elevation,moonlit;
  void main(){
   vec2 radial=normalize(vec2(v.x,-v.y));
   if(length(v)>4.315+.4*smoothstep(.72,.93,-radial.y)-1.2*smoothstep(.55,.91,dot(radial,vec2(.8660254,.5))))discard;
   vec2 q=v*.31;
   vec2 w=vec2(sin(q.y*34.+t)*.008+sin(q.x*19.-t)*.012,cos(22.*q.x+t)*.009+sin(q.y*21.-t*.7)*.014);
   vec3 sea=texture2D(water,q+w).rgb;
   vec2 wall=vec2(.5+v.x*.11,clamp((v.y-1.8)*.48,0.,1.))+w*2.;
   vec3 reflection=mix(texture2D(elevation,wall).rgb,texture2D(moonlit,wall).rgb,night);
   float amber=sin(night*3.14159);
   sea*=mix(vec3(1.),vec3(1.7,.71,.46),amber);
   float trail=abs(v.x+1.35*cos(night*3.14159)+w.x*10.);
   sea+=vec3(.94,.81,.58)*sea.g*.46/(1.+trail*trail*7.);
   vec3 color=mix(sea*mix(vec3(.72,.92,.98),vec3(.12,.42,.56),night),reflection,.29*smoothstep(1.8,4.2,v.y));
   gl_FragColor=vec4(color,1.);
   #include <colorspace_fragment>
  }`})
 let studio
 function build(faces,shade,patch){
  // Lower the gallery landing by 48 cm. The water stays
  // level throughout the bath. The workshop and harbour remain at grade.
  const drop=.48
  const descent=cosine=>drop*smooth((cosine-.44)/.25)
  const pool=add(room,new Mesh(new Plane(9.6,9.6),ocean),0,-1.89-drop,0)
  pool.rotation.x=-Math.PI/2
  // Build one promenade and one coastal panorama around the camera axis.
  function sweep(material,point){
   const g=new Plane(1,1,160,1),{position,uv}=g.attributes
   for(let j=0;j<uv.count;j++){
    const a=uv.getX(j)*Math.PI*2,v=uv.getY(j)
    const [r,y,u,w]=point(a,v)
    position.setXYZ(j,r*Math.sin(a),y,-r*Math.cos(a))
    uv.setXY(j,u,w)
   }
   g.computeVertexNormals()
   add(room,new Mesh(g,material))
  }
  // A single coastline spans the open bay between the two end piers.
  // The short eastern opening uses the cliff end of the same map. Place
  // both UV seams behind opaque walls, never across open water.
  sweep(vista,(a,v)=>{
   const degrees=a*180/Math.PI
   const u=degrees<120?-.12-degrees/300:.5+(degrees-236)/172
   return [12,(v-.5)*12+.62,u,.431+(v-.431)*.70]
  })
  // The pool reaches closer to the gallery. Use the same curve for
  // the waterline, paving, underwater tile and stone coping.
  const extent=(x,z)=>1.2*(1-smooth((.8660254*x+.5*z-.55)/.36))+.4*smooth((-z-.72)/.21)
  const pavement=new Standard({map:art[7],side:2,roughness:.61})
  sweep(pavement,(a,v)=>{
   const r=3.08+4.24*v+extent(Math.sin(a),-Math.cos(a))*(1-v)
   return [r,-1.875-descent(Math.cos(a)),r*Math.sin(a)/3.6,-r*Math.cos(a)/3.6]
  })
  // Tile the exposed inner face below the coping all the way to the water.
  sweep(mosaic,(a,v)=>{
   const r=3.08+extent(Math.sin(a),-Math.cos(a))
   return [r,-1.875-drop-.05+v*(drop+.05-descent(Math.cos(a))),a*3,v*.35]
  })
  const trim=group(room)
  for(const [r,y,h,m] of [[3.081,-1.918,.16,lapis],[3.086,-1.857,.032,gold],[3.18,-1.864,.1,marble],[3.31,-1.874,.035,lapis],[3.38,-1.876,.016,gold],[7.28,-1.86,.13,marble],[6.95,2.87,.16,marble],[6.86,2.81,.045,gold],[6.75,2.99,.138,lapis],[6.62,3.08,.06,gold]]){
   const arc=new Torus(r,h,8,160)
   if(r<4||r===7.28){
    const pos=arc.attributes.position
    for(let j=0;j<pos.count;j++){
     const x=pos.getX(j),z=-pos.getY(j),d=Math.hypot(x,z)
     const slim=r>4?1:1-.53*smooth((-z/d-.72)/.21)
     const w=r>4?1:(r+(d-r)*slim+extent(x/d,z/d))/d
     pos.setXYZ(j,x*w,-z*w,pos.getZ(j)*slim-descent(-z/d))
    }
    arc.computeVertexNormals()
   }
   add(trim,new Mesh(arc,m),0,y,0).rotation.x=-Math.PI/2
  }
  sweep(mosaic,(a,v)=>[.001+7.36*v,3.12,Math.sin(a)*v*2,Math.cos(a)*v*2])
  mosaic.side=2
  // Radial piers frame the bays without duplicating end columns.
  for(const degree of [45,65,84,156,178,195,285,300,315]){
   const a=degree*Math.PI/180,r=degree===45||degree===315?7.04:degree===84||degree===156?6.2:6.94
   const x=r*Math.sin(a),z=-r*Math.cos(a)
   const step=descent(Math.cos(a))
   patch(room,shade,x,-1.871-step,z,1.56,1.56)
   ring(trim,marble,x,.44-step/2,z,.259,4.25+step,.218,32)
   for(const [y,radius,height,m] of [[-1.8,.4,.15,marble],[-1.693,.326,.07,mid],[-1.63,.285,.06,gold],[2.45,.257,.09,gold],[2.62,.326,.25,marble],[2.78,.4,.12,mid]]){
    ring(trim,m,x,y-(y<0?step:0),z,radius,height)
   }
   const shaft=new Cone(.244,.288,4.12+step,32,1,true),uv=shaft.attributes.uv
   for(let j=0;j<uv.count;j++)uv.setXY(j,.074+.104*Math.abs(2*uv.getX(j)-1),.025+.71*uv.getY(j))
   add(trim,new Mesh(shaft,carving),x,.415-step/2,z).rotation.y=-a
  }
  // Catch the dolphin spout exactly where the stream leaves the mural.
  const basin=group(faces[0],-3.84,-1.872-drop,-5.108)
  patch(basin,shade,0,.003,0,2,1.52)
  ring(basin,marble,0,.133,0,.48,.266,.64,56)
  ring(basin,gold,0,.215,0,.622,.021,.636,56)
  ring(basin,lapis,0,.269,0,.586,.007,.586,56)
  add(basin,new Mesh(new Torus(.626,.062,8,64),marble),0,.266,0).rotation.x=-Math.PI/2
  batch(trim)
  // Recompose the elevation at its gold rule. Keep the central dolphins
  // and shell at one uniform scale, with a longer field of blue tesserae
  // below. Match the window horizon to the surrounding bay.
  const top=3.12,foot=-1.875-drop,rule=2.14
  const panel=new Plane(10.2,top-foot,96,65)
  const {position,uv}=panel.attributes
  for(let i=0;i<position.count;i++){
   // The two courses either side of the gold line have separate
   // horizontal spacing. Keep the tesserae vertical below it.
   const x=position.getX(i),row=Math.floor(i/97)
   const y=row<=12?top-(top-rule)*row/12:rule-(rule-foot)*(row-13)/52
   const v=(y-foot)/(top-foot)
   position.setY(i,y-(top+foot)/2)
   const central=1-smooth((Math.abs(x)-1.12)/1.9)
   const band=1-smooth((Math.abs(x)-2.55)/.72)
   const sourceY=y>rule?1-(top-y)*.27/(top-rule):.73*(y-foot)/(rule-foot)
   const sourceX=x*(1+central*((5.1*.27)/(top-rule)-1)*(row<=12?1:0))
   // Anchor the sill and tree canopy. Between them the painted horizon
   // sits at the same elevation angle as the distant water beyond the pier.
   const distance=Math.hypot(x,5.115)
   const horizon=(-.208*distance/12-foot)/(top-foot)
   // Keep the entire hull, sail and cliff on one rigid section of the
   // elevation. Absorb the height change in open water and clear sky.
   const shift=(horizon-.334)*smooth((x-3.61)/.18)
   const opening=smooth((v-.212)/(horizon-.27))*(1-smooth((v-horizon-.042)/.142))
   uv.setXY(i,.5+sourceX/10.2,v+band*(sourceY-v)-shift*opening)
  }
  add(faces[0],new Mesh(panel,fresco),0,(top+foot)/2,-5.115)
  studio=new Basic({map:art[8]})
  // The piers used to cover both workshop sconces. Inset the decorated
  // jambs and keep the luminous planes centred over their flames.
  const elevation=new Plane(7.68,4.99,48,1),coords=elevation.attributes
  for(let i=0;i<coords.uv.count;i++){
   const x=coords.position.getX(i)
   const inset=.41*smooth((Math.abs(x)-2.15)/.95)
   coords.position.setX(i,x-Math.sign(x)*inset)
  }
  add(faces[1],new Mesh(elevation,studio),0,.62,-5.115)
  for(const k of [-1,1])add(faces[1],new Mesh(new Plane(1.45,2),halo),k*3.12,1.965,-5.09)
  sailcloth.map=mirage.map=art[6]
  boat(faces[2],0);boat(faces[2],1);sail(0)
 }
 let art
 async function load(faces,shade,patch){
  const names=['day','night','sea-day','sea-night','water','mosaic','cutter','paving','studio']
  art=await Promise.all(names.map(n=>texture('./greco/'+n+'.webp')))
  for(const i of [2,3,4,5,7]){art[i].wrapS=art[i].wrapT=1002;art[i].needsUpdate=true}
  art[7].anisotropy=4
  art[5].repeat.set(.8,.8)
  mosaic.map=art[5];ocean.uniforms.water.value=art[4]
  fresco.uniforms.dayMap.value=ocean.uniforms.elevation.value=art[0]
  fresco.uniforms.nightMap.value=ocean.uniforms.moonlit.value=art[1]
  vista.uniforms.dayMap.value=art[2];vista.uniforms.nightMap.value=art[3]
  build(faces,shade,patch)
 }
 function lighting(amount){
  phase.value=amount
  sailcloth.color.setRGB(1-.79*amount,1-.76*amount,1-.63*amount)
  mirage.color.copy(sailcloth.color)
  if(studio)studio.color.setRGB(1-.62*amount,1-.72*amount,1-.66*amount)
 }
 function travel(time,W,H,x,y,d,cam){
  const p=clamp(time/seal),s=smooth(p),arrive=smooth((time-seal)/2.22)
  const start=.385*d*5.8/H,scale=start*(1-s)+s*(.99+Math.max(W/H,1)*.24)
  const depth=5.8*(1-s)+s*(.2+.265*scale)
  cube.rotation.set((.09+.32*Math.atan(.5-y/H))*(1-s),(.2+.22*Math.atan((W*.5-x)/H))*(1-s),0)
  cube.scale.setScalar(scale)
  cube.position.set((x-W/2)*depth/H*(1-s),((H/2-y)*depth/H-.21*start)*(1-s),-depth)
  // Continue through the jambs so they leave the view before culling.
  stair.position.y=-.56*smooth((time-seal+.34)/.67)
  const part=smooth((time-seal)/1.13)
  // Leaves swing into the bath on fixed jambs. Pass through the opening.
  cube.position.z+=scale*1.01*smooth((time-seal-.22)/1.16)
  doors.forEach((o,i)=>{
   o.rotation.y=(i?-1:1)*part*1.64
   o.position.z=-.009+s*Math.max(0,.274+.2/scale-1.20*H/W)
  })
  cube.visible=time<seal+1.38
  room.visible=time>=seal
  room.position.set(0,1.25*(1-smooth((time-seal-.32)/1.9)),-2.4*(1-arrive))
  cam.fov=53.130102+10.869898*arrive;cam.updateProjectionMatrix()
  ocean.uniforms.t.value=Math.max(0,time)
 }
 return {load,lighting,travel,ocean,fit,sail}
}
