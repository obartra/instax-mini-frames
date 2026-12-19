import * as T from 'three';

// Dimensions are mm, volumes mm³. Evaluate every pose from the playhead so
// the same pour also runs backwards without integrating (or resetting) time.
const {sin,cos,sqrt,PI,max,min}=Math, tau=2*PI, gravity=9810;
const clamp=x=>min(1,max(0,x));
const ramp=(x,a,b)=>clamp((x-a)/(b-a));
const ease=x=>x*x*(3-2*x);
const smooth=(x,a,b)=>ease(ramp(x,a,b));
const lerp=(a,b,t)=>a+(b-a)*t;
const n=56,angles=Array.from({length:n},(_,i)=>[cos(i*tau/n),sin(i*tau/n)]);
function finishes(color,powder=false){
 const m=new T.MeshStandardMaterial({color,roughness:powder?.91:.22,metalness:powder?0:.065,side:T.DoubleSide});
 // Broad workshop window reflected in the changing surface normals.
 if(!powder)m.onBeforeCompile=s=>{
  s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 eye=normalize(vViewPosition);
   vec3 ray=reflect(-eye,normal);
   float grazing=pow(1.-clamp(dot(normal,eye),0.,1.),3.);
   float windowLight=smoothstep(.91,.99,abs(dot(ray,normalize(vec3(-.28,.92,.13)))));
   outgoingLight=outgoingLight*(.85+.15*normal.y)+vec3(.12,.16,.17)*(grazing+windowLight);
   #include <opaque_fragment>`)
 };
 return m
}

