import {waters,cutters} from './water.mjs?v=313'
import {horizon,bathLight,bayCentre,baySpan} from './sky.mjs?v=316'
import {Geometry,Attribute,Basic,Standard,Mesh,Plane,Cone,Torus,Shader} from '../island-engine.js?v=222'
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
 // The printer scales with the viewport. Keep the two stone supports
 // grounded independently of its scale and of the animation on the bed.
 // Soft contact under the perimeter of each stone foot. The central
 // plateau stays dark up to the edge of the object occluding the light.
 function contact(parent,x,y,z,w,d,round=false){
  const mat=new Shader({transparent:true,depthWrite:false,
   uniforms:{halfSize:{value:[w*.5,d*.5]},roundBase:{value:round}},
   vertexShader:`varying vec2 p;
    void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`varying vec2 p;uniform vec2 halfSize;uniform bool roundBase;
    void main(){
     vec2 q=abs(p)-halfSize;
     float r=roundBase?max(0.,length(p)-halfSize.x):length(max(q,0.));
     float a=.44*exp(-r*36.)+.25*exp(-r*7.);
     gl_FragColor=vec4(.029,.013,.004,a);
     #include <colorspace_fragment>
    }`})
  const o=add(parent,new Mesh(new Plane(w+1.3,d+1.3),mat),x,y,z)
  o.rotation.x=-Math.PI*.5
 }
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
   // Separate foot, recessed shaft and bearing slab, up to the
   // underside of the worktop at every responsive bench scale.
   for(const [lo,hi,width,depth,mat] of [
    [0,.084,.226,.59,mid],[.084,.15,.212,.573,light],
    [.15,.18,.192,.55,mid],[.18,.81,.165,.514,light],
    [.81,.875,.194,.55,mid],[.875,1,.229,.59,light]
   ])solid(pier,mat,0,(lo+hi)/2,0,width,hi-lo,depth)
   for(let j=-2;j<=2;j++){
    const x=j*.029
    solid(pier,mid,x,.495,.258,.015,.51,.004)
    solid(pier,light,x+.007,.495,.261,.003,.51,.004)
   }
   contact(pier,0,.009,0,.226,.59)
   batch(pier)
  }
  solid(bench,mid,0,-.136,0,1.54,.026,.87)
  solid(bench,lapis,0,-.078,0,1.514,.088,.848)
  solid(bench,gold,0,-.113,0,1.52,.005,.853)
  solid(bench,gold,0,-.042,0,1.52,.005,.853)
  solid(bench,light,0,-.02,0,1.55,.038,.88)
  const inlay=group(bench)
  for(let i=0;i<30;i++){
   const x=(i-14.5)*.0495
   for(const [u,v,w,h] of [[0,0,.005,.048],[.018,.021,.036,.005],[.036,.005,.005,.032],[.027,-.009,.018,.005],[.018,-.003,.005,.016],[.025,-.021,.05,.005]]){
    solid(inlay,gold,x+u-.024,-.078+v,.425,w,h,.002)
   }
  }
  batch(inlay)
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
 const water=waters(room,orbit,phase,radius,floor),ocean=water.pool
 const sail=cutters(room,ocean,water.level)
 sail(0)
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
   // Hide the mirrored texture boundary under the gallery and
   // preserve the sky coordinates around the sun and its wake.
   const u=degrees<120?-.12-degrees/300:.5+(degrees-bayCentre)/baySpan-.063*smooth((degrees-276)/50)
   return [146,((v-.5)*12+.62)*146/12,u,.431+(v-.431)*.70]
  })
  const outer=9.6
  water.build()
  // Cut concentric courses with a narrower bullnose at the water.
  // Three nested outlines per slab form the joint, eased edge and face.
  const pavement=new Standard({map:art[5],vertexColors:true,roughness:.72,side:2})
  const positions=[],colors=[],tex=[],indices=[]
  function course(inner,outer,count,row){
   const lip=row===0
   const step=2*Math.PI/count
   for(let i=0;i<count;i++){
    const start=(i+.37*row)*step
    const tone=.94+.085*Math.sin(i*17.73+row*7.9)
    const seed=(i*13+row*23+Math.floor(i/4)*3)%16
    const tx=seed%4,ty=Math.floor(seed/4)
    const first=positions.length/3
    for(const [inset,y,luma] of [[0,-.009,.36],[.005,-.004,.68],[.012,0,1]]){
     for(const [u,v] of [[0,0],[1,0],[1,1],[0,1]]){
      const r=(v?outer-inset:inner+inset)
      const a=start+step*u+(1-2*u)*inset/inner
      positions.push(r*Math.sin(a),floor+y+(lip?.022:0),-r*Math.cos(a))
      const along=(i+row)%2?1-u:u,across=(i+row)%3?v:1-v
      tex.push((tx+.043+.91*along)/4,(ty+.043+.91*across)/4)
      const tint=luma*tone*(lip?1.14:1)
      colors.push(tint,tint,tint)
     }
    }
    for(let n=0;n<8;n++){
     const x=first+n,y=n%4===3?x-3:x+1
     indices.push(x,y,y+4,x,y+4,x+4)
    }
    const a=first+8
    indices.push(a,a+1,a+2,a,a+2,a+3)
   }
  }
  course(radius-.022,radius+.31,64,0)
  const start=radius+.43
  for(let i=0;i<6;i++)course(start+i*(outer-start)/6,start+(i+1)*(outer-start)/6,40+6*i,i+1)
  const stones=new Geometry()
  for(const [name,values,size] of [['position',positions,3],['uv',tex,2],['color',colors,3]])
   stones.setAttribute(name,new Attribute(new Float32Array(values),size))
  stones.setIndex(indices)
  // Flat upper surfaces keep the bevel lighting off the slab centres.
  pavement.flatShading=true
  stones.computeVertexNormals()
  add(room,new Mesh(stones,pavement))
  const joint=new Standard({color:0x887662,roughness:.95,side:2})
  sweep(joint,(a,v)=>[radius-.03+(outer-radius+.03)*v,floor-.013,v,0])
  sweep(mosaic,(a,v)=>[radius+.30+.14*v,floor-.001,a*7,.04*v])
  sweep(mosaic,(a,v)=>[radius-.016,floor-.82+.836*v,a*7,v*.21])
  const trim=group(room)
  for(const [r,y,h,m] of [
   [radius-.016,floor+.003,.014,marble],[radius+.31,floor,.016,marble],
   [radius+.33,floor,.006,gold],[radius+.418,floor,.006,gold],[outer-.05,floor,.075,marble],
   [9.44,2.98,.14,marble],[9.36,2.89,.025,gold],[9.27,3.075,.063,lapis]
  ]){
   add(trim,new Mesh(new Torus(r,h,8,160),m),0,y,0).rotation.x=-Math.PI/2
  }
  sweep(mosaic,(a,v)=>[.001+outer*v,3.12,Math.sin(a)*v*2,Math.cos(a)*v*2])
  mosaic.side=2
  // Cut the flutes in the shaft itself. The doorway artwork belongs
  // only on the entry gate. The colonnade has one continuous profile.
  const limestone=new Shader({
   uniforms:{stone:{value:map},phase},
   vertexShader:`varying vec3 p,n;
    void main(){p=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`varying vec3 p,n;uniform sampler2D stone;uniform float phase;
    void main(){
     vec3 normal=normalize(n);
     vec3 grain=texture2D(stone,vec2(p.x*.77+p.z*.61,p.y*.35+p.z*.29+p.x*.18)).rgb;
     float diffuse=.49+.57*max(0.,dot(normal,normalize(vec3(-.69,.55,.44))));
     float foot=smoothstep(-2.39,-1.84,p.y);
     float cap=1.-smoothstep(2.17,2.61,p.y);
     vec3 c=grain*vec3(1.,.945,.84)*diffuse*(.67+.33*foot*cap);
     c*=mix(vec3(1.),vec3(.11,.145,.22),phase);
     c+=phase*grain*vec3(.41,.164,.039)*exp(-1.35*max(0.,p.y+2.14))*smoothstep(-2.39,-2.14,p.y);
     gl_FragColor=vec4(c,1.);
     #include <colorspace_fragment>
    }`})
  for(const degree of [49,67,82,158,177,195,286,310]){
   const a=degree*Math.PI/180,r=7.15
   const x=r*Math.sin(a),z=-r*Math.cos(a)
   contact(room,x,floor+.006,z,.82,.82,true)
   const shaft=new Cone(.233,.286,4.37,120,6,true)
   const pos=shaft.attributes.position
   for(let j=0;j<pos.count;j++){
    const u=j%121/120,t=.5+pos.getY(j)/4.37
    const f=1-.056*Math.abs(Math.sin(u*20*Math.PI))+.022*Math.sin(t*Math.PI)
    pos.setXYZ(j,pos.getX(j)*f,pos.getY(j),pos.getZ(j)*f)
   }
   shaft.computeVertexNormals()
   add(trim,new Mesh(shaft,limestone),x,.175,z)
   for(const [y,h,r1,r2,m=limestone] of [
    [-2.295,.12,.418,.418],[-2.2,.07,.39,.348],[-2.14,.056,.34,.34],
    [-2.097,.03,.325,.31,mid],[-2.052,.062,.328,.295],[-2.01,.028,.299,.299],
    [2.335,.045,.253,.253],[2.385,.056,.24,.25],[2.43,.027,.265,.265,gold],
    [2.49,.095,.253,.277],[2.595,.128,.277,.356],[2.68,.046,.362,.362],
    [2.729,.052,.343,.383],[2.795,.09,.398,.398]
   ])ring(trim,m,x,y,z,r1,h+.002,r2,48)
   for(const [y,rad,tube] of [[-2.196,.366,.036],[-2.075,.304,.03],[2.406,.25,.014],[2.652,.335,.027]]){
    add(trim,new Mesh(new Torus(rad,tube,8,48),limestone),x,y,z).rotation.x=-Math.PI/2
   }
   for(const [y,w,h,m] of [[2.88,.84,.09,limestone],[2.939,.79,.032,gold],[2.962,.81,.022,limestone]])
    solid(trim,m,x,y,z,w,h,w).rotation.y=-a
  }
  // The beam bears on the stone caps and meets both wall returns.
  // Vary the radius only beyond the final support at each end.
  const bands=[marble,lapis,gold].map(m=>{const b=m.clone();b.side=2;return b})
  function lintel(start,end,left,right){
   const sections=Math.ceil((end-start)/2)
   for(const [bottom,top,depth,mat] of [
    [2.945,3.126,.74,bands[0]],[2.98,3.094,.76,bands[1]],[2.994,3.009,.774,bands[2]]
   ]){
    const g=new Plane(1,1,sections,3),{position,uv}=g.attributes
    for(let i=0;i<position.count;i++){
     const deg=start+(end-start)*uv.getX(i),a=deg*Math.PI/180
     const r=7.15+(left-7.15)*smooth((start+9-deg)/9)+(right-7.15)*smooth((deg-end+9)/9)
     const edge=Math.round(uv.getY(i)*3)
     const d=r+(edge===0||edge===3?.5:-.5)*depth
     position.setXYZ(i,d*Math.sin(a),edge<2?bottom:top,-d*Math.cos(a))
     uv.setXY(i,deg/12,edge*.14)
    }
    g.computeVertexNormals()
    add(trim,new Mesh(g,mat))
   }
  }
  lintel(36.2,90.4,6.43,9.24)
  lintel(149.6,323.8,9.24,6.43)
  batch(trim)
  // End the pictures at their masonry, with real returns to the outside.
  // Looking past either end must reveal only the animated sea.
  function returns(parent,edge,z){
   const jamb=group(parent)
   for(const side of [-1,1]){
    const x=side*edge
    solid(jamb,limestone,x,(floor+3.12)/2,z-.195,.142,3.12-floor,.47)
    solid(jamb,mid,x-side*.066,(floor+3.12)/2,z+.032,.031,3.12-floor,.044)
    for(const [y,w,h] of [[floor+.085,.27,.17],[floor+.203,.22,.07],[2.86,.186,.08],[3.015,.255,.23]])
     solid(jamb,limestone,x,y,z-.155,w,h,.57)
    contact(parent,x,floor+.008,z-.11,.28,.46)
   }
   solid(jamb,limestone,0,floor+.047,z+.024,2*edge,.094,.133)
   solid(jamb,mid,0,floor+.104,z+.014,2*edge,.026,.099)
   solid(jamb,limestone,0,3.071,z-.019,2*edge,.112,.226)
   batch(jamb)
  }
  returns(faces[0],3.86,-5.115)
  returns(faces[1],4.65,-7.94)
  const top=3.12,foot=floor,rule=2.14
  const panel=new Plane(7.72,top-foot,96,65)
  const {position,uv}=panel.attributes
  for(let i=0;i<position.count;i++){
   // The two courses either side of the gold line have separate
   // horizontal spacing. Keep the tesserae vertical below it.
   const x=position.getX(i)*3.54/3.86,row=Math.floor(i/97)
   const y=row<=12?top-(top-rule)*row/12:rule-(rule-foot)*(row-13)/52
   const v=(y-foot)/(top-foot)
   position.setY(i,y-(top+foot)/2)
   const central=1-smooth((Math.abs(x)-1.12)/1.9)
   const band=1-smooth((Math.abs(x)-2.55)/.72)
   const sourceY=y>rule?1-(top-y)*.27/(top-rule):.73*(y-foot)/(rule-foot)
   const sourceX=x*(1+central*((5.1*.27)/(top-rule)-1)*(row<=12?1:0))
   uv.setXY(i,.5+sourceX/10.2,v+band*(sourceY-v))
  }
  add(faces[0],new Mesh(panel,fresco),0,(top+foot)/2,-5.115)
  studio=new Basic({map:art[6]})
  // The piers used to cover both workshop sconces. Inset the decorated
  // jambs and keep the luminous planes centred over their flames.
  const elevation=new Plane(10.3,top-floor,48,1),coords=elevation.attributes
  for(let i=0;i<coords.uv.count;i++){
   const x=coords.position.getX(i)
   const inset=.33*smooth((Math.abs(x)-2.8)/1.4)
   coords.position.setX(i,(x-Math.sign(x)*inset)*4.65/4.82)
   coords.uv.setX(i,.02+.96*coords.uv.getX(i))
  }
  add(faces[1],new Mesh(elevation,studio),0,(top+floor)/2,-7.94)
  for(const k of [-1,1])add(faces[1],new Mesh(new Plane(1.45,2),halo),k*4.4,1.85,-7.91)
 }
 let art
 async function load(faces,shade,patch){
  const names=['day','night','sea-day','sea-night','mosaic','paving','studio','water']
  art=await Promise.all(names.map(n=>texture('./greco/'+n+'.webp')))
  for(const i of [2,3,4,5,7]){art[i].wrapS=art[i].wrapT=1002;art[i].needsUpdate=true}
  ocean.uniforms.caustics.value=art[7]
  art[5].anisotropy=4
  art[4].wrapS=art[4].wrapT=1000
  mosaic.map=ocean.uniforms.tiles.value=art[4]
  fresco.uniforms.dayMap.value=ocean.uniforms.elevation.value=art[0]
  fresco.uniforms.nightMap.value=ocean.uniforms.moonlit.value=art[1]
  vista.uniforms.dayMap.value=art[2];vista.uniforms.nightMap.value=art[3]
  build(faces,shade,patch)
 }
 function lighting(amount){
  orbit.set(amount)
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
 }
 return {load,lighting,travel,ocean,fit,sail,seat,benchDepth}
}
