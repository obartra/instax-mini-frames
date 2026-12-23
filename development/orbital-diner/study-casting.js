import {decanter} from './pouring'
import * as T from 'three'
import {toCreasedNormals} from 'three/addons/utils/BufferGeometryUtils.js'
import {loadBack} from './mechanism'
const {smoothstep:s,lerp}=T.MathUtils
const pi=Math.PI
export const castSteps=[
 ['Print the tools','In the kit, choose Solid-Flat 01 Aligned and 02 Lid. Print two plates, four stops and two locator pins from Fixtures.',6],
 ['Pour the cavity half','Level tray 01 (about 106 mL). Mix silicone as directed by the supplier. Pour at the edge and let the silicone rise over the pattern.',10],
 ['Pour the lid half','Fill tray 02 separately with about 79 mL of silicone. Let both halves cure for the full time specified for your silicone.',9],
 ['Release the silicone','Peel both halves free. Turn the deep half cavity-up. Check the keys, four vent paths and the three plugs on the lid.',8],
 ['Fill the open mold','Mix the resin to its specified ratio. Wet the four small locator recesses, then fill the open silicone cavity to the rim.',12],
 ['Close the mold','Match the keys at one short end. Roll the lid down toward the other end. Leave the vent paths open over a spill tray.',8],
 ['Clamp and cure','Fit four stops between the plates. Tighten evenly to the stops. Follow the resin supplier’s full cure time before opening.',8],
 ['Release and trim','Remove the plates and peel off the silicone. Trim vent tabs flush. Check all four nubs and the three magnet pockets.',9]
]
const add=(parent,obj,x=0,y=0,z=0)=>{parent.add(obj);obj.position.set(x,y,z);return obj}
const material=(color,roughness=.44,metalness=.04)=>new T.MeshStandardMaterial({color,roughness,metalness,side:T.DoubleSide})
// Copy the actual tray contact faces, reversing their winding for the rubber.
// The parting surface is 4 mm above the print bed on both positives.
function rubber(g,height){
 const points=g.attributes.position,ix=g.index.array,tri=[]
 for(let i=0;i<ix.length;i+=3){
  const ids=[ix[i],ix[i+2],ix[i+1]]
  if(ids.some(n=>Math.abs(points.getX(n))>56.01||Math.abs(points.getY(n))>44.01))continue
  for(const n of ids)tri.push(points.getX(n),points.getY(n),points.getZ(n)-4)
 }
 tri.push(-56,-44,height,56,-44,height,56,44,height,-56,-44,height,56,44,height,-56,44,height)
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(tri,3))
 geo.computeVertexNormals()
 return geo
}
export async function casting(base){
 const names=['cavity','lid','plate','stop','pin','solid','overflow']
 const parts=Object.fromEntries(await Promise.all(names.map(async n=>[n,await loadBack('mold-'+n+'.bin')])))
 const pivot=add(base,new T.Group(),0,1.66,5.77)
 pivot.rotation.y=-83*pi/180
 const stage=add(pivot,new T.Group(),0,0,-4.8)
 stage.name='Aligned casting tools'
 stage.visible=false
 const clay=material(0xd87b38),mint=material(0x5ec5b2),steel=material(0xb9b1a3,.24,.78),dark=material(0x344145)
 const resin=material(0xe7ae57,.21)
 const mesh=(geo,mat,x,y,z)=>add(stage,new T.Mesh(geo,mat),x,y,z)
 // Rubber extraction needs the original shared indices. Split normals
 // only in the displayed tools and the back carried into assembly.
 const trays=[parts.cavity,parts.lid].map(g=>mesh(toCreasedNormals(g,pi/6),clay))
 for(const key of ['solid','overflow'])parts[key]=toCreasedNormals(parts[key],pi/6)
 const halves=[mesh(rubber(parts.cavity,14),mint),mesh(rubber(parts.lid,8),mint)]
 const plates=[mesh(parts.plate,dark),mesh(parts.plate,dark)]
 const posts=[-65,65].flatMap(x=>[-36,36].map(y=>mesh(parts.stop,steel,x,y,-14)))
 const bolts=posts.map(o=>mesh(new T.CylinderGeometry(2.5,2.5,45,20).rotateX(pi/2),steel,o.position.x,o.position.y,-3))
 const pins=[-1,1].map(sign=>mesh(parts.pin,steel,sign*8,-58,0))
 const product=mesh(parts.solid,resin),flash=mesh(parts.overflow,resin)
 product.name="Trimmed casting";flash.name="Casting with vents"
 const dispense=decanter(stage)
 const pools=[]
 const pool=mesh(new T.PlaneGeometry(110,86,55,43),material(0x5ec5b2,.19))
 pool.name='Flowing surface'
 const attr=pool.geometry.attributes.position
 pool.frustumCulled=false
 function pour(t,liquid){
  const side=s(t,0,.16)*(1-s(t,.81,1))
  stage.position.x=.34*side;stage.position.y=-.32*side
  stage.scale.setScalar(.018-.003*side)
  const elapsed=t-.098/castSteps[[1,2,4][liquid]][2]
  const flow=s(elapsed,.16,.22)*(1-s(elapsed,.745,.81))
  const gold=liquid===2,finish=gold?resin:mint
  const sample=pools[liquid]??=basin(liquid===1?parts.lid:parts.cavity,gold,[18,12,-.055][liquid])
  const impact=sample(elapsed,attr,flow)
  dispense(t,liquid,impact,finish)
  pool.material.color.copy(finish.color)
  pool.visible=elapsed>.16
  attr.needsUpdate=true;pool.geometry.computeVertexNormals()
 }
 function update(i,t){
  stage.visible=i>=0
  if(i<0)return
  stage.rotation.x=-.78
  stage.scale.setScalar(.018)
  stage.position.set(0,0,-4.8)
  for(const obj of stage.children)obj.visible=false
  const deep=halves[0],lid=halves[1]
  const lower=trays[0],upper=trays[1]
  const split=i===0?1-s(t,.58,1):0
  if(i===0||i===3){
   const peel=i===3?s(t,.08,.62):0
   stage.scale.setScalar(.011+.007*(i===0?1-split:s(t,.68,1)))
   for(const [n,o] of trays.entries()){
    const sign=n?1:-1
    o.visible=true;o.scale.setScalar(1);o.position.set(sign*64*(i===0?split:1),0,-58*peel)
    if(i===3){
     const half=halves[n]
     half.visible=true
     half.position.set(sign*64*(1-s(t,.68,1)),n?102*s(t,.68,1):0,4+16*peel-20*s(t,.66,1))
     half.rotation.x=(n?.35:pi)*s(t,.44,.98)
     o.visible=t<.6
    }
   }
   for(const pin of pins)pin.visible=i===0&&split>.99
   if(i===0){upper.visible=split>.01;upper.position.x=64+96*(1-split);upper.scale.setScalar(split)}
   return
  }
  if(i<3){
   const tray=trays[i-1];tray.visible=true;tray.scale.setScalar(1);tray.position.set(0,0,0)
   pour(t,i-1)
   return
  }
  const release=i===7?s(t,.12,.68):0
  const clamp=i===6?s(t,0,.7):i===7?1-s(t,0,.22):0
  deep.visible=i<7||t<.76;deep.rotation.x=pi;deep.position.set(0,0,-55*release)
  if(i===4){pour(t,2);return}
  lid.visible=i<7||t<.67
  const angle=i===5?1.35*(1-s(t,.08,.96)):release*1.42
  lid.rotation.set(0,-angle,0)
  lid.position.set(56*(Math.cos(angle)-1),0,56*Math.sin(angle)+release*26)
  const trim=i===7?s(t,.6,.94):0
  stage.scale.setScalar(.018-.003*clamp)
  for(const [n,plate] of plates.entries()){
   plate.visible=clamp>0
   plate.position.z=n?8+50*(1-clamp):-20-50*(1-clamp)
  }
  for(const o of [...posts,...bolts]){
   o.visible=clamp>.01
   o.scale.z=clamp
  }

  flash.visible=trim<.5;product.visible=!flash.visible
  for(const obj of [flash,product]){
   obj.rotation.x=pi-.46*trim
   obj.position.z=release*12
  }
 }
 return {stage,solid:parts.solid,update}
}