// Integrate circular segments cut by a horizontal plane through a tilted
// frustum. The capacity at the lowest rim point determines the spill angle.
export function capacity(r,h,a,level){
 const c=cos(a),s=sin(a);
 if(a<1e-6){
  const u=clamp(level/h),b=.8;
  return PI*r*r*h*u*(b*b+.2*b*u+.04*u*u/3)
 }
 let total=0;
 for(let i=0;i<40;i++){
  const u=(i+.5)/40,rr=r*(.8+.2*u),d=(h*u*c-level)/(rr*s);
  if(d<1)total+=rr*rr*(d<=-1?PI:Math.acos(d)-d*sqrt(1-d*d))
 }
 return total*h/40
}
function solve(lo,hi,positive){
 for(let i=0;i<17;i++){const mid=(lo+hi)*.5;if(positive(mid))hi=mid;else lo=mid}
 return (lo+hi)/2
}
function shell(r,h,{group,add,ring,box,steel}){
 const g=group();
 const wall=new T.CylinderGeometry(r+.45,.8*r+.45,h,n,1,true).rotateX(PI/2);
 const glass=new T.MeshStandardMaterial({color:0xb3d8de,roughness:.23,transparent:true,opacity:.17,depthWrite:false,side:T.DoubleSide});
 glass.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
   diffuseColor.a+=.42*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
   #include <opaque_fragment>`)
 };
 add(new T.CircleGeometry(.8*r+.45,n),glass,0,0,0,g).renderOrder=3;
 const skin=add(wall,glass,0,0,h/2,g);skin.renderOrder=3;
 for(const [radius,z] of [[r+.35,h],[.8*r+.4,.15]]){
  const rim=ring(radius,.65,0,0,z,steel,g);
  Object.assign(rim.material,{metalness:.32,roughness:.23,transparent:true,opacity:.8});rim.renderOrder=4
 }
 for(let i=1;i<9;i++){
  const tick=box(i%2?3:6,.5,.53,0,-r*(.8+.02*i)-.56,i*h/10,0xf2f7ef,g);
  tick.material.transparent=true;tick.material.opacity=.86;tick.renderOrder=5
 }
 return g
}
// A clipped side for each generatrix and a closed free surface. Reuse one
// dynamic buffer rather than tessellating a new solid for each video frame.
function reservoir(r,h,color,powder,helpers){
 const g=shell(r,h,helpers),geom=new T.BufferGeometry();
 const xyz=new T.BufferAttribute(new Float32Array(n*36),3).setUsage(T.DynamicDrawUsage);
 geom.setAttribute('position',xyz);
 const liquid=helpers.add(geom,finishes(color,powder),0,0,0,g);
 liquid.frustumCulled=false;
 const bottom=angles.map(([x,y])=>new T.Vector3(.8*r*x,.8*r*y,0));
 const top=angles.map(([x,y])=>new T.Vector3(r*x,r*y,h));
 const cuts=Array.from({length:2},()=>new T.Vector3()),center=new T.Vector3();
 const edge=[],cap=[],floor=[];
 function fill(a,z){
  const c=cos(a),s=sin(a);
  let count=0,used=0;
  const d=p=>z+s*p.x-c*p.z;
  function tri(v,w,u){
   for(const p of [v,w,u])xyz.setXYZ(count++,p.x,p.y,p.z)
  }
  floor.length=cap.length=0;
  for(let i=0;i<n;i++){
   const j=(i+1)%n,p=bottom[i],q=bottom[j];
   edge.length=0;
   if(d(p)>0){edge.push(p);floor.push(p)}
   if((d(p)>0)!==(d(q)>0)){
    const v=cuts[used++].lerpVectors(p,q,d(p)/(d(p)-d(q)));edge.push(v);floor.push(v);cap.push(v)
   }
   for(const k of [j,i]){
    if(k===j&&d(q)>0)edge.push(q);
    if(d(bottom[k])>0){
     const v=side[k].lerpVectors(bottom[k],top[k],clamp(d(bottom[k])/(d(bottom[k])-d(top[k]))));
     if(k===i)cap.push(v);
     edge.push(v)
    }
   }
   for(let j=2;j<edge.length;j++)tri(edge[0],edge[j-1],edge[j])
  }
  for(let i=2;i<floor.length;i++)tri(floor[0],floor[i],floor[i-1]);
  center.set(0,0,0);
  for(const v of cap)center.add(v);
  center.multiplyScalar(1/max(1,cap.length));
  const heading=v=>Math.atan2(v.y-center.y,(v.x-center.x)*c+(v.z-center.z)*s);
  cap.sort((a,b)=>heading(a)-heading(b));
  for(let i=0;i<cap.length;i++)tri(center,cap[i],cap[(i+1)%cap.length]);
  geom.setDrawRange(0,count);xyz.needsUpdate=true;
  if(!geom.attributes.normal)geom.setAttribute('normal',new T.BufferAttribute(new Float32Array(xyz.array.length),3));
  // Only used triangles contribute. The source surface stays horizontal in
  // world space even as the cup rotates around its lip.
  const normal=geom.attributes.normal,ab=new T.Vector3(),ac=new T.Vector3(),v=new T.Vector3();
  for(let i=0;i<count;i+=3){
   v.fromBufferAttribute(xyz,i);
   ab.fromBufferAttribute(xyz,i+1).sub(v);ac.fromBufferAttribute(xyz,i+2).sub(v);
   ab.cross(ac).normalize();
   for(let k=0;k<3;k++)normal.setXYZ(i+k,ab.x,ab.y,ab.z)
  }
  normal.needsUpdate=true
 }
 const side=angles.map(()=>new T.Vector3());
 return {g,liquid,fill}
}

