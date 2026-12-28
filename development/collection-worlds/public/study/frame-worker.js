function tapeBoundary(geo){
 const bins=384,tau=Math.PI*2,radii=new Float32Array(bins).fill(Infinity)
 const p=geo.attributes.position,idx=geo.index?.array
 const phase=new Float32Array(p.count)
 for(let i=0;i<p.count;i++)phase[i]=Math.atan2(p.getY(i),p.getX(i))*bins/tau
 const cos=Array.from(radii,(_,i)=>Math.cos(i*tau/bins)),sin=Array.from(radii,(_,i)=>Math.sin(i*tau/bins))
 const count=idx?idx.length:p.count
 for(let k=0;k<count;k++){
  const h=k%3===2?k-2:k+1
  const i=idx?idx[k]:k,j=idx?idx[h]:h
  const x=p.getX(i),y=p.getY(i),dx=p.getX(j)-x,dy=p.getY(j)-y
  const a=phase[i],b=a+((phase[j]-a+bins*1.5)%bins-bins*.5)
  const end=Math.floor(Math.max(a,b))
  for(let m=Math.ceil(Math.min(a,b));m<=end;m++){
   const q=(m+bins)%bins,den=cos[q]*dy-sin[q]*dx
   if(Math.abs(den)<1e-10)continue
   const r=(x*dy-y*dx)/den
   if(r>.009&&r<radii[q])radii[q]=r
  }
 }
 return radii
}
// Compute area-weighted normals and the gilding mask away from the flight.
// Keep the original buffers in the caller until a complete set comes back.
self.onmessage=({data})=>{
 const send=[]
 for(const rows of Object.values(data))for(const row of rows){
  const pos=new Float32Array(new Int16Array(row[1])),idx=new Uint16Array(row[2])
  const normal=new Float32Array(pos.length)
  for(let i=0;i<pos.length;i++)pos[i]/=320000
  for(let i=0;i<idx.length;i+=3){
   const a=3*idx[i],b=3*idx[i+1],c=3*idx[i+2]
   const x=pos[c]-pos[b],y=pos[c+1]-pos[b+1],z=pos[c+2]-pos[b+2]
   const u=pos[a]-pos[b],v=pos[a+1]-pos[b+1],w=pos[a+2]-pos[b+2]
   for(let j=i;j<i+3;j++){
    const k=3*idx[j]
    normal[k]+=y*w-z*v;normal[k+1]+=z*u-x*w;normal[k+2]+=x*v-y*u
   }
  }
  for(let i=0;i<normal.length;i+=3){
   const n=Math.hypot(normal[i],normal[i+1],normal[i+2])||1
   normal[i]/=n;normal[i+1]/=n;normal[i+2]/=n
  }
  const edge=row[0]===0?tapeBoundary({attributes:{position:{count:pos.length/3,getX:i=>pos[3*i],getY:i=>pos[3*i+1]}},index:{array:idx}}):null
  row.push({pos,normal,edge})
  send.push(row[1],row[2],pos.buffer,normal.buffer)
 }
 self.postMessage(data,send)
}
