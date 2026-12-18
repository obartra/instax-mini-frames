// Depth-averaged viscous flow on the actual kit. Bake once during the site
// build, independent of the viewer's graphics hardware and playback speed.
import {readFileSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
const dir=process.argv[2],w=84,h=66,count=w*h,dx=112/w;
const frames=120,duration=32,substeps=128,dt=duration/(frames*substeps);
const gravity=9810,viscosity=520; // mm/s² and mm²/s, illustrative silicone
const clamp=x=>Math.max(0,Math.min(1,x));

// Orthographic top envelope. Sample each cell center.
function raster([v,f]){
 const bed=new Float64Array(count).fill(-4);
 for(let i=0;i<f.length;i+=3){
  const a=3*f[i],b=3*f[i+1],c=3*f[i+2];
  const x=v[a],y=v[a+1],u=v[b]-x,r=v[b+1]-y,s=v[c]-x,t=v[c+1]-y;
  const det=u*t-r*s;
  if(Math.abs(det)<1e-9)continue;
  const col=x=>Math.floor((x+56)/dx),row=y=>Math.floor((44-y)/dx);
  const left=Math.max(0,col(x+Math.min(0,u,s))),right=Math.min(w-1,col(x+Math.max(0,u,s)));
  const top=Math.max(0,row(y+Math.max(0,r,t))),bottom=Math.min(h-1,row(y+Math.min(0,r,t)));
  for(let j=top;j<=bottom;j++)for(let k=left;k<=right;k++){
   const px=(k+.5)*dx-56-x,py=44-(j+.5)*dx-y;
   const l=(px*t-py*s)/det,m=(py*u-px*r)/det;
   if(l>=-1e-7&&m>=-1e-7&&l+m<=1.0000001){
    bed[j*w+k]=Math.max(bed[j*w+k],v[a+2]-4+l*(v[b+2]-v[a+2])+m*(v[c+2]-v[a+2]))
   }
  }
 }
 return bed
}
function bake(id,height,volume){
 const bed=raster(JSON.parse(readFileSync(join(dir,id+'.json'))));
 const capacity=bed.reduce((sum,z)=>sum+height-z,0)*dx**2;
 if(Math.abs(capacity-volume)>.005*volume)throw Error('Check tray dimensions: '+capacity);
 const depth=new Float64Array(count),delta=new Float64Array(count);
 const vx=new Float64Array(count),vy=new Float64Array(count);
 const pixels=Buffer.alloc(count*(frames+1));
 const source=[];
 let weight=0;
 for(let k=0;k<count;k++){
  const x=(k%w+.5)*dx-56,y=44-(Math.floor(k/w)+.5)*dx;
  const a=Math.exp(-((x-45)**2+(y-23)**2)/14);
  if(a>.0001){source.push([k,a]);weight+=a}
 }
 // Local-inertia shallow water equations with implicit laminar bottom drag.
 // Each face transfers equal and opposite volumes. Dry ridges stay sealed
 // until the upstream free surface reaches the crest.
 function face(i,j,velocity){
  const a=bed[i]+depth[i],b=bed[j]+depth[j];
  const d=Math.max(a,b)-Math.max(bed[i],bed[j]);
  if(d<.001){velocity[i]=0;return}
  const speed=(velocity[i]+dt*gravity*(a-b)/dx)/(1+dt*3*viscosity/(d*d));
  const flux=Math.max(-.245*depth[j],Math.min(.245*depth[i],speed*d*dt/dx));
  velocity[i]=flux*dx/(dt*d);delta[i]-=flux;delta[j]+=flux
 }
 let previous=0,peak=0;
 for(let frame=1;frame<=frames;frame++){
  for(let step=1;step<=substeps;step++){
   const u=clamp((frame-1+step/substeps)/frames*1.16),fraction=u*u*(3-2*u);
   const added=(fraction-previous)*capacity/(weight*dx**2);
   previous=fraction;
   for(const [k,a] of source)depth[k]+=a*added;
   delta.fill(0);
   for(let k=0;k<count;k++){
    if(k%w!==w-1)face(k,k+1,vx);
    if(k<count-w)face(k,k+w,vy)
   }
   for(let k=0;k<count;k++)depth[k]+=delta[k]
  }
  const actual=depth.reduce((a,d)=>a+d,0)*dx**2;
  if(!Number.isFinite(actual)||Math.abs(actual-capacity*previous)>.001)throw Error('Volume drift');
  for(let i=0;i<count;i++){
   const level=bed[i]+depth[i];
   if(depth[i]<-1e-8)throw Error('Negative depth');
   peak=Math.max(peak,level-height);
   pixels[frame*count+i]=depth[i]<.025?0:1+Math.round(254*clamp(level/height))
  }
 }
 console.log('Tray',id,'capacity (mL)',capacity/1000,'maximum head above rim (mm)',peak);
 writeFileSync(join(dir,'flow'+id+'.json'),JSON.stringify({w,h,frames,duration,depth:pixels.toString('base64')}))
}
bake(0,14,133658);
bake(1,8,79230);
