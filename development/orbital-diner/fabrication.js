import profile from './applicator-profile'
import {wet} from './workshop-materials'
import {mountMeter} from './meter.js'
import {layerCap} from './layer-cap'
import {engrave} from './icons'
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {mergeGeometries,toCreasedNormals} from 'three/addons/utils/BufferGeometryUtils.js'
import {panel} from './machine'
import {drum} from './mechanism'
import {recipe} from './core.mjs'
import {printPath} from './print-path.mjs'
import {samplePath} from './paths.mjs'
import {texture} from './toolhead'
const housings=new Map()
export function prepareHousing(prefix=''){
 const revision=prefix?'?v=74':''
 if(!housings.has(prefix))housings.set(prefix,Promise.all([
  fetch(prefix+'housing.bin'+revision).then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer()}),
  ...['enamel','polish'].map(name=>new T.TextureLoader().loadAsync(prefix+name+'.webp'+revision))
 ]).then(([data,map,finish])=>{
  const count=new DataView(data).getUint32(0,true),g=new T.BufferGeometry()
  const signed=new T.InterleavedBuffer(new Int16Array(data,4,count*8),8)
  const uv=new T.InterleavedBuffer(new Uint16Array(data,4,count*8),8)
  g.setAttribute('position',new T.InterleavedBufferAttribute(signed,3,0))
  g.setAttribute('normal',new T.InterleavedBufferAttribute(signed,3,3,true))
  g.setAttribute('uv',new T.InterleavedBufferAttribute(uv,2,6,true))
  g.setIndex(new T.BufferAttribute(new Uint16Array(data,4+count*16),1))
  map.flipY=finish.flipY=false;map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  const mat=new T.MeshStandardMaterial({map,roughnessMap:finish,metalnessMap:finish,metalness:.85,roughness:.86})
  return new T.Mesh(g,mat)
 }).catch(()=>null))
 return housings.get(prefix)
}
const {smoothstep:s,lerp,clamp}=T.MathUtils,pi=Math.PI
const vec=(...p)=>new T.Vector3(...p)
const group=(parent,...p)=>put(parent,new T.Group(),...p)
function put(parent,obj,x=0,y=0,z=0){parent.add(obj);obj.position.set(x,y,z);return obj}
const mesh=(g,m,geo,...p)=>put(g,new T.Mesh(geo,m),...p)
const box=(g,m,w,h,d,r,...p)=>mesh(g,m,new RoundedBoxGeometry(w,h,d,2,r),...p)
const disk=(g,m,r,h,...p)=>mesh(g,m,new T.CylinderGeometry(r,r,h,32),...p)
const ring=(g,m,r,w,...p)=>mesh(g,m,new T.TorusGeometry(r,w,8,48),...p)
const shell=(color,metalness=.26,roughness=.21)=>new T.MeshStandardMaterial({color,metalness,roughness})
const lit=color=>new T.MeshBasicMaterial({color})
// Batch rigid subassemblies independently. Moving parts retain local pivots.
function batch(g){
 for(const m of new Set(g.children.map(o=>o.material).filter(Boolean))){
  const pieces=g.children.filter(o=>o.material===m&&!o.paint)
  if(pieces.length<2)continue
  const parts=pieces.map(o=>{
   o.updateMatrix();g.remove(o)
   const a=o.geometry.index?o.geometry.toNonIndexed():o.geometry
   return a.applyMatrix4(o.matrix)
  })
  mesh(g,m,mergeGeometries(parts))
 }
}
function conduit(g,r,material){
 const curve=new T.CatmullRomCurve3(Array.from({length:4},()=>vec()))
 const geom=new T.TubeGeometry(new T.LineCurve3(vec(),vec(0,1,0)),24,r,7,false)
 const pipe=mesh(g,material,geom);pipe.frustumCulled=false
 const {normal,position}=geom.attributes,point=vec()
 const move=(a,b,c,d)=>{
  curve.points=[a,b,c,d];curve.updateArcLengths()
  const axes=curve.computeFrenetFrames(24,false)
  for(let j=0;j<=24;j++){
   curve.getPointAt(j/24,point)
   for(let k=0;k<=7;k++){
    const t=k*pi*2/7,i=j*8+k,n=axes.normals[j],v=axes.binormals[j]
    const x=-n.x*Math.cos(t)+v.x*Math.sin(t),y=-n.y*Math.cos(t)+v.y*Math.sin(t),z=-n.z*Math.cos(t)+v.z*Math.sin(t)
    normal.setXYZ(i,x,y,z);position.setXYZ(i,point.x+x*r,point.y+y*r,point.z+z*r)
   }
  }
  normal.needsUpdate=position.needsUpdate=true
 }
 move.pipe=pipe;move.curve=curve;return move
}
function legend(g,w,h,x,y,z,str,color){
 return panel(g,w,h,x,y,z,(c,W,H)=>{
  c.fillStyle=color;c.textBaseline='middle';c.textAlign='center'
  c.font='italic 900 '+H*.86+'px Arial';c.fillText(str,W/2,H*.54,W*.97)
 },384)
}
// Only the cached foreground uses the alternate index set. The printing
// mesh remains intact so thin perimeters and color transitions stay exact.
const motionModels=new WeakMap()
function movingGeometry(g,name,wake){
 if(motionModels.has(g))return motionModels.get(g)||g
 motionModels.set(g,null)
 fetch('motion/'+name+'.idx').then(r=>{
  if(!r.ok)throw Error('Missing motion mesh')
  return r.arrayBuffer()
 }).then(data=>{
  const index=new Uint16Array(data)
  if(!index.length||index.length%3||index.some(v=>v>=g.attributes.position.count))return
  const copy=new T.BufferGeometry()
  for(const [k,a] of Object.entries(g.attributes))copy.setAttribute(k,a)
  copy.setIndex(new T.BufferAttribute(index,1));copy.boundingBox=g.boundingBox
  motionModels.set(g,copy);wake()
 }).catch(()=>{})
 return g
}
function flightFinish(){
 const palette=Array.from({length:4},()=>new T.Color())
 const levels=new T.Vector3()
 const material=new T.ShaderMaterial({
  uniforms:{palette:{value:palette},levels:{value:levels}},
  vertexShader:`
   varying float z;varying vec3 N;varying vec3 V;
   void main(){
    z=position.z;N=normalMatrix*normal;
    vec4 pos=modelViewMatrix*vec4(position,1.);
    V=-pos.xyz;gl_Position=projectionMatrix*pos;
   }`,
  fragmentShader:`
   varying float z;varying vec3 N;varying vec3 V;
   uniform vec3 palette[4],levels;
   void main(){
    vec3 n=normalize(N),v=normalize(V);
    float aa=clamp(fwidth(z)*.5,.003,.12);
    vec3 band=smoothstep(levels-aa,levels+aa,vec3(z));
    vec3 color=mix(mix(mix(palette[0],palette[1],band.x),palette[2],band.y),palette[3],band.z);
    float key=max(0.,dot(n,normalize(vec3(-.4,.7,.7))));
    float edge=pow(1.-clamp(dot(n,v),0.,1.),3.);
    vec3 r=reflect(-v,n);
    float highlight=pow(max(0.,dot(r,normalize(vec3(-.35,.8,.45)))),24.);
    float strip=1.-smoothstep(.0,.16,abs(r.x-.76));
    vec3 enamel=color*(.4+.82*key+.17*max(0.,n.x));
    enamel+=vec3(1.,.84,.61)*(.51*highlight+.115*strip+.17*edge);
    gl_FragColor=vec4(enamel,1.);
    #include <colorspace_fragment>
   }`
 })
 return (colors,stops)=>{
  palette.forEach((c,i)=>c.set(colors[i]||colors[0]))
  levels.set(stops[0]??1000,stops[1]??1000,stops[2]??1000)
  return material
 }
}
export function fabrication(scene,m,api,backing,wake,loadPaths,display=false){
 const {frames,t}=api
 const cream=shell(0xffe7be,.21),red=shell(0xe84a17,.35),brass=shell(0xe8a453,.82),steel=shell(0xffecd3,.91,.17),black=shell(0x291716,.36),rubber=shell(0x100e12,.16,.43)
 const warm=lit(0xffdc8a),mint=lit(0x92ffec)
 const root=group(scene,5.9,0,0),machine=group(root),fixed=group(machine),rail=group(machine),head=group(rail),rotor=group(head)
 root.visible=false
 const bedY=-.407
 // Housing rear panel is at z=-.86. Reserve room for the bridge behind
 // the nozzle and keep the print and the nozzle on the same bed coordinates.
 const bedCenter=display?.15:.04,spanY=display?1.20:1.46
 const bedScale=d=>Math.min((display?1.78:1.92)/d.x,spanY/d.y)
 // Centers of the front rubber pads in housing space.
 root.userData.support={node:machine,x:1.23,y:-1.575,z:.849}
 let ready=false,shot
 const backup=group(machine)
 backup.visible=false
 prepareHousing().then(body=>{
  if(body){
   if(display){
    // Recess both internal cheeks for the outside lift posts. Leave the
    // exterior silhouette, base, trim and original texture coordinates alone.
    const g=body.geometry.clone(),position=g.attributes.position
    for(let i=0;i<position.count;i++){
     const x=position.getX(i)*1.72/12000,y=position.getY(i)*2.55/12000-.32
     const wall=s(Math.abs(x),.98,1.18)*(1-s(Math.abs(x),1.23,1.48))
     const recess=.115*wall*s(y,-.8,-.54)*(1-s(y,.49,.76))
     position.setX(i,Math.round((x+Math.sign(x)*recess)*12000/1.72))
    }
    body.geometry=g
    body.name='enclosure'
   }
   body.scale.set(1.72/12000,2.55/12000,2.08/12000)
   put(machine,body,0,-.32,0)
  }else backup.visible=true
  ready=true
  wake()
 })
 // Cast pedestal, chrome skirt and a cantilevered heated bed.
 box(backup,rubber,2.81,.23,2.12,.11,0,-1.42,0)
 box(backup,steel,2.96,.17,2.24,.083,0,-1.31,0)
 box(backup,red,2.92,.54,2.22,.23,0,-1.12,0)
 box(backup,brass,2.88,.08,2.17,.039,0,-.938,0)
 box(backup,cream,2.83,.15,2.1,.073,0,-.906,0)
 box(backup,steel,2.91,.37,.64,.18,0,.89,-.63)
 box(backup,red,2.96,.385,.625,.185,0,.92,-.58)
 box(backup,cream,2.84,.26,.43,.128,0,.853,-.432)
 box(backup,black,2.15,.182,.101,.05,0,.854,-.24)
 legend(backup,1.5,.128,0,.85,-.18,'ORBITAL   /   04','#ffeac3')
 for(const x of [-.91,.91])for(let k=0;k<3;k++)box(backup,mint,.031,.08,.02,.009,x+k*.056-.056,.85,-.18)
 box(backup,warm,2.26,.025,.075,.01,0,.717,-.37)
 batch(backup)
 put(machine,new T.PointLight(0xffd59c,1.3,2.4),0,.34,.47)
 box(fixed,warm,1.89,.034,.059,.016,0,.53,.4)
 const bed=group(machine),saddle=group(machine)
 bed.name='build-plate';rail.name='cross-rail';saddle.name='guides'
 box(bed,black,display?2.31:2.39,.095,display?1.76:1.88,.042,0,bedY-.06,bedCenter)
 if(display){
  for(const x of [-.78,.78])box(bed,steel,.09,.063,1.55,.022,x,bedY-.137,.12)
  box(fixed,black,2.01,.045,1.54,.015,0,bedY-.188,.08)
 }
 mesh(bed,texture(true),new T.PlaneGeometry(display?2.27:2.34,display?1.72:1.84),0,bedY,bedCenter).rotation.x=-pi/2
 for(const side of [-1,1]){
  const x=side*(display?1.14:1.19)
  if(display){
   // A Z lift outside each Y runner. No fixed hardware in the bridge sweep.
   const lift=group(machine),post=side*1.237
   lift.name='lift-post'
   box(lift,black,.063,.91,.112,.022,post,-.019,-.42)
   disk(lift,steel,.026,.91,post,-.019,-.344)
   box(saddle,black,.064,.118,.213,.023,post,.18,-.383)
   disk(saddle,steel,.025,1.54,x,.18,-.044).rotation.x=pi/2
   for(const z of [-.814,.726]){
    box(saddle,black,.137,.094,.042,.016,side*1.18,.18,z)
    disk(saddle,brass,.029,.014,x,.18,z+.021).rotation.x=pi/2
   }
   box(saddle,steel,.028,.059,1.55,.01,side*1.222,.18,-.044)
  }else{
  box(fixed,black,.17,1.14,.14,.055,x,.034,-.43)
  disk(fixed,steel,.042,1.14,x,.034,-.325)
  disk(fixed,brass,.021,1.14,x-side*.079,.034,-.325)
  box(fixed,warm,.021,1.03,.022,.01,x+side*.08,.044,-.355)
  }
  box(rail,red,display?.122:.22,.25,display?.18:.34,.055,x,.18,display?-.235:-.305)
  box(rail,brass,display?.122:.19,.12,.12,.027,x,.176,-.169)
  for(const z of (display?[-.60,.90]:[-.75,.85])){
   disk(bed,brass,.052,.044,side*1.08,bedY+.013,z)
   disk(bed,black,.027,.046,side*1.08,bedY+.016,z)
  }
 }
 // XY bridge, ball bushings, heat break and nozzle.
 for(const h of [.102,.253])disk(rail,steel,.029,display?2.30:2.6,0,h,display?-.243:-.285).rotation.z=pi/2
 box(rail,black,display?2.28:2.53,.051,.037,.014,0,.177,display?-.243:-.29)
 const trolley=group(rail)
 head.name='printhead';trolley.name='carriage';rotor.name='impeller'
 box(trolley,display?black:red,.32,.284,display?.115:.25,.05,0,.186,-.294)
 const ram=box(trolley,steel,.114,.071,1,.026,0,.213,0)
 box(head,steel,.37,.28,.337,.11,0,.262,0)
 box(head,red,.357,.255,.20,.068,0,.26,.081)
 disk(head,black,.11,.021,0,.263,.19).rotation.x=pi/2
 ring(head,brass,.109,.009,0,.263,.202)
 ring(head,black,.099,.005,0,.263,.207)
 rotor.position.set(0,.263,.202)
 const blade=new T.Shape()
 blade.moveTo(.016,.009)
 blade.quadraticCurveTo(.065,.007,.093,-.016)
 blade.quadraticCurveTo(.095,.009,.083,.038)
 blade.quadraticCurveTo(.056,.047,.012,.019)
 const vane=new T.ExtrudeGeometry(blade,{depth:.006,bevelSize:.001,bevelThickness:.001,bevelSegments:2,curveSegments:7})
 const graphite=shell(0x475059,.56,.36)
 for(let j=0;j<7;j++)mesh(rotor,graphite,vane.clone()).rotation.z=j*2*pi/7
 disk(head,black,.031,.015,0,.263,.211).rotation.x=pi/2
 disk(head,brass,.018,.009,0,.263,.219).rotation.x=pi/2
 for(const r of [.043,.067,.09])ring(head,steel,r,.0027,0,.263,.223)
 for(const sign of [-1,1]){
  const bar=disk(head,steel,.003,.247,0,.263,.227)
  bar.rotation.z=sign*.94
  for(const side of [-1,1])disk(head,brass,.008,.01,.1*side,.263+.073*sign*side,.225).rotation.x=pi/2
 }
 for(let n=0;n<4;n++)disk(head,n%2?black:brass,.076,.017,0,.077+n*.018,0)
 mesh(head,brass,new T.CylinderGeometry(.067,.011,.073,18),0,.039,0)
 const tip=lit(0xffd781)
 disk(head,tip,.017,.009,0,.005,0)
 disk(head,brass,.061,.085,0,.412,0)
 const tube=conduit(machine,.027,black),wire=conduit(machine,.012,tip)
 const spoolBank=Array.from({length:Math.max(...frames.map(f=>f.palette.length))},()=>{
  const pivot=group(root),roll=drum(pivot)
  batch(roll)
  const collar=group(root)
  disk(collar,black,.086,.085)
  disk(collar,brass,.065,.075,0,.043,0)
  const lamp=ring(collar,mint,.078,.014,0,.035,0);lamp.rotation.x=pi/2
  const feed=conduit(root,.014,roll.thread)
  const glint=mesh(root,lit(0xffeda9),new T.SphereGeometry(.026,10,7))
  return {pivot,roll,feed,collar,lamp,glint}
 })
 if(!display){
 box(fixed,steel,2.09,.43,.143,.07,0,-.952,1.105)
 box(fixed,black,2.02,.376,.105,.05,0,-.951,1.147)
 }
 batch(fixed);batch(head);batch(rotor);batch(rail)
 // Equal travel and pitch. The physical order also sets the touch order.
 const keys=[]
 if(!display)for(const [i,id] of [4,1,3,5].entries()){
  const x=(i-1.5)*.54,w=.481
  const socket=group(machine,x,-.878,1.216)
  box(socket,brass,w+.055,.313,.112,.05)
  box(socket,black,w+.023,.29,.125,.044,0,0,.023)
  const cap=group(socket)
  const lacquer=shell(id===4?0xff5717:id===5?0x82ddd1:0xffdb97,.16,.19)
  lacquer.emissive.set(id===4?0x791600:0x361604)
  box(cap,lacquer,w,.249,.125,.048)
  const badge=panel(cap,.25,.165,0,0,.066,()=>{},192)
  engrave(badge,({4:'jukebox',1:'left',3:'right',5:'download'})[id],id===4?'#fff7de':'#301608')
  keys.push([id,cap,.262,.213])
 }
 // A row of lamps advances with the physical process.
 const lamps=[]
 const meter=display?mountMeter(machine):null
 if(!display)for(let i=0;i<15;i++){
  const lamp=disk(machine,black,.019,.024,(i-7)*.118,display?-.92:-.746,1.19)
  lamp.rotation.x=pi/2;lamps.push(lamp)
 }
 if(display){
  root.position.set(0,1.575,0)
  root.visible=true
  machine.scale.z=.86
  for(const spool of spoolBank)spool.post=disk(root,steel,.046,.65)
 }
 const ghost=new T.ShaderMaterial({
  transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{power:{value:1}},
  vertexShader:`varying vec3 n;varying vec3 v;
   void main(){n=normalMatrix*normal;v=(modelViewMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*vec4(v,1.);}`,
  fragmentShader:`varying vec3 n;varying vec3 v;uniform float power;
   void main(){float rim=pow(1.-abs(dot(normalize(n),normalize(v))),2.);
   float line=smoothstep(.52,.97,sin(v.y*220.));
   gl_FragColor=vec4(.32,.94,1.,power*(.13+.38*line+.73*rim));}`
 })
 const dock=group(root),projection=group(dock)
 const finishFront=flightFinish(),finishRear=flightFinish()
 const payload=group(root)
 const transfer=group(payload),seat=group(transfer)
 transfer.name="back-in-flight"
 const magnets=[]
 for(const [x,y] of [[36,0],[-36,18],[-36,-18]]){
  const slug=group(seat,x,y,0)
  const silver=shell(0xe6edff,.88,.19)
  disk(slug,silver,3,3).rotation.x=pi/2
  ring(slug,steel,2.58,.16,0,0,-1.44)
  const halo=ring(seat,mint,3.7,.24,x,y,-.24)
  magnets.push({x,y,slug,halo})
 }
 // Short beads on the two long outer lands of the standard back.
 // Stay inside the two recessed adhesive channels.
 const adhesive=wet(0xffb339)
 adhesive.emissive.set(0x9a460b)
 const beads=[]
 for(const y of [-28.8,28.8])for(const x of [-16,16]){
  const trail=group(seat,x-5,y,6.4)
  const bead=mesh(trail,adhesive,new T.CapsuleGeometry(.55,8.9,6,12).rotateZ(pi/2),5,0,.26)
  bead.scale.z=.74
  beads.push({trail,x,y})
 }
 // The origin is the outlet. Lift between passes, keeping the bottle rigid.
 const bottle=group(seat)
 bottle.name='adhesive-applicator'
 // Revolve the sampled Meshy sections around the needle. Thicken
 // the fine steel tip just enough to survive phone pixel density.
 const outlinePoints=profile.map((r,i)=>new T.Vector2(Math.max(.19,r*.01),34*i/(profile.length-1)))
 outlinePoints.push(new T.Vector2(0,34))
 const body=new T.LatheGeometry(outlinePoints,40).rotateX(pi/2)
 const tint=[],point=body.attributes.position
 for(let i=0;i<point.count;i++){
  const n=i%outlinePoints.length
  const dye=new T.Color(n<18?0xc5d2da:n<70?0xff6b12:n>=98&&n<=130?0x118884:0xffedcc)
  tint.push(dye.r,dye.g,dye.b)
 }
 body.setAttribute('color',new T.Float32BufferAttribute(tint,3))
 mesh(bottle,new T.MeshPhysicalMaterial({vertexColors:true,roughness:.32,clearcoat:.36}),body)
 mesh(bottle,adhesive,new T.SphereGeometry(.29,12,8))
 bottle.rotation.set(-.67,.88,0)
 const photoGroup=group(payload)
 const card=box(photoGroup,shell(0xfff3d6,.01,.54),86,54,.32,.14)
 const origin=vec(),mount=group(root)
 let outline,delivered,photo,backInFlight,separate
 const targets=[]
 const work=group(machine),part=group(work)
 const backMat=shell(0xa9c9c1,.18,.38),ceiling={value:8}
 backMat.onBeforeCompile=shader=>{
  shader.uniforms.ceiling=ceiling
  if(display){
   shader.vertexShader='varying float rearZ;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nrearZ=position.z;')
   shader.fragmentShader='varying float rearZ;uniform float ceiling;\n'+shader.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nif(rearZ>ceiling)discard;')
   shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_begin>',`#include <normal_fragment_begin>
    if(fwidth(rearZ)<.002) normal=normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition)));`)
   return
  }
  shader.vertexShader='uniform float ceiling;\n'+shader.vertexShader.replace('#include <begin_vertex>','vec3 transformed=vec3(position.xy,min(ceiling,position.z));')
 }
 const cap=mesh(part,shell(0xffffff,.04,.43),new T.BufferGeometry())
 cap.visible=false;cap.name='completed-layer'
 let capped=null
 let back,backSource,front,index,paths,previous,settled,backPaths
 backing.then(g=>{
  // Preserve shared edge IDs for slicing. Only the lighting mesh splits at creases.
  backSource=g
  const lit=display?toCreasedNormals(g,pi/6):g
  lit.computeBoundingBox()
  back=mesh(part,backMat,lit);backInFlight=mesh(seat,backMat,lit);wake()
 })
 loadPaths('back').then(v=>{backPaths=v;wake()}).catch(console.error)
 const traceGeo=new T.BufferGeometry(),trace=new T.BufferAttribute(new Float32Array(display?8190:1440),3).setUsage(T.DynamicDrawUsage)
 traceGeo.setAttribute('position',trace)
 const strand=display?new T.Mesh(traceGeo,new T.MeshBasicMaterial({side:T.DoubleSide})):new T.LineSegments(traceGeo,new T.LineBasicMaterial())
 strand.frustumCulled=false;machine.add(strand)
 function update(j,p,now,reduced,narrow,paper=false,destination,cached=false,lock=0,step=p,sample){
  const f=frames[j],pal=api.colors(j),plan=recipe(pal)
  if(j!==index){
   if(front)part.remove(front)
   index=j
   const exhibit=m.exhibit(j)
   front=exhibit.children[0];paths=null
   if(photo)photoGroup.remove(photo)
   photo=exhibit.children[1]||new T.Group();part.add(front)
   origin.copy(photo.position);photoGroup.add(photo)
   projection.clear()
   outline=mesh(projection,ghost,front.geometry)
   if(delivered)payload.remove(delivered)
   delivered=group(payload);delivered.name="front-in-flight";delivered.add(front.clone())
   loadPaths(j).then(rows=>{if(index===j){paths=rows;wake()}}).catch(console.error)
  }
  const reverse=p>=2.17,progress=reverse?clamp((p-2.17)/.54,0,1):clamp(p-1,0,1)
  const partMesh=reverse?back:front
  if(!partMesh){shot=null;return true}
  const bounds=partMesh.geometry.boundingBox,dim=bounds.getSize(vec()),center=bounds.getCenter(vec())
  const rows=reverse?backPaths:paths
  const layerInfo=printPath(f,bounds.min.z,bounds.max.z,progress)
  const rearCount=backPaths?.length??99
  const layer=sample?.layer??(reverse?Math.min(rearCount,1+Math.floor(progress*rearCount)):layerInfo.layer)
  const band=reverse?0:layerInfo.band,slot=plan.steps[band]-1

  const lifted=delivered.children[0]
  lifted.geometry=cached?movingGeometry(front.geometry,String(j+1).padStart(2,'0'),wake):front.geometry
  lifted.material=cached?finishFront(pal,f.levels):front.material
  if(back){
   const carried=seat.children.at(-1)
   carried.geometry=sample?.solid??(cached?movingGeometry(back.geometry,'back',wake):back.geometry)
   carried.material=sample?.resin??(cached?finishRear([pal[0]],[]):backMat)
  }
  const nextBand=reverse?-1:f.after.findIndex((n,b)=>b>=band&&plan.steps[b]!==plan.steps[b+1])
  const next=nextBand<0?null:f.after[nextBand]
  const weight=plan.colors.map(()=>0)
  // Cross the spool lifts on either side of each filament change.
  const coord=progress*pal.length
  for(let n=0;n<pal.length;n++){
   const enter=n?s(coord,n-.17,n+.17):1
   const exit=n===pal.length-1?0:s(coord,n+.83,n+1.17)
   weight[plan.steps[n]-1]+=enter-exit
  }
  const returnToBase=s(p,2.035,2.17)
  weight.forEach((v,n)=>weight[n]=lerp(v,n===plan.steps[0]-1?1:0,returnToBase))
  const shade=plan.colors[slot],k=bedScale(dim)
  const lift=Math.min(dim.z,(reverse?.2:.18)+(layer-1)*.08)
  const built=sample?.printing?(layer===1?0:(reverse?.2:.18)+(layer-2)*.08):lift
  const retract=sample?.printing?(sample.parked||0):reverse?Math.max(1-s(p,2.17,2.2),s(p,2.68,2.77)):Math.max(1-s(p,1,1.047),s(p,1.99,2.045))
  const phase=reduced?0:now*.001
  const lean=lerp(s(p,.92,1.68)*(1-s(p,2.53,2.9)),.84,lock)
  // Pitch the entire work surface once. Turn only around its normal so
  // all four feet, the contact shadows and the build plate stay registered.
  machine.rotation.set(display?0:.294,display?0:-.146+.155*lean,0,'XYZ')
  machine.position.y=display?0:narrow?-.395:-.005

  machine.updateWorldMatrix(true,false)
  const top=root.worldToLocal(machine.localToWorld(vec(0,.92,-.17)))
  // Clear a central flight corridor before the finished part leaves the bed.
  // The reels stay threaded for the second print and retrace on rewind.
  const parting=narrow?s(p,1.86,2.04):0
  const reelY=narrow?1.17:1.57
  targets.length=0
  const gap=Math.min(.92,3.02/plan.colors.length)
  spoolBank.forEach(({pivot,roll,feed,collar,lamp,glint},n)=>{
   const show=n<plan.colors.length
   pivot.visible=collar.visible=feed.pipe.visible=show
   glint.visible=false
   if(display)spoolBank[n].post.visible=show
   if(!show)return
   const active=n===slot,x=(n-(plan.colors.length-1)/2)
   const bob=.039*Math.sin(phase*1.7+n*1.92)
   const pull=weight[n]
   const wing=x<0?-1:1
   const tier=wing<0?n:plan.colors.length-1-n
   // The inner reel rises before it swings out, keeping both flanges clear.
   const rise=s(parting,0,.68)
   const swing=tier?s(parting,.28,1):parting
   pivot.position.set(lerp(x*gap,wing*1.41,swing),
    reelY+bob+.089*pull+parting*.06+rise*tier*.87,lerp(.015+.38*pull,-.16,parting))
   if(display){
    pivot.position.set(x*Math.min(.81,2.58/plan.colors.length),1.55,-.14)
    spoolBank[n].post.position.set(pivot.position.x,1.20,-.14)
   }
   targets.push([30+n,pivot,.31,.32])
   pivot.scale.setScalar(Math.min(.79,gap)*(.8+.2*pull)*(1-.14*parting))
   pivot.rotation.z=(n%2?-.11:.14)+.06*Math.sin(phase+n)+.12*Math.sin(pull*pi)
   // Retain the turns already unwound when the same color feeds a later band.
   const turns=plan.steps.reduce((v,id,b)=>v+(id===n+1?clamp((reverse?1:progress)*pal.length-b,0,1):0),0)
   if(display)pivot.rotation.z=0
   roll.rotation.y=turns*9+(reverse&&active?progress*9:0)+n*.71
   roll.thread.color.set(plan.colors[n]);lamp.material=active?mint:black
   collar.position.copy(top).add(vec(x*.215,.047*pull,0))
   const start=root.worldToLocal(pivot.localToWorld(vec(-wing*.302,-.16,.04)))
   const end=collar.position.clone()
   feed(start,start.clone().add(vec(-wing*.082,-.22,0)),end.clone().add(vec(x*.06,.166,.05)),end)
   glint.visible=active&&progress>0&&progress<1&&!reduced
   if(glint.visible)feed.curve.getPointAt((progress*19+phase*1.5)%1,glint.position)
  })
  const row=rows?.[layer-1]
  if(previous!==p){previous=p;settled=now}
  const elapsed=now-settled,printing=progress>0&&progress<1
  const pass=!reduced&&printing?s(elapsed,80,4100):0
  const fraction=sample?.fraction??(progress*6.78+pass)%1
  const point=row?samplePath(row,fraction):{x:center.x,y:center.y,travel:true,n:0}
  const tx=(point.x-center.x)*k,tz=-(point.y-center.y)*k+bedCenter
  // Move the cross rail with the nozzle so the bearings stay behind it.
  const headZ=lerp(tz,-.40,retract)
  rail.position.z=display?headZ:0
  head.position.set(lerp(tx,display?-.88:-.97,retract),0,display?0:headZ)
  const printY=bedY+lift*k+(point.travel?.023:.002)
  // Keep the filament bend below the overhead light on tall finished parts.
  rail.position.y=lerp(printY,display?Math.min(-.012,printY+.235+.115*(sample?.parked||0)):printY+.32,retract)
  saddle.position.y=rail.position.y
  trolley.position.x=head.position.x
  ram.position.z=(head.position.z-.29)/2;ram.scale.z=Math.abs(head.position.z+.29)+.036
  rotor.rotation.z=sample?.printing?now*.009:progress*183+pass*74
  tip.color.set(shade)
  const start=vec(0,.595,-.17),end=vec(head.position.x,rail.position.y+.45,headZ)
  const bend=vec(.14,.509,.015),lead=end.clone().add(vec(.09,.22,.03))
  if(display)lead.y=Math.min(.485,lead.y)
  if(!cached||!ready||!row){
   tube(start,bend,lead,end)
   wire(start.clone().add(vec(0,0,.027)),bend.clone().add(vec(0,0,.027)),lead.clone().add(vec(0,0,.027)),end.clone().add(vec(0,0,.027)))
  }
  const fb=front.geometry.boundingBox,fc=fb.getCenter(vec()),size=fb.getSize(vec())
  const span=narrow?1.36:2.16
  dock.position.set(narrow?0:-3.10,narrow?2.54:.54,narrow?0:.12)
  dock.rotation.set(-.12,narrow?.25:.37+.075*Math.sin(phase*1.8),-.085)
  dock.scale.setScalar(span/Math.max(size.x,size.y))
  outline.position.copy(fc).negate()
  ghost.uniforms.power.value=1-s(p,1.94,2.045)
  projection.visible=!display&&!paper&&ghost.uniforms.power.value>0
  if(display){
   dock.position.set(0,.94,1.72)
   // Use the width of the work area for landscape shells while
   // keeping portrait shells above the loose back.
   dock.scale.setScalar(Math.min(2.36/size.x,1.41/size.y))
   // Show both mating surfaces through the last bead. Turn back
   // during the lift, before the shells overlap in the camera view.
   dock.rotation.set(-.06,.14-pi*s(p,3.76,4.17),-.035,'YXZ')
  }
  const unload=s(p,2.71,2.79)*(1-s(p,2.85,3.06)),reach=s(p,2.79,3.12)
  const slide=s(p,2,2.078)*(1-s(p,2.114,2.17))
  bed.position.z=.57*(slide+unload)
  work.position.set(0,bedY+.002,bedCenter+bed.position.z)
  part.rotation.x=-pi/2;part.scale.setScalar(k)
  partMesh.position.set(-center.x,-center.y,-bounds.min.z)
  front.visible=!reverse&&progress>0&&p<=2.045
  if(back){back.visible=reverse&&progress>0&&p<=2.755;backMat.color.set(sample?.solid?0xe7ae57:shade)}
  if(sample?.printing&&layer===1){
   front.visible=false
   if(back)back.visible=false
  }
  m.heightLimit.value=p>=2?999:bounds.min.z+built
  ceiling.value=sample?.solid?10:bounds.min.z+built
  cap.visible=!!(display&&sample?.printing&&layer>1&&rows)
  if(cap.visible&&capped!==rows[layer-2]){
   capped=rows[layer-2]
   cap.geometry.dispose()
   cap.geometry=layerCap(reverse?backSource:partMesh.geometry,bounds.min.z+(layer===2?built/2:built-.04)+.00001)
   cap.position.copy(partMesh.position)
   cap.position.z+=bounds.min.z+built
   cap.material.color.set(pal[reverse?0:f.after.filter(n=>layer-1>n).length])
  }
  // All fitting poses share the CAD photo plane. The two shells pivot about
  // this origin so off-centre windows and portrait inserts remain aligned.
  const side=f.loading==='left',rotate=side?0:pi/2
  const join=s(p,4.56,5),fit=s(p,4.76,5),insert=s(p,5.48,6.36)
  const finish=s(p,6.45,7),turnBack=s(p,3.76,4.17)
  const rearView=s(p,4.55,4.73)*(1-s(p,5.01,5.38))
  const staging=s(p,5,5.36)*(1-s(p,6.42,7))
  const spanFit=narrow?1.86-(side?.63:.47)*staging:2.02-.23*staging
  // Fit both axes independently, leaving a lane for the incoming photo.
  // Use one uniform scale for all mating surfaces throughout registration.
  const joined=Math.min(2.62/size.x,2.46/size.y)
  const entryFit=Math.min((side?1.72:2.0)/size.x,(side?1.78:1.32)/size.y)
  const fitted=display?lerp(joined,entryFit,staging):spanFit/Math.max(size.x,size.y)
  const register=s(p,4.65,4.86)
  const loose=display?(side?1.69:1.31):narrow?1.7:2.1
  const backScale=lerp(loose/87.4,fitted,display?register:join)
  const yaw=pi-.31+.24*s(p,3,3.66)-3.26*turnBack-.69*Math.sin(pi*join)+.39*s(p,4.93,5.46)+.24*finish
  const bias=narrow?0:-2.15
  mount.position.set(lerp(narrow?0:-1.16,bias,join),lerp(narrow?.14:.08,narrow?.32:.05,join),2.43-.24*fit+.19*finish)
  if(side)mount.position.x+=(narrow?.48:.52)*staging
  else mount.position.y+=.55*staging
  if(display)mount.position.set(0,.08+.35*staging,1.85)
  mount.rotation.set(-.19+.09*join+.08*finish,yaw,.05*Math.sin(pi*join)-.043*finish,'YXZ')
  if(display){
   // Separate work areas until the back faces the viewer. Register in
   // XY first, then close along the shared normal with no lateral motion.
   mount.position.set((side?.49*staging:0)-.15*register,lerp(-.64,.20,register)+(side?0:.50)*staging,1.93)
   mount.rotation.set(-.10*(1-turnBack), (pi-.24+.20*s(p,3,3.66))*(1-turnBack)-pi*rearView+.23*finish,0,'YXZ')
  }
  mount.scale.setScalar(backScale)
  const lip=display?(side?7:-7):f.wideRight?8:-8
  const align=vec(-fc.x+(side?lip:0),-fc.y+(side?(display&&j===10?-.5:0):lip),f.photoZ-fc.z-.02).multiplyScalar(display?register:join)
  const offset=vec(0,0,sample?.solid?-7.78:-6.38).add(align).add(center.clone().applyAxisAngle(vec(0,0,1),rotate))
  const target=offset.multiplyScalar(backScale).applyQuaternion(mount.quaternion).add(mount.position)
  const spread=.41*Math.sin(pi*join)
  const normal=vec(0,0,1).applyQuaternion(mount.quaternion)
  target.addScaledVector(normal,-spread)
  if(display)target.addScaledVector(normal,spread)
  delivered.visible=p>2.045&&sample?.phase===undefined
  if(delivered.visible){
   const u=s(p,2.045,2.17),turn=s(p,2.088,2.17)
   front.updateWorldMatrix(true,false)
   delivered.position.copy(root.worldToLocal(front.localToWorld(fc.clone())))
   delivered.position.z+=1.17*s(p,2.045,2.094)
   delivered.position.lerp(dock.position,turn)
   delivered.position.y+=.16*Math.sin(u*pi)
   front.getWorldQuaternion(delivered.quaternion).premultiply(root.getWorldQuaternion(new T.Quaternion()).invert()).slerp(dock.quaternion,turn)
   const float=s(p,4.55,4.82)
   delivered.position.lerp(mount.position,float).addScaledVector(normal,spread*float)
   delivered.position.z+=.35*Math.sin(pi*float)
   delivered.quaternion.slerp(mount.quaternion,float)
   delivered.scale.setScalar(lerp(lerp(bedScale(size),dock.scale.x,turn),fitted,float))
   if(display&&p>=4.55){
    const lift=s(p,4.55,4.70),close=s(p,4.86,5)
    delivered.position.copy(dock.position).lerp(mount.position,register)
    // Keep the front facing away during registration. Close along the
    // shared normal and turn the bonded pair together for insertion.
    delivered.position.z=lerp(dock.position.z,mount.position.z,lift)
    delivered.position.addScaledVector(normal,.56*lift*(1-close))
    delivered.quaternion.copy(dock.quaternion).slerp(mount.quaternion,lift)
    delivered.position.addScaledVector(normal,.22*Math.sin(pi*lift))
    delivered.scale.setScalar(lerp(dock.scale.x,fitted,register))
   }
   delivered.children[0].position.copy(fc).negate()
  }
  separate=p<5
  transfer.visible=p>2.755&&!!back
  if(transfer.visible){
   back.visible=false
   back.updateWorldMatrix(true,false)
   seat.position.copy(center).negate()
   transfer.position.copy(root.worldToLocal(back.localToWorld(center.clone())))
   transfer.position.z+=1.28*s(p,2.755,2.82)
   transfer.position.lerp(target,reach)
   transfer.position.y+=(display?0:.34)*Math.sin(pi*reach)
   if(display){
    transfer.position.z=lerp(transfer.position.z,target.z,s(p,2.755,2.795))
   }
   back.getWorldQuaternion(transfer.quaternion).premultiply(root.getWorldQuaternion(new T.Quaternion()).invert()).slerp(mount.quaternion.clone().multiply(new T.Quaternion().setFromAxisAngle(vec(0,0,1),rotate)),reach)
   transfer.scale.setScalar(lerp(k,backScale,display?s(p,2.755,2.79):reach))
   magnets.forEach(({x,y,slug,halo},i)=>{
    const arrive=s(p,3.12,3.49),snap=s(p,3.49,3.64)
    const coast=1-arrive
    slug.visible=p>3.12
    if(sample?.solid){x*=30/36;y*=15/18}
    halo.position.set(x,y,-.24)
    slug.position.set(x+(x>0?1:-1)*coast*38,y+(i===2?-1:1)*coast*29,1.5-15*(1-snap)-5*coast)
    slug.rotation.set(coast*1.4,coast*2.2,.4*coast)
    halo.visible=arrive>.08&&snap<1
    halo.scale.setScalar(1+coast*.7+.28*Math.sin(pi*snap))
   })
  }
  const at=(p-4.18)/.085,gluePass=clamp(Math.floor(at),0,3)
  const depth=sample?.solid?7.4:6
  bottle.visible=p>4.12&&p<4.55
  beads.forEach(({trail,x,y},n)=>{
   const draw=s(at-n,0,.62)
   trail.position.z=depth
   trail.visible=draw>0&&p<4.96
   trail.scale.x=Math.max(.001,draw)
   if(gluePass!==n)return
   const next=beads[n+1],hop=next?s(at-n,.62,1):0
   const away=1-s(p,4.12,4.18)+s(p,4.49,4.55)
   bottle.position.set(lerp(x-5+10*draw,(next?.x??x)-5,hop)+away*85,
    lerp(y,next?.y??y,hop),depth+.65+9*Math.sin(pi*hop)+away*35)
  })
  photoGroup.visible=p>5
  if(photoGroup.visible){
   const fetch=s(p,5.03,5.36),gap=1-insert
   photoGroup.scale.setScalar(fitted)
   photoGroup.quaternion.copy(mount.quaternion)
   const entry=side?vec(f.wideRight?-104:-88,0,0):vec(0,-88,0)
   photoGroup.position.copy(origin).addScaledVector(entry,gap).multiplyScalar(fitted).applyQuaternion(mount.quaternion).add(mount.position)
   if(display)photoGroup.scale.multiplyScalar(fetch)
   else{
   photoGroup.position.x+=side?-4*(1-fetch):0
   photoGroup.position.y+=side?.29*(1-fetch):-4*(1-fetch)
   photoGroup.rotation.z+=.24*(1-fetch)
   }
   card.rotation.z=rotate;card.position.set(side?lip:0,side?(display&&j===10?-.5:0):lip,-.21)
   photo.position.set(0,0,0)
   targets.push([9,photo,.53,.44])
  }
  if(display){
   // Follow the counter arc from the lip of the printer to the assembly area.
   // Apply the same rigid transform to both halves and the inserted print.
   const carry=(obj,u)=>{
    if(!obj.visible||!u)return
    const arc=new T.Quaternion().setFromAxisAngle(vec(0,1,0),-83*pi/180*u)
    obj.position.z-=5.77+.96*u
    obj.position.applyQuaternion(arc)
    obj.position.z+=5.77
    obj.quaternion.premultiply(arc)
   }
   carry(delivered,s(p,2.096,2.17))
   carry(transfer,s(p,2.80,3.12))
   carry(photoGroup,1)
   const value=sample?.printing?Math.floor(100*(sample.layer-1+sample.fraction)/sample.total):100
   meter.setProgress(value)
  }
  strand.visible=!!row&&printing&&retract<.1
  if(strand.visible){
   strand.material.color.set(shade).multiplyScalar(display?1:2)
   let count=0
   const mark=(a,x=0,y=0,drop=0)=>trace.setXYZ(count++,(a.x-center.x+x)*k,bedY+lift*k+(display?.0025-drop:.006),-(a.y-center.y+y)*k+bedCenter)
   for(let l=1;l<=point.n;l++)if(!row.lines[l].travel){
    const a=row.lines[l-1],b=l===point.n?point:row.lines[l]
    if(!display){mark(a);mark(b);continue}
    const d=Math.hypot(b.x-a.x,b.y-a.y)
    if(!d)continue
    const dx=.21*(b.y-a.y)/d,dy=.21*(a.x-b.x)/d
    // Two sloping faces keep the crest at the nozzle even at grazing angles.
    const drop=Math.min(.18*k,.002)
    for(const sign of [-1,1]){
     mark(a);mark(b);mark(b,dx*sign,dy*sign,drop)
     mark(a);mark(b,dx*sign,dy*sign,drop);mark(a,dx*sign,dy*sign,drop)
    }
   }
   trace.needsUpdate=true;traceGeo.setDrawRange(0,count)
  }
  for(const [id,cap] of keys){
   const key=m.keys[id]||{pressed:-1000}
   const disabled=id===1&&step<=(paper?.02:1.015)||id===3&&step>=(paper?6.98:6.985)
   cap.userData.disabled=disabled
   if(id===1||id===3){
    const material=cap.children[0].material
    material.color.set(disabled?0x926f52:0xffdb97)
    material.emissiveIntensity=disabled?.05:1
    cap.children[1].material.opacity=disabled?.43:1
   }
   cap.position.z=disabled?.086:.108-(key.held?.042:.038*(1-s(now-key.pressed,0,180)))
  }
  lamps.forEach((o,i)=>o.material=i<=p*14/7?i%3===0?mint:warm:black)
  shot=cached&&ready&&row?{root,ready,index,keys,machine,head,trolley,work,strand,tube,wire,bank:spoolBank,narrow,lang:api.lang?.(),pal,f,reverse,rows,layer,k,center,bedY,printing:front.visible||back.visible,colors:plan.colors,slot,payload,lamps,bed,projection,dock,p}:null
  if(display||p>=2.92)return false
  if(paper)return !reduced&&printing&&elapsed<4100
  if(p<.77||p>2.91)return !reduced&&((printing&&elapsed<4100)||elapsed<1250)
  const load=p<=1,finished=p>=2&&p<2.17
  const title=load?t('LOAD','CARGA','CÀRREGA')+'   /   '+f.title:reverse?t('02   /   BACK','02   /   DORSO','02   /   DORS'):t('01   /   FRONT','01   /   FRENTE','01   /   FRONTAL')
  const detail=load?api.spools(plan.colors.length)+'   ·   PLA   ·   Ø '+api.fmt(.4)+' mm':finished?t('Clear the bed','Retira la pieza','Retira la peça'):reverse?t('Opaque PLA · No supports','PLA opaco · Sin soportes','PLA opac · Sense suports'):next?t('Swap after layer ','Cambia tras la capa ','Canvia després de la capa ')+next:t('Finish this color','Termina este color','Acaba aquest color')
  const status=load?t('Scroll to print','Desliza para imprimir','Llisca per imprimir'):t('LAYER ','CAPA ','CAPA ')+layer+' / '+(rows?.length||'…')+'   ·   '+api.name(shade)
  api.caption(title,detail,status)
  return !reduced&&((printing&&elapsed<4100)||elapsed<1250)
 }
 work.name="physical-build"
 const printLine=group(machine)
 printLine.add(strand)
 return {root,update,payload,get delivered(){return delivered},get backInFlight(){return transfer.visible?backInFlight:null},get separate(){return separate},
  loading(active){
   work.visible=printLine.visible=!active
   payload.visible=!active
  },get ready(){return ready},keys,targets,get subject(){return photoGroup.visible?[delivered.children[0],photo]:null},get shot(){return shot},seekSpool(id,p){
  const plan=recipe(api.colors(index))
  const stops=plan.steps.flatMap((step,b)=>step===id-29?[1+(b+.36)/plan.steps.length]:[])
  return stops.find(v=>v>p+.005)??stops[0]??p
 }}
}
