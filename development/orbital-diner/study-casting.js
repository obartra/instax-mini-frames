import cache from './pour-cache'
import {loadFinishes,tool,wet} from './workshop-materials'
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
 const tiles=await loadFinishes()
 const clay=tool(0xde6829,'print',tiles),mint=tool(0x55b8ac,'rubber',tiles),steel=material(0xb9b1a3,.24,.78),dark=tool(0x38506b,'print',tiles)
 const resin=tool(0xd99539,'resin',tiles)
 const mesh=(geo,mat,x,y,z)=>add(stage,new T.Mesh(geo,mat),x,y,z)
 // Rubber extraction needs the original shared indices. Split normals
 // only in the displayed tools and the back carried into assembly.
 const trays=[parts.cavity,parts.lid].map(g=>mesh(toCreasedNormals(g,pi/6),clay))
 for(const key of ['solid','overflow'])parts[key]=toCreasedNormals(parts[key],pi/6)
 const halves=[mesh(rubber(parts.cavity,14),mint),mesh(rubber(parts.lid,8),tool(0x55b8ac,'lid',tiles))]
 halves[0].name='Cavity rubber';halves[1].name='Lid rubber'
 for(const key of ['plate','stop','pin'])parts[key]=toCreasedNormals(parts[key],pi/6)
 const plates=[mesh(parts.plate,dark),mesh(parts.plate,dark)]
 const posts=[-65,65].flatMap(x=>[-36,36].map(y=>mesh(parts.stop,dark,x,y,-14)))
 const bolts=posts.map(o=>mesh(new T.CylinderGeometry(2.5,2.5,45,20).rotateX(pi/2),steel,o.position.x,o.position.y,-3))
 const pins=[-1,1].map(sign=>mesh(parts.pin,clay,sign*8,-58,0))
 const product=mesh(parts.solid,resin),flash=mesh(parts.overflow,resin)
 product.name="Trimmed casting";flash.name="Casting with vents"
 const dispense=decanter(stage)
 const bytes=Uint8Array.from(atob(cache),c=>c.charCodeAt(0))
 const data=new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())
 for(let start=0;start<data.length;start+=41*616+56*44)for(let i=start+616;i<start+41*616;i++)data[i]+=data[i-616]
 const finishes=[wet(0x47cbbb),wet(0xf29e2e)]
 const surface=wet(0x47cbbb),light=surface.onBeforeCompile
 surface.onBeforeCompile=shader=>{
  light(shader)
  shader.vertexShader='attribute float wetAge; varying float age;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nage=wetAge;')
  shader.fragmentShader='varying float age;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   float rim=1.-smoothstep(0.,max(.002,fwidth(age)*1.4),age);
   if(age<0.)discard;
   diffuseColor.rgb+=vec3(.33,.39,.38)*rim;`)
 }
 const pool=mesh(new T.PlaneGeometry(111.98,87.98,111,87),surface)
 pool.name='Flowing surface'
 const attr=pool.geometry.attributes.position
 const age=new T.BufferAttribute(new Float32Array(attr.count),1)
 pool.geometry.setAttribute('wetAge',age)
 pool.frustumCulled=false
 function pour(t,liquid){
  const side=s(t,0,.16)*(1-s(t,.81,1))
  stage.position.x=.235*side;stage.position.y=-.32*side
  stage.scale.setScalar(.018-.00345*side)
  const elapsed=t-.098/castSteps[[1,2,4][liquid]][2]
  const flow=s(elapsed,.16,.22)*(1-s(elapsed,.745,.81))
  const gold=liquid===2,finish=finishes[+gold]
  const u=T.MathUtils.clamp((elapsed-.16)/.65,0,1),frame=Math.min(39,Math.floor(40*u))
  const start=liquid*(41*616+56*44),offset=start+frame*616
  const settle=s(elapsed,.74,.89),level=[18,12,-.055][liquid]
  const hitX=gold?-27.4:-49.4,hitY=(gold?12:17)+6*s(elapsed,.2,.73)
  let impact=gold?-8:4,nearest=Infinity
  for(let i=0;i<attr.count;i++){
   const x=attr.getX(i),y=attr.getY(i)
   const arrival=sample(data,start+41*616,x,y,2)/255
   const a=sample(data,offset,x,y,4),b=sample(data,offset+616,x,y,4)
   const z=lerp(a,b,40*u-frame)*.1-(gold?10:0)
   const d=Math.hypot(x-hitX,y-hitY)
   const ripple=flow*Math.exp(-d*.105)*(.39*Math.sin(d*1.35-68*u)-.44*Math.exp(-d*d*.24))
   const lip=gold?0:.26*Math.exp(-Math.min(56-Math.abs(x),44-Math.abs(y)))
   // Keep capillary rise and the impact wave inside the actual lip.
   const height=Math.min(level,lerp(z,level,settle)+lip+ripple)
   age.setX(i,gold&&arrival>=1?-1:u-arrival+(gold?0:settle*.04))
   attr.setZ(i,height)
   if(d<nearest){nearest=d;impact=height}
  }
  age.needsUpdate=true
  dispense(t,liquid,impact,finish)
  surface.color.copy(finish.color);surface.emissive.copy(finish.emissive)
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
  const contact=i===5?s(t,.83,1):i===6?1:i===7?1-s(t,.12,.23):0
  for(const half of halves)half.material.userData.contact.value=contact
  const split=i===0?1-s(t,.58,1):0
  if(i===0||i===3){
   const peel=i===3?s(t,.04,.38):0
   stage.scale.setScalar(.0095+.0085*(i===0?1-split:s(t,.73,1)))
   for(const [n,o] of trays.entries()){
    const sign=n?1:-1
    o.visible=true;o.scale.setScalar(1);o.position.set(sign*64*(i===0?split:1),0,-58*peel)
    if(i===3){
     const half=halves[n]
     half.visible=true
     // Keep both halves in separate lanes until the deep half is
     // face up. Park the lid to the right, clear of the pouring cup.
     const center=s(t,.73,1),turn=s(t,.38,.73)
     half.position.set(n?64+210*s(t,.64,1):-64*(1-center),0,4+16*peel-20*center)
     half.rotation.set(n?.35*turn:pi*turn,0,0)
     o.visible=t<.38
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
  const separated=i===7?s(t,.13,.49)*(1-s(t,.67,.95)):0
  stage.position.y=-.13*separated
  stage.scale.setScalar(.018-.003*clamp-.005*separated)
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
 return {stage,solid:parts.solid,resin,update}
}


// Bilinear interpolation of cell-centred samples in tray coordinates.
function sample(data,start,x,y,pitch){
 const w=112/pitch,h=88/pitch
 const a=T.MathUtils.clamp((x+56)/pitch-.5,0,w-1),b=T.MathUtils.clamp((y+44)/pitch-.5,0,h-1)
 const i=Math.min(w-2,Math.floor(a)),j=Math.min(h-2,Math.floor(b)),n=start+i+j*w
 return lerp(lerp(data[n],data[n+1],a-i),lerp(data[n+w],data[n+w+1],a-i),b-j)
}
