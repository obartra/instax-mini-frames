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
 // One continuous wall, round-over and heavy foot. The diner is on
 // a separate canvas, so leave the clear areas alpha composited.
 const glass=new T.MeshPhysicalMaterial({color:0xd8f4ff,roughness:.065,ior:1.47,
  transparent:true,opacity:.08,side:T.DoubleSide,depthWrite:false,envMapIntensity:2.4})
 glass.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 v=normalize(vViewPosition);
   vec3 r=reflect(-v,normal);
   float grazing=1.-clamp(abs(dot(v,normal)),0.,1.);
   float fresnel=.036+.964*pow(grazing,5.);
   // Cool ceiling strips and a warm bounce from the counter.
   float u=r.x+.27*r.y;
   float strip=1.-smoothstep(.012,.027+min(.04,fwidth(u)),abs(u-.43));
   float partner=1.-smoothstep(.004,.011+fwidth(u),abs(u-.52));
   float window=exp(-60.*pow(abs(u+.57),2.));
   float cove=exp(-420.*pow(abs(r.y-.63),2.));
   float warm=exp(-110.*pow(abs(r.y+.64),2.));
   float lamp=(strip+.58*partner)*smoothstep(-.8,.22,r.y)+window*.34+cove*.74;
   float shine=lamp+.37*warm;
   outgoingLight=outgoingLight*.4+vec3(.33,.49,.55)*fresnel+
     vec3(.85,.96,1.)*lamp*1.7+vec3(1.,.62,.29)*warm;
   diffuseColor.a=min(.94,.026+.74*fresnel+.45*shine);
   #include <opaque_fragment>`)
 }
 const profile=[[0,-32.35],[9.6,-32.35],[10.1,-32.3],[10.38,-32.1],[10.55,-31.7],
  [10.62,-31],[14.61,-.4],[14.69,-.19],[14.66,.03],[14.55,.16],[14.32,.21],
  [14.12,.15],[14,0],[10,-31],[9.93,-31.06],[9.6,-31.1],[0,-31.1]].map(p=>new T.Vector2(...p))
 const vessel=new T.Mesh(new T.LatheGeometry(profile,N),glass)
 vessel.position.x=14;vessel.rotation.x=pi/2;cup.add(vessel)
 const ink=new T.MeshBasicMaterial({color:0xe4ece8,transparent:true,opacity:.74,depthWrite:false})
 for(let i=1;i<21;i++){
  const z=-31+i*1.45
  const tick=new T.Mesh(new T.TorusGeometry(14.64+4*z/31,.053,6,24,i%5===0?.75:i%2?.23:.4),ink)
  tick.position.set(14,0,z)
  tick.rotation.z=-1.53
  cup.add(tick)
 }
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
