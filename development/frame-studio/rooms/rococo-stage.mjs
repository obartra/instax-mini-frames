import * as T from 'three';

// The loose mat has the same rectangular bevel even under an oval or arched front.
// Centre the trace on that bevel, which is offset from the photographic image.
function fabricStage(cut,{step,clamp,clay,dark,steel,box,drum,group,carrier,dims,z,ax,ay,w,h,meta}){
 const x=ax+meta.photo[0]*5.5/7,y=ay+meta.photo[1]*5.5/7;
 const W=dims.x+22,H=dims.y+22,iw=w>h?60.4:47.4,ih=w>h?47.4:60.4;
 const cloth=group(),scrap=group(),trace=group();
 const board=box(W+6,H+6,3,0,0,-z-1.5,0x718590);
 const pad=group(0,0,z);
 box(W+6,H+6,3,0,0,-1.5,0x285958,pad);
 for(let i=5;i<W/2;i+=10)for(const s of [-1,1])box(.18,H,.02,i*s,0,.015,0x658f88,pad);
 for(let i=5;i<H/2;i+=10)for(const s of [-1,1])box(W,.18,.02,0,i*s,.015,0x658f88,pad);
 const sheet=(a,b,u,v,parent)=>box(a,b,.16,u,v,z+.12,0xfff9eb,parent,.03);
 function border(a,b,u,v,p){
  for(const s of [-1,1]){
   sheet(a,(b-v)/2,x,y+s*(b+v)/4,p);
   sheet((a-u)/2,v,x+s*(a+u)/4,y,p)
  }
 }
 border(iw+5,ih+5,iw,ih,cloth);
 const ow=iw+5,oh=ih+5;
 for(const s of [-1,1]){
  const a=(W-ow)/2-s*x,b=(H-oh)/2-s*y;
  sheet(W,b,0,s*(H-b)/2,scrap);
  sheet(a,oh,s*(W-a)/2,y,scrap);
 }
 const window=sheet(iw,ih,x,y,scrap);
 // Keep the bevel visible through the lawn while the maker traces the band.
 for(const mesh of scrap.children)Object.assign(mesh.material,{transparent:true,depthWrite:false});
 const magnets=[];
 for(const a of [-1,1])for(const b of [-1,1]){
  const g=group(a*(W/2-5.5),b*(H/2-5.5),z+.2);
  drum(4.5,4.5,1,0,0,.5,dark,g);drum(4,4.5,3,0,0,2.5,clay,g);
  magnets.push(g);
 }
 const blade=group();
 if(cut){
  const tip=new T.Shape();tip.moveTo(0,0);tip.lineTo(-1,9);tip.lineTo(3,9);tip.closePath();
  const knife=new T.Mesh(new T.ExtrudeGeometry(tip,{depth:.45,bevelEnabled:false}),new T.MeshStandardMaterial({color:steel,metalness:.55}));
  knife.rotation.x=Math.PI/2;blade.add(knife);
  box(5,3,23,3,0,19,clay,blade).rotation.y=.18;
 }
 for(const [a,b] of [[ow,oh],[iw,ih]])for(const s of [-1,1]){
  box(a,.28,.04,x,y+s*b/2,z+.23,dark,trace);
  box(.28,b,.04,x+s*a/2,y,z+.23,dark,trace);
 }
 step(t=>{
  const released=cut&&t>=.15,trimmed=cut&&t>=.9;
  board.visible=carrier.visible=!released;pad.visible=released;
  const lift=cut?0:12*(1-clamp(t*3));
  cloth.position.z=scrap.position.z=lift;
  for(const [i,g] of magnets.entries()){
   g.visible=!released;
   g.position.z=z+.2+lift+20*(cut?clamp(t/.15):1-clamp(t*6-2-i*.8))
  }
  scrap.visible=!trimmed;window.visible=!cut||t<.53;
  for(const mesh of scrap.children)mesh.material.opacity=released ? .87 : .46;
  trace.visible=cut?!trimmed:t>.87;
  blade.visible=cut&&t>=.17&&t<.9;
  if(!blade.visible)return;
  const outer=t>=.53,a=outer?ow:iw,b=outer?oh:ih;
  const u=clamp((t-(outer ? .56 : .17))/.34)*4,i=Math.min(3,Math.floor(u)),f=u-i;
  const px=[-1,1,1,-1,-1],py=[1,1,-1,-1,1];
  blade.position.set(x+a*.5*T.MathUtils.lerp(px[i],px[i+1],f),y+b*.5*T.MathUtils.lerp(py[i],py[i+1],f),z+.2);
  blade.rotation.z=-Math.PI*i/2;
  if(t>.51&&t<.56)blade.position.z+=8*Math.sin(Math.PI*(t-.51)/.05)
 })
}

