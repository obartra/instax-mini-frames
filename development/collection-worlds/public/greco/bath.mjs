import {horizon,bathLight,bayCentre,baySpan} from './sky.mjs?v=306'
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
 // The printer scales with the viewport. Keep the two stone supports
 // grounded independently of its scale and of the animation on the bed.
 const floor=-2.355,radius=4.68,benchDepth=6.35,piers=[]
 function seat(bench){
  const scale=bench.scale.x
  const bottom=(floor-bench.position.y)/scale
  for(const pier of piers){
   pier.position.y=bottom
   pier.scale.y=-.146-bottom
  }
 }
 function fit(body,bench,shade,patch){
  // Keep the scanned machine. Seat machined brass edging over the blurred trim.
  const fittings=group(body)
  for(let i=-1;i<=1;i+=2){
   const pier=group(bench,i*.48,0,0)
   piers.push(pier)
   solid(pier,mid,0,.5,0,.129,1,.49)
   solid(pier,lapis,0,.085,0,.173,.17,.55)
   solid(pier,gold,0,.18,0,.163,.025,.53)
   solid(pier,bronze,0,.916,0,.165,.168,.54)
   solid(pier,gold,0,.84,0,.164,.022,.54)
   patch(pier,shade,0,.004,0,.34,.73)
   batch(pier)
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
  seat(bench)
  batch(fittings)
 }
 const phase={value:0},orbit=bathLight(phase)

 const halo=new Shader({
  transparent:true,depthWrite:false,uniforms:{phase},
  vertexShader:`varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 v;uniform float phase;void main(){
   float glow=exp(-22.*dot(v,v))*smoothstep(.46,.83,phase);
   gl_FragColor=vec4(1.,.64,.22,glow*.32);
   #include <colorspace_fragment>
  }`
 })
 const fresco=horizon(true,phase,orbit),vista=horizon(false,phase,orbit),marble=new Standard({map,color:0xf4e1c7})
 const mosaic=new Standard({color:0x829ca6,roughness:.68})
 const ocean=new Shader({
  uniforms:{t:{value:0},poolRadius:{value:radius},water:{value:null},elevation:{value:null},moonlit:{value:null},night:phase,
   source:orbit.source,radiance:orbit.radiance,beam:orbit.beam},
  vertexShader:`varying vec2 v;varying vec3 eye;
  void main(){
   v=position.xy;
   vec3 relative=cameraPosition-modelMatrix[3].xyz;
   eye=vec3(relative.x,-relative.z,relative.y);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,
  fragmentShader:`varying vec2 v;varying vec3 eye;uniform vec3 source,beam,radiance;
  uniform float t,night,poolRadius;uniform sampler2D water,elevation,moonlit;
  void main(){
   if(length(v)>poolRadius)discard;
   vec2 q=v*.31;
   vec2 w=vec2(sin(q.y*34.+t)*.008+sin(q.x*19.-t)*.012,cos(22.*q.x+t)*.009+sin(q.y*21.-t*.7)*.014);
   vec3 sea=texture2D(water,q+w).rgb;
   float dusk=sin(night*3.14159);
   float sky=smoothstep(.02,.94,night);
   vec3 color=sea*mix(vec3(.72,.92,.98),vec3(.12,.42,.56),sky);
   color*=mix(vec3(1.),vec3(1.7,.71,.46),dusk);

   // Project the reflected eye ray onto the gallery wall, restricting
   // the sample to the mosaic so the painted moon cannot reappear.
   vec2 ray=v-eye.xy;
   float distanceToEye=max(length(ray),.001);
   vec2 direction=ray/distanceToEye;
   float travel=(5.115-v.y)/max(ray.y,.01);
   vec2 hit=vec2(v.x+travel*ray.x,travel*eye.z);
   vec2 wall=vec2(.5+hit.x/10.2,hit.y/5.49)+w*1.6;
   float face=(1.-smoothstep(2.5,3.8,abs(hit.x)))*(1.-smoothstep(4.5,5.48,hit.y));
   wall=clamp(wall,vec2(.16,0.),vec2(.84,1.));
   vec3 dayTile=texture2D(elevation,wall).rgb;
   vec3 nightTile=texture2D(moonlit,wall).rgb;
   float lamps=smoothstep(.47,.86,night);
   vec3 tile=mix(dayTile,nightTile,mix(sky,lamps,smoothstep(.04,.28,nightTile.r-nightTile.b)));
   color=mix(color,tile*mix(vec3(1.),vec3(1.02,.65,.47),dusk*dusk),.29*face);

   // A rough surface scatters the highlight along the viewing direction.
   // Widen the band at low altitude and extinguish it with the sky disc.
   float along=dot(direction,beam.xy);
   float across=dot(direction,vec2(-beam.y,beam.x))+w.x*2.7;
   float width=mix(.12,.047,beam.z);
   float band=width*width/(width*width+across*across);
   float grazing=smoothstep(.32,.93,distanceToEye/max(eye.z,.01)*.5);
   float glint=.055+.68*smoothstep(.12,.74,sea.g+w.y*4.);
   color+=radiance*source.z*band*glint*grazing*smoothstep(.75,1.,along);
   gl_FragColor=vec4(color,1.);
   #include <colorspace_fragment>
  }`})
 let studio
 function build(faces,shade,patch){
  // The pool, coping and promenade share one radius and one horizontal datum.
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
   const u=degrees<120?-.12-degrees/300:.5+(degrees-bayCentre)/baySpan
   return [12,(v-.5)*12+.62,u,.431+(v-.431)*.70]
  })
  const pavement=new Standard({map:art[7],side:2,roughness:.61})
  const outer=9.6
  // Use one planar texture projection. A fan of long triangles converging
  // on the camera axis produces streaks on the horizon-facing cube faces.
  const pool=add(room,new Mesh(new Plane(radius*2,radius*2),ocean),0,floor-.015,0)
  pool.rotation.x=-Math.PI/2
  sweep(pavement,(a,v)=>{
   const r=radius+(outer-radius)*v
   return [r,floor,r*Math.sin(a)/3.6,-r*Math.cos(a)/3.6]
  })
  sweep(mosaic,(a,v)=>[radius,floor-.12+.12*v,a*3,v*.085])
  const trim=group(room)
  for(const [r,y,h,m] of [
   [radius,floor-.018,.075,lapis],[radius+.005,floor+.015,.015,gold],
   [radius+.099,floor+.009,.05,marble],[radius+.187,floor,.016,lapis],
   [radius+.235,floor,.008,gold],[outer-.05,floor,.075,marble],
   [6.95,2.87,.16,marble],[6.86,2.81,.045,gold],[6.75,2.99,.138,lapis],[6.62,3.08,.06,gold]
  ]){
   add(trim,new Mesh(new Torus(r,h,8,160),m),0,y,0).rotation.x=-Math.PI/2
  }
  sweep(mosaic,(a,v)=>[.001+outer*v,3.12,Math.sin(a)*v*2,Math.cos(a)*v*2])
  mosaic.side=2
  // Radial piers frame the bays without duplicating end columns.
  for(const degree of [45,65,84,156,178,195,285,300,315]){
   const a=degree*Math.PI/180,r=degree===45||degree===315?7.04:degree===84||degree===156?6.2:6.94
   const x=r*Math.sin(a),z=-r*Math.cos(a)
   const step=-1.875-floor
   patch(room,shade,x,floor+.004,z,1.56,1.56)
   ring(trim,marble,x,.44-step/2,z,.259,4.25+step,.218,32)
   for(const [y,radius,height,m] of [[-1.8,.4,.15,marble],[-1.693,.326,.07,mid],[-1.63,.285,.06,gold],[2.45,.257,.09,gold],[2.62,.326,.25,marble],[2.78,.4,.12,mid]]){
    ring(trim,m,x,y-(y<0?step:0),z,radius,height)
   }
   ring(trim,marble,x,2.98,z,.31,.28,.36)
   const shaft=new Cone(.244,.288,4.12+step,32,1,true),uv=shaft.attributes.uv
   for(let j=0;j<uv.count;j++)uv.setXY(j,.074+.104*Math.abs(2*uv.getX(j)-1),.025+.71*uv.getY(j))
   add(trim,new Mesh(shaft,carving),x,.415-step/2,z).rotation.y=-a
  }
  // Catch the dolphin spout exactly where the stream leaves the mural.
  const basin=group(faces[0],-3.84,floor+.003,-5.108)
  patch(basin,shade,0,.003,0,2,1.52)
  ring(basin,marble,0,.133,0,.48,.266,.64,56)
  ring(basin,gold,0,.215,0,.622,.021,.636,56)
  ring(basin,lapis,0,.269,0,.586,.007,.586,56)
  add(basin,new Mesh(new Torus(.626,.062,8,64),marble),0,.266,0).rotation.x=-Math.PI/2
  batch(trim)
  // Recompose the elevation at its gold rule. Keep the central dolphins
  // and shell at one uniform scale, with a longer field of blue tesserae
  // below. Match the window horizon to the surrounding bay.
  const top=3.12,foot=floor,rule=2.14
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
  const elevation=new Plane(10.3,top-floor,48,1),coords=elevation.attributes
  for(let i=0;i<coords.uv.count;i++){
   const x=coords.position.getX(i)
   const inset=.33*smooth((Math.abs(x)-2.8)/1.4)
   coords.position.setX(i,x-Math.sign(x)*inset)
  }
  add(faces[1],new Mesh(elevation,studio),0,(top+floor)/2,-7.94)
  for(const k of [-1,1])add(faces[1],new Mesh(new Plane(1.45,2),halo),k*4.4,1.85,-7.91)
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
  orbit.set(amount)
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
 return {load,lighting,travel,ocean,fit,sail,seat,benchDepth}
}
