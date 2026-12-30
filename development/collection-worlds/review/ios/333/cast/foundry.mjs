import {Geometry,Attribute,Group,Mesh,Standard,Basic,Box,Cone,Torus,Lathe,Vec2,Lamp,Plane,V} from '../island-engine.js?v=222'
import {smooth,clamp} from './path.mjs?v=256'
const box=new Box(),cylinder=new Cone(1,1,1,24)
const material=color=>new Standard({color,roughness:.72})
const rubber=material(0x779c9e),steel=material(0x313539),orange=material(0xe46227)
const part=(parent,g,m,x=0,y=0,z=0)=>{
 const o=new Mesh(g,m);parent.add(o);o.position.set(x,y,z);return o
}
const bar=(p,m,x,y,z,w,h,d)=>{const o=part(p,box,m,x,y,z);o.scale.set(w,h,d);return o}
const rod=(p,m,x,y,z,r,h)=>{const o=part(p,cylinder,m,x,y,z);o.scale.set(r,h,r);return o}
// Merge fixed parts by material. Keep the shared moving gantry independent.
// Pack directly into the final buffers. Only output views are transformed,
// so instances can share source attributes without cloning their geometry.
function* packs(body){
 const batches=new Map()
 for(const o of body.children){
  if(!o.isMesh||o.material.transparent)continue
  const pack=batches.get(o.material)||{objects:[],vertices:0,count:0}
  const n=o.geometry.attributes.position.count
  pack.vertices+=n
  pack.count+=o.geometry.index?.count??n
  pack.objects.push(o)
  batches.set(o.material,pack)
 }
 for(const [m,{objects,vertices,count}] of batches){
  const g=new Geometry(),p=new Float32Array(vertices*3),n=new Float32Array(vertices*3),uv=new Float32Array(vertices*2)
  const indices=vertices>=65536?new Uint32Array(count):new Uint16Array(count)
  let offset=0,k=0
  for(const o of objects){
   o.updateMatrix()
   const {attributes:a,index}=o.geometry,size=a.position.count
   p.set(a.position.array,offset*3)
   n.set(a.normal.array,offset*3)
   uv.set(a.uv.array,offset*2)
   new Attribute(p.subarray(offset*3,(offset+size)*3),3).applyMatrix4(o.matrix)
   new Attribute(n.subarray(offset*3,(offset+size)*3),3).applyNormalMatrix(o.normalMatrix.getNormalMatrix(o.matrix))
   if(index)for(let j=0;j<index.count;j++)indices[k++]=index.array[j]+offset
   else for(let j=0;j<size;j++)indices[k++]=j+offset
   offset+=size
   body.remove(o)
   yield
  }
  g.setAttribute('position',new Attribute(p,3))
  g.setAttribute('normal',new Attribute(n,3))
  g.setAttribute('uv',new Attribute(uv,2))
  g.setIndex(new Attribute(indices,1))
  part(body,g,m)
 }
}
export function batch(body){
 for(const _ of packs(body)){}
}
export async function batchRoom(body,pause){
 let next=performance.now()+5
 for(const _ of packs(body)){
  if(performance.now()<next)continue
  await pause()
  next=performance.now()+5
 }
}
export function gantry(bench,shell,dust){
 const body=new Group();body.position.x=-.302;bench.add(body)
 // Meshy chassis. Seat the feet on the bench and align its platen with the shared rig.
 shell.scale.set(.455,.428,.46)
 shell.position.y=.4075
 shell.material.roughness=.55
 body.add(shell)
 if(dust){
  const contact=part(body,new Plane(.94,.8),new Basic({map:dust,transparent:true,opacity:.94,depthWrite:false,color:0x100b06}),0,.001,0)
  contact.rotation.x=-Math.PI/2
 }
 const bedLight=new Lamp(0xffda96,1.1,2.1);bedLight.position.set(0,.435,.048);body.add(bedLight)
 return body
}
// Rasterise the actual raised face into a negative. Leave unoccupied pixels solid,
// including the photo aperture. This is a visual mould, never production tooling.
export function impression(g,n=88){
 const b=g.boundingBox,c=b.getCenter(new V()),s=b.getSize(new V())
 const span=Math.max(s.x,s.y)*1.14,cell=span/n,depth=new Float32Array((n+1)**2)
 const p=g.attributes.position,idx=g.index.array
 for(let k=0;k<idx.length;k+=3){
  const [a,d,e]=[idx[k],idx[k+1],idx[k+2]]
  const x=(p.getX(a)-c.x)/cell+n/2,y=(p.getY(a)-c.y)/cell+n/2
  const u=(p.getX(d)-p.getX(a))/cell,v=(p.getY(d)-p.getY(a))/cell
  const w=(p.getX(e)-p.getX(a))/cell,h=(p.getY(e)-p.getY(a))/cell
  const det=u*h-w*v
  if(Math.abs(det)<1e-8)continue
  for(let j=Math.ceil(y+Math.min(0,v,h));j<=y+Math.max(0,v,h);j++)
   for(let i=Math.ceil(x+Math.min(0,u,w));i<=x+Math.max(0,u,w);i++){
    const q=((i-x)*h-(j-y)*w)/det,r=((j-y)*u-(i-x)*v)/det
    if(q<-.00001||r<-.00001||q+r>1.00001)continue
    const l=i+j*(n+1)
    depth[l]=Math.max(depth[l],p.getZ(a)*(1-q-r)+p.getZ(d)*q+p.getZ(e)*r)
   }
 }
 return {depth,span,c,s,n}
}
export function casting(parent,front,map,tide=false){
 const {depth,span,c,s,n}=impression(front.geometry,128)
 const root=new Group();parent.add(root);root.position.set(.3,.018,.04)
 const scale=.41/span,top=(s.z+.005)*scale,dx=.41/n
 const support=new Group();root.add(support)
 const coords=[],tri=[],surface=[],uv=[]
 let start=0,score=-Infinity
 for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){
  const k=j*(n+1)+i,x=(i-n/2)*dx,z=(j-n/2)*dx
  const d=depth[k]*scale
  coords.push(x,top-d,z);surface.push(x,0,z);uv.push(i/n,j/n)
  if(d>.0005&&d+x*.14-z*.12>score){score=d+x*.14-z*.12;start=k}
  if(j===n||i===n)continue
  const a=k+n+1
  tri.push(k,a,k+1,k+1,a,a+1)

 }
 const px=coords[3*start],pz=coords[3*start+2]
 // Travel along the cavity. The liquid surface intersects the bed from below.
 const distance=new Float32Array(depth.length).fill(-1)
 const queue=[start];distance[start]=0
 for(let i=0;i<queue.length;i++){
  const k=queue[i]
  for(const j of [k-1,k+1,k-n-1,k+n+1,k-n,k+n,k-n-2,k+n+2]){
   if(distance[j]!==-1||depth[j]<=0)continue
   distance[j]=distance[k]+1;queue.push(j)
  }
 }
 const longest=distance[queue.at(-1)]||1
 for(let i=0;i<distance.length;i++){
  distance[i]=distance[i]<0?1:distance[i]/longest
 }
 function grid(pos,indices){
  const g=new Geometry()
  g.setAttribute('position',new Attribute(new Float32Array(pos),3))
  g.setAttribute('uv',new Attribute(new Float32Array(uv),2))
  g.setIndex(new Attribute(new Uint16Array(indices),1));g.computeVertexNormals();return g
 }
 const bed=grid(coords,tri)
 const silicone=rubber.clone()
 silicone.vertexColors=true
 const tint=[]
 for(let k=0;k<depth.length;k++){
  const gain=1-.56*Math.min(1,depth[k]*scale/.03)
  tint.push(gain,gain,gain)
 }
 bed.setAttribute('color',new Attribute(new Float32Array(tint),3))
 part(support,bed,silicone)
 bar(support,rubber,0,.003,0,.41,.006,.41)
 for(const dir of [-1,1]){
  bar(support,steel,.21*dir,top/2,0,.012,top,.432)
  bar(support,steel,0,top/2,.21*dir,.41,top,.012)
  bar(support,orange,dir*.212,top/2,.12,.02,top+.004,.047)
 }
 const pool=grid(surface,tri)
 pool.setAttribute('arrival',new Attribute(distance,1))
 const wet=new Standard({color:tide?0xf7e2bd:0xbab4a9,roughness:.28})
 const liquid=wet.clone(),level={value:0}
 liquid.onBeforeCompile=shader=>{
  shader.uniforms.level=level
  shader.vertexShader='attribute float arrival; uniform float level;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    float fall=1.-smoothstep(-.05,.14,level*1.19-arrival);
    transformed.y-=fall*.12;
  `)
 }
 const fillMesh=part(support,pool,liquid)
 const castTint=[]
 for(let k=0;k<depth.length;k++){
  const edge=[k-2,k+2,k-2*(n+1),k+2*(n+1)].some(j=>!depth[j])
  const v=edge?.72:1
  castTint.push(v,v,v)
 }
 pool.setAttribute('color',new Attribute(new Float32Array(castTint),3))
 liquid.vertexColors=true
 const stock=new Standard({color:front.material.color,map,flatShading:true,roughness:.93})
 const geo=front.geometry.clone(),v=geo.attributes.position,tc=[]
 for(let i=0;i<v.count;i++)tc.push((v.getX(i)-c.x)/span+.5,(v.getY(i)-c.y)/span+.5)
 geo.setAttribute('uv',new Attribute(new Float32Array(tc),2))
 const relief=new Group();root.add(relief)
 const slab=part(relief,geo,stock,-c.x*scale,-c.y*scale,0);slab.scale.setScalar(scale)
 const pour=new Group();root.add(pour)
 const pot=new Group();pour.add(pot);pot.rotation.y=px>0?Math.PI:0
 const profile=[[0,-.119],[.043,-.119],[.048,-.114],[.05,-.098],[.063,-.064],[.064,-.048],[.062,-.033],[.053,-.014],[.055,-.006],[.059,0],[.054,0],[.049,-.013],[.056,-.05],[.044,-.095],[0,-.11]]
 const shell=new Lathe(profile.map(([x,y])=>new Vec2(x,y)),40)
 const glaze=new Standard({color:tide?0x19485b:0x535453,roughness:.22,metalness:.12})
 const trim=new Standard({color:tide?0xe4b268:0xd8d4c8,roughness:.32,metalness:.4})
 part(pot,shell,glaze,.059,0,0)
 const lip=new Torus(.058,.0023,8,40)
 for(const y of [0,-.032,-.039,-.105]){
  const rim=part(pot,lip,trim,.059,y,0)
  rim.rotation.x=Math.PI/2;rim.scale.setScalar(y===0?1:y<-.08?.86:1.08)
 }
 const handle=new Torus(.037,.006,8,26)
 part(pot,handle,glaze,.119,-.056,0).scale.x=.79
 const contents=rod(pot,wet,.059,-.009,0,.051,.004)
 const stream=rod(pour,wet,0,0,0,.008,.18)
 const meniscus=rod(pour,wet,0,0,0,.013,.003)
 function play(action,t){
  root.visible=true
  const release=action==='release'?smooth(t/.48):0
  const turn=action==='release'?smooth((t-.34)/.53):0
  relief.visible=action==='release'||action==='mould'
  relief.position.y=top+.001+(action==='mould'?.17*smooth(t):.165*release-.076*smooth((t-.8)/.2))
  relief.rotation.x=Math.PI/2-Math.PI*turn
  slab.material=action==='mould'?front.material:stock
  pour.visible=action==='pour'&&t<.98
  const flow=smooth((t-.08)/.76)
  fillMesh.visible=action==='cure'||action==='pour'
  level.value=action==='pour'?flow:1
  fillMesh.position.y=top-.00035-.009*(1-level.value)
  fillMesh.visible=fillMesh.visible&&level.value>0
  const tip=smooth(t/.12)*(1-smooth((t-.8)/.16))
  const height=.081+.037*(1-tip)
  pour.position.set(px,top+height,pz);pot.rotation.z=.14+tip*(.8+.39*flow)
  const length=height+.01*(1-flow)
  contents.rotation.z=-pot.rotation.z
  contents.position.y=-.012-flow*.066
  contents.scale.x=.05*Math.cos(pot.rotation.z)
  stream.position.y=-length/2;stream.scale.set(.0055*tip,length,.0055*tip)
  meniscus.position.y=-length+.001
  meniscus.visible=t>.1&&t<.89
  meniscus.scale.set(.009*tip,.002,.009*tip)
  stream.visible=t>.08&&t<.91
 }
 return {root,play,dispose(){parent.remove(root);for(const obj of [geo,bed,silicone,pool,shell,lip,handle,trim,glaze,wet,liquid,stock])obj.dispose()}}
}
// Closed preview mesh for the contour driver. Use the kit's 3MF for production.
export function tooling(g,kind){
 const direct=kind==='cavity',wall=kind==='wall'
 const {depth,span,s,n}=impression(g,direct?48:24)
 const pos=[],idx=[],h=kind==='base'?.003:s.z+.005
 for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){
  const x=(i/n-.5)*span,y=(j/n-.5)*span
  pos.push(x,y,0,x,y,direct?h-Math.min(s.z,depth[i+j*(n+1)]):h)
 }
 const inside=(i,j)=>i>=0&&j>=0&&i<n&&j<n&&(!wall||Math.min(i,j,n-1-i,n-1-j)<1)
 function edge(u,v){idx.push(u,v,u+1,v,v+1,u+1)}
 for(let j=0;j<n;j++)for(let i=0;i<n;i++)if(inside(i,j)){
  const a=(i+j*(n+1))*2,b=a+2,d=a+2*(n+1),e=d+2
  idx.push(a,d,b,b,d,e,a+1,b+1,d+1,b+1,e+1,d+1)
  if(!inside(i,j-1))edge(a,b)
  if(!inside(i+1,j))edge(b,e)
  if(!inside(i,j+1))edge(e,d)
  if(!inside(i-1,j))edge(d,a)
 }
 const out=new Geometry()
 out.setAttribute('position',new Attribute(new Float32Array(pos),3))
 out.setIndex(idx);out.computeVertexNormals();out.computeBoundingBox()
 return out
}
export function directMold(key){
 return /^brutalist-B0[12356]$/.test(key)
}
export function chapters(base,cast,direct=false){
 const row=(id,label,copy,seconds,view)=>({id,label,copy,seconds,view})
 const printing=base.map(([label,copy,seconds],id)=>row(id,label,copy,seconds,id<3?'printer':'bench'))
 if(!cast)return printing
 const tool=(kind,label,copy)=>({...row(1,label,copy,7,'printer'),tool:kind})
 return [
 ...direct?[tool('cavity','Print the mold · TPU 95A','Print the flexible mold open side up for lightweight cement. Check the cavity and test a small pour.')]:[
 tool('base','Print the mold box · Base','Start with the flat PLA base. Use silicone to release the lightweight cement relief from its undercuts.'),
 tool('wall','Print the mold box · Wall','Print the matching PLA wall. Check its fit on the base and seal the joint before pouring silicone.'),
 row(1,'Print the master','Print the shallow master relief up. Clean it and secure it inside the box.',9,'printer'),
 row('mould','Make the silicone mold','Test compatibility and release. Pour silicone over the master, cure as directed, then invert and lift the master out.',4,'bench')],
 row('pour','Cast in lightweight cement','Use a fine mix rated for thin sections. Test a cured sample first. For darker gray, add compatible charcoal pigment at the maker’s dose. Follow the safety sheet for dust, gloves and eye protection. Support the mold and fill slowly.',5,'bench'),
 row('cure','Level and cure','Tap gently to release air. Strike off flush. Follow the mix maker’s curing and demolding schedule.',1.4,'bench'),
 row('release','Release and test','Peel the flexible mold away, supporting the ribs. Cure fully. Check for cracks, weight, fit and adhesive compatibility.',4,'bench'),
 {...printing[2],label:'Print the flat back',copy:'Use Back-Flat.3mf from the casting kit. Keep the glue rim clean and check the fit against the cured front.'},
 ...printing.slice(3)]
}