// Slice the actual relief just above its ivory support. The nearest point on
// each spoke defines the paper shield. Raised vertices locate the brush tip.
const profiles=new Map(),N=128,tau=Math.PI*2;
function profile(meta,meshes){
 if(profiles.has(meta.key))return profiles.get(meta.key);
 const [cx,cy]=meta.photo,edge=Array(N).fill(Infinity),top=Array(N);
 const bin=(x,y)=>(Math.round(Math.atan2(y,x)*N/tau)+N)%N;
 for(const m of meshes){
  const p=m.geometry.attributes.position,idx=m.geometry.index?.array;
  const point=i=>new T.Vector3(p.getX(i)*1000-cx,p.getY(i)*1000-cy,p.getZ(i)*1000);
  for(let i=0;i<p.count;i++){
   const x=p.getX(i)*1000-cx,y=p.getY(i)*1000-cy,k=bin(x,y);
   if(!top[k]||top[k].z<p.getZ(i)*1000)top[k]=point(i)
  }
  const slice=.00045;
  for(let i=0;i<(idx?.length??p.count);i+=3){
   const a=idx?idx[i]:i,b=idx?idx[i+1]:i+1,c=idx?idx[i+2]:i+2;
   const u=p.getZ(a)<slice,v=p.getZ(b)<slice,w=p.getZ(c)<slice;
   if(u===v&&v===w)continue;
   const crossing=(j,k)=>point(j).lerp(point(k),(slice-p.getZ(j))/(p.getZ(k)-p.getZ(j)));
   const A=u!==v?crossing(a,b):crossing(a,c),B=v!==w?crossing(b,c):crossing(a,c);
   const n=Math.ceil(A.distanceTo(B)*3)+1;
   for(let j=0;j<=n;j++){
    const x=T.MathUtils.lerp(A.x,B.x,j/n),y=T.MathUtils.lerp(A.y,B.y,j/n),k=bin(x,y);
    edge[k]=Math.min(edge[k],Math.hypot(x,y))
   }
  }
 }
 for(let i=0;i<N;i++){
  if(!Number.isFinite(edge[i]))edge[i]=Number.isFinite(edge[(i+N-1)%N])?edge[(i+N-1)%N]:24;
  top[i]??=top[(i+N-1)%N]||new T.Vector3(edge[i]+5,0,4)
 }
 // Average neighbouring crests to avoid snapping between individual flowers.
 const path=new T.CatmullRomCurve3(Array.from({length:N/4},(_,i)=>{
  const v=new T.Vector3();
  for(let j=-2;j<=2;j++)v.addScaledVector(top[(4*i+j+N)%N],.2);
  return v
 }),true);
 const result={edge,top,path};profiles.set(meta.key,result);return result
}

export function rococoStage(mode,helpers){
 if(mode==='linen'||mode==='cut')return fabricStage(mode==='cut',helpers);
 const {meta,parts,step,clamp,group,material,add,box,drum,center,cream,blue,gold,steel,clay}=helpers;
 const relief=[];
 for(const part of parts)part.traverse(m=>{
  if(m.isMesh&&/gold/i.test(m.material.name))relief.push(m)
 });
 if(!relief.length)return;
 const {edge,top,path}=profile(meta,relief),x=meta.photo[0]-center.x,y=meta.photo[1]-center.y;
 const mask=group(x,y,.46-center.z);
 function patch(start,end,tape){
  const pos=[],indices=[];
  for(let i=start;i<=end;i++){
   const r=edge[i%N],a=tau*i/N;
   for(const d of tape?[r-3,r+.25]:[0,r-1.5])pos.push(d*Math.cos(a),d*Math.sin(a),tape ? .08 : 0);
   const j=2*(i-start);if(i>start)indices.push(j-2,j-1,j+1,j-2,j+1,j)
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(indices);g.computeVertexNormals();
  const mat=material(tape?blue:cream);mat.side=T.DoubleSide;
  return add(g,mat,0,0,0,mask)
 }
 const paper=patch(0,N,false);
 const strips=Array.from({length:4},(_,i)=>patch(i*N/4,(i+1)*N/4,true));
 const raw=new T.Color(0xf0e3cb),sized=new T.Color(0xeac382),finish=new T.Color(gold);
 const leaf=mode==='leaf',seal=mode==='seal',tool=group();
 let foil;
 if(leaf){
  foil=box(17,17,.09,0,0,0,gold,tool);foil.material.metalness=.7;
  box(19,19,.15,0,0,.13,cream,tool);
 }else if(mode!=='mask'){
  box(7,3,8,0,0,4,cream,tool);
  box(8,4,6,0,0,11,steel,tool);
  drum(1.8,3,29,0,0,28,clay,tool)
 }
 step(t=>{
  paper.position.z=mode==='mask'?21*(1-clamp(t*5)):0;
  strips.forEach((o,i)=>{
   o.visible=mode!=='mask'||t*5>=i+1;
   o.position.z=mode==='mask'?16*(1-clamp(t*5-1-i)):0
  });
  mask.visible=!seal||t<.98;
  mask.position.z=.46-center.z+(seal?24*clamp((t-.82)/.16):0);
  const coated=seal?1:leaf?clamp((t-.38)/.32):0;
  for(const m of relief){
   m.material.color.copy(raw).lerp(sized,mode==='mask'?0:leaf||seal?1:t).lerp(finish,coated);
   m.material.metalness=.68*coated;m.material.roughness=.6-.28*coated;
  }
  if(mode==='mask')return;
  const u=clamp(t/(seal ? .79 : .98));
  if(leaf)tool.position.copy(top[46]);else path.getPoint(u,tool.position);
  tool.position.x+=x;tool.position.y+=y;tool.position.z-=center.z;
  if(leaf){
   tool.position.z+=.08+30*(1-clamp(t/.38)+clamp((t-.55)/.4));
   tool.rotation.z=-.26;foil.visible=t<.55;tool.visible=t<.95
  }else{
   tool.rotation.order='ZXY';tool.rotation.z=tau*u;tool.rotation.y=-.48;
   tool.visible=u<1;tool.position.z+=10*clamp((u-.96)*25)
  }
 })
}
