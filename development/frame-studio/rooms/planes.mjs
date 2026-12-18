import {BufferAttribute} from 'three';

// Keep smooth relief normals off broad print planes. The decoded geometry
// is in metres. Allow 20 microns of height drift and at most 2 degrees of
// slope. A wall and its adjoining flat must not share shading normals.
export function shadePlanes(g,key=''){
 const {position,normal}=g.attributes;
 const index=g.index;
 if(!index||!normal||Object.keys(g.attributes).length!==2)return;
 if(/^(greco-roman|brutalist|mediterranean|kumiko)/.test(key))shadeWalls(g);
 // These two extruded roofs are curved across the span. Treating them as
 // a set of flat walls leaves visible wedges around the cap of the arch.
 if(key.startsWith('greco-roman-G01'))shadeArch(g,.12,11,55.14,49);
 if(key.startsWith('greco-roman-G02'))shadeArch(g,0,25.63,35.41,24);
 shadePlanesBasic(g);
}
function shadePlanesBasic(g){
 const {position,normal}=g.attributes,index=g.index;
 const v=position.array,ids=index.array,extra=[],copies=new Map();
 const count=position.count;
 const supported=new Uint8Array(count),fringe=[];
 function corner(i,axis,sign){
  const id=ids[i],code=axis*2+(sign>0?1:0);
  // Keep vertices that already face the plane, including quantized normals.
  if(sign*normal.array[3*id+axis]>.99999)return;
  const key=id*6+code;
  let next=copies.get(key);
  if(next===undefined){
   next=count+extra.length;
   copies.set(key,next);extra.push(key)
  }
  out[i]=next
 }
 // A split may push a 16-bit mesh past its addressable range.
 const widen=ids instanceof Uint8Array||(ids instanceof Uint16Array&&count*7>65535);
 const out=widen?new Uint32Array(ids):ids;
 for(let i=0;i<ids.length;i+=3){
  const a=3*ids[i],b=3*ids[i+1],c=3*ids[i+2];
  const u=v[b]-v[a],w=v[b+1]-v[a+1],h=v[b+2]-v[a+2];
  const x=v[c]-v[a],y=v[c+1]-v[a+1],z=v[c+2]-v[a+2];
  const nx=w*z-h*y,ny=h*x-u*z,nz=u*y-w*x;
  const sq=nx*nx+ny*ny+nz*nz;
  if(sq<1e-21)continue;
  const axis=nz*nz>=.9*sq?2:nx*nx>=.9*sq?0:ny*ny>=.9*sq?1:-1;
  if(axis<0)continue;
  const p=v[a+axis],q=v[b+axis],r=v[c+axis];
  const span=Math.max(p,q,r)-Math.min(p,q,r);
  if(span>.00012)continue;
  const sign=Math.sign(axis===2?nz:axis===1?ny:nx);
  const component=axis===2?nz:axis===1?ny:nx;
  const code=2*axis+Number(sign>0);
  // Decimation can shift the ends of long planes a few hundredths of a
  // millimetre. Use projected area and slope to distinguish these from trim.
  const broad=Math.abs(component)>8e-6&&component*component>.99969*sq;
  if(!broad&&(span>.00002||component*component<.99878*sq)){
   fringe.push(i*8+code);continue
  }
  for(let j=i;j<i+3;j++){
   supported[ids[j]]|=1<<code;
   corner(j,axis,sign)
  }
 }
 // Small bevel-adjacent slivers survive reduction. Extend a confirmed
 // plane by one shared edge only. Never propagate through a curved profile.
 for(const packed of fringe){
  const code=packed%8,i=(packed-code)/8,mask=1<<code;
  let matches=0;
  for(let j=i;j<i+3;j++)if(supported[ids[j]]&mask)matches++;
  if(matches>=2)for(let j=i;j<i+3;j++)corner(j,code>>1,code%2?1:-1)
 }
 if(!extra.length)return;
 const pos=new Float32Array(3*(count+extra.length)),norm=new Float32Array(pos.length);
 pos.set(v);norm.set(normal.array);
 extra.forEach((key,i)=>{
  const a=3*Math.floor(key/6),b=3*(count+i);
  pos[b]=v[a];pos[b+1]=v[a+1];pos[b+2]=v[a+2];
  norm[b+Math.floor(key%6/2)]=key%2?1:-1
 });
 g.setAttribute('position',new BufferAttribute(pos,3));
 g.setAttribute('normal',new BufferAttribute(norm,3));
 if(out!==ids){
  g.setIndex(new BufferAttribute(count+extra.length<=65535?new Uint16Array(out):out,1))
 }
}
// A pediment or diagonal slab can be flat without being axis aligned.
// Find dominant vertical wall directions by projected area, then split
// only faces on those planes. Reject isolated facets on rounded trim.
function shadeWalls(g){
 const pos=g.attributes.position.array,ids=g.index.array;
 const bins=new Float64Array(360),samples=[];
 for(let i=0;i<ids.length;i+=3){
  const a=3*ids[i],b=3*ids[i+1],c=3*ids[i+2];
  const u=pos[b]-pos[a],v=pos[b+1]-pos[a+1],w=pos[b+2]-pos[a+2];
  const x=pos[c]-pos[a],y=pos[c+1]-pos[a+1],z=pos[c+2]-pos[a+2];
  const nx=v*z-w*y,ny=w*x-u*z,nz=u*y-v*x;
  const sq=nx*nx+ny*ny;
  if(sq<1e-17||nz*nz>.06*sq)continue;
  const angle=Math.atan2(ny,nx)*180/Math.PI;
  const bin=(Math.round(angle)+360)%360;
  if(nz*nz<.0004*sq)bins[bin]+=Math.sqrt(sq);
  samples.push(i,bin)
 }
 const dirs=[];
 for(let b=0;b<360;b++){
  if(bins[b]<.00006||bins[b]<bins[(b+359)%360]||bins[b]<=bins[(b+1)%360])continue;
  const t=b*Math.PI/180;
  dirs.push({x:Math.cos(t),y:Math.sin(t),b,areas:new Map(),clones:new Map()})
 }
 if(!dirs.length)return;
 const faces=[],points=[],normals=[];
 for(let k=0;k<samples.length;k+=2){
  const i=samples[k],angle=samples[k+1];
  let wall,dist=13;
  for(const d of dirs){
   const delta=Math.abs(d.b-angle),diff=Math.min(delta,360-delta);
   if(diff<dist){wall=d;dist=diff}
  }
  if(!wall)continue;
  const {x,y,areas}=wall;
  const a=3*ids[i],b=3*ids[i+1],c=3*ids[i+2];
  const p=pos[a]*x+pos[a+1]*y,q=pos[b]*x+pos[b+1]*y,r=pos[c]*x+pos[c+1]*y;
  if(Math.max(p,q,r)-Math.min(p,q,r)>.00019)continue;
  const band=Math.round((p+q+r)/.0015);
  if(dist<=1){
   const s=(pos[b]-pos[a])*y-(pos[b+1]-pos[a+1])*x;
   const t=(pos[c]-pos[a])*y-(pos[c+1]-pos[a+1])*x;
   const area=Math.abs(s*(pos[c+2]-pos[a+2])-t*(pos[b+2]-pos[a+2]));
   areas.set(band,(areas.get(band)||0)+area)
  }
  faces.push(i,wall,band)
 }
 const n=g.attributes.normal.array;
 let out=ids;
 for(let k=0;k<faces.length;k+=3){
  const i=faces[k],{x,y,areas,clones}=faces[k+1],band=faces[k+2];
  if(!(areas.get(band)>.00004))continue;
  for(let j=i;j<i+3;j++){
   const id=ids[j],a=3*id;
   if(n[a]*x+n[a+1]*y>.99999)continue;
   if(!clones.has(id)){
    clones.set(id,(pos.length+points.length)/3);
    points.push(pos[a],pos[a+1],pos[a+2]);normals.push(x,y,0)
   }
   const next=clones.get(id);
   if(next>=65535&&out.BYTES_PER_ELEMENT<4)out=new Uint32Array(ids);
   out[j]=next
  }
 }
 if(!points.length)return;
 for(const [key,base,add] of [['position',pos,points],['normal',n,normals]]){
  const a=new Float32Array(base.length+add.length);a.set(base);a.set(add,base.length);
  g.setAttribute(key,new BufferAttribute(a,3))
 }
 if(out!==ids)g.setIndex(new BufferAttribute(out,1))
}

