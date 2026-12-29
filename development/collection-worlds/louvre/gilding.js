// Coordinates in metres, local to the selected front. Follow the actual high
// Keep the entire paper inside the canvas, then track the opening as it seats.
function fitInsert(group,print,frame,portrait,aspect){
 const axis=portrait?'y':'x'
 const travel=print.position[axis]
 const edge=travel<0?frame.min[axis]:frame.max[axis]
 const excess=Math.max(0,Math.abs(travel)+.043-Math.abs(edge))
 const shift=-Math.sign(travel)*excess*.5
 const width=frame.max.x-frame.min.x+(portrait?0:excess)
 const height=frame.max.y-frame.min.y+(portrait?excess:0)
 const scale=Math.min(1,.168*Math.max(1,aspect)/width,.168*Math.max(1,1/aspect)/height)
 group.scale.setScalar(scale)
 group.position.set(0,0,0)
 group.position[axis]=shift*scale
}
// The printable ivory layer includes a thin support under every scroll.
// Tint only the part beyond the relief's inner contour, keeping the mat intact.
function finishSupport(base,relief){
 const edge=relief.geometry.userData?.edge||tapeBoundary(relief.geometry),n=edge.length
 const data=new Uint8Array(4*n)
 for(let i=0;i<n;i++){
  const r=Math.round(Math.min(.099,edge[i])*640000)
  data.set([r>>8,r&255,0,255],4*i)
 }
 const map=new Ui(data,n,1)
 map.needsUpdate=true
 const tint=new Ze()
 const bounce=new Ze(.26,.163,.058)
 base.onBeforeRender=()=>{
  tint.copy(relief.material.color).multiplyScalar(.78)
  base.material.emissive.copy(base.material.color).multiply(bounce)
 }
 base.material.emissiveIntensity=0
 const material=base.material
 material.addEventListener('dispose',()=>map.dispose())
 material.onBeforeCompile=shader=>{
  shader.uniforms.supportColor={value:tint}
  shader.uniforms.supportEdge={value:map}
  shader.vertexShader='varying vec2 supportXY;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nsupportXY=position.xy;')
  shader.fragmentShader=`varying vec2 supportXY;
   uniform sampler2D supportEdge;
   uniform vec3 supportColor;
   float rim(float bin){
    vec2 bytes=texture2D(supportEdge,vec2(fract((bin+.5)/384.),.5)).rg;
    return dot(bytes,vec2(256.,1.))*255./640000.;
   }
  `+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float bin=atan(supportXY.y,supportXY.x)*61.115498;
   float edgeR=mix(rim(floor(bin)),rim(floor(bin)+1.),fract(bin));
   diffuseColor.rgb=mix(diffuseColor.rgb,supportColor,smoothstep(edgeR,edgeR+.00016,length(supportXY)));
  `)
 }
}
// points of the carved mesh, including asymmetrical cartouches and oval frames.
function leafPath(position){
 const bins=360,tau=Math.PI*2
 const ridge=Array.from({length:bins},()=>({z:-1,r:0}))
 for(let i=0;i<position.count;i++){
  const x=position.getX(i),y=position.getY(i),z=position.getZ(i)
  const b=ridge[Math.round((Math.atan2(x,y)/tau+1)*bins)%bins]
  if(z>b.z){b.z=z;b.r=Math.hypot(x,y)}
 }
 const path=ridge.map((b,i)=>{
  let w=0,r=0,z=.001
  for(let j=-10;j<=10;j++){
   const h=ridge[(i+j+bins)%bins],weight=11-Math.abs(j)
   if(h.z<0)continue
   r+=weight*h.r;w+=weight;z=Math.max(z,h.z)
  }
  return {r:w?r/w:.045,z}
 })
 return fraction=>{
  const angle=tau*fraction,x=(fraction%1+1)%1*bins,i=Math.floor(x)%bins
  const p=path[i],q=path[(i+1)%bins],t=x-Math.floor(x)
  const r=p.r+(q.r-p.r)*t
  return new N(r*Math.sin(angle),r*Math.cos(angle),p.z+(q.z-p.z)*t)
 }
}
// Bake contact times once per selected carving. Each texel records when
// the tool reaches it, including overlap across the first and last dab.
function leafContact(position,path){
 const {max,min,sin,cos,abs,round}=Math
 const n=176,unit=.176/n,center=n/2,turn=2*Math.PI
 const data=new Uint8Array(n*n*4),height=new Float32Array(n*n)
 const at=x=>Math.max(0,Math.min(n-1,Math.floor(center+x/unit)))
 for(let i=0;i<position.count;i++){
  const u=at(position.getX(i)),v=at(position.getY(i)),z=position.getZ(i)
  for(let y=v-2;y<=v+2;y++)for(let x=u-2;x<=u+2;x++){
   const k=y*n+x
   height[k]=Math.max(height[k],z-.00042*((x-u)**2+(y-v)**2))
  }
 }
 const top=(x,y)=>height[at(y)*n+at(x)]
 const count=10
 function stroke(step,s){
  const k=[.14,.58,0,.365,.14][step]+(step===1?-s:s)
  const p=path(k),a=k*turn,beat=s*turn*(step===3?23:17)
  const dab=(step===3?.005:.003)*Math.sin(beat)+.0016*Math.sin(beat*1.7)
  p.x+=dab*Math.sin(a);p.y+=dab*Math.cos(a)
  p.z=Math.max(top(p.x,p.y),p.z-.002)
  return p
 }
 const sheets=Array.from({length:count},(_,j)=>{
  const k=.074+(j+.5)/count,angle=-turn*k+.17*Math.sin(j*3.7)
  const p=path(k)
  return {p,angle,c:Math.cos(angle),s:Math.sin(angle)}
 })
 const best=new Float32Array(n*n)
 for(let channel=0;channel<4;channel++){
  best.fill(Infinity)
  const lay=channel===2,total=lay?count:160
  for(let j=0;j<total;j++){
   const t=j/total,{p,c,s}=lay?sheets[j]:{p:stroke(channel,t)}
   const range=lay?.041:.029
   const lastX=at(p.x+range),lastY=at(p.y+range),bias=min(t*18,1)*.86
   for(let y=at(p.y-range);y<=lastY;y++)for(let x=at(p.x-range);x<=lastX;x++){
    const i=y*n+x,dx=(x+.5-center)*unit-p.x,dy=(y+.5-center)*unit-p.y
    if(!height[i]&&!lay)continue
    let score,when
    if(lay){
     const u=(dx*c+dy*s)/.048,v=(dy*c-dx*s)/.044
     const rag=.055*sin(x*.53+y*.41+j*4)+.037*cos(y*1.9+x*1.7)+.043*sin(y*.27-x*.39)
     const edge=max(abs(u),abs(v))+.10*min(abs(u),abs(v))+rag-.04*min(1,height[i]*100)
     score=8*Math.max(0,edge-.47)+j*.014
     when=(j+.16+.39*Math.max(0,Math.min(1,u+.5))+.09*v*v)/count
    }else{
     const d=(dx*dx+dy*dy)/.0001
     score=d+bias
     when=.023+t*.94+.005*min(d,2)
    }
    if(score>=best[i])continue
    best[i]=score
    data[i*4+channel]=round(255*when)
   }
  }
  for(let i=0;i<best.length;i++)if(!Number.isFinite(best[i]))data[i*4+channel]=254
 }
 const map=new Ui(data,n,n)
 map.needsUpdate=true
 return {map,top,stroke,sheets,when:(p,ch)=>data[(at(p.y)*n+at(p.x))*4+ch]/255}
}
// Intersect the actual triangle edges with spokes through the photo opening.
// The bases and their ornaments have different inside contours.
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
function matTape(base,relief,tools,mat){
 const inner=tapeBoundary(base),outer=tapeBoundary(relief)
 const strips=[],n=inner.length
 const tape=mat(0x6399b7,0,.91)
 tape.vertexColors=true
 base.computeBoundingBox()
 const level=base.boundingBox.max.z+.00014
 // Cut a little past each corner, leaving a small overlap to pick up.
 const corner=Math.round(Math.atan2(inner[n/4],inner[0])*n/(2*Math.PI))
 const edges=[corner,n/2-corner,n/2+corner,n-corner,n+corner]
 for(let j=0;j<4;j++){
  const from=edges[j]-3,to=edges[j+1]+3
  const geometry=new tn(1,1,to-from,5),pos=geometry.attributes.position
  const colors=new nt(new Float32Array(pos.count*3),3)
  const mesh=new Qe(geometry,tape)
  mesh.name='Mat tape '+(j+1)
  mesh.frustumCulled=false
  const start=from*2*Math.PI/n,end=to*2*Math.PI/n
  const axis=(start+end)/2+Math.PI/2
  for(let i=0;i<pos.count;i++){
   const u=geometry.attributes.uv.getX(i),v=geometry.attributes.uv.getY(i)
   const k=Math.round(from+(to-from)*u)%n,a=k*2*Math.PI/n
   const lip=Number.isFinite(inner[k])?inner[k]:.024
   const edge=Number.isFinite(outer[k])?outer[k]:lip+.007
   const r=lip-.0018+v*(Math.max(0,edge-lip)+.00205)
   const tear=(u===0||u===1)?.00041*Math.sin(32*v+j):0
   pos.setXYZ(i,r*Math.cos(a)-tear*Math.sin(a),r*Math.sin(a)+tear*Math.cos(a),
    level+.000075*j+.00003*Math.sin(i*37))
   const shade=(v===0||v===1?.71:1)*(.94+.06*Math.sin(i*357.2))
   colors.setXYZ(i,shade,shade,shade)
  }
  geometry.setAttribute('color',colors)
  const rest=pos.array.slice()
  tools.add(mesh)
  strips.push({mesh,rest,pos,axis,last:-1})
 }
 return (stage,t)=>{
  for(let j=0;j<4;j++){
   const strip=strips[j],{mesh,rest,pos,axis}=strip
   const remove=stage===6
   const u=stage===5?dt.clamp(4*t-j,0,1):remove?dt.clamp(4*(1-t)-j,0,1):1
   mesh.visible=u>0
   const state=remove?-u:u
   if(!mesh.visible||strip.last===state)continue
   strip.last=state
   const dx=Math.cos(axis),dy=Math.sin(axis),run=dt.smoothstep(u,0,1)
   const away=1-dt.smoothstep(u,0,.21),lift=.029*away
   for(let i=0;i<pos.count;i++){
    const x=rest[i*3],y=rest[i*3+1],z=rest[i*3+2]
    const uv=mesh.geometry.attributes.uv
    const v=uv.getY(i)-.5
    const free=Math.max(0,uv.getX(i)-run+.052*v*Math.sin(run*Math.PI))
    const fold=dt.smoothstep(free,0,.14)
    const pull=remove?free*.116+.21*away:free*.013-.21*away
    const height=lift+fold*(remove?.004:.001)+free*(remove?.041:.048)
    pos.setXYZ(i,x-pull*dx-v*free*.004*dy,y-pull*dy+v*free*.004*dx,z+height+fold*.0014*v)
   }
   pos.needsUpdate=true
   mesh.geometry.computeVertexNormals()
  }
 }
}
function makeGilding(g,front,room,basePart){
 const tools=new rt(),path=leafPath(g.geometry.attributes.position)
 front.add(tools)
 const original=g.material,finish=new Mt({envMap:room.environment,envMapIntensity:.74,roughness:.36,metalness:.18})
 const progress={value:0},contact=leafContact(g.geometry.attributes.position,path)
 finish.onBeforeCompile=shader=>{
  shader.uniforms.leafTime=progress
  shader.uniforms.contacts={value:contact.map}
  shader.vertexShader='varying vec3 carving;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ncarving=position;')
  shader.fragmentShader='uniform sampler2D contacts; uniform float leafTime; varying vec3 carving;\n'+shader.fragmentShader
   .replace('#include <color_fragment>',`#include <color_fragment>
    vec4 hit=texture2D(contacts,carving.xy/.176+.5);
    float fleck=fract(sin(dot(floor(carving.xy*3300.),vec2(23.13,61.91)))*2173.17);
    float grain=sin(1200.*carving.x+sin(905.*carving.y))*sin(1526.*carving.y);
    float ridge=clamp(carving.z*110.,0.,1.);
    float fold=sin(dot(carving.xy,vec2(486.,738.))+grain*1.7);
    float torn=.007*grain+.004*fold+.012*(fleck-.5)+.011*(.5-ridge);
    hit=clamp(hit+torn,.014,.986);
    float primed=smoothstep(hit.r-.014,hit.r+.014,leafTime);
    float wet=smoothstep(hit.g-.014,hit.g+.014,leafTime-1.);
    float leaf=smoothstep(hit.b-.004,hit.b+.004,leafTime-2.);
    float buff=smoothstep(hit.a-.012,hit.a+.012,leafTime-3.);
    float seal=smoothstep(hit.r-.014,hit.r+.014,leafTime-4.);
    vec3 bole=mix(diffuseColor.rgb*.61,vec3(.20,.044,.014),primed);
    bole=mix(bole,vec3(.285,.091,.03),wet);
    float crinkle=(.105*grain+.075*fold+.12*(fleck-.5))*(1.-.81*buff);
    vec3 gold=vec3(.79,.414,.084)*(.76+.23*ridge+crinkle);
    diffuseColor.rgb=mix(bole,gold*(1.-.055*buff+.08*seal),leaf);
   `)
   .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor=.06+.85*leaf;')
   .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=.61-.30*wet+.08*leaf-.067*buff-.042*seal+.23*crinkle*leaf;')
 }
 const mat=(color,metalness=.1,roughness=.38)=>new Mt({color,metalness,roughness,envMap:room.environment,side:2})
 const brass=mat(0xc89345,.75),wood=mat(0x581c10),bristle=mat(0xf0c387),dark=mat(0x633924)
 const brush=new rt();tools.add(brush)
 function rod(material,a,b,h,y){
  const piece=new Qe(new gn(a,b,h,20),material)
  piece.position.y=y;brush.add(piece);return piece
 }
 const tuft=rod(bristle,.0038,.006,.012,.006)
 const fibres=tuft.geometry.attributes.position
 const tuftRest=fibres.array.slice()
 const sable=mat(0xb5804c,0,.68)
 bristle.roughness=.81
 rod(brass,.0036,.0042,.016,.02)
 for(const y of [.013,.015,.025,.027])rod(dark,.0043,.0043,.0006,y)
 rod(wood,.002,.0037,.082,.069)
 rod(brass,.002,.002,.003,.111)
 const strands=[]
 for(let j=0;j<12;j++){
  const strand=rod(j%3?bristle:sable,.00046,.00028,.012,.006)
  const a=j*Math.PI/6;strands.push({strand,a})
  strand.position.x=.0052*Math.sin(a);strand.position.z=.0052*Math.cos(a)
  strand.rotation.z=.24*Math.sin(a);strand.rotation.x=-.24*Math.cos(a)
 }
 // Each square rolls down onto the relief, then its tissue curls back.
 const foil=new rt(),sheet=new tn(.048,.044,32,24),pos=sheet.attributes.position
 const base=pos.array.slice(),backing=sheet.clone(),paperPos=backing.attributes.position
 const metal=mat(0xe4a743,.91,.38),paper=mat(0xd0b285,0,.83)
 const film=new Qe(sheet,metal),tissue=new Qe(backing,paper)
 metal.transparent=true;metal.depthWrite=false;paper.transparent=true;paper.opacity=.39;paper.depthWrite=false
 film.renderOrder=2;tissue.renderOrder=3;tissue.position.z=.00035;foil.add(film,tissue);tools.add(foil)
 // Footprint uses the underside of this frame, including its real opening.
 const footprint=new Qe(basePart.geometry,
  new _t({color:0x100900,transparent:true,opacity:.49,side:2,depthWrite:true}))
 footprint.position.set(.0016,-.00165,-.00248);footprint.scale.z=.001
 tools.add(footprint)
 const spot=document.createElement('canvas');spot.width=spot.height=64
 const ctx=spot.getContext('2d'),fade=ctx.createRadialGradient(32,32,1,32,32,32)
 fade.addColorStop(0,'#000b');fade.addColorStop(1,'#0000')
 ctx.fillStyle=fade;ctx.fillRect(0,0,64,64)
 const shadowMap=ya(spot)
 const shade=Pi(.025,.025,shadowMap,{transparent:true,depthWrite:false,opacity:.67})
 tools.add(shade)
 const crumbs=[]
 const scrap=new lt()
 scrap.setAttribute('position',new nt(new Float32Array([-.0016,0,0,.0008,-.00095,0,.0003,.0009,.00032,.0003,.0009,.00032,.0008,-.00095,0,.0014,.00032,-.0003]),3))
 scrap.computeVertexNormals()
 const flecks=mat(0xffcb58,.82,.39)
 for(let j=0;j<76;j++){
  const k=(j*.61803398875)%1,chip=new Qe(scrap,flecks)
  const start=path(k);start.multiplyScalar(1+.16*Math.sin(j*42));start.z=contact.top(start.x,start.y)+.0011
  chip.rotation.set(j*.11,j*.67,j*1.7)
  chip.scale.setScalar(.44+(j%8)*.16)
  tools.add(chip);crumbs.push({chip,k,start,lay:contact.when(start,2),sweep:contact.when(start,3)})
 }
 const tape=matTape(basePart.geometry,g.geometry,tools,mat)
 function pose(step,t){
  g.material=finish;finish.color.copy(original.color)
  tools.visible=true;brush.visible=step<5&&step!==2;foil.visible=step===2
  tape(step,t)
  shade.visible=step<5
  if(step>=5){
   progress.value=step===5?0:5
   for(const {chip} of crumbs)chip.visible=false
   return
  }
  const sweep=dt.clamp((t-.023)/.94,0,1),beat=sweep*Math.PI*(step===3?46:34)
  const tip=contact.stroke(step,sweep)
  const down=dt.smoothstep(t,0,.026)*(1-dt.smoothstep(t,.963,1))
  const pressure=down*(.68+.26*Math.cos(beat+.4))
  tip.z+=.021*(1-down)-.0018*pressure
  brush.position.copy(tip)
  brush.rotation.set(1.02+.14*Math.sin(beat)-.19*pressure,0,-.8+.21*Math.sin(sweep*13)+.085*Math.cos(beat),'ZXY')
  const spread=(step===3?1.26:1)*(.87+.43*pressure)
  tuft.scale.set(spread,1-.21*pressure,spread*.83)
  tuft.position.y=.012-.006*tuft.scale.y
  tuft.rotation.z=.24*pressure*Math.cos(beat)
  // The cut ends drag behind the ferrule and spread as the mop loads.
  for(let i=0;i<fibres.count;i++){
   const x=tuftRest[3*i],y=tuftRest[3*i+1],z=tuftRest[3*i+2]
   const end=(.006-y)/.012
   const comb=Math.sin(x*2057+z*1670)
   fibres.setXYZ(i,x+end*(.0028*pressure*Math.cos(beat)+.00031*comb),y+end*.00064*comb,z*(1+.19*pressure*end))
  }
  fibres.needsUpdate=true
  tuft.geometry.computeVertexNormals()
  for(const {strand,a} of strands){
   strand.position.x=.0052*spread*Math.sin(a)
   strand.position.z=.0047*spread*Math.cos(a)
   strand.rotation.z=(.19+.45*pressure)*Math.sin(a)+.32*pressure*Math.cos(beat+a*.2)
   strand.rotation.x=-(.22+.25*pressure)*Math.cos(a)
   strand.scale.y=1+.08*Math.sin(a*4)-.17*pressure
  }
  bristle.color.set(step===0?0xc47847:step===3?0xd3a570:0xeac88e)
  if(step===2){
   const count=contact.sheets.length,j=Math.min(count-1,Math.floor(t*count)),u=t*count-j
   const {p,angle,c,s}=contact.sheets[j]
   foil.position.copy(p);foil.rotation.z=angle
   const press=dt.smoothstep(u,.07,.63),lift=dt.smoothstep(u,.56,.98)
   const appear=dt.smoothstep(u,0,.15),exit=dt.smoothstep(u,.86,1)
   metal.opacity=appear*(1-dt.smoothstep(u,.44,.67))
   film.visible=metal.opacity>0
   paper.opacity=appear*(.47+.31*lift)*(1-exit)
   for(let i=0;i<pos.count;i++){
    const x=base[3*i],y=base[3*i+1],v=x/.048+.5
    const wrinkle=Math.sin(x*232+y*119+j+Math.sin(y*237+j)*2.1)
      +.38*Math.sin(x*639-y*257+j*7)+.42*Math.cos(i*17.53+j)
    const curl=Math.max(0,v-press+.034*wrinkle)
    const fold=Math.max(0,lift*1.28-v+.04*Math.sin(y*214)+.13*y/.044)
    const z=contact.top(p.x+x*c-y*s,p.y+x*s+y*c)-p.z
    const flat=.00055+Math.max(z,-.003)*dt.smoothstep(press-v,-.23,.1)
    const drape=flat+.022*curl*curl+.014*(1-appear)+.00016*wrinkle
    const X=x-.012*curl*curl-.02*(1-appear)+.00028*wrinkle,Y=y+.00038*wrinkle
    pos.setXYZ(i,X,Y,drape)
    paperPos.setXYZ(i,X+.044*fold*fold,Y+.001*fold*Math.sin(165*y),drape+.019*Math.sin(Math.min(1,fold)*2.1)+.012*exit)
   }
   pos.needsUpdate=paperPos.needsUpdate=true
   sheet.computeVertexNormals();backing.computeVertexNormals()
   shade.scale.setScalar(2.6*appear*(1-exit))
  }else shade.scale.setScalar(.68+.48*pressure)
  shade.position.copy(step===2?foil.position:tip);shade.position.z=-.00245
  progress.value=step+t
  for(const {chip,k,start,lay,sweep:hit} of crumbs){
   const push=dt.smoothstep(t,hit,Math.min(1,hit+.05+.05*k))
   const move=step===3?push:0
   chip.visible=step===2&&t>=lay||step===3&&move<1
   if(!chip.visible)continue
   const air=Math.sin(move*Math.PI)
   chip.position.copy(start).multiplyScalar(1+(.22+.39*k)*move)
   chip.position.x+=.006*air*Math.sin(k*214+move*4)
   chip.position.z+=(.005+.012*k)*air-(start.z+.0024)*move
   chip.rotation.set(k*7+move*11,k*3+air*6,k*18+move*8)
   chip.scale.setScalar((.47+(k*13%1)*1.3)*(1-dt.smoothstep(move,.78,1)))
  }
 }
 const completed=new Mt({metalness:.73,roughness:.27,color:0xe9aa49,envMap:room.environment,envMapIntensity:.74})
 return {pose,reset(mode){tools.visible=false;g.material=mode==='join'||mode==='insert'?completed:original},
 tint(color){original.color.set(color);finish.color.copy(original.color)},dispose(){
  tools.removeFromParent();g.material=original
  const assets=new Set([finish,completed,shadowMap,contact.map])
  tools.traverse(part=>{if(part.isMesh){if(part!==footprint)assets.add(part.geometry);assets.add(part.material)}})
  for(const item of assets)item.dispose()
 }}
}
