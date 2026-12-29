import {waters,cutters} from './water.mjs?v=325'
import {cloudMap,skylight,horizon,bathLight,bayCentre,baySpan} from './sky.mjs?v=325'
import {Geometry,Attribute,Basic,Standard,Mesh,Plane,Cone,Torus,Shader} from '../island-engine.js?v=222'
import {batch} from '../cast/foundry.mjs?v=275'
import {smooth,clamp,seal} from '../cast/path.mjs?v=269'
// Shared with the optical approximation in the pool shader.
export const columnBearings=[49,67,79,161,176,195,222,244,266,288,310]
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
  return o
 }
 const floor=-2.355,radius=3.96,benchDepth=6.69,piers=[]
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
  const under=group(bench)
  piers.push(under)
  const wash=shade.clone();wash.opacity=.24
  patch(under,wash,0,.009,0,2.1,1.05)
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
  solid(bench,bronze,0,-.136,0,1.48,.026,.82)
  solid(bench,lapis,0,-.078,0,1.514,.088,.848)
  solid(bench,gold,0,-.113,0,1.52,.005,.853)
  solid(bench,gold,0,-.042,0,1.52,.005,.853)
  solid(bench,light,0,-.015,0,1.536,.029,.86)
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

 const water=waters(room,orbit,phase,radius,floor),ocean=water.pool
 const weather={phase,wind:ocean.uniforms.t,clouds:{value:cloudMap()}}
 const fresco=horizon(true,phase,orbit,weather),vista=horizon(false,phase,orbit,weather),marble=new Standard({map,color:0xf4e1c7})
 const mosaic=new Standard({color:0x829ca6,roughness:.68})
 const sail=cutters(room,ocean,water.level)
 sail(0)
 let studio
 let vaultLight=()=>{}
 const lamps=new Basic({color:0xffdf99})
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
  const outer=10.4
  water.build()
  // Integrate light between the observer and the back of a closed volume.
  // Its lower cap sits just above the water, leaving the coping dry.
  const top=4.94,base=floor-.076,centre=(top+base)/2
  const air=new Shader({side:1,transparent:true,depthWrite:false,
   uniforms:{...weather,beam:orbit.beam,source:orbit.source,centre:{value:centre},base:{value:base},radius:{value:radius}},
   vertexShader:`varying vec3 eye,endPoint;uniform float centre;
    void main(){
     eye=cameraPosition-modelMatrix[3].xyz;eye.y+=centre;
     endPoint=position;endPoint.y+=centre;
     gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,
   fragmentShader:`varying vec3 eye,endPoint;uniform sampler2D clouds;
    uniform float phase,wind,base,radius;uniform vec3 beam,source;
    void main(){
     vec3 path=endPoint-eye;
     float span=length(path);
     vec3 dir=path/max(span,.001);
     vec2 tilt=vec2(beam.x,-beam.y)*.31;
     // Intersect the sight line with the oblique cylinder projected
     // through the oculus. Use the chord length for soft edges.
     vec2 start=eye.xz+tilt*(4.94-eye.y),d=dir.xz-tilt*dir.y;
     float a=max(.00001,dot(d,d)),mid=-dot(start,d)/a;
     vec2 nearAxis=start+mid*d;
     float h=sqrt(max(0.,(1.46*1.46-dot(nearAxis,nearAxis))/a));
     float lo=max(0.,mid-h),hi=min(span,mid+h);
     float chord=max(0.,hi-lo);
     vec2 sampleAt=start+d*(lo+hi)*.5;
     float cloud=texture2D(clouds,.165*sampleAt+vec2(.31-.003*wind,.64)).r;
     float veil=.36+.64*(1.-smoothstep(.38,.75,cloud));
     float shaft=source.z*veil*(1.-exp(-.105*chord))*smoothstep(.09,.64,abs(dir.y));
     vec3 ray=mix(vec3(1.,.86,.57),vec3(.39,.61,1.),phase);
     float steam=0.;
     if(dir.y<-.12){
      // Three heights move at different speeds, tapering above the rim.
      for(int i=0;i<3;i++){
       float k=float(i),height=.078+.133*k;
       float t=(base+height-eye.y)/dir.y;
       vec2 p=eye.xz+dir.xz*t;
       float mask=(1.-smoothstep(radius-.69,radius-.07,length(p)))*step(.0,t)*step(t,span);
       vec2 uv=p*vec2(.17,.24)+vec2(-.017,.006)*wind+vec2(.034,.009)*k;
       float n=texture2D(clouds,uv).r;
       float curl=texture2D(clouds,uv*2.7+vec2(.022*wind,.17*k)).r;
       steam+=mask*smoothstep(.42+.059*k,.745+.057*k,n*.73+curl*.32)*(.35-.07*k);
      }
     }
     steam*=mix(.12,.76,smoothstep(.25,.95,phase));
     vec3 vapour=mix(vec3(.86,.99,1.),vec3(.24,.49,.59),phase);
     float alpha=steam+shaft*(1.-steam);
     gl_FragColor=vec4((vapour*steam+ray*shaft*(1.-steam))/max(.0001,alpha),alpha);
     #include <colorspace_fragment>
    }`})
  const volume=add(room,new Mesh(new Cone(radius,radius,top-base,72),air),0,centre,0)
  volume.renderOrder=3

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
   [outer-.134,floor+.239,.051,marble]
  ]){
   add(trim,new Mesh(new Torus(r,h,8,160),m),0,y,0).rotation.x=-Math.PI/2
  }

  mosaic.side=2
  // Raised perimeter curb and shadowed reveal below the cap.
  const curb=marble.clone();curb.side=2
  sweep(curb,(a,v)=>[outer-.145,floor+v*.232,a*1.6,v*.12])
  sweep(curb,(a,v)=>[outer-.15+.15*v,floor+.23,a*1.6,v*.08])
  // Cut the flutes in the shaft itself. The doorway artwork belongs
  // only on the entry gate. The colonnade has one continuous profile.
  // Project the same focusing pattern as the pool onto nearby stone.
  const bounce={laceMap:ocean.uniforms.caustics,flowMap:ocean.uniforms.slopes,wind:weather.wind,phase}
  const reflected=`
   uniform sampler2D laceMap,flowMap;
   uniform float wind,phase;
   vec3 shimmer(vec2 uv){
    vec2 shift=texture2D(flowMap,uv*.45+vec2(.024,-.042)*wind).rg
              +texture2D(flowMap,uv*.64+vec2(-.035,.051)*wind).rg-1.;
    float wave=texture2D(laceMap,uv+.049*shift).g;
    return mix(vec3(.026,.165,.141),vec3(.005,.046,.054),phase)*(.09+smoothstep(.065,.61,wave));
   }`
  const limestone=new Shader({
   uniforms:{...bounce,stone:{value:map},beam:orbit.beam,pierX:{value:0}},
   vertexShader:`varying vec3 p,n;
    void main(){p=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`varying vec3 p,n;uniform sampler2D stone; ${reflected} uniform float pierX;uniform vec3 beam;
    void main(){
     vec3 normal=normalize(n);
     vec3 grain=texture2D(stone,vec2(p.x*.77+p.z*.61,p.y*.35+p.z*.29+p.x*.18)).rgb;
     vec3 key=normalize(vec3(beam.x,.38*beam.z,-beam.y));
     float diffuse=.42+.085*normal.y+.62*max(0.,dot(normal,key));
     diffuse+=.14*max(0.,dot(normal,normalize(vec3(-p.x,.1,-p.z))));
     float foot=smoothstep(-2.39,-1.84,p.y);
     float cap=1.-smoothstep(2.17,2.61,p.y);
     vec3 c=grain*vec3(1.,.945,.84)*diffuse*(.61+.39*foot*cap);
     c*=mix(vec3(1.),vec3(.096,.14,.235),phase);
     c+=phase*grain*vec3(.16,.063,.021)*exp(-.82*abs(p.y-.7))*(1.-smoothstep(.0,3.3,abs(length(p.xz)-6.)));
     vec2 plane=p.xz*vec2(1.,-1.);
     float facing=max(.0,dot(normal.xz,-p.xz/max(.01,length(p.xz))));
     vec2 uv=plane*.234+vec2(.09,.213)*p.y;
     c+=shimmer(uv)*(.25+.75*facing)*(1.-smoothstep(-2.28,.45,p.y));
     if(pierX>0.)c+=vec3(.92,.348,.061)*smoothstep(.37,.87,phase)*exp(-2.51*length(vec2(abs(p.x)-pierX,p.y-.85)));
     gl_FragColor=vec4(c,1.);
     #include <colorspace_fragment>
    }`})
  for(const degree of columnBearings){
   const a=degree*Math.PI/180,r=7.55
   const x=r*Math.sin(a),z=-r*Math.cos(a)
   contact(room,x,floor+.006,z,.928,.928).rotation.set(-Math.PI/2,-a,0,"YXZ")
   solid(trim,limestone,x,floor+.053,z,.926,.106,.926).rotation.y=-a
   const shaft=new Cone(.259,.315,4.09,120,6,true)
   const pos=shaft.attributes.position
   for(let j=0;j<pos.count;j++){
    const u=j%121/120,t=.5+pos.getY(j)/4.09
    const f=1-.073*Math.abs(Math.sin(u*20*Math.PI))+.022*Math.sin(t*Math.PI)
    pos.setXYZ(j,pos.getX(j)*f,pos.getY(j),pos.getZ(j)*f)
   }
   shaft.computeVertexNormals()
   add(trim,new Mesh(shaft,limestone),x,.035,z)
   for(const [y,h,r1,r2,m=limestone] of [
    [-2.227,.055,.434,.434],[-2.2,.07,.39,.348],[-2.14,.056,.34,.34],
    [-2.097,.03,.325,.31,mid],[-2.052,.062,.328,.295],[-2.01,.028,.322,.322],
    [2.335,.045,.253,.253],[2.385,.056,.24,.25],[2.43,.027,.265,.265,gold],
    [2.49,.095,.253,.277],[2.595,.128,.277,.356],[2.68,.046,.362,.362],
    [2.729,.052,.343,.383],[2.795,.09,.398,.398]
   ])ring(trim,m,x,y-(y>0?.28:0),z,r1*(y>0?1.12:1),h+.002,r2*(y>0?1.12:1),36)
   for(const [y,rad,tube] of [[-2.196,.366,.036],[-2.075,.304,.03],[2.406,.25,.014],[2.652,.335,.027]]){
    add(trim,new Mesh(new Torus(rad*(y>0?1.12:1),tube,6,36),limestone),x,y-(y>0?.28:0),z).rotation.x=-Math.PI/2
   }
   for(const [y,w,h,m] of [[2.88,.84,.09,limestone],[2.939,.79,.032,gold],[2.962,.81,.022,limestone]])
    solid(trim,m,x,y-.28,z,w*1.12,h,w*1.12).rotation.y=-a
  }
  // Level ring supported by the square abaci. The ends land on the two
  // masonry walls via straight sections rather than twisting the beam.
  const fascia=limestone.clone()
  fascia.uniforms=limestone.uniforms
  fascia.side=2
  const bands=[fascia,lapis.clone(),gold.clone()]
  for(const m of bands)m.side=2
  const courses=[
   [2.67,2.77,.88,0],[2.77,2.87,.93,0],[2.87,2.91,.99,0],
   [2.91,3.10,.91,1],[2.925,2.943,.925,2],[3.065,3.083,.925,2],
   [3.1,3.16,1.02,0],[3.16,3.245,1.12,0],[3.245,3.31,1.22,0]
  ]
  function lintel(start,end){
   const sections=Math.ceil((end-start)/2)
   for(const [bottom,top,depth,id] of courses){
    const g=new Plane(1,1,sections,3),{position,uv}=g.attributes
    for(let i=0;i<position.count;i++){
     const a=(start+(end-start)*uv.getX(i))*Math.PI/180
     const edge=Math.round(uv.getY(i)*3)
     const d=7.55+(edge===0||edge===3?.5:-.5)*depth
     position.setXYZ(i,d*Math.sin(a),edge<2?bottom:top,-d*Math.cos(a))
    }
    g.computeVertexNormals()
    add(trim,new Mesh(g,bands[id]))
   }
  }
  lintel(36.5,323.5)
  // Short radial ties connect the curved runs to the end piers.
  for(const [degrees,r] of [[36.5,6.76],[323.5,6.76]]){
   const a=degrees*Math.PI/180,d=(r+7.55)/2
   for(const [lo,hi,w,id] of courses)
    solid(trim,bands[id],d*Math.sin(a),(lo+hi)/2,-d*Math.cos(a),w,hi-lo,Math.abs(7.55-r)+.05).rotation.y=-a
  }
  // The workshop sits behind the ring. A segmental relieving arch
  // transfers its long span back to a pair of flanking responds.
  const arch=group(faces[1])
  const openingWidth=3.72
  const pierStone=fascia.clone()
  pierStone.uniforms={...fascia.uniforms,pierX:{value:openingWidth}}
  for(const k of [-1,1]){
   const x=k*openingWidth
   solid(arch,pierStone,x,.113,-6.61,.585,4.935,.731)
   for(const [y,h,w] of [[floor+.125,.25,.83],[-2.064,.083,.696],[2.25,.12,.68],[2.36,.1,.79],[2.55,.29,.88]])
    solid(arch,limestone,x,y,-6.61,w,h,w)
   contact(faces[1],x,floor+.007,-6.61,.85,.85)
  }
  for(const [depth,lo,hi,mat] of [[.84,0,.18,fascia],[.887,.18,.213,bands[2]],[.856,.213,1.,fascia]]){
   const g=new Plane(1,1,80,3),{position,uv}=g.attributes
   for(let j=0;j<position.count;j++){
    const u=uv.getX(j)*2-1,edge=Math.round(uv.getY(j)*3)
    const x=u*(openingWidth-.29),z=-Math.sqrt(7.55**2-x*x)
    const spring=2.18+.272*(1-u*u)
    const rise=edge<2?lo:hi,y=rise===1?2.694:spring+rise
    position.setXYZ(j,x,y,z+(edge===0||edge===3?-.5:.5)*depth)
   }
   g.computeVertexNormals()
   add(arch,new Mesh(g,mat))
  }
  batch(arch)
  batch(trim)

  // A shallow coffered vault. Each stepped recess has a stone lip,
  // inward reveal and a shaded back, with fewer coffers at the crown.
  const vault=new Geometry(),p=[],vaultColors=[],facesIndex=[],vaultTex=[]
  for(const [base,end,count] of [[1.56,2.85,12],[2.85,4.27,18],[4.27,5.83,24],[5.83,7.53,30]]){
   for(let i=0;i<count;i++){
    const offset=p.length/3
    for(const [inset,rise,luma] of [[0,0,.75],[.113,0,.77],[.15,.048,.36],[.18,.052,.96],[.216,.143,.27],[.26,.15,.46]]){
     for(const [u,v] of [[0,0],[1,0],[1,1],[0,1]]){
      const r=v?end-inset:base+inset
      const a=2*Math.PI*(i+u)/count+(1-2*u)*inset/r
      const x=r*Math.sin(a),z=-r*Math.cos(a)
      p.push(x,3.29+1.64*(1-r*r/56.7)+rise,z)
      vaultTex.push(x/2,z/2)
      vaultColors.push(luma,luma*.94,luma*.83)
     }
    }
    for(let j=0;j<20;j++){
     const a=offset+j,b=j%4===3?a-3:a+1
     facesIndex.push(a,b,b+4,a,b+4,a+4)
    }
    const a=offset+20
    facesIndex.push(a,a+1,a+2,a,a+2,a+3)
   }
  }
  for(const [key,data,n] of [['position',p,3],['uv',vaultTex,2],['color',vaultColors,3]])
   vault.setAttribute(key,new Attribute(new Float32Array(data),n))
  vault.setIndex(facesIndex)
  vault.computeVertexNormals()
  const soffit=new Shader({vertexColors:true,side:2,uniforms:{...bounce,stone:{value:map},tint:{value:marble.color.clone()}},
   vertexShader:`varying vec3 shade;varying vec2 tile;
    void main(){shade=color;tile=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`varying vec3 shade;varying vec2 tile;
    uniform vec3 tint;uniform sampler2D stone;
    ${reflected}
    void main(){
     vec3 c=texture2D(stone,tile).rgb*tint;
     c+=.64*shimmer(tile*vec2(.324,-.324))*(1.-smoothstep(2.6,3.8,length(tile)));
     gl_FragColor=vec4(c*shade,1.);
     #include <colorspace_fragment>
    }`})
  add(room,new Mesh(vault,soffit))
  // Continuous annular mouldings bridge the different chord lengths of
  // adjacent courses, with a solid backing above the full vault.
  for(const r of [2.85,4.27,5.83]){
   const y=3.29+1.64*(1-r*r/56.7)
   add(room,new Mesh(new Torus(r-.044,.088,8,120),marble),0,y+.016,0).rotation.x=-Math.PI/2
  }
  sweep(curb,(a,v)=>[1.49+6.32*v,5.24-1.39*v*v,Math.cos(a)*v,Math.sin(a)*v])

  const roof=new Basic({map,color:0xdfd5c6,side:2})
  sweep(roof,(a,v)=>[7.25+3.16*v,3.302,Math.cos(a)*v,Math.sin(a)*v])
  const opening=skylight(weather)
  sweep(opening,(a,v)=>[.001+1.6*v,5.04,v,0])
  for(const [r,y,h,m] of [[1.56,4.858,.108,marble],[1.49,4.951,.057,gold],[1.48,5.02,.054,marble]])
   add(room,new Mesh(new Torus(r,h,8,96),m),0,y,0).rotation.x=-Math.PI/2
  vaultLight=v=>{
   soffit.uniforms.tint.value.setRGB(.73-.63*v,.69-.568*v,.63-.436*v)
   roof.color.setRGB(.48-.43*v,.44-.375*v,.36-.25*v)
  }

  // Stone pier faces, plinth and projecting cornice surround a recessed
  // field of tesserae. No painted shafts, brackets or flames on the wall.
  const lampGlow=new Shader({transparent:true,depthWrite:false,uniforms:{phase},
   vertexShader:`varying vec2 p;void main(){p=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`varying vec2 p;uniform float phase;
    void main(){
     float d=length(p*vec2(1.,.92));
     float flame=length((p-vec2(.0,.018))*vec2(2.6,.89));
     float glow=smoothstep(.35,.91,phase);
     float hot=1.-smoothstep(.017,.044,flame);
     float alpha=glow*min(1.,hot+.52*exp(-9.*d)*(1.-smoothstep(.28,.48,d)));
     gl_FragColor=vec4(1.,.29+.55*hot,.045+.36*hot,alpha);
     #include <colorspace_fragment>
    }`})
  function screen(parent,edge,z,work){
   const body=group(parent,0,0,z)
   const top=3.31,w=edge-.29
   const stone=fascia.clone()
   stone.uniforms={...fascia.uniforms,pierX:{value:work?0:edge}}
   const slab=(m,x,y,d,sx,sy,sz)=>solid(body,m,x,y,d,sx,sy,sz)
   slab(stone,0,(top+floor)/2,-.37,edge*2+.44,top-floor,.68)
   for(const [lo,hi,depth,m] of [[floor,floor+.14,.26,stone],[floor+.14,floor+.22,.19,mid],
    [2.11,2.15,.122,stone],[2.15,2.18,.14,gold],[2.63,2.68,.125,stone]])
    slab(m,0,(lo+hi)/2,.01,2*edge,hi-lo,depth)
   for(const [lo,hi,d,id] of courses)slab(bands[id],0,(lo+hi)/2,-.13,edge*2+.64,hi-lo,d*.72)
   for(const k of [-1,1]){
    const x=edge*k
    slab(stone,x,.12,-.06,.54,4.98,.67)
    for(const [lo,hi,d] of [[floor,-2.16,.79],[-2.16,-2.075,.7],[-2.075,-2.03,.62],
     [2.265,2.31,.59],[2.31,2.44,.63],[2.44,2.52,.71],[2.52,2.63,.795],[2.63,2.68,.85]])
     slab(stone,x,(lo+hi)/2,-.06,d,hi-lo,d+.117)
    for(const side of [-1,1])slab(stone,x+side*.215,.115,.287,.058,4.36,.052)
    slab(mid,x,.115,.271,.36,4.28,.016)
    slab(stone,x,.115,.282,.28,4.16,.017)
    contact(parent,x,floor+.007,z,.81,.94)
    slab(gold,k*(w-.027),.245,.025,.052,4.78,.057)
    slab(stone,k*(w-.067),.245,.016,.034,4.78,.041)
    // Projected bronze oil cups, set into the uprights.
    const mount=work?group(body,k*openingWidth,0,-6.61-z+.06):group(body,x,0,0)
    solid(mount,bronze,0,.58,.308,.085,.38,.055)
    solid(mount,bronze,0,.54,.445,.065,.062,.28)
    for(const [y,r,h,R,m] of [[.565,.045,.086,.073,bronze],[.624,.078,.052,.151,bronze],
     [.673,.151,.049,.169,bronze],[.708,.18,.022,.18,gold],[.741,.15,.043,.115,bronze],
     [.772,.087,.025,.064,gold],[.797,.039,.037,.039,lamps]])
     ring(mount,m,0,y,.55,r,h,R,24)
    add(parent,new Mesh(new Plane(1.82,1.82),lampGlow),mount.position.x,.862,z+mount.position.z+.632)
   }
   batch(body)
   // Keep the marine frieze from the workshop, sampled within the gold rules.
   const band=panel(parent,0,2.406,2*w,.462,.101,.863,.798,.092,z+.002,frieze)
   band.position.y=2.406
   const field=new Plane(w*2,4.286)
   const uv=field.attributes.uv
   for(let i=0;i<uv.count;i++)uv.setXY(i,.226+.548*uv.getX(i),.05+.671*uv.getY(i))
   const backdrop=work?new Basic({map:art[6]}):fresco
   if(work){
    studio=backdrop
    for(let i=0;i<uv.count;i++)uv.setXY(i,.121+.754*(i%2),i<2?.83:.057)
   }
   add(parent,new Mesh(field,backdrop),0,-.013,z)
  }
  const frieze=new Basic({map:art[6]})
  screen(faces[0],4.06,-5.498625,false)
  screen(faces[1],4.78,-8.35,true)
  const roofLight=vaultLight
  vaultLight=v=>{
   roofLight(v)
   frieze.color.setRGB(.94-.48*v,.92-.58*v,.84-.62*v)
  }
 }
 let art
 async function load(faces,shade,patch){
  const names=['day','night','sea-day','sea-night','mosaic','paving','studio','water']
  art=await Promise.all(names.map(n=>texture('./greco/'+n+'.webp')))
  for(const i of [2,3,4,5,7]){art[i].wrapS=art[i].wrapT=1002;art[i].needsUpdate=true}
  ocean.uniforms.columns.value=columnBearings.flatMap(deg=>[Math.sin(deg*Math.PI/180),Math.cos(deg*Math.PI/180)])
  fresco.uniforms.inlay={value:art[6]}
  ocean.uniforms.studio.value=art[6]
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
  vaultLight(amount)
  if(studio)studio.color.setRGB(.86-.69*amount,.92-.67*amount,.93-.58*amount)
  lamps.color.setRGB(.37+amount*1.1,.24+amount*.45,.09+amount*.12)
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
 return {orbit,load,lighting,travel,ocean,fit,sail,seat,benchDepth}
}
