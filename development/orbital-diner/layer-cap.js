import * as T from 'three'

// Intersect the indexed mesh at the middle of the last completed layer.
// Connected edges share an index pair. Keep even tiny holes omitted from
// the low-bandwidth motion paths.
export function layerCap(g,z){
 const p=g.attributes.position,tri=g.index.array,edges=new Map()
 const height=i=>p.getZ(i)
 function edge(a,b){
  if(a>b)[a,b]=[b,a]
  const id=a*p.count+b
  if(!edges.has(id)){
   const t=(z-height(a))/(height(b)-height(a))
   const v=i=>new T.Vector2(p.getX(i),p.getY(i))
   edges.set(id,{point:v(a).lerp(v(b),t),links:[]})
  }
  return edges.get(id)
 }
 for(let i=0;i<tri.length;i+=3){
  const a=tri[i],b=tri[i+1],c=tri[i+2]
  const x=height(a)<z,y=height(b)<z,w=height(c)<z
  if(x===y&&x===w)continue
  const u=x!==y?edge(a,b):edge(a,c)
  const v=y!==w?edge(b,c):edge(a,c)
  u.links.push(v);v.links.push(u)
 }
 const rings=[]
 for(const start of edges.values()){
  if(start.seen)continue
  const pts=[]
  let e=start
  while(e){
   e.seen=true;pts.push(e.point)
   e=e.links.find(n=>!n.seen)
  }
  if(pts.length>=3)rings.push({pts,area:Math.abs(T.ShapeUtils.area(pts)),holes:[],depth:0})
 }
 function contains(poly,p){
  let inside=false,a=poly.at(-1)
  for(const b of poly){
   if((a.y>p.y)!==(b.y>p.y)&&p.x<(b.x-a.x)*(p.y-a.y)/(b.y-a.y)+a.x)inside=!inside
   a=b
  }
  return inside
 }
 rings.sort((a,b)=>a.area-b.area)
 for(let i=rings.length-1;i>=0;i--){
  const ring=rings[i],parent=rings.slice(i+1).find(r=>contains(r.pts,ring.pts[0]))
  if(parent){
   ring.depth=parent.depth+1
   if(ring.depth%2)parent.holes.push(ring.pts)
  }
 }
 const vertices=[]
 for(const {pts,holes,depth} of rings){
  if(depth%2)continue
  const faces=T.ShapeUtils.triangulateShape(pts,holes),all=pts.concat(...holes)
  for(const face of faces)for(const i of face)vertices.push(all[i].x,all[i].y,0)
 }
 const result=new T.BufferGeometry()
 result.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 result.computeVertexNormals()
 return result
}
