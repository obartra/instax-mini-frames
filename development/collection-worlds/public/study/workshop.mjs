import {finish} from './surfaces.mjs?v=225'
// Shared geometry uses the host renderer. Dimensions of the bonding fixture are millimetres.
const profile=[4,5,5,5,5,5,8,9,10,10,11,11,12,13,14,15,15,15,33,39,41,43,46,48,50,52,54,57,59,60,59,62,63,64,66,67,68,70,71,72,74,75,77,78,79,81,82,83,85,86,88,91,101,121,238,251,252,261,263,263,263,263,263,263,263,262,262,255,252,243,328,373,399,416,429,438,445,450,453,456,458,459,459,460,460,460,460,460,460,460,460,460,460,460,460,460,460,460,471,473,470,457,472,469,458,472,467,459,472,467,462,472,465,465,472,461,467,472,459,468,472,458,469,472,457,470,472,458,471,473,470,460,460,460,460,460,460,460,460,460,460,460,460,460,460,460,460,459,459,458,457,455,453,448,442,433,419,397,342,178]
const mix=(a,b,t)=>a+(b-a)*t
const smooth=(v,a,b)=>{
 const t=Math.min(1,Math.max(0,(v-a)/(b-a)))
 return t*t*(3-2*t)
}
export const standardSteps={
 magnets:['Seat the magnets','Glue three 6 × 3 mm discs flush into the rear pockets. Let the adhesive cure.',9],
 glue:['Apply adhesive','Run two short beads along each recessed rail on the back. Keep the photo slot and springs clear.',9],
 join:['Join the halves','Align the four pegs with the sockets in the printed front. Press evenly and let the adhesive cure.',8],
 insert:['Insert the photo','Once cured, slide an untrimmed Instax Mini print into the open edge.',9]
}
export function applicator(root,T,rails){
 const {Group,Mesh,Standard,Physical,Color,FloatAttribute,Sphere,Capsule,Lathe,Vec2}=T
 const amber=new Standard({color:16757561,emissive:10110475,roughness:finish.amber})
 const half=rails?6:5,beads=[]
 const line=v=>rails?.y?Math.sign(v)*rails.y:v
 const bead=new Capsule(rails?.64:.55,rails?10.72:8.9,6,12).rotateZ(Math.PI/2)
 for(const y of rails?[-29.65,29.65]:[-28.8,28.8])for(const x of rails?[-18.5,18.5]:[-16,16]){
  const trail=new Group(),drop=new Mesh(bead,amber)
  root.add(trail);trail.add(drop);drop.scale.z=.74;drop.position.set(half,0,.26)
  beads.push({trail,x:x-half,y})
 }
 const tip=new Group()
 tip.name='adhesive-applicator';root.add(tip)
 const points=profile.map((r,i)=>new Vec2(Math.max(.19,r*.01),34*i/(profile.length-1)))
 points.push(new Vec2(0,34))
 const body=new Lathe(points,40).rotateX(Math.PI/2),colors=[]
 for(let i=0;i<body.attributes.position.count;i++){
  const j=i%points.length
  const c=new Color(j<18?12964570:j<70?16739090:j>=98&&j<=130?1149060:16772556)
  colors.push(c.r,c.g,c.b)
 }
 body.setAttribute('color',new FloatAttribute(colors,3))
 tip.add(new Mesh(body,new Physical({vertexColors:true,roughness:.32,clearcoat:.36})),new Mesh(new Sphere(.29,12,8),amber))
 tip.scale.setScalar(rails?1.9:1);tip.rotation.set(rails?-.48:-.67,rails?.74:.88,0)
 return (phase,solid=false)=>{
  const t=(phase-4.18)/.085,active=Math.max(0,Math.min(3,Math.floor(t)))
  const z=rails?rails.z:solid?7.4:6
  tip.visible=phase>4.12&&phase<4.55
  beads.forEach(({trail,x,y},i)=>{
   const k=smooth(t-i,0,.62)
   trail.position.set(x,line(y),z);trail.visible=k>0&&phase<4.96;trail.scale.x=Math.max(.001,k)
   if(i!==active)return
   const next=beads[i+1],lift=next?smooth(t-i,.62,1):0
   const park=1-smooth(phase,4.12,4.18)+smooth(phase,4.49,4.55)
   tip.position.set(mix(x+2*half*k,next?.x??x,lift)+park*(rails?129:85),
      mix(line(y),line(next?.y??y),lift),z+(rails?.78:.65)+9*Math.sin(Math.PI*lift)+park*35)
  })
 }
}
// The casing, frame palette and layer paths belong to the collection.
// The moving carriage, fan, heat break and nozzle share one origin at the tip.
export function toolhead({rail,head,rotor,compact,steel,accent,brass,dark},
 {box,disk,ring,mesh,group,Shape,Extrude,Cylinder,metal,light}){
 // Every machine uses the same brushed rails and machined brass response.
 steel.roughness=finish.brushedSteel
 brass.roughness=finish.brass
 const half=Math.PI/2
 for(const y of [.102,.253])disk(rail,steel,.029,compact?2.3:2.6,0,y,compact?-.243:-.285).rotation.z=half
 box(rail,dark,compact?2.28:2.53,.051,.037,.014,0,.177,compact?-.243:-.29)
 const carriage=group(rail)
 head.name='printhead';carriage.name='carriage';rotor.name='impeller'
 box(carriage,compact?dark:accent,.32,.284,compact?.115:.25,.05,0,.186,-.294)
 const arm=box(carriage,steel,.114,.071,1,.026,0,.213,0)
 box(head,steel,.37,.28,.337,.11,0,.262,0)
 box(head,accent,.357,.255,.2,.068,0,.26,.081)
 disk(head,dark,.11,.021,0,.263,.19).rotation.x=half
 ring(head,brass,.109,.009,0,.263,.202);ring(head,dark,.099,.005,0,.263,.207)
 rotor.position.set(0,.263,.202)
 const outline=new Shape()
 outline.moveTo(.016,.009);outline.quadraticCurveTo(.065,.007,.093,-.016)
 outline.quadraticCurveTo(.095,.009,.083,.038);outline.quadraticCurveTo(.056,.047,.012,.019)
 const blade=new Extrude(outline,{depth:.006,bevelSize:.001,bevelThickness:.001,bevelSegments:2,curveSegments:7})
 const fan=metal(4673625,.56,finish.fan)
 for(let i=0;i<7;i++)mesh(rotor,fan,blade.clone()).rotation.z=i*2*Math.PI/7
 disk(head,dark,.031,.015,0,.263,.211).rotation.x=half
 disk(head,brass,.018,.009,0,.263,.219).rotation.x=half
 for(const r of [.043,.067,.09])ring(head,steel,r,.0027,0,.263,.223)
 for(const sign of [-1,1]){
  disk(head,steel,.003,.247,0,.263,.227).rotation.z=sign*.94
  for(const side of [-1,1])disk(head,brass,.008,.01,.1*side,.263+.073*sign*side,.225).rotation.x=half
 }
 for(let i=0;i<4;i++)disk(head,i%2?dark:brass,.076,.017,0,.077+i*.018,0)
 mesh(head,brass,new Cylinder(.067,.011,.073,18),0,.039,0)
 const glow=light(16766849)
 disk(head,glow,.017,.009,0,.005,0);disk(head,brass,.061,.085,0,.412,0)
 return [carriage,arm,glow]
}
export function drive(rail,guides,head,carriage,arm,rotor,angle){
 guides.position.y=rail.position.y
 carriage.position.x=head.position.x
 arm.position.z=(head.position.z-.29)/2
 arm.scale.z=Math.abs(head.position.z+.29)+.036
 rotor.rotation.z=angle
}

