// Offline materials for the torii. The visitor still samples one foreground.
function poolDepth(ctx,night){
 const size=1536
 const clamp=t=>Math.max(0,Math.min(1,t))
 const smooth=t=>clamp(t)**2*(3-2*clamp(t))
 const {sin,cos,sqrt,exp,abs}=Math
 let seed=185
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const field=Float32Array.from({length:256*256},random)
 function noise(x,y){
  const ix=Math.floor(x),iy=Math.floor(y),u=smooth(x-ix),v=smooth(y-iy)
  const a=(iy&255)*256,b=((iy+1)&255)*256
  const j=ix&255,k=(ix+1)&255
  return (1-v)*(field[a+j]*(1-u)+field[a+k]*u)+v*(field[b+j]*(1-u)+field[b+k]*u)
 }
 function cloud(x,y){
  let sum=0
  for(let i=0;i<6;i++){
   sum+=(noise(x,y)-.5)*(.55**i)
   const dx=x*1.95+y*.53
   y=y*1.95-x*.53;x=dx
  }
  return sum
 }
 const image=ctx.createImageData(size,size),rgba=image.data
 for(let y=100;y<1470;y++)for(let x=30;x<1506;x++){
  const dx=(x-768)/570,r=abs(dx),i=4*(y*size+x)
  if(y>=976&&r<1){
   // Project a submerged ellipsoid. Use its normal for Fresnel light
   // and the curved optical path for the caustic net and sun shafts.
   const h=sqrt(1-dx*dx),rim=978+210*h,bottom=978+478*h
   if(y>=rim-2&&y<bottom){
    const ny=(y-978)/478,nz=sqrt(Math.max(0,1-dx*dx-ny*ny))
    const d=clamp((y-rim)/(bottom-rim))
    const u=Math.atan2(dx,nz),v=Math.asin(ny)
    const ripple=cloud(u*7,3*v)
    const ray=sin(24*u+8*v+5*ripple)+.55*cos(77*u+15*v+5*ripple)
    const line=sin(18*u+3*sin(v*13)+ripple*5)+cos(v*29-3*sin(u*11)+2*ripple)
    const caustic=exp(-abs(line)*6)*(1-d)**2
    const light=clamp(.85-.93*d-.18*dx+.056*ray+.08*ripple)
    const edge=(1-nz)**4
    const glint=exp(-abs(y-rim)*.22)*(.64+.36*sin(x*.05))
    const shine=caustic*.42+edge*.36+glint*.74
    rgba[i]=(6+14*light+173*shine)*(night?.61:1)
    rgba[i+1]=(39+131*light+117*shine)*(night?.54:1)
    rgba[i+2]=(63+112*light+98*shine)*(night?.78:1)
    rgba[i+3]=255*smooth(bottom-y)
   }
  }
  if(r<.33||y>892)continue
  // Low banks of sea mist behind the posts. Different heights break
  // symmetry. Leave the whole inner sightline and the roof clear.
  const side=dx<0?-1:1
  const warp=cloud(x/157,y/112)
  const a=(y+62*warp+22*sin(5*dx)-side*28)
  const puff=(cx,cy,w,h)=>exp(-(((r-cx)/w)**2+((a-cy)/h)**2))
  const density=.94*puff(.64,727, .44,84)+.66*puff(.84,631,.22,57)
    +.39*puff(.55,519,.26,42)+.44*puff(.67,443,.23,33)
    +.24*puff(.9,331,.28,23)
  if(density<.004)continue
  const texture=cloud(x/78+warp*1.6,y/42+warp*1.35)
  const fog=clamp(density*(.72+.81*texture+.26*warp))*smooth((r-.33)/.113)*smooth((1.26-r)/.27)*smooth((890-y)/95)
  const lum=clamp(.48+texture*.51+warp*.25+(730-y)/540)
  rgba[i]=night?64+99*lum:161+94*lum
  rgba[i+1]=night?89+100*lum:184+69*lum
  rgba[i+2]=night?126+100*lum:198+49*lum
  rgba[i+3]=Math.round(fog*(night?11:13))*8
 }
 ctx.putImageData(image,0,0)
 // Two thin sheets in one texture, cropped to the upper half of the
 // miniature. Prepare turbulence once, never in the phone's frame loop.
 const atlas=document.createElement('canvas'),n=448
 atlas.width=atlas.height=n
 const brush=atlas.getContext('2d'),sheet=brush.createImageData(n,n)
 for(let j=0;j<n;j++)for(let k=0;k<n;k++){
  const front=j>=n/2,x=(k+.5)/n-.5,y=((j%(n/2)+.5)/n)+.078125
  const side=x<0?-1:1,r=abs(x)
  if(r<.126||r>.485)continue
  const v=cloud(10*x+14*front,12*y+8*front)
  const curl=cloud(24*x+v,31*y+v)
  const wisps=cloud(35*x+v*1.7,68*y+curl+front*3)
  const h=y+.031*v+.013*curl+.012*sin(29*x+front*2)
  const lobe=(cx,cy,w,b)=>exp(-(((r-cx)/w)**2+((h-cy)/b)**2))
  const thickness=front?
   .91*lobe(.168,.422+side*.032,.068,.022)+.58*lobe(.219,.399+side*.014,.091,.017)
   +.49*lobe(.171,.309-side*.036,.067,.014)+.58*lobe(.28,.355,.098,.024)
   +.56*lobe(.20,.483,.072,.014):
   .79*lobe(.29,.407-side*.033,.135,.063)+.75*lobe(.195,.326+side*.027,.103,.04)
   +.57*lobe(.305,.27,.093,.025)+.54*lobe(.211,.192-side*.032,.099,.016)
   +.49*lobe(.394,.449,.058,.024)
  const haze=clamp(thickness*(.77+v*.44+curl*.63+wisps*.58))
   *smooth((r-.126)/.028)*smooth((.483-r)/.095)*smooth((.525-y)/.054)*smooth((y-.092)/.075)
  const lum=clamp(.74+v*.33+curl*.38+wisps*.3)
  const offset=(j*n+k)*4
  sheet.data[offset]=night?76+118*lum:164+90*lum
  sheet.data[offset+1]=night?113+107*lum:185+70*lum
  sheet.data[offset+2]=night?151+101*lum:204+48*lum
  sheet.data[offset+3]=haze*(front?197:210)
 }
 brush.putImageData(sheet,0,0)
 return atlas.toDataURL('image/webp',.84)
}

