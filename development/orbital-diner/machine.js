
import {jewelCase} from './metal'
import {transport} from './transport'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
const pi=Math.PI
const enamel=(color,metalness=.12,roughness=.27)=>new T.MeshStandardMaterial({color,metalness,roughness})
const flat=color=>new T.MeshBasicMaterial({color})
const cream=enamel(0xffe9be),chrome=enamel(0xffeac7,.92,.17),brass=enamel(0xe59b50,.78,.22),ebony=enamel(0x231612,.3),red=enamel(0xcb390d,.3),lamp=flat(0xffdfa0),black=flat(0x160d0d)
function add(parent,m,x=0,y=0,z=0){parent.add(m);m.position.set(x,y,z);return m}
const group=(p,...xyz)=>add(p,new T.Group(),...xyz)
function box(p,m,w,h,d,r,...xyz){return add(p,new T.Mesh(new RoundedBoxGeometry(w,h,d,r<.04?1:2,r),m),...xyz)}
function circle(p,m,r,d,...xyz){let o=add(p,new T.Mesh(new T.CylinderGeometry(r,r,d,72),m),...xyz);o.rotation.x=pi/2;return o}
function ring(p,m,r,d,...xyz){return add(p,new T.Mesh(new T.TorusGeometry(r,d,5,r>.5?72:24),m),...xyz)}
export function panel(p,w,h,x,y,z,paint,resolution=Math.min(1024,Math.ceil(440*w))){
 let c=document.createElement('canvas');c.width=resolution;c.height=Math.max(2,Math.round(resolution*h/w))
 const ctx=c.getContext('2d'),tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 const obj=add(p,new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false})),x,y,z)
 obj.paint=fn=>{
  // Each repaint starts in canvas coordinates, even when the dial centers its artwork.
  ctx.clearRect(0,0,c.width,c.height)
  ctx.save()
  try{fn(ctx,c.width,c.height)}finally{ctx.restore()}
  tex.needsUpdate=true
 }
 obj.paint(paint);return obj
}
function label(p,w,h,x,y,z,text,color='#30160d',italic=false){
 return panel(p,w,h,x,y,z,(c,W,H)=>{c.textAlign='center';c.textBaseline='middle';c.fillStyle=color;c.font=(italic?'italic 1000 ':'bold ')+H*.83+'px Arial';c.fillText(text,W/2,H*.55,W*.98)})
}
function glow(p,w,h,x,y,z,color){
 return panel(p,w,h,x,y,z,(c,W,H)=>{c.scale(W,H);const g=c.createRadialGradient(.5,.5,0,.5,.5,.5);g.addColorStop(0,color);g.addColorStop(.55,color+'99');g.addColorStop(1,color+'00');c.fillStyle=g;c.fillRect(0,0,1,1)},96)
}
export function machine(scene,frames,photos,lang='en',redraw,solo=false){
 const title=lang==='ca'?'GALERIA':lang==='es'?'GALERÍA':'GALLERY',diner=lang==='en'?'DINER':'CAFÉ'
 const rig=group(scene),body=group(rig),keys=[],models=new Map()
 const base=group(rig),housing=group(body)
 if(!HALO){
  glow(base,4.4,.65,0,-1.72,-.52,'#180900')
  glow(base,3.2,.34,0,-1.71,.08,'#110500')
  glow(base,2.7,1.18,0,-2.08,-.21,'#ff841d').material.opacity=.32
 }
 // Stacked enamel shells, rolled trim and illuminated gasket
 box(housing,ebony,2.47,.24,.94,.115,0,-1.61,0)
 box(housing,brass,2.51,.13,.97,.06,0,-1.53,0)
 box(housing,red,2.62,3.24,.9,.4,0,0,-.09)
 box(housing,chrome,2.66,3.28,.68,.32,0,.03,.04)
 box(housing,cream,2.62,3.24,.68,.32,0,.03,.105)
 box(housing,red,2.39,3.01,.43,.21,0,.045,.25)
 box(housing,brass,2.34,2.96,.39,.19,0,.045,.29)
 box(housing,ebony,2.26,2.87,.32,.16,0,.045,.345)
 box(housing,chrome,2.18,2.17,.2,.095,0,.11,.43)
 box(housing,black,2.11,2.10,.21,.104,0,.11,.436)
 if(typeof ULTRA!=='undefined'&&ULTRA){
  for(const sign of [-1,1]){
   box(housing,chrome,.092,2.68,.125,.043,sign*1.245,0,.334)
   box(housing,red,.065,2.65,.096,.032,sign*1.199,0,.408)
   box(housing,lamp,.022,2.54,.021,.01,sign*1.197,0,.456)
   for(let j=0;j<9;j++)box(housing,ebony,.046,.04,.39,.018,sign*1.31,-.98+.078*j,-.08)
  }
  box(housing,chrome,2.61,.083,1.11,.041,0,-1.582,0)
 }
 const badge=group(housing,0,1.335,.51)
 label(badge,1.34,.205,0,0,.006,'SPACE AGE','#ffdfa1',true)
 for(let s of [-1,1]){
  for(let j=-1;j<=1;j++)box(badge,brass,.19-Math.abs(j)*.05,.014,.014,.006,s*.84,j*.045,0)
  box(housing,lamp,.026,2.43,.038,.012,s*1.146,.04,.458)
  for(let i=0;i<8;i++)box(housing,brass,.049,.017,.02,.008,s*.96,1.25+i*.021,.498)
 }
 // etched concentric platter and the three quarter orbit
 const well=group(body,0,.24,.55)
 glow(well,2.04,1.76,0,0,.003,'#ad3b0b')
 for(let i=0;i<7;i++)ring(well,flat(i===5?0xef9c49:0x683416),.67+.027*i,.004,0,0,.011)
 const jewels=HALO?jewelCase({solo,housing,base,body,well,box,circle,group,ring,glow,batch}):null
 const orbital=group(well,0,0,.02)
 for(let i=0;i<60;i++){
  let a=i*pi/30,r=.887
  add(orbital,new T.Mesh(new T.BoxGeometry(.009,i%5?.025:.06,.012),i%5?brass:lamp),r*Math.sin(a),r*Math.cos(a),0).rotation.z=-a
 }
 const disc=group(well,0,0,.105)
 const name=label(body,1.89,.137,0,-.71,.579,'')
 function announce(i){
  name.userData.value=null;name.paint((c,W,H)=>{c.textAlign='center';c.textBaseline='middle';c.font='bold '+H*.84+'px monospace';c.fillStyle='#ffe3ae';c.fillText(String(i+1).padStart(2,'0')+'  /  '+frames[i].title.toUpperCase(),W/2,H*.5,W*.96)})
 }
 // Mechanical selector tray. The start key recedes as the five controls advance.
 const drum=group(body,0,-1.195,.413)
 const tray=group(drum,0,0,.106),start=group(drum,0,0,-.106)
 start.rotation.x=Math.PI
 if(!solo){
 const barrel=circle(drum,ebony,.221,2.07,0,0,0);barrel.rotation.set(0,0,Math.PI/2)
 for(const sign of [-1,1]){
  const band=circle(drum,brass,.231,.038,sign*1.023,0,0);band.rotation.set(0,0,Math.PI/2)
 }
 for(let i=0;i<2;i++){
  const side=group(drum,0,0,0)
  side.rotation.x=(i?1:-1)*Math.PI/2
  box(side,brass,1.99,.265,.064,.03,0,0,.208)
  box(side,ebony,1.926,.213,.045,.019,0,0,.234)
  label(side,1.41,.108,0,0,.261,'S E L E C T O R    •    1 5','#ffe0a8')
 }
 }
 function key(p,x,w,text,id,orange=false){
  const b=group(p,x,0,0)
  const compact=HALO&&id>0
  if(compact){
   // The selector uses the same brass seat and recessed gasket as the printer.
   box(b,brass,w,.304,.104,.049,0,0,.060)
   box(b,ebony,w-.024,.276,.109,.043,0,0,.078)
  }else{
   box(b,chrome,w,.421,.16,.075,0,0,.013)
  box(b,ebony,w-.032,.39,.18,.068,0,0,.028)
  }
  const cap=group(b,0,0,.106)
  const m=enamel(orange?0xff580e:0xffd793,.09,.31);m.emissive.set(orange?0x932300:0x4a290f)
  if(HALO){m.roughness=.19;m.metalness=.14;if(!orange){m.color.setHex(0xffae53);m.emissive.setHex(0x995111)}}
  if(compact){
   m.color.setHex(0xffdb97);m.emissive.setHex(0x361604)
   m.roughness=.19;m.metalness=.16
  }
  const hit=compact?box(cap,m,w-.049,.231,.125,.043,0,0,0):box(cap,m,w-.07,.344,.157,.056,0,0,0)
  const face=compact?.064:.081
  let legend,back
  if(id===1||id===3){
   const path=new T.BufferGeometry()
   path.setAttribute('position',new T.Float32BufferAttribute([-.047,-.053,0,.05,0,0,-.047,.053,0],3))
   const arrow=add(cap,new T.Mesh(path,black),0,0,face)
   arrow.rotation.z=id===1?pi:0
  }else legend=label(cap,w-.124,.142,0,0,face,text,orange&&id!==2?'#fff6d4':'#2e1208')
  if(id===2)back=label(cap,w-.124,.142,0,0,face,'COLOR','#fff5da')
  if(id===4)back=label(cap,w-.10,.137,0,0,face,title,'#2e1208')
  const rim=box(cap,flat(0xffefb2),w-.14,.012,.008,.004,0,.128,.079)
  if(compact)rim.visible=false
  rim.material.transparent=true;rim.material.opacity=.32
  keys.push({compact,id,legend,back,cap,hit,p,rim,pressed:-1e5,held:false});return m
 }
 const lit=key(start,0,1.05,title,0,true)
 for(let s of [-1,1]){
  circle(start,chrome,.177,.13,s*.831,0,.055)
  circle(start,brass,.133,.14,s*.831,0,.065)
  ring(start,lamp,.107,.008,s*.831,0,.143)
  circle(start,ebony,.077,.15,s*.831,0,.074)
 }
 if(HALO&&!solo){
  box(tray,chrome,2.155,.374,.112,.05,0,0,.003)
  box(tray,ebony,2.12,.335,.106,.04,0,0,.035)
 }
 key(tray,-.84,.415,'',1)
 if(solo)start.visible=false
 const dye=key(tray,solo?0:-.42,solo?.68:.415,'',2,true)
 key(tray,0,.415,'',3)
 key(tray,.42,.415,'',4)
 key(tray,.84,.415,'',5)
 keys[5].hit.material.color.setHex(0x74d9c4)
 keys[5].hit.material.emissive.setHex(0x114539)
 for(const k of keys.slice(1))for(const badge of [k.legend,k.back])if(badge)badge.scale.setScalar(1.02)
 const stage=group(body,0,-.855,.56)
 const colors=[['PLA',0xed701c],['Tangerine',0xed601a],['Glacier',0x59ced4],['Porcelain',0xffefd0],['Cherry',0xdc2134],['Avocado',0xa9bf49],['Orchid',0xc58fd9]]
 const paint=HALO?new T.MeshPhysicalMaterial({roughness:.237,metalness:.04,clearcoat:.52,clearcoatRoughness:.135}):enamel(0xffffff,.035,.38)
 const note=label(stage,1.1,.088,0,.036,.02,'')
 function tint(i){
  selected=i
  dye.color.set(colors[i][1]);dye.emissive.copy(dye.color).multiplyScalar(.17)
  writeColor(i)
 }
 function writeColor(i){
  note.userData.value=null;note.paint((c,w,h)=>{c.textAlign='center';c.fillStyle='#ffd894';c.font='bold '+h*.92+'px monospace';c.fillText(i===0?'INSTAX MINI':colors[i][0].toUpperCase()+' PLA',w/2,h*.84)})
 }
 const spool=group(body,0,.24,.67)
 for(let s of [-1,1]){
  const post=group(spool,s*.945,0,0)
  for(let k of [-1,1]){let c=circle(post,chrome,.095,.029,0,k*.23,0);c.rotation.x=0}
  const roll=circle(post,paint,.074,.44,0,0,0);roll.rotation.x=0
  for(let k=-8;k<=8;k++)ring(post,paint,.073,.009,0,k*.024,0).rotation.x=pi/2
 }
 // Batch static enamel parts within each moving subassembly.
 function batch(root){
  let sets=new Map()
  for(let o of root.children.slice()){
   if(o.isGroup)batch(o)
   if(!o.isMesh||o.material.transparent||keys.some(k=>k.hit===o))continue
   if(!sets.has(o.material))sets.set(o.material,[])
   sets.get(o.material).push(o)
  }
  for(const [material,list] of sets)if(list.length>1){
   const pieces=list.map(o=>{o.updateMatrix();root.remove(o);let g=o.geometry;return (g.index?g.toNonIndexed():g).applyMatrix4(o.matrix)})
   root.add(new T.Mesh(mergeGeometries(pieces),material))
  }
 }
 batch(body)
 body.traverse(o=>{if(o.isMesh&&!o.material.transparent)o.renderOrder=-Math.round(o.getWorldPosition(new T.Vector3()).z*10)})
 // One local, millimetre-based scan cuts the print and rim at the same height.
 const scans=new Map()
 function scan(i,amount,plane=-1000){
  const state=scans.get(i)
  if(state){state.value.x=amount;state.plane.value=plane}
 }
 function beam(shader,state){
  shader.uniforms.portalPlane=state.plane
  shader.uniforms.transportCut=state
  shader.uniforms.transportColor={value:state.tint}
  shader.vertexShader='varying vec2 filmXY; varying float altitude;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfilmXY=position.xy; altitude=(modelMatrix*vec4(position,1.)).y;')
  shader.fragmentShader='varying vec2 filmXY; varying float altitude; uniform float portalPlane; uniform vec3 transportCut,transportColor;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
   if(altitude<portalPlane)discard;
   outgoingLight+=vec3(.26,1.15,.93)*(1.-smoothstep(0.,.055,altitude-portalPlane));
   if(transportCut.x<1.){
    float gap=mix(transportCut.y-4.,transportCut.z+7.,transportCut.x)-filmXY.y;
    float grain=fract(52.982*fract(dot(floor(filmXY*1.8),vec2(.06711,.00584))));
    gap+=(grain-.5)*6.*sin(3.14159*transportCut.x);
    if(gap<0.)discard;
    float halo=1.-smoothstep(0.,9.,gap);
    outgoingLight=mix(outgoingLight,transportColor,.38*halo)+(.14+transportColor)*halo*halo*.94+vec3(1.25,1.05,.82)*(1.-smoothstep(0.,2.,gap));
   }
   #include <opaque_fragment>`)
 }
 function parse(buf,i){
  const count=new Uint32Array(buf,0,1)[0],xyz=Float32Array.from(new Int16Array(buf,4,count*3),x=>x/100)
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.BufferAttribute(xyz,3));g.setIndex(new T.BufferAttribute(new Uint16Array(buf,4+6*count),1));g.computeVertexNormals();g.computeBoundingBox()
  const center=g.boundingBox.getCenter(new T.Vector3()),size=g.boundingBox.getSize(new T.Vector3())
  const material=paint.clone(),f=frames[i]
  const recipe=[0,1,2,3].map(k=>new T.Color(f.palette[k]||f.palette.at(-1)))
  const next=recipe.map(c=>c.clone())
  paints.set(i,{recipe,next})
  const state={plane:{value:-1000},tint:recipe[0],value:new T.Vector3(1,g.boundingBox.min.y,g.boundingBox.max.y)}
  scans.set(i,state)
  // R10's red plateau reaches 16.59 mm, just below the 16.60 mm rim.
  // Keep the other previews' established sampling offset out of this boundary.
  const bias=f.key==='space-age-R10'?0:.015
  const levels=[...f.levels,1000,1000,1000].slice(0,3).map(z=>z-bias)
  // The quantized R01 aperture tops out at 7.08 mm. Leave the
  // plateau below orange even on triangles straddling a print layer.
  if(f.key==='space-age-R01')levels[1]=f.levels[1]+.015
  material.onBeforeCompile=shader=>{beam(shader,state);decorate(shader,recipe,next,levels)}
  material.customProgramCacheKey=()=>'printed'
  const m=new T.Group(),face=add(m,new T.Mesh(g,material))
  face.position.copy(center).multiplyScalar(-1)
  const portrait=frames[i].photo[3]>frames[i].photo[2]
  const img=add(m,new T.Mesh(new T.PlaneGeometry(portrait?46:62,portrait?62:46),new T.MeshBasicMaterial({map:typeof photos==='function'?photos(i):photos[+portrait]})), -center.x,-center.y,f.photoZ-center.z-.02)
  img.material.onBeforeCompile=shader=>beam(shader,state)
  m.traverse(o=>o.renderOrder=-9);m.scale.setScalar(Math.min(1.55/size.x,1.39/size.y));models.set(i,m)
 }
 function show(i){current=i;disc.clear();disc.add(models.get(i));announce(i)}
 // Fine knurling catches the travelling highlights on the escutcheon.
 const precision=group(start)
 for(const side of [-1,1]){
  for(let j=0;j<36;j++){
   const a=j*pi/18
   add(precision,new T.Mesh(new T.BoxGeometry(.004,.021,.009),chrome),side*.831+.145*Math.sin(a),.145*Math.cos(a),.125).rotation.z=-a
  }
  circle(precision,ebony,.048,.018,side*.831,0,.164)
  ring(precision,brass,.051,.005,side*.831,0,.174)
 }
 batch(precision)
 const indexLamp=group(orbital)
 circle(indexLamp,lamp,.025,.018,0,.892,.018)
 ring(indexLamp,brass,.027,.006,0,.892,.022)
 const gloss=new T.ShaderMaterial({
  uniforms:{sweep:{value:0},strength:{value:1}},
  depthWrite:false,transparent:true,
  vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 v;uniform float sweep,strength;
  void main(){
   vec2 q=abs(v-.5)-vec2(.43);if(length(max(q,0.))>.064)discard;
   float d=v.x+.26*v.y+.042*pow(abs(2.*v.y-1.),2.)-sweep;
   float broad=exp(-d*d*21.)*.12;
   float line=exp(-d*d*560.)*.14;
   float soft=.042*smoothstep(.1,1.,v.y);
   float shine=exp(-pow(abs(v.y-.975+.045*pow(abs(2.*v.x-1.),2.)),2.)*7700.);
   gl_FragColor=vec4(mix(vec3(.57,.76,1.),vec3(1.,.83,.59),v.y),strength*(broad+line+soft+.16*shine));
   #include <colorspace_fragment>
  }`})
 const reflection=add(body,new T.Mesh(new T.PlaneGeometry(2.073,2.026),gloss),0,.112,1.052)
 reflection.renderOrder=6
 const glass=panel(body,2.06,1.98,0,.115,.95,(ctx,w,h)=>{
 const g=ctx.createLinearGradient(0,0,w,h*.44)
 for(const [k,a] of [[0,.09],[.26,.025],[.27,.08],[.34,.02],[.75,0],[.86,.041],[1,.003]])g.addColorStop(k,'rgba(255,227,193,'+a+')')
 ctx.fillStyle=g;ctx.fillRect(0,0,w,h)
 },256)
 const paints=new Map()
 const run=transport({well,group,box,circle,ring,batch,glow,brass,ebony,chrome,lamp,paint,flat,colors})
 let selected=0
 const mechanical=true
 function feed(angle,t,band){
  const changing=fx&&fx.id!==2
  const phase=0
  colors[0][1]=paints.get(current)?.recipe.at(band??-1).getHex()??0xffcb7b
  if(!selected&&fx?.id!==2){dye.color.set(colors[0][1]);dye.emissive.copy(dye.color).multiplyScalar(.17)}
  blend.value=selected?1:0;future.value=fx?.id===2&&fx.to?1:0;coat.value.set(colors[selected][1])
  const motion=run(mechanical,t,fx,selected,false)
  if(!mechanical||!motion)return
  spool.visible=false
  if(!fx)return
  const {u,id,from,to,dir}=fx
  const {scan,progress,engage}=motion
  const color=id===2
  halo.material.opacity=.115*engage
  halo.material.color.copy(color?ink.value:lamp.color)
  flare.material.opacity=.45+.55*engage
  const linear=progress*dir
  pointer.rotation.z=-(current+(color?0:linear))*2*pi/15
  orbital.rotation.z+=color?0:linear*pi*2/15
  if(color){
   disc.rotation.y=angle*(1-engage)
   sweep.value=scan
   strength.value=.48*engage
   dye.color.set(colors[from][1]).lerp(ink.value,smooth(u,.035,.25))
   dye.emissive.copy(dye.color).multiplyScalar(.17+.48*engage)
   note.scale.y=1-.99*Math.sin(pi*smooth(u,.42,.58))
   return
  }
  // Mechanical lift carries the rim away and brings the next one down over the registered photo.
  const face=disc.children[0].children[0],h=face.geometry.boundingBox
  const lift=u<.5?smooth(u,.04,.50):smooth(1-u,.02,.50)
  gate.value=1
  face.position.y=-.5*(h.min.y+h.max.y)+dir*(u<.5?1:-1)*lift*1.54/disc.children[0].scale.x
  pointer.rotation.z=-(from+fx.jump*progress)*2*pi/15
  orbital.rotation.z=1.57+dir*(2*pi/15)*progress
  disc.rotation.y=angle*(1-smooth(u,0,.33))
  halo.material.color.set(0x66ddff)
  halo.material.opacity=.31*phase
  name.rotation.x=dir*pi*(smooth(u,.33,.67)-(u>=.5?1:0))
 }
 const heightLimit={value:999},gate={value:0},tilt={value:0},sweep={value:-2},ink={value:new T.Color()},strength={value:0}
 const blend={value:0},future={value:0},coat={value:new T.Color()}
 function decorate(shader,recipe,next,levels){
  Object.assign(shader.uniforms,{heightLimit,gate,sweep,ink,strength,tilt,recipe:{value:recipe},nextBand:{value:next},levels:{value:levels},blend,future,coat})
  shader.vertexShader='uniform float heightLimit; varying float layerZ; varying vec3 local;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed.z=min(position.z,heightLimit);layerZ=transformed.z;local=(modelMatrix*vec4(position,1.)).xyz;')
  shader.fragmentShader='uniform vec3 recipe[4],nextBand[4],coat; uniform float heightLimit;uniform float levels[3],blend,future; varying float layerZ; varying vec3 local; uniform float gate,sweep,strength,tilt; uniform vec3 ink;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   if(heightLimit<.0001)discard; if(gate>0. && abs(local.y-.24)>.735)discard;
   float f=local.y-.24+tilt*local.x-sweep;
   vec3 base=recipe[0];
   vec3 repl=nextBand[0];
   for(int j=0;j<3;j++){
     float w=clamp(fwidth(layerZ)*.5,.003,.13);
     float band=smoothstep(levels[j]-w,levels[j]+w,layerZ);
     base=mix(base,recipe[j+1],band);
     repl=mix(repl,nextBand[j+1],band);
   }
   vec3 oldColor=base;
   vec3 newColor=repl;
   diffuseColor.rgb=mix(oldColor,newColor,1.-smoothstep(-.03,.03,f));
   diffuseColor.rgb*=.985+.015*sin(local.y*420.)*(1.-smoothstep(.003,.012,fwidth(local.y)));
   `).replace('#include <normal_fragment_begin>',`#include <normal_fragment_begin>
   // CAD caps share vertices with bevels. Recover their planar normal
   // without splitting the indexed triangles used by the layer slicer.
   if(fwidth(layerZ)<.002) normal=normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition)));`).replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
   totalEmissiveRadiance+=strength*(ink+.22)*(exp(-abs(f)*14.)*.48+exp(-abs(f)*120.)*1.5);`)
 }
 const halo=glow(well,1.95,1.78,0,0,.014,'#ffffff')
 halo.material.blending=T.AdditiveBlending;halo.material.opacity=0
 const pilot=group(well,0,0,.034)
 const jewel=flat(0xffd997)
 ring(pilot,brass,.852,.009)
 for(let n=0;n<15;n++){
  const a=2*pi*n/15,x=.85*Math.sin(a),y=.85*Math.cos(a)
  circle(pilot,brass,.034,.012,x,y,0)
  circle(pilot,ebony,.026,.012,x,y,.004)
 }
 batch(pilot)
 const pointer=group(well,0,0,.056)
 circle(pointer,jewel,.024,.01,0,.85,0)
 const flare=glow(pointer,.24,.24,0,.85,.007,'#ffac46')
 flare.material.blending=T.AdditiveBlending
 let current=0,fx=null
 function cue(id,from,to,dir){
  fx={id,from,to,dir,u:0,jump:dir*((dir*(to-from)+15)%15)}
  if(id===2)ink.value.set(colors[to][1])
 }
 function advance(u){
  const {id,from,to}=fx
  if(fx.u<.5&&u>=.5){
   if(id===2)writeColor(to)
   else {const face=disc.children[0].children[0];face.scale.y=1;face.position.y=-face.geometry.boundingBox.getCenter(new T.Vector3()).y;disc.clear();disc.add(models.get(to));announce(to)}
  }
  fx.u=u
  if(u===1){
   if(id===2)tint(to)
   else {stop();show(to)}
   fx=null
  }
 }
 function choreography(angle,t,band){
  tilt.value=mechanical?0:.22
  name.rotation.x=0;note.scale.y=1
  const {id,from,to,u,dir}=fx||{u:0,dir:1}
  const dyeing=id===2,fade=smooth(u,.04,.44)*(1-smooth(u,.56,1))
  const step=smooth(u,.09,.88),land=Math.sin(pi*smooth(u,.81,1))
  const drift=fx&&!dyeing?dir*step:0
  pointer.rotation.z=-(current+drift)*2*pi/15
  flare.material.opacity=.48+.52*fade
  halo.material.opacity=fade*.26
  halo.material.color.copy(dyeing?ink.value:lamp.color)
  sweep.value=dyeing?2.24*smooth(u,.13,.84)-1.12:-2
  strength.value=fade
  spool.rotation.y=.045*fade*Math.sin(u*pi*2)
  for(const post of spool.children){
   post.rotation.y=step*4*pi
   post.scale.set(1+.14*fade,1+.38*fade,1+.14*fade)
  }
  feed(angle,t,band)
 }
 const smooth=T.MathUtils.smoothstep
 function exhibit(i){
  const source=models.get(i),copy=new T.Group()
  copy.scale.copy(source.scale)
  // Reuse the front and photo buffers. The transport particles stay in the jukebox.
  for(const mesh of source.children)if(mesh.isMesh)copy.add(mesh.clone())
  return copy
 }
 const fading=new Set()
 let colorRAF=0
 function blendPaint(now){
  colorRAF=0
  for(const p of fading){
   const u=smooth(now-p.start,0,240)
   p.recipe.forEach((c,j)=>c.lerpColors(p.from[j],p.next[j],u))
   if(u===1)fading.delete(p)
  }
  redraw()
  if(fading.size)colorRAF=requestAnimationFrame(blendPaint)
 }
 function recolor(i,pal,animate=false){
  const p=paints.get(i)
  if(!p)return
  fading.delete(p)
  const fade=animate==='fade'&&redraw&&!matchMedia('(prefers-reduced-motion: reduce)').matches
  for(let j=0;j<4;j++){
   p.next[j].set(pal[j]||pal.at(-1))
   if(!fade&&animate!==true)p.recipe[j].copy(p.next[j])
  }
  if(fade&&p.recipe.some((c,j)=>!c.equals(p.next[j]))){
   p.from=p.recipe.map(c=>c.clone())
   p.start=performance.now()
   fading.add(p)
   if(!colorRAF)colorRAF=requestAnimationFrame(blendPaint)
  }
 }
 function stop(){gate.value=0;fx=null;selected=0;for(const model of models.values()){
   const face=model.children[0];face.scale.setScalar(1);face.position.y=-face.geometry.boundingBox.getCenter(new T.Vector3()).y
 }}
 function translate(){}
 return {models,scan,frameColor:i=>paints.get(i)?.next[0]||0,jewels,heightLimit,body,well,name,note,glass,stage,disc,recolor,translate,stop,exhibit,cue,advance,keys,rig,parse,show,tint,colors,update(t,now,spin,angle,film=false,pose,browsing=false,band){
  keys[4].legend.visible=browsing;keys[4].back.visible=!browsing
  if(HALO&&!browsing)rig.rotation.y=0
  housing.visible=base.visible=(typeof ULTRA!=='undefined'&&ULTRA)||!film
  const u=smooth(t,.19,.85)
  body.rotation.y=film?0:.37*(1-t)-.17*Math.sin(t*pi)
  body.rotation.x=film?0:.095*(1-t)
  precision.visible=true;indexLamp.visible=reflection.visible=false
  gloss.uniforms.sweep.value=-.34+1.92*smooth(t,.07,.71)-.26*smooth(t,.71,1)
  gloss.uniforms.strength.value=.66+.23*Math.sin(t*pi)
  reflection.position.z=.77+.275*t
  glass.visible=film;glass.position.z=.61+t*.33;glass.material.opacity=.56+.35*Math.sin(Math.PI*t)
  orbital.rotation.z=t*1.57+spin*.3
  const roll=smooth(t,.21,.8)
  drum.rotation.x=pi*(1-roll)
  drum.position.z=.413+.035*roll+.075*Math.sin(pi*roll)
  start.visible=!solo&&roll<.72;tray.visible=solo||roll>.28
  if(solo){drum.rotation.x=0;drum.position.z=.42}
  spool.position.z=.35+.33*u;spool.visible=t>.55
  spool.scale.y=.24+.76*smooth(t,.55,.94)
  stage.visible=t>.52;stage.scale.y=smooth(t,.52,.82)
  disc.position.z=.108+.18*u
  disc.rotation.y=angle+(film?-.26:.24)*(1-t)+spin
  disc.rotation.x=0
  disc.rotation.z=.064*Math.sin(pi*t)
  disc.scale.setScalar(1);disc.position.x=disc.position.y=0;name.scale.y=1
  choreography(angle,t,band)
  if(HALO&&browsing){
   dye.color.setHex(0xffdb97);dye.emissive.setHex(0x361604)
   name.position.y=-.798
  }else name.position.y=-.71
  if(pose){
   const [x,y,z,rx,ry,rz]=pose
   disc.position.x+=.065*x
   disc.position.y-=.068*y
   disc.position.z+=.098*z
   disc.rotation.x+=.135*rx
   disc.rotation.y+=.185*ry
   disc.rotation.z-=.095*rz
  }
  keys[2].back.visible=dye.color.r*.21+dye.color.g*.72+dye.color.b*.07<.125;keys[2].legend.visible=!keys[2].back.visible
  for(const k of keys){
   const age=now-k.pressed
   const latch=mechanical&&fx&&fx.id===k.id?1-smooth(fx.u,.68,.79):0
   const release=mechanical&&fx&&fx.id===k.id?.12*Math.sin(pi*smooth(fx.u,.78,.9)):0
   const depth=k.held?1:Math.max(latch,smooth(age,0,68)*(1-smooth(age,104,238))-.09*Math.sin(pi*smooth(age,225,318)))-release
   k.cap.position.z=k.compact?.139-.039*depth:.106-.044*depth;k.cap.rotation.x=-depth*.054
   k.rim.material.opacity=.31+.67*depth
   k.rim.material.color.set(latch>.1?0xffba49:0xffefb2)
   if(k.id!==2||HALO&&browsing)k.hit.material.emissiveIntensity=1+depth*3.6
  }
 }}
}
