import {BufferAttribute} from 'three';

// Keep smooth relief normals off broad print planes. The decoded geometry
// is in metres. Allow 20 microns of height drift and at most 2 degrees of
// slope. A wall and its adjoining flat must not share shading normals.
export function shadePlanes(g){
 const {position,normal}=g.attributes;
 const index=g.index;
 if(!index||!normal||Object.keys(g.attributes).length!==2)return;
 const v=position.array,ids=index.array,extra=[],copies=new Map();
 const count=position.count;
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
  const axis=nz*nz>=.99878*sq?2:nx*nx>=.99878*sq?0:ny*ny>=.99878*sq?1:-1;
  if(axis<0)continue;
  const p=v[a+axis],q=v[b+axis],r=v[c+axis];
  if(Math.max(p,q,r)-Math.min(p,q,r)>.00002)continue;
  const sign=Math.sign(axis===2?nz:axis===1?ny:nx);
  for(let j=i;j<i+3;j++)corner(j,axis,sign)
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
