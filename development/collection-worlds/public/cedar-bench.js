import * as T from './island-engine.js?v=222'
import {applicator,toolhead,drive,standardSteps,contourDriver} from './study/workshop.mjs?v=280'
const {Group,V,Mesh,Box,Cone,Torus,Standard,Basic,ClipPlane}=T
const clamp=x=>Math.max(0,Math.min(1,x))
const ease=x=>clamp(x)**2*(3-2*clamp(x))
const pi=Math.PI
const metal=(color,metalness=.26,roughness=.21)=>new Standard({color,metalness,roughness})
function group(root){const g=new Group();root.add(g);return g}
function mesh(root,material,geometry,x=0,y=0,z=0){
 const m=new Mesh(geometry,material);m.position.set(x,y,z);root.add(m);return m
}
const hardware={
 mesh,group,metal,light:color=>new Basic({color}),Shape:T.Shape,Extrude:T.Extrude,Cylinder:Cone,
 box:(p,m,w,h,d,r,...xyz)=>mesh(p,m,new Box(w,h,d),...xyz),
 ring:(p,m,r,t,...xyz)=>mesh(p,m,new Torus(r,t,5,20),...xyz),
 disk:(p,m,r,h,...xyz)=>mesh(p,m,new Cone(r,r,h,12),...xyz)
}
export const lessons=[
 ['Prepare the kit','Import both front colors at their shared origin. The ivory panel and cedar lattice print as one piece.',0],
 ['Print the front','Start with ivory. Continue in cedar on the same plate, leaving the two layers bonded.',10],
 ['Print the back','Print the standard back separately, pockets down. Let both pieces cool and clear the photo channel.',8],
 standardSteps.magnets,standardSteps.glue,standardSteps.join,standardSteps.insert
]
// Height-field tooling has a top and underside at each grid point.
// Preserve the original for contour tracing and reverse scrubs. Lower the
// visible top to the current layer so a cut never exposes a hollow box.
export function deposit(geometry,z){
 const {position}=geometry.attributes
 const {source}=geometry.userData
 if(geometry.userData.layer===z)return
 geometry.userData.layer=z
 for(let i=0;i<position.count;i++)position.setZ(i,Math.min(z,source.attributes.position.getZ(i)))
 position.needsUpdate=true
}
export function tools(station,{single=false,tableY=.009,height=2.92,unitScale=1,feed}={}){
 const rail=group(station),guides=group(station),head=group(rail),rotor=group(head)
 const steel=metal(0xb2bbb5),accent=metal(0xb67342),brass=metal(0xe5ac64),dark=metal(0x26302d)
 const [carriage,arm,glow]=toolhead({rail,head,rotor,compact:true,steel,accent,brass,dark},hardware)
 rail.scale.setScalar(.17)
 mesh(station,dark,new Box(.371,.009,.352),-.302,.182,0)
 const fixture=group(station)
 fixture.scale.setScalar(.0031)
 const rails={z:-.03125}
 const apply=applicator(fixture,T,rails)
 const clip=new ClipPlane(new V(0,-1,0),0)
 const printStock=new Box(.086,.054,.0003)
 const follow=contourDriver(V)
 return function pose(kit,step,p){
  const [front,back,photo,magnets]=kit.children
  const [base,lattice=base]=front.children
  const portrait=photo.geometry.parameters.width<.05
  const printing=step===1||step===2,scale=printing?2.65:3.1
  const registration=kit.userData.registration
  const flat=registration?.flat
  const flip=step===3?1:step===4?1-ease(p/.21):0
  const angle=pi*flip
  kit.rotation.x=-pi/2+angle
  kit.scale.setScalar(scale)
  kit.position.set(printing?-.302:.3,printing?.187:tableY+scale*((flat?.00781:.00641)-(flat?.0078:.00481)*flip+.049*Math.sin(angle)),printing?0:.04)
  front.visible=step<2||step>=5
  back.visible=step===0||step>=2
  magnets.visible=step>=3
  magnets.position.set(registration?.x??0,registration?.y??0,0)
  magnets.rotation.z=registration?.angle??(portrait?pi/2:0)
  magnets.children.forEach((disc,i)=>disc.position.z=(flat?-.00625:-.0048125)-(step===3?.032*(1-ease(p*3.6-i*1.2)):0))
  const join=step===5?ease((p-.08)/.78):1
  front.position.set(0,0,.037*(1-join))
  photo.visible=step===6
  photo.position.copy(kit.userData.photo)
  if(photo.visible){
   // The stop lip is at +43.34 mm. Feed the print from the opposite edge.
   const axis=portrait?'y':'x'
   if(!photo.children.length){
    const stock=mesh(photo,new Standard({color:0xfffcf0}),printStock,0,0,-.00018)
    stock.rotation.z=portrait?pi/2:0
    stock.position[axis]=-kit.userData.photo[axis]
   }
   photo.position[axis]+=(kit.userData.loading==='top'?.094:-.094)*(1-ease(p))
  }
  fixture.visible=step===4||step===5
  if(fixture.visible){
   fixture.position.copy(kit.position);fixture.rotation.copy(kit.rotation)
   fixture.translateX(scale*magnets.position.x)
   fixture.translateY(scale*magnets.position.y)
   fixture.rotateZ(magnets.rotation.z)
   rails.z=flat?-.4:registration?-.04:-.03125
   rails.y=flat?28.8:29.65
   apply(step===4?4.12+.43*clamp((p-.22)/.78):4.55+.45*join)
  }
  let tip=null
  for(const piece of [base,lattice,back]){
   if(printing&&piece.geometry!==kit.userData.tool&&!piece.material.clippingPlanes)piece.material.clippingPlanes=[clip]
   if(!printing&&piece.material.clippingPlanes)piece.material.clippingPlanes=null
  }
  if(printing){
   const geometry=step===2?back.geometry:p<.4?base.geometry:lattice.geometry
   if(!geometry.boundingBox)geometry.computeBoundingBox()
   const {min,max}=geometry.boundingBox
   const u=step===2||single?p:p<.4?p/.4:(p-.4)/.6
   const bottom=step===2?min.z:0
   kit.position.y-=bottom*scale
   const passes=step===2||single?9:step===1&&p<.4?4:6
   const tool=geometry===kit.userData.tool
   if(tool)geometry.userData.source??={index:geometry.index,attributes:{position:geometry.attributes.position.clone()}}
   const pass=follow(tool?geometry.userData.source:geometry,min.z,max.z,u,passes)
   if(tool){
    deposit(geometry,pass.z)
    base.material.clippingPlanes=null
   }
   tip=pass.tip
   clip.constant=height+(typeof unitScale==="function"?unitScale():unitScale)*(kit.position.y+scale*pass.z)
  }
  rail.position.set(-.302,tip?kit.position.y+scale*tip.z:.336,tip?-tip.y*scale:-.067)
  head.position.x=tip?tip.x*scale/.17:-.88
  glow.color.copy(step===2?back.material.color:p<.4?base.material.color:lattice.material.color)
  drive(rail,guides,head,carriage,arm,rotor,printing?p*182:0)
  feed?.(step,p,head,single)
 }
}
