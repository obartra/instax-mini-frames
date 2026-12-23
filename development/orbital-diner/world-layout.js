// Rear lens coordinates in units of viewport height, origin at upper left.
// Count the title and switch separately so the sky between them stays usable.
export function packWorlds(a,zoom,tilt,controls){
 const gap=.011*Math.min(a,1),rad=Math.PI/180
 const horizon=.5+Math.tan(tilt*rad)/(2*zoom)
 const hatch=[a/2-.222/zoom,.5+Math.tan((tilt-16)*rad)/(2*zoom),a/2+.096/zoom,1]
 const obstacles=[...controls,hatch]
 function room(x,y){
  let space=Math.min(x,a-x,y,horizon-y)
  for(const [l,t,r,b] of obstacles){
   const dx=Math.max(l-x,0,x-r),dy=Math.max(t-y,0,y-b)
   space=Math.min(space,Math.sqrt(dx*dx+dy*dy))
  }
  return space-gap
 }
 const distance=(x,y,o)=>Math.sqrt((x-o.x)**2+(y-o.y)**2)-o.r-gap
 const points=[],nx=Math.round(42*Math.max(1,Math.min(2,a))),ny=32
 for(let j=1;j<ny;j++)for(let i=1;i<nx;i++){
  const x=a*i/nx,y=horizon*j/ny,r=room(x,y)
  if(r>0)points.push({x,y,r})
 }
 // Try several starting edges and size mixes. Score actual area, keeping
 // the smallest globe large enough to read as a destination.
 let best=[],score=-1
 const ideal=Math.sqrt(a*horizon/(6*Math.PI))
 const space=new Float32Array(points.length)
 for(let trial=0;trial<48;trial++){
  const placed=[],dir=trial%4
  const size=ideal*(.59+.033*Math.floor(trial/4))
  for(let i=0;i<points.length;i++)space[i]=points[i].r
  for(let n=0;n<6;n++){
   const target=size*[1.11,.96,1.04,.89,1,.83][n]
   let pick=-1,value=-Infinity
   for(let i=0;i<points.length;i++){
    const p=points[i],r=space[i]
    if(r<.52*size)continue
    const bias=(dir&1?p.x/a:1-p.x/a)+(dir&2?p.y:1-p.y)
    const v=Math.min(target,r)+size*.12*bias
    if(v>value){value=v;pick=i}
   }
   if(pick<0)break
   const {x,y}=points[pick],o={x,y,r:Math.min(target,space[pick])}
   placed.push(o)
   for(let i=0;i<points.length;i++)space[i]=Math.min(space[i],distance(points[i].x,points[i].y,o))
  }
  if(placed.length<6)continue
  // Refine off the sampling grid, then let each sphere grow into free space.
  for(let step=size*.16;step>size*.002;step*=.55)for(const o of placed){
   let winner=o.r,X=o.x,Y=o.y
   for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
    const x=o.x+i*step,y=o.y+j*step
    let r=Math.min(room(x,y),size*1.21)
    for(const p of placed)if(p!==o)r=Math.min(r,distance(x,y,p))
    if(r>winner){X=x;Y=y;winner=r}
   }
   o.x=X;o.y=Y;o.r=winner
  }
  const radii=placed.map(o=>o.r),lo=Math.min(...radii),hi=Math.max(...radii)
  const area=radii.reduce((sum,r)=>sum+r*r,0)
  const merit=area*Math.min(1,lo/(.68*hi))
  if(merit>score){score=merit;best=placed}
 }
 return best.sort((p,q)=>p.x-q.x)
}