// Refract the edges of the pool into the opening. This is a material
// border baked into the water, independent of playback time.
function poolSurface(ctx,night){
 const patch=ctx.getImageData(553,768,430,374)
 const ease=n=>{n=Math.max(0,Math.min(n,1));return n*n*(3-2*n)}
 for(let y=0;y<374;y++)for(let x=0;x<430;x++){
  const shore=Math.min(x,429-x,373-y)
  patch.data[(430*y+x)*4+3]*=1-ease(shore/(38+4*Math.sin(.22*y)+2*Math.cos(x*.3)))
 }
 ctx.putImageData(patch,553,768)
}
function waterGlints(ctx,night){
 ctx.save()
 ctx.strokeStyle=night?'#8ccaff':'#e4fffe'
 for(const side of [-1,1]){
  const x=768+side*231
  for(let n=0;n<13;n++){
   ctx.beginPath()
   const start=(n*2.4)%2.7-1.72+(side<0?Math.PI:0)
   ctx.ellipse(x,797,58+n*6,11+2.4*n,0,start,start+.45+.32*Math.cos(n))
   ctx.globalAlpha=.56-.032*n;ctx.lineWidth=n%3===0?2.2:1.1;ctx.stroke()
  }
 }
 for(let j=0;j<180;j++){
  ctx.globalAlpha=.12+.34*(.5+.5*Math.cos(3.2*j))
  const t=.05+j/180*(Math.PI-.10)
  ctx.beginPath()
  ctx.ellipse(768,978,569,209+2*Math.sin(t*110),0,t,t+.008+.007*Math.cos(3*j))
  ctx.lineWidth=1+Math.sin(t*27)*.48;ctx.stroke()
 }
 ctx.restore()
}
