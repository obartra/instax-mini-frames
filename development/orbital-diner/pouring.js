import * as T from 'three'
const {smoothstep:s,lerp}=T.MathUtils
const N=64,pi=Math.PI
// The cup pivots at the inside edge of its lip. Build the wetted walls
// and the free surface from one horizontal cut through the tilted cup.
const ring=(radius,z)=>Array.from({length:N},(_,i)=>{
 const a=2*pi*i/N
 return new T.Vector3(14-radius*Math.cos(a),radius*Math.sin(a),z)
})
const bottom=ring(10,-31),top=ring(14,0)
function contents(){
 const geo=new T.BufferGeometry()
 const p=new T.BufferAttribute(new Float32Array(N*36),3)
 geo.setAttribute('position',p)
 function fill(angle,head){
  const depth=v=>v.z*Math.cos(angle)+v.x*Math.sin(angle)-head
  const edge=[]
  let cursor=0
  function polygon(points){
   for(let i=2;i<points.length;i++)for(const v of [points[0],points[i-1],points[i]])p.setXYZ(cursor++,v.x,v.y,v.z)
  }
  function clip(points){
   const wet=[]
   let a=points.at(-1)
   for(const b of points){
    const da=depth(a),db=depth(b)
    if((da>0)!==(db>0)){
     const v=a.clone().lerp(b,da/(da-db))
     wet.push(v);edge.push(v)
    }
    if(db<=0)wet.push(b)
    a=b
   }
   polygon(wet)
  }
  clip(bottom)
  for(let i=0;i<N;i++){
   const j=(i+1)%N
   clip([bottom[i],top[i],top[j],bottom[j]])
  }
  const center=edge.reduce((c,v)=>c.add(v),new T.Vector3()).divideScalar(edge.length||1)
  const theta=v=>Math.atan2(v.y-center.y,v.x-center.x)
  polygon(edge.sort((a,b)=>theta(a)-theta(b)))
  p.needsUpdate=true
  geo.setDrawRange(0,cursor)
  geo.computeVertexNormals()
 }
 return {geo,fill}
}
// Integrate horizontal circular segments in cup space. Hold the charge
// constant on approach and recovery. During flow, solve for the tilt
// at which that volume just reaches the lip.
function volume(angle,head){
 let v=0
 for(let i=0;i<40;i++){
  const h=(i+.5)/40,r=14-4*h
  const edge=((head+31*h*Math.cos(angle))/Math.sin(angle)-14)/r
  const a=Math.max(-1,Math.min(1,edge))
  v+=r*r*(Math.acos(-a)+a*Math.sqrt(1-a*a))
 }
 return v
}
function bisect(lo,hi,below){
 for(let n=0;n<12;n++){
  const mid=(lo+hi)/2
  if(below(mid))lo=mid
  else hi=mid
 }
 return (lo+hi)/2
}
const full=volume(.39,0),residue=volume(1.31,0)
export function decanter(stage){
 const cup=new T.Group()
 stage.add(cup)
 cup.name='Mixing cup'
 const glass=new T.MeshPhysicalMaterial({color:0xe2efff,emissive:0x9ac2d5,emissiveIntensity:.36,roughness:.1,clearcoat:1,transparent:true,opacity:.2,side:T.DoubleSide,depthWrite:false})
 // Reflect the two long diffuser panels across the curved cup wall.
 glass.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 v=normalize(vViewPosition);
   vec3 r=reflect(-v,normal);
   float fresnel=pow(1.-abs(dot(v,normal)),3.);
   float bar=exp(-240.*pow(abs(r.x+.34*r.y-.46),2.));
   float band=exp(-38.*pow(abs(r.x+.34*r.y+.52),2.));
   float glint=bar*.64+band*.27+fresnel*.45;
   outgoingLight+=vec3(.85,.95,1.)*glint;
   diffuseColor.a=.115+.52*glint;
   #include <opaque_fragment>`)
 }
 const profile=[[0,-32],[10.2,-32],[10.8,-31.8],[11.1,-31.25],[15,0],[14,0],[10,-31],[0,-31]].map(p=>new T.Vector2(...p))
 const vessel=new T.Mesh(new T.LatheGeometry(profile,N),glass)
 vessel.position.x=14;vessel.rotation.x=pi/2;cup.add(vessel)
 const ink=new T.MeshStandardMaterial({color:0xfef7db,emissive:0xbcb6a3})
 for(let i=1;i<11;i++){
  const tick=new T.Mesh(new T.TorusGeometry(11.06+i*.35,.09,6,32,i%2?.35:.78),ink)
  tick.position.set(14,0,-32+i*2.8)
  tick.rotation.z=-1.53
  cup.add(tick)
 }
 const rim=new T.Mesh(new T.TorusGeometry(14.55,.59,10,N),glass)
 const lip=glass.clone()
 lip.opacity=.58;lip.emissiveIntensity=.7
 rim.material=lip
 rim.position.x=14;cup.add(rim)
 const foot=new T.Mesh(new T.TorusGeometry(10.52,.45,10,N),lip)
 foot.position.set(14,0,-31.8);cup.add(foot)
 const fill=contents(),charge=new T.Mesh(fill.geo,ink)
 charge.frustumCulled=false;cup.add(charge)
 const jet=new T.Mesh(new T.CylinderGeometry(1,1,1,16,32,true),ink)
 jet.name='Pour strand'
 jet.frustumCulled=false;stage.add(jet)
 const p=jet.geometry.attributes.position
 const hand=(t,k)=>new T.Vector3(k===2?-30:-52,(k===2?12:17)+6*s(t,.2,.73),
  44+155*(1-s(t,0,.16))+155*s(t,.81,1)-4*s(t,.18,.7))
 function sample(t,k,level,finish){
  const size=[2.05,1.73,1.27][k]
  const target=lerp(full,residue,s(t,.16,.81))
  const tilt=bisect(.39,1.31,a=>volume(a,0)>target)
  const angle=lerp(.07,tilt,s(t,0,.16))-.98*s(t,.81,1)
  cup.position.copy(hand(t,k))
  cup.rotation.set(0,-angle,pi,"ZYX")
  cup.scale.setScalar(size)
  cup.visible=t<1
  fill.fill(angle,t<.16||t>.81?bisect(-32,0,h=>volume(angle,h)<target):0)
  charge.material=jet.material=finish
  const duration=[10,9,12][k]
  const lag=.098/duration
  const start=Math.max(0,(t-.81)/lag),end=Math.min(1,(t-.16)/lag)
  jet.visible=start<end
  if(!jet.visible)return
  for(let i=0;i<=32;i++){
   const f=lerp(start,end,i/32),at=t-f*lag
   const source=hand(at,k)
   const flow=s(at,.16,.22)*(1-s(at,.745,.81))
   const r=(k===2?1.58:2.36)*Math.sqrt(flow/(1+2.3*f))*(1+.95*s(f,.93,1)+.25*Math.exp(-15*f))
   const z=lerp(source.z+.22,level-.32,.22*f+.78*f*f)
   for(let j=0;j<=16;j++){
    const a=j*pi/8
    p.setXYZ(i*17+j,source.x+2.6*f*(2-f)+r*Math.cos(a),source.y+r*Math.sin(a),z)
   }
  }
  p.needsUpdate=true;jet.geometry.computeVertexNormals()
 }
 return sample
}