// Sample the real positive in 2 mm cells. The open silicone mold is its
// upside-down impression. Cell centers exclude the vertical tray walls.
function basin(geometry,gold,finish){
 const w=56,h=44,n=w*h,bed=new Float32Array(n).fill(4)
 const pos=geometry.attributes.position,ix=geometry.index.array
 for(let k=0;k<ix.length;k+=3){
  const a=ix[k],b=ix[k+1],c=ix[k+2]
  const x=pos.getX(a),y=pos.getY(a),z=pos.getZ(a)
  const u=pos.getX(b)-x,v=pos.getY(b)-y,r=pos.getX(c)-x,q=pos.getY(c)-y
  const det=u*q-v*r
  if(Math.abs(det)<1e-6)continue
  const endX=Math.min(w-1,(x+Math.max(0,u,r)+55)/2)
  const endY=Math.min(h-1,(y+Math.max(0,v,q)+43)/2)
  for(let j=Math.max(0,Math.ceil((y+Math.min(0,v,q)+43)/2));j<=endY;j++){
   for(let i=Math.max(0,Math.ceil((x+Math.min(0,u,r)+55)/2));i<=endX;i++){
    const dx=2*i-55-x,dy=2*j-43-y
    const l=(dx*q-dy*r)/det,m=(dy*u-dx*v)/det
    if(l<-.00001||m<-.00001||l+m>1.00001)continue
    const id=i+w*(gold?h-1-j:j)
    bed[id]=Math.max(bed[id],z+l*(pos.getZ(b)-z)+m*(pos.getZ(c)-z))
   }
  }
 }
 let capacity=0
 for(let i=0;i<n;i++){
  if(gold)bed[i]=4-bed[i]
  capacity+=Math.max(0,finish-bed[i])
 }
 // Viscous shallow flow. Exchange equal volumes between neighboring
 // cells down the free-surface gradient, never draining a cell below
 // the tool. Fixed increments make replay, seeking and pause identical.
 const depth=new Float32Array(n),delta=new Float32Array(n)
 const samples=[depth.slice()],steps=120
 function transfer(i,j){
  const head=bed[i]+depth[i]-bed[j]-depth[j]
  const flux=Math.max(-depth[j]*.25,Math.min(depth[i]*.25,head*.22))
  delta[i]-=flux;delta[j]+=flux
 }
 function advance(k){
  const time=.16+.65*(k-.5)/steps
  const x=gold?-27.4:-49.4,y=(gold?12:17)+6*s(time,.2,.73)
  const center=Math.round((x+55)/2)+w*Math.round((y+43)/2)
  const volume=capacity*(s(k,0,steps)-s(k-1,0,steps))
  for(let tick=0;tick<128;tick++){
   const drop=volume/128
   depth[center]+=drop*.4
   for(const d of [-1,1,w,-w])depth[center+d]+=drop*.15
   delta.fill(0)
   for(let i=0;i<n;i++){
    if(i%w!==w-1)transfer(i,i+1)
    if(i<n-w)transfer(i,i+w)
   }
   for(let i=0;i<n;i++)depth[i]+=delta[i]
  }
  samples.push(depth.slice())
 }
 return (elapsed,attr,flow)=>{
  const frame=T.MathUtils.clamp((elapsed-.16)/.65,0,1)*steps
  const lower=Math.floor(frame),upper=Math.ceil(frame)
  while(samples.length<=upper)advance(samples.length)
  const x=gold?-27.4:-49.4,y=(gold?12:17)+6*s(elapsed,.2,.73)
  const levelOut=s(elapsed,.69,.88)
  let impact=-Infinity
  for(let i=0;i<n;i++){
   const id=i%w+(h-1-Math.floor(i/w))*w
   const amount=lerp(samples[lower][id],samples[upper][id],frame-lower)
   const d=Math.hypot(attr.getX(i)-x,attr.getY(i)-y)
   const ripple=flow*Math.exp(-d*.085)*(.26*Math.sin(d*.78-elapsed*64)-.34*Math.exp(-d*.5))
   const level=lerp(bed[id]+amount,Math.max(finish,bed[id]),levelOut)
   const z=level-bed[id]<.018?bed[id]-.55:level+ripple
   attr.setZ(i,z)
   if(d<2.1)impact=Math.max(impact,z)
  }
  return impact
 }
}