// Radius follows continuity A=Q/v. A thin filament draws down under gravity,
// with finite travel time for the leading edge and the tail at shut-off.
function falling(color,powder,helpers){
 const rows=32,cols=12,geo=new T.PlaneGeometry(1,1,cols,rows);
 const vertices=geo.attributes.position;
 const thread=helpers.add(geo,finishes(color,powder));thread.frustumCulled=false;
 const dust=powder?new T.InstancedMesh(new T.IcosahedronGeometry(.38,0),finishes(0xe9d8bf,true),130):null;
 const transform=new T.Matrix4();
 if(dust){helpers.root.add(dust);dust.frustumCulled=false}
 return (seconds,duration,volume,x,y,z,vx,vz,flight)=>{

  const first=max(0,seconds-duration),last=min(flight,seconds);
  thread.visible=last>first;
  if(dust)dust.visible=thread.visible;
  if(!thread.visible)return;
  const radius=age=>{
   const q=clamp((seconds-age)/duration),flux=volume*6*q*(1-q)/duration;
   return sqrt(flux/(PI*Math.hypot(vx,vz+gravity*age)))
  };
  const drop=age=>z-age*(vz+.5*gravity*age);
  for(let i=0;i<=rows;i++){
   const age=lerp(first,last,i/rows),radiusHere=radius(age);
   const tilt=Math.atan2(vx,vz+gravity*age);
   for(let j=0;j<=cols;j++){
    const a=tau*j/cols,u=cos(a)*radiusHere;
    vertices.setXYZ(i*(cols+1)+j,x+age*vx+u*cos(tilt),y+sin(a)*radiusHere,drop(age)+u*sin(tilt))
   }
  }
  vertices.needsUpdate=true;geo.computeVertexNormals();
  if(dust){
   for(let k=0;k<dust.count;k++){
    const u=(k*.618+seconds*4.5)%1,age=lerp(first,last,u),rad=radius(age)*(1+u*.75),a=k*2.39;
    dust.setMatrixAt(k,transform.makeTranslation(x+vx*age+rad*cos(a),y+rad*sin(a),drop(age)))
   }
   dust.instanceMatrix.needsUpdate=true
  }
 }
}

function pourSource({r,h,volume,color,lip,rest,sign=1,duration,powder=false},helpers){
 const {g,fill,liquid}=reservoir(r,h,color,powder,helpers);
 const stream=falling(color,powder,helpers);
 const level=a=>h*cos(a)-r*sin(a);
 const tilt=v=>solve(0,1.8,a=>capacity(r,h,a,level(a))<v);
 const start=tilt(volume),[x,y,z]=lip;
 const vx=sign*(powder?30:42);
 // A granular charge can hold a steeper slope before it avalanches.
 const repose=powder?.43:0;
 return (phase,surface)=>{
  const u=clamp(phase),amount=ease(u);
  const approach=smooth(phase,-.5,0),away=smooth(phase,1.035,1.52);
  const a=phase<=0?start*approach:tilt(max(.01,volume*(1-amount)));
  const tiltAngle=(a+repose*approach)*(1-away);
  const distance=1-smooth(phase,-.54,-.02)+away;
  const dx=sign*(r*cos(tiltAngle)+h*sin(tiltAngle)),dz=h*cos(tiltAngle)-r*sin(tiltAngle);
  g.rotation.y=sign*tiltAngle;
  g.position.set(lerp(x-dx,rest[0],distance),lerp(y,rest[1],distance),lerp(z-dz,rest[2],distance)+15*sin(PI*distance));
  if(sign<0)g.position.x+=115*away;
  liquid.visible=amount<.99999;
  if(liquid.visible){
   const surfaceZ=phase>=0?level(a):solve(-r,h+r,k=>capacity(r,h,a,k)>volume);
   fill(a,surfaceZ);
   liquid.scale.x=sign
  }
  const vz=powder?80:120;
  const flight=(sqrt(vz*vz+2*gravity*max(0,z-surface+.35))-vz)/gravity;
  stream(phase*duration,duration,volume,x,y,z,vx,vz,flight);
  const delay=flight/duration;
  return {arrival:ease(clamp(phase-delay)),impact:x+vx*flight,strength:4*u*(1-u)}
 }
}

