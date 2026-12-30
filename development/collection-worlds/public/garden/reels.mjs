import {feedAngle} from '../study/workshop.mjs?v=263'
import {Geometry,Attribute,Mesh,V,Group,Basic,Standard,Color} from '../island-engine.js?v=222'

// Separate rack, shared by both Meshy chassis. Only the winding vertices
// change with the palette. The wood and the metal never share a texture.
let packet
export async function rack(){
 const data=await (packet??=fetch('./garden/reels.bin').then(r=>{
  if(!r.ok)throw Error('Missing filament rack')
  return r.arrayBuffer()
 }).catch(e=>{packet=null;throw e}))
 const [n,count]=new Uint32Array(data,0,2)
 const roles=new Uint8Array(data,8+9*n,n)
 const geometry=new Geometry(),colors=new Attribute(new Float32Array(3*n),3)
 geometry.setAttribute('position',new Attribute(new Int16Array(data,8,3*n),3,true))
 geometry.setAttribute('normal',new Attribute(new Int8Array(data,8+6*n,3*n),3,true))
 geometry.setAttribute('color',colors)
 geometry.setIndex(new Attribute(new Uint16Array(data,8+10*n,count),1))
 const mesh=new Mesh(geometry,new Standard({vertexColors:true,metalness:.18,roughness:.44,side:2}))
 mesh.name='Filament rack'
 const hardware=[0xbfc2c3,0x16191c,0x83878a,0x383a3c].map(hex=>new Color(hex))
 const windings=[[],[]]
 function paint(i,c){colors.setXYZ(i,c.r,c.g,c.b)}
 for(let i=0;i<n;i++){
  if(roles[i]<4)paint(i,hardware[roles[i]])
  else windings[roles[i]-4].push(i)
 }
 const pair=[new Color(),new Color()]
 // The packet stores each reel followed by its axle and two mounting blocks.
 // Draw subsets of the same GPU buffers around the two local spindle axes.
 const half=count/2,fixed=88*3,rotating=half-fixed
 function part(parent,start,size){
  const g=new Geometry()
  for(const [key,a] of Object.entries(geometry.attributes))g.setAttribute(key,a)
  g.setIndex(geometry.index);g.setDrawRange(start,size)
  const item=new Mesh(g,mesh.material);parent.add(item);return item
 }
 geometry.setDrawRange(rotating,fixed)
 const support=part(mesh,half+rotating,fixed)
 const wheels=[-1,1].map((side,i)=>{
  const pivot=new Group(),spin=new Group()
  mesh.add(pivot);pivot.add(spin)
  pivot.position.set(side*.222,.799,.036);pivot.rotation.y=side*.54
  const roll=part(spin,i*half,rotating)
  roll.rotation.y=-pivot.rotation.y
  roll.position.copy(pivot.position).multiplyScalar(-1).applyAxisAngle(new V(0,1,0),roll.rotation.y)
  return spin
 })
 // Three narrow ribbons in one draw. The last twelve segments flex with the carriage.
 const lines=new Geometry(),pos=new Attribute(new Float32Array(29*6),3)
 const tint=new Attribute(new Float32Array(29*6),3),indices=[]
 for(let j=0;j<28;j++){
  if(j===7||j===15)continue
  const k=j*2;indices.push(k,k+1,k+2,k+1,k+3,k+2)
 }
 lines.setAttribute('position',pos);lines.setAttribute('color',tint);lines.setIndex(indices)
 const wire=new Mesh(lines,new Basic({vertexColors:true,side:2}))
 wire.frustumCulled=false;mesh.add(wire)
 const end=new V(),guide=new V(),start=new V()
 function strand(offset,n,a,b,bow,c,travel,width){
  for(let j=0;j<=n;j++){
   const t=j/n,u=1-t,k=2*(offset+j)
   const x=a.x*u+b.x*t+4*t*u*bow,y=a.y*u+b.y*t,z=a.z*u+b.z*t+4*t*u*.055
   const dx=b.x-a.x+4*(1-2*t)*bow,dy=b.y-a.y
   const scale=width/Math.max(.001,Math.hypot(dx,dy))
   const shine=.09*(1+Math.cos(13*t-5*travel))
   for(let m=0;m<2;m++){
    const w=(2*m-1)*scale,g=m?.66:1.05
    pos.setXYZ(k+m,x+w*dy,y-w*dx,z)
    tint.setXYZ(k+m,c.r*g+shine,c.g*g+shine,c.b*g+shine)
   }
  }
 }
 let mono=false,active=0
 const frontBack=[1,2],layered=[2,1,1],one=[1,1,1]
 function route(){
  guide.set(-mesh.position.x,.565,.445)
  for(let i=0;i<2;i++){
   const side=i*2-1
   start.set(side*.101,.88,.108)
   strand(i*8,7,start,guide,-side*.038,pair[i],Math.abs(wheels[i].rotation.z),i&&mono?0:.009)
  }
  strand(16,12,guide,end,.065,pair[active],Math.abs(wheels[active].rotation.z),.011)
  pos.needsUpdate=tint.needsUpdate=true
 }
 mesh.userData.feed=(step,p,head,single)=>{
  const slots=mono?one:single?frontBack:layered
  if(step===1||step===2){
   const phase=single?step-1+p:step===2?2+p:p<.4?p/.4:1+(p-.4)/.6
   active=mono?0:single?step-1:Number(step===1&&p<.4)
   for(let i=0;i<2;i++)wheels[i].rotation.z=(2*i-1)*feedAngle(slots,i+1,phase)
  }
  mesh.worldToLocal(head.localToWorld(end.set(0,.45,0)))
  route()
 }
 mesh.userData.setPair=values=>{
  windings.forEach((indices,j)=>{
   const c=pair[j].set(values[j])
   for(const i of indices)paint(i,c)
  })
  mono=pair[0].equals(pair[1])
  mesh.position.x=mono?.222:0
  support.visible=wheels[1].parent.visible=!mono
  if(mono)active=0
  route()
  colors.needsUpdate=true
 }
 return mesh
}