// One phase clock for saved toolpaths and mesh sections. Ends are cumulative
// extrusion distances when a slicer path is available, otherwise equally spaced.
export function printSample(progress,count,ends=null){
 if(!Number.isInteger(count)||count<1)throw Error('Empty print phase')
 const p=Math.max(0,Math.min(1,progress))
 const target=p*(ends?ends[count-1]:count)
 let layer=Math.min(count-1,Math.floor(target)),fraction=target-layer
 if(ends){
  let lo=0,hi=count-1
  while(lo<hi){const mid=(lo+hi)>>1;if(ends[mid]<=target)lo=mid+1;else hi=mid}
  layer=lo
  const before=layer?ends[layer-1]:0
  fraction=(target-before)/(ends[layer]-before||1)
 }
 return {layer,fraction,ratio:(layer+fraction)/count,parked:p===1}
}

// Keep one contour per active printer. Rebuild only at a mesh or layer change.
export function contourDriver(V){
 let previous,level,trace
 return (geometry,min,max,progress,passes=9)=>{
  const {layer,fraction,parked}=printSample(progress,passes)
  if(parked)return {z:max+.0001,tip:null}
  const z=min+(max-min)*(layer+.96)/passes
  if(previous!==geometry||level!==z){
   previous=geometry;level=z;trace=section(geometry,z,V)
  }
  return {z,tip:trace(layer%2?1-fraction:fraction)}
 }
}
const clamp=x=>Math.max(0,Math.min(1,x))
// Trace a connected section at the current cut height. Keep the head off
// empty apertures even on the open lattice. Use the longest continuous run.
export function section(geometry,z,V){
 const pos=geometry.attributes.position,idx=geometry.index.array
 const edges=new Map(),points=new Map()
 function cut(a,b){
  if(a>b)[a,b]=[b,a]
  const id=a*pos.count+b
  if(!points.has(id)){
   const u=(z-pos.getZ(a))/(pos.getZ(b)-pos.getZ(a))
   points.set(id,new V().fromBufferAttribute(pos,a).lerp(new V().fromBufferAttribute(pos,b),u))
   edges.set(id,[])
  }
  return id
 }
 for(let i=0;i<idx.length;i+=3){
  let first
  for(let k=0;k<3;k++){
   const a=idx[i+k],b=idx[i+(k+1)%3]
   if((pos.getZ(a)>z)===(pos.getZ(b)>z))continue
   const id=cut(a,b)
   if(first===undefined)first=id
   else{edges.get(first).push(id);edges.get(id).push(first)}
  }
 }
 let longest=0,path=[]
 for(const start of edges.keys()){
  let id=start,total=0,chain=[]
  while(edges.has(id)){
   const point=points.get(id),next=edges.get(id).find(n=>edges.has(n))
   edges.delete(id)
   if(chain.length)total+=point.distanceTo(chain.at(-1).point)
   chain.push({point,total});id=next
  }
  if(total>longest){longest=total;path=chain}
 }
 return u=>{
  if(path.length<2)return null
  const target=clamp(u)*longest
  let i=1
  while(i<path.length-1&&path[i].total<target)i++
  const a=path[i-1],b=path[i]
  return a.point.clone().lerp(b.point,(target-a.total)/(b.total-a.total||1))
 }
}

// One-based material slots, absolute phase progress. Summing completed
// passes keeps idle reels stationary across changes, pauses and seeks.
export function feedAngle(slots,slot,progress){
 let turns=0
 for(let i=0;i<slots.length;i++)if(slots[i]===slot)turns+=clamp(progress-i)
 return turns*4.8
}