// A volume-matched receiving cup with a meniscus, impact depression and
// damped waves. The paddle drives the vortex independently of frame rate.
export function mixStage(mode,helpers){
 const {root,add,group,drum,step,box,steel,dark,clay}=helpers;
 const cement=mode==='cement',resin=mode==='resin';
 const pigment=cement?0xd0bda5:resin?0xffab3b:0x48c7bd;
 const binder=cement?0xf6ecce:resin?0xffda8c:0xfbf3e3;
 const r=26,h=53,x=20;
 const incoming=cement?38000:resin?10000:29000,initial=cement?14500:resin?33000:29000;
 const pour=pourSource({r:cement?22:resin?14:20,h:resin?33:44,volume:incoming,
  color:pigment,lip:[11,0,69],rest:[-37,0,0],duration:3.2,powder:cement},helpers);
 box(136,82,5,-4,0,-2.6,dark,root,4);
 const dest=shell(r,h,helpers);dest.position.x=x;
 const body=add(new T.CylinderGeometry(1,.8,1,n,1,true).rotateX(PI/2),finishes(binder),x,0,0);
 const disk=new T.RingGeometry(.0001,1,n,14);
 const top=add(disk,finishes(binder),x,0,0);
 const coords=disk.attributes.position,base=coords.array.slice();
 top.frustumCulled=false;
 const tint=new T.Color(pigment),light=new T.Color(binder);
 const colors=new T.BufferAttribute(new Float32Array(coords.count*3),3);
 disk.setAttribute('color',colors);top.material.vertexColors=true;top.material.color.set(0xffffff);
 const stick=group();
 if(cement){
  drum(1.4,1.4,67,0,0,34,steel,stick,.5);drum(7,7,1.8,0,0,1,steel,stick,.5);
  box(8,5,16,0,0,67,dark,stick);
  for(let i=0;i<8;i++){
   const a=i*PI/4;
   const tooth=box(3,1,3,7*cos(a),7*sin(a),1.5,steel,stick);
   tooth.rotation.z=a
  }
 }else box(6,1.8,75,0,0,37.5,0xe2ad69,stick,.85);
 root.position.z=-.029;
 step(t=>{
  const phase=(t-.185)/.33,stir=smooth(t,.64,.945),swirl=sin(PI*stir);
  const expected=solve(0,h,k=>capacity(r,h,0,k)>initial+incoming*ease(clamp(phase)));
  const {arrival,impact,strength}=pour(phase,expected);
  const depth=solve(0,h,k=>capacity(r,h,0,k)>initial+incoming*arrival);
  const radius=r*(.8+.2*depth/h);
  body.scale.set(radius,radius,depth);body.position.z=depth*.5;
  // Keep the cone's wet bottom in contact with the inside wall.
  const vertices=body.geometry.attributes.position;
  for(let j=0;j<=n;j++){
   const a=j*tau/n;vertices.setXYZ(n+1+j,.8*r*sin(a)/radius,-.8*r*cos(a)/radius,-.5)
  }
  vertices.needsUpdate=true;
  const blend=arrival*(.13+.66*stir);
  body.material.color.copy(light).lerp(tint,blend);
  body.material.roughness=top.material.roughness=cement?.36+.3*arrival:.23;
  const insert=smooth(t,.545,.655),lift=smooth(t,.945,1);
  const turns=stir*3*tau,offset=cement?6:11;
  stick.visible=insert>0&&lift<1;
  stick.position.set(x+offset*cos(turns),offset*sin(turns),4+155*(1-insert+lift));
  stick.rotation.set(.06,-.06,cement?turns*5:turns);
  for(let i=0;i<coords.count;i++){
   const a=base[i*3],b=base[i*3+1],d=Math.hypot(a,b);
   const dist=Math.hypot(a*radius+x-impact,b*radius);
   const wave=sin(.81*dist-55*phase)*Math.exp(-dist*.092);
   const dent=Math.exp(-dist*dist*.042);
   const vortex=swirl*(2*d*d-.75-2.4*Math.exp(-d*d*13));
   const pile=cement?4*smooth(t,.24,.5)*(1-stir)*Math.exp(-dist*dist*.007):0;
   const z=depth+.52*d**15+vortex+pile+strength*(.85*wave-.78*dent);
   coords.setXYZ(i,a*radius,b*radius,z);
   const spiral=.5+.5*sin(Math.atan2(b,a)*3+d*14-turns*1.5);
   const f=clamp(blend+arrival*(1-stir)*(.7*Math.exp(-.012*dist*dist)+.55*swirl*spiral));
   colors.setXYZ(i,lerp(light.r,tint.r,f),lerp(light.g,tint.g,f),lerp(light.b,tint.b,f))
  }
  // The cylinder starts at -Y, the disk at +X. Share the wet edge.
  for(let j=0;j<=n;j++){
   const idx=coords.count-n-1+(j+3*n/4)%n;
   vertices.setZ(j,coords.getZ(idx)/depth-.5)
  }
  coords.needsUpdate=colors.needsUpdate=true;disk.computeVertexNormals()
 });
 return {yaw:-.14,pitch:-.96,span:173}
}