// Fit the outside of the arch in installed millimetres. Both levels of
// detail share this profile. Split the edge so the relief, front and rear
// keep their own shading. The source positions and topology stay intact.
function shadeArch(g,cx,cy,radius,base){
 const {position,normal}=g.attributes,v=position.array,ids=g.index.array;
 const count=position.count,wall=new Uint8Array(count);
 for(let i=0;i<count;i++){
  const x=v[i*3]*1000-cx,y=v[i*3+1]*1000;
  if(y>=base&&Math.abs(Math.hypot(x,y-cy)-radius)<.28)wall[i]=1
 }
 const extra=[],copies=new Map();
 let out=ids;
 for(let i=0;i<ids.length;i+=3){
  if(!(wall[ids[i]]&&wall[ids[i+1]]&&wall[ids[i+2]]))continue;
  const a=3*ids[i],b=3*ids[i+1],c=3*ids[i+2];
  const u=v[b]-v[a],w=v[b+1]-v[a+1],h=v[b+2]-v[a+2];
  const x=v[c]-v[a],y=v[c+1]-v[a+1],z=v[c+2]-v[a+2];
  const nx=w*z-h*y,ny=h*x-u*z,nz=u*y-w*x;
  if(nx*(v[a]*1000-cx)+ny*(v[a+1]*1000-cy)<.65*radius*Math.hypot(nx,ny,nz))continue;
  for(let j=i;j<i+3;j++){
   const id=ids[j];
   if(!copies.has(id)){
    copies.set(id,count+extra.length);extra.push(id)
   }
   const next=copies.get(id);
   if(next>=65535&&out.BYTES_PER_ELEMENT<4)out=new Uint32Array(ids);
   out[j]=next
  }
 }
 if(!extra.length)return;
 const pos=new Float32Array(3*(count+extra.length)),norm=new Float32Array(pos.length);
 pos.set(v);norm.set(normal.array);
 extra.forEach((id,i)=>{
  const a=3*id,b=3*(count+i);
  pos[b]=v[a];pos[b+1]=v[a+1];pos[b+2]=v[a+2];
  const x=v[a]*1000-cx,y=v[a+1]*1000-cy,len=Math.hypot(x,y);
  norm[b]=x/len;norm[b+1]=y/len
 });
 g.setAttribute('position',new BufferAttribute(pos,3));
 g.setAttribute('normal',new BufferAttribute(norm,3));
 if(out!==ids)g.setIndex(new BufferAttribute(out,1))
}