// Interpolate two precomputed states. Scrubbing in either direction does
// exactly the same amount of work, even on the first visit to a late step.
export function trayPour(lid,tray,negative,helpers,cache){
 const {root,add,step}=helpers;
 const {w,h,frames,duration}=cache;
 const raw=atob(cache.depth),count=w*h,height=lid?8:14;
 const levels=new Float32Array(raw.length);
 for(let i=0;i<raw.length;i++){
  const byte=raw.charCodeAt(i);
  levels[i]=byte?height*(byte-1)/254:-.18
 }
 const color=0x42ac9c,volume=lid?79230:133658;
 const lip=[48,23,39],seconds=duration/1.16;
 const pour=pourSource({r:lid?27:32,h:lid?61:72,volume,color,lip,rest:[104,23,4],sign:-1,duration:seconds},helpers);
 const plane=new T.PlaneGeometry(112.05,88.05,w-1,h-1);
 const surface=add(plane,finishes(color));
 surface.frustumCulled=false;
 const points=plane.attributes.position;
 const distance=new Float32Array(count),meniscus=new Float32Array(count);
 for(let i=0;i<count;i++){
  const x=points.getX(i),y=points.getY(i);
  distance[i]=Math.hypot(x-45,y-23);
  meniscus[i]=max(Math.abs(x)/56,Math.abs(y)/44)**22
 }
 const impactCell=Math.round((44-23)*h/88-.5)*w+Math.round((45+56)*w/112-.5);
 negative.material.dispose();negative.material=surface.material.clone();negative.material.onBeforeCompile=surface.material.onBeforeCompile;
 step(t=>{
  const phase=(t-.16)/.5,release=smooth(t,.81,1);
  const frame=clamp((phase-.0025)/1.16)*frames,index=min(frames-1,Math.floor(frame));
  const offset=index*count,alpha=frame-index;
  const level=i=>lerp(levels[offset+i],levels[offset+count+i],alpha);
  const {impact,strength}=pour(phase,4+max(0,level(impactCell)));
  const fading=1-smooth(t,.65,.74);
  for(let i=0;i<count;i++){
   const wet=level(i),dist=distance[i]+45-impact;
   const agitation=strength*(.35*sin(dist*.7-phase*74)*Math.exp(-dist*.073)-.65*Math.exp(-dist*dist*.055));
   const rise=wet<0?wet:wet+fading*(agitation+.26*meniscus[i]);
   points.setZ(i,4+max(-.18,min(height+.05,rise)))
  }
  points.needsUpdate=true;plane.computeVertexNormals();
  surface.visible=frame>0&&t<.74;
  negative.visible=t>=.74;
  negative.position.z=4+26*release;
  negative.rotation.x=.14*release;
  tray.position.z=-10*release;
  const open=smooth(t,.65,.83);
  root.position.set(-.041*(1-open),-.005*(1-open),-.021*(1-open)-.011*open);
  root.scale.setScalar(.001*(1+.38*open))
 });
 return {yaw:-.12,pitch:-.78,span:224}
}
