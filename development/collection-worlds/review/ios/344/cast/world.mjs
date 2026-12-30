let backMount,flatBack
import {Shape,Extrude,Renderer,Scene,Camera,V,Group,Mesh,Box,Cone,Standard,Basic,Sun,Sky,Lamp,Texture,Geometry,Attribute,Plane} from '../island-engine.js?v=222'
import {loop,others,budgets,slot} from '../study/room-plan.mjs?v=278'
import {paletteStore,tray,sample} from '../study/materials.mjs'
import {printImage} from '../study/film.mjs'
import {editFilm} from '../study/instant.mjs'
import {mountDepth,clamp,smooth,count,pier,seal,open} from './path.mjs?v=269'
import {gantry,casting,chapters,batch,tooling,directMold} from './foundry.mjs?v=338'
window.castRoom=true
const $=id=>document.getElementById(id),canvas=$('cast'),query=new URLSearchParams(location.search),host=query.get('host')
const tide=document.body.dataset.room==='greco-roman',collection=tide?'greco-roman':'brutalist'
const folder=tide?'./greco/':'./cast/'
const manifest=window.roomManifest??=fetch('./worlds.json').then(r=>r.json())
let entryMaps=tide?Promise.all(['doors','portico','dolphins','spring'].map(n=>texture('./greco/'+n+'.webp'))):null
const worlds=await manifest,plan=loop(worlds.find(w=>w.id===collection).stops)
const handheld=tide&&matchMedia('(pointer:coarse), (max-width: 740px)').matches
const render=new Renderer({canvas,alpha:true,antialias:true}),scene=new Scene(),cam=new Camera(53.130102,1,.04,tide?220:70)
render.localClippingEnabled=true
const add=(p,o,x=0,y=0,z=0)=>{p.add(o);o.position.set(x,y,z);return o}
const group=(p,...args)=>add(p,new Group(),...args)
const box=new Box(),cube=group(scene),room=group(scene),wall=group(room,0,0,-5),bench=group(room,4,-.92,0)
bench.rotation.y=-Math.PI/2
const solid=(p,m,x,y,z,w,h,d,g=box)=>{const o=add(p,new Mesh(g,m),x,y,z);o.scale.set(w,h,d);return o}
const map=await texture(tide?'./greco/stone.webp':'./cast/formwork.webp').catch(()=>null)
if(map){map.wrapS=map.wrapT=1000;map.anisotropy=2}
const stone=color=>new Standard({color,map,roughness:.94})
const light=stone(0xfffaf0),mid=stone(0xcac6c0),dark=stone(0x847e76),black=stone(0x25231f)
const hot=new Basic({color:0xff772c}),white=new Basic({color:0xffe6bc})
const sun=add(scene,new Sun(0xffebce,2),-4,7,3),sky=add(scene,new Sky(0xe4eeff,0xdac6af,1.8))
const lamp=add(cube,new Lamp(0xff963b,tide?.08:.65,1.8),.284,.27,-.28)
function polygon(points){
 const s=new Shape();s.moveTo(...points[0]);for(const pt of points.slice(1))s.lineTo(...pt)
 s.closePath();return s
}
const oct=(s,c)=>polygon([[-s+c,-s],[s-c,-s],[s,-s+c],[s,s-c],[s-c,s],[-s+c,s],[-s,s-c],[-s,-s+c]])
function cut(s,d,b=.012){
 const g=new Extrude(s,{depth:d,bevelSegments:1,bevelThickness:b,bevelSize:b,curveSegments:8})
 g.translate(0,0,-d/2)
 const {position:p,normal:n,uv}=g.attributes
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
  uv.setXY(i,.5+.49*(Math.abs(n.getX(i))>.65?z:x),.5+.49*(Math.abs(n.getY(i))>.65?z:y))
 }
 return g
}
function vault(x,y,w,h){
 const s=new Shape()
 s.moveTo(x,y);s.lineTo(x+w,y);s.lineTo(x+w,y+h-w/2)
 s.absarc(x+w/2,y+h-w/2,w/2,0,Math.PI,false);s.closePath();return s
}
// Upload at most one panorama between approach frames. Never gate
// readiness on this queue. The room draws any remaining maps normally.
let approachMaps=[]
function queueMaps(maps){
 if(!query.has('room')&&!reduce)approachMaps=maps
}
const baths=tide?await (await import('../greco/bath.mjs?v=347')).bath({pause:loadYield,queueMaps,entryMaps,cube,room,solid,add,group,texture,light,mid,dark,white,map}):null
if(!tide){
const shell=oct(.985,.287)
const arch=polygon([[-.62,-.753],[.666,-.753],[.666,.69],[.45,.69],
 ...Array.from({length:18},(_,j)=>{const a=(j+1)*Math.PI/36;return [.45-1.07*Math.sin(a),-.38+1.07*Math.cos(a)]})])
shell.holes.push(arch)
shell.holes.push(polygon([[.775,-.38],[.9,-.38],[.9,-.12],[.775,-.12]]))
add(cube,new Mesh(cut(shell,1.26),light))
const rear=oct(.975,.287)
rear.holes.push(vault(.055,-.074,.44,.665))
add(cube,new Mesh(cut(rear,.16),dark),0,0,-.725)
add(cube,new Mesh(cut(vault(.05,-.08,.45,.68),.02,.001),white),0,0,-.835)
solid(cube,hot,.838,-.25,.25,.13,.26,.04)
for(let i=0;i<11;i++){
 const h=(i+1)*.063
 solid(cube,hot,-.295+i*.062,-.751+h,.616-i*.105,.548,.004,.006)
 solid(cube,mid,-.295+i*.062,-.748+h/2,.56-i*.105,.548,h,.106)
}
solid(cube,mid,.33,-.43,-.554,.64,.734,.17)
for(let i=0;i<3;i++)solid(cube,black,-1.001,-.15,-.36+i*.26,.002,.81,.083)
}
const piers=[],plumes=[],dust=await texture('./cast/dust.png').catch(()=>null)
if(!tide){
const puff=new Plane(1,1)
const core=cut(oct(.5,.019),1,.005)
const notch=polygon([[-.5,-.5],[-.5,.5],[.5,.5],[.5,.13],...Array.from({length:13},(_,i)=>[.5-.62*Math.cos(i*Math.PI/24),-.5+.62*Math.sin(i*Math.PI/24)])])
const elbow=polygon([[-.5,.5],[-.14,.5],[-.14,-.095],[.5,-.095],[.5,-.5],[-.5,-.5]])
const cradle=polygon([[-.5,-.5],[.5,-.5],[.5,.5],...Array.from({length:17},(_,i)=>[.325*Math.cos(i*Math.PI/16),.5-.57*Math.sin(i*Math.PI/16)]),[-.5,.5]])
const profiles=[cut(notch,1),core,cut(elbow,1),cut(cradle,1),core,core]
for(let i=0;i<count(2);i++){
 const p=group(scene);piers.push(p)
 plumes.push(add(scene,new Mesh(puff,new Basic({map:dust,transparent:true,depthWrite:false,color:0xe1d6be}))))
 const geo=profiles[i]||core
 const variation=geo.clone(),uv=variation.attributes.uv
 for(let j=0;j<uv.count;j++)uv.setXY(j,uv.getX(j)*(1.63+.23*(i%3))+.15*(i%5),uv.getY(j)*1.6+.117*(i%4))
 add(p,new Mesh(variation,[mid,light,mid,light,dark,mid,light,mid,dark][i%9]))
 if(i===1||i===7||i===12||i===18)for(let k=-2;k<=2;k++)
  solid(p,light,k*.19,0,.549,.124,.984,.15)
 if(i===5||i===10||i===15){
  solid(p,mid,0,-.22,.535,.97,.52,.11)
 }
}
}
// Each face is authored in local coordinates. Its inward normal points to the centre.
const faces=[0,1,2].map(i=>{
 const face=group(room);face.rotation.y=-plan.bearing(i);return face
})
const picker=faces[2],deck=group(picker)
faces[1].add(bench);bench.rotation.y=0;bench.position.set(0,-1.03,tide?-baths.benchDepth:-4.04)
let dayWall,nightWall,art,footDay,footNight,relief,contact,finishDay,finishNight
function finishRoom(){
 if(tide)return art??=baths.load(faces,shade,patch)
  .then(()=>lighting()).catch(error=>{art=null;throw error})
 return art??=Promise.all(['day','night','plinth','plinth-dark','relief','contact','finish-day','finish-night'].map(name=>texture('./cast/'+name+'.webp').catch(()=>map))).then(maps=>{
 ;[dayWall,nightWall,footDay,footNight,relief,contact,finishDay,finishNight]=maps;lighting();skin.needsUpdate=true
})}
const foot=new Basic({map}),skin=new Basic({map}),ceiling=new Basic(),strip=new Basic(),fixture=new Standard({color:0x28272a})
const beams=[],spots=[],stands=[],tiles=[]
const finish=new Basic({map}),slab=new Basic({map})
// Small insets keep neighbouring atlas strips out of the mip footprint.
function surface(parent,index,x,y,z,w,h,flat=true){
 const g=new Plane(1,1),uv=g.attributes.uv
 for(let i=0;i<uv.count;i++)uv.setXY(i,.01+uv.getX(i)*.98,1-(index+.023+.954*(1-uv.getY(i)))/4)
 const o=add(parent,new Mesh(g,finish),x,y,z);o.scale.set(w,h,1)
 if(flat)o.rotation.x=-Math.PI/2
 return o
}
const lightPool=()=>new Basic({map:dust,transparent:true,opacity:.64,depthWrite:false,color:0xffae5b})
const pool=lightPool(),shade=new Basic({map:dust,transparent:true,opacity:.9,depthWrite:false,color:0x100b09})
function patch(parent,mat,x,y,z,w,h){
 const o=add(parent,new Mesh(new Plane(w,h),mat),x,y,z);o.rotation.x=-Math.PI/2;return o
}
if(!tide){
solid(room,dark,0,-2.49,0,19,.14,21)
for(let i=0;i<3;i++){
 const joint=group(room);joint.rotation.y=-plan.bearing(i+.5)
 solid(joint,dark,0,0,-9.12,1.58,5.6,.68)
 solid(joint,black,0,0,-8.768,.36,5.6,.055)
 solid(joint,strip,0,0,-8.73,.038,5.37,.024)
 for(const dir of [-1,1])solid(joint,mid,dir*.44,0,-8.61,.39,5.6,.43)
 batch(joint)
}
// Tie the pieces from the entrance into the two side abutments.
for(const dir of [-1,1]){
 solid(room,dark,dir*6.19,0,-2.82,.45,5.6,4.14)
 solid(room,black,dir*5.91,0,-.8,.19,5.6,.11)
 solid(room,strip,dir*5.806,0,-.8,.022,5.27,.048)
}
solid(room,black,0,2.88,0,19,.16,21)
for(const [id,f] of faces.entries()){
 // Each centre bay is flanked by abutting shuttered panels to the two corners.
 for(const k of [-1,0,1]){
  if(k)solid(f,mid,5.975*k,0,-5.24,6.11,5.62,.24)
  if(!k)add(f,new Mesh(new Plane(5.86,5.64),skin),0,0,-5.115)
 }
 solid(f,black,0,-2.35,-5.057,17.65,.15,.15)
 solid(f,strip,0,-2.266,-4.973,17.65,.022,.03)
 solid(f,fixture,0,2.66,-3.58,4.84,.18,2.73)
 solid(f,ceiling,0,2.556,-3.58,4.66,.025,2.55)
 for(const dir of [-1,1]){
  const beam=group(f,dir*2.52,2.61,-3.58)
  solid(beam,mid,0,0,0,.4,.37,4.4);solid(beam,strip,0,-.19,0,.045,.02,4.25)
  beams.push(beam)
 }
 for(let j=-1;j<=1;j++){
  const p=group(f,j*1.84,2.43,-4.57)
  solid(p,fixture,0,0,0,.21,.26,.21,new Cone(.5,.5,1,16))
  solid(p,white,0,-.132,0,.162,.014,.162,new Cone(.5,.5,1,16))
  if(id===2)spots.push(p)
  if(j===0&&id!==2)surface(f,0,0,-2.417,-3.833,6.96,2.55)
 }
}
}
if(!tide)solid(picker,slab,0,-2.08,-3.87,6.35,.83,2.41)
if(!tide)solid(picker,strip,0,-1.714,-2.66,6.35,.018,.02)
for(let j=0;j<4;j++){
 const p=group(picker,0,0,-4.18);stands.push(p)
 if(tide)continue
 solid(p,mid,0,-1.671,0,1,2.17,.91)
 add(p,new Mesh(new Plane(.998,2.165),foot),0,-1.671,.457)
 solid(p,strip,0,-2.723,.456,.926,.011,.01)
 solid(p,fixture,0,-.58,0,.82,.024,.72)
 solid(p,strip,0,-.566,0,.82,.012,.72)
 solid(p,black,0,-.556,0,.75,.012,.65)
 tiles.push(surface(deck,1,0,-1.662,-3.525,1,1.71))
 patch(p,pool,0,-.536,0,1.56,1.3)
 patch(p,shade,0,-.524,0,1.18,.96)
}
function arrange(){
 const pitch=Math.min(a*.245,.317)*5.22
 for(let i=0;i<4;i++){
  const p=stands[i]
  p.position.x=(i-1.5)*pitch;p.scale.x=pitch*.67;p.scale.z=.78
  p.scale.y=((tide?1.87:1.664)-.56*pitch)/(tide?3.41:2.224);p.position.y=-.56*pitch+(tide?.46:.536)*p.scale.y
  if(tide)continue
  tiles[i].position.x=p.position.x;tiles[i].scale.x=pitch
  if(spots[i])spots[i].position.x=(i-1)*pitch*1.45
 }
}
// Batch within each bay so hidden bays remain independently culled.
for(const stand of stands)batch(stand)
for(const f of faces)batch(f)
const lights=faces.map(f=>add(f,new Lamp(0xffeed9,10,7),0,2.19,-3.05))

// Move the workshop light and camera by the bench setback. Return to
// the pool centre before the adjoining gallery or picker comes to rest.
const setback=-bench.position.z-4.04
lights[1].position.z-=setback
let focus=0,printing=0
function look(){
 cam.rotation.order='YXZ'
 cam.rotation.set(-focus*.84-printing*(tide?.23:.49),-plan.bearing(t),0)
 const scale=bench.scale.x
 cam.position.set((.359*focus-.243*printing)*scale,
   focus*(-1.03+.668*scale)+printing*(-1.03+(tide?.68:.598)*scale),
   focus*(-4.04+.545*scale)+printing*(-4.04+(tide?1.24:.82)*scale))
 if(tide)cam.position.z-=setback*smooth(1-Math.abs(t-plan.target(t,'workshop')))
 cam.position.applyAxisAngle(new V(0,1,0),-plan.bearing(1))
 // Reserve the instruction panel's side of the viewport during close-ups.
 const amount=focus+printing
 if(amount&&W&&H){
  const portrait=W<=H
  const pad=portrait?.16*focus+.095*printing:0
  const dx=portrait?0:Math.min(180,W*(H<=510?.20:.16))*amount
  const dy=portrait?Math.min(146,H*.19)*focus+(tide?H*.152:Math.min(84,H*.12))*printing:0
  cam.setViewOffset(W,H,dx-W*pad/2,dy*(1+pad)-H*pad/2,W*(1+pad),H*(1+pad))
 }else if(cam.view?.enabled)cam.clearViewOffset()
}
// Scale the complete mount about the viewer, preserving its projection.
if(tide){wall.scale.setScalar(1.075);wall.position.z=-5*1.075}
const launchTime=performance.now()
const draw=()=>{
 if(composing||window.castCovered)return
 if(tide&&ready&&!reduce&&!leaving&&time>seal){
  const seconds=(performance.now()-launchTime)/1000
  baths.sail(seconds)
 }
 if(!leaving&&ready&&time>=4.5&&(turning||drag?.moved||canvas.dataset.view==='picker')){
  if(turning||drag?.moved)projectLake()
  else if(tide&&lake)lake.style.opacity=orbAlpha()
  projectFourth()
  if(tide){
   const opacity=orbAlpha()
   for(const {globe} of gates){
    if(!globe.visible)continue
    const base=globe.userData
    if(base.revealStart==null)base.revealStart=performance.now()
    const blend=reduce?1:smooth((performance.now()-base.revealStart)/280)
    globe.material.opacity=opacity*blend*(base.posterWeight??1)
    if(globe.children[0])globe.children[0].material.opacity=opacity*blend*(1-(base.posterWeight??1))
   }
  }
 }
 OrbMotion.clearStationInset()
 if(canvas.dataset.view!=='picker'||leaving){render.render(scene,cam);return}
 const undo=gates.map(({a,globe})=>OrbMotion.accent(a,globe))
 const gate=gates.find(g=>g.globe.userData.station)
 const station=!drag?.moved&&!turning&&gate&&OrbMotion.stationInset(gate.a,gate.globe,render)
 try{render.render(scene,cam)}finally{if(station)station.visible=true;for(const restore of undo)restore?.()}
}
let time=-1,ready=false,started=false,t=0,goal=0,detail=false,index=0,step=0,frames=[],pose,kit,selected,lesson,animation=0
let W,H,a,night=collectionTheme.night
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches
async function texture(src,raw=false){
 const img=new Image();img.src=src;await img.decode()
 const tex=new Texture(!raw&&src.includes('?v=254')?printImage(img):img);tex.colorSpace='srgb';tex.needsUpdate=true;return tex
}
let twilight=Number(night),skyJob=0,workLight
// Reuse the mounted finish for diffuse bounce from the floor. Give the
// lowest row most of the fill, without lighting the room or the print.
function reliefLight(){
 for(const {front,pivot} of frames){
  const lower=smooth(.5-pivot.position.y*.32)
  if(front.material.edgeLight)front.material.edgeLight.value=twilight
  front.material.lightMapIntensity=(tide?.13:.04)+twilight*(.09+.42*lower)
 }
}
const outsideSky=sky.color.clone(),outsideGround=sky.groundColor.clone()
const outsideSun=sun.color.clone(),outsideDirection=sun.position.clone().normalize()
function lighting(){
 reliefLight()
 const inside=time>=seal
 const approach=tide?smooth((time-seal+.68)/1.36):Number(inside)
 baths?.lighting(twilight)
 if(tide&&started){
  lamp.intensity=.08*(1-smooth((time-seal+.5)/.5))
  lamp.visible=!inside
 }
 // The preview has its own sun. Inside, fill represents bounced fixture light.
 sun.intensity=(1-approach)*(night?.66:2.05)
 sky.intensity=night?.58+approach*((tide?.8:.36)-.58):1.75
 sky.color.set(inside?(night?0xc0cffa:0xfff9f2):0xe4eeff)
 sky.groundColor.set(inside?(night?0x76513b:0xe1d6c6):0xdac6af)
 slab.color.set(night?0x494754:0xf1f0e5)
 finish.map=(night?finishNight:finishDay)||map
 foot.map=(night?footNight:footDay)||map
 skin.map=(night?nightWall:dayWall)||map
 ceiling.color.set(night?0x252326:0xfff9eb)
 strip.color.set(night?0xff942f:0xffd69a)
 for(const [i,l] of lights.entries()){
  l.color.set(night?(tide?0xffcf91:0xff983e):0xfff2dc)
  l.intensity=(night?[11,8,6]:[20,15,12])[i]
  if(tide){
   const glow=smooth((twilight-.43)/.39)
   l.color.setRGB(1,.9-.27*glow,.74-.49*glow)
   l.intensity=smooth((time-seal)/.45)*.54*([20,15,12][i]*(1-twilight)+[11,8,6][i]*glow)
  }
 }
 if(tide){
  const v=twilight,warm=Math.sin(Math.PI*v)
  const beam=baths.orbit.beam.value
  sun.position.set(beam.x,.38*beam.z,-beam.y)
  sun.intensity=(1.03-.78*v)*baths.orbit.source.value.z
  sun.color.setRGB(1-.42*v,.88-.20*v-.27*warm,.69+.31*v-.45*warm)
  sky.intensity=1.13-.58*v-.22*warm
  sky.color.setRGB(1-.47*v, .95-.32*v-.19*warm, .89+.09*v-.44*warm)
  sky.groundColor.setRGB(.75-.58*v,.65-.56*v,.54-.49*v)
  // Keep the illumination continuous on surfaces shared across the crossing.
  const exterior=1-approach
  sun.position.normalize().lerp(outsideDirection,exterior)
  sun.color.lerp(outsideSun,exterior)
  sun.intensity=sun.intensity*approach+exterior*(night?.66:2.05)
  sky.intensity=sky.intensity*approach+exterior*(night?.58:1.75)
  sky.color.lerp(outsideSky,exterior)
  sky.groundColor.lerp(outsideGround,exterior)
  strip.color.setRGB(.27+v,.18+.43*v,.07+.16*v)
  if(workLight)workLight.intensity=.12+.64*smooth((v-.44)/.39)
 }

}
function theme(n){
 night=n
 cancelAnimationFrame(skyJob)
 const origin=twilight,delta=Number(n)-origin
 const duration=tide&&ready&&!reduce&&time>=4.5?Math.abs(delta)*2350:0
 const start=performance.now()
 function progress(now){
  const u=duration?smooth((now-start)/duration):1
  twilight=origin+delta*u
  lighting();draw()
  if(u<1)skyJob=requestAnimationFrame(progress)
 }
 progress(start)
 if(ready&&time>=4.5)shelf(canvas.dataset.view!=='picker')
}
function place(){
 const [x,y,d]=host?slot(host,W,H,collection):[W*.5,H*.5,.71*Math.min(W,H)]
 if(tide){lighting();baths.travel(time,W,H,x,y,d*(host&&frameElement?.entryScale||1),cam,reduce?0:(performance.now()-launchTime)/1000);return}
 const s=smooth(time/2.26),depth=5.8-2.19*s
 cube.position.set((x-W/2)*depth/H*(1-s),(H/2-y)*depth/H*(1-s),-depth)
 cube.scale.setScalar(.375*d*5.8/H*(1-s)+s*.77)
 const pitch=host?Math.atan(.5-y/H)+.115:-.105
 const yaw=.54+Math.atan((W*.5-x)/H)
 cube.rotation.set(pitch+(.105-pitch)*s,yaw-(yaw+.1)*s,0)
 const covered=time>=seal
 lighting()
 cube.visible=!covered;room.visible=covered
 piers.forEach((p,i)=>{
  p.visible=time>=0&&i<count(a)
  const mist=plumes[i];mist.visible=false
  if(!p.visible)return
  const [x,y,z,w,h,d,yaw,tilt,age]=pier(i,a,time)
  if(dust&&!reduce&&age>=0&&age<.37){
   const f=age/.37
   mist.visible=true
   mist.position.set(x+w*(i%2?.24:-.24),y-.5*h+.039*f*(-z),z+d*.66)
   mist.scale.set(w*(.55+f*1.16),-z*(.048+.135*f),1)
   mist.material.opacity=.52*(1-f)**2
  }
  p.rotation.set(tilt,yaw,0)
  p.position.set(x,y,z);p.scale.set(w,h,d)
 })
 beams.forEach((b,i)=>b.position.y=2.61+1.6*(1-smooth((time-2.33-.061*i)/1.45)))
 cam.position.z=0
 room.position.z=covered?-2.45*(1-smooth((time-seal)/(4.5-seal))):0
 cam.fov=53.130102+(64-53.130102)*smooth((time-open)/1.9);cam.updateProjectionMatrix()
}
function resize(){
 if(!innerWidth||!innerHeight)return;W=innerWidth;H=innerHeight
 a=W/H;arrange();cam.aspect=a;cam.updateProjectionMatrix()
 // Crop the idle render target to the cube. Keep the same camera rays.
 if(host&&!started){
  const [x,y,d]=slot(host,W,H,collection),side=Math.ceil(d*1.32)
  const left=Math.round(x-side/2),top=Math.round(y-side/2)
  cam.setViewOffset(W,H,left,top,side,side)
  Object.assign(canvas.style,{position:'absolute',left:left+'px',top:top+'px',width:side+'px',height:side+'px'})
  render.setDrawingBufferSize(side,side,Math.min(devicePixelRatio,3,Math.sqrt(budgets.previewPixels)/side))
  place();draw();return
 }
 // Camera framing and the DOM crop have independent lifetimes. look()
 // may already have cleared the lens before the first full-room draw.
 if(cam.view?.enabled)cam.clearViewOffset()
 if(canvas.style.position==='absolute'){
  for(const key of ['position','left','top','width','height'])canvas.style.removeProperty(key)
 }
 const cap=detail&&zoom===1&&Math.min(W,H)>720?Math.min(3500000,W*H*4):time<4.5?Math.min(660000,budgets.pixelCount):budgets.pixelCount
 render.setDrawingBufferSize(W,H,Math.min(devicePixelRatio,2,Math.sqrt((handheld&&!detail?Math.min(cap,900000):cap)/(W*H))))
 place();layout();if(ready)look()
 // A paused print has no animation tick to rescale its world-space clip plane.
 if(canvas.dataset.view==='workshop'&&runStep)applyPose(kit,mould,program[step],progress)
 draw()
}
let reelRack
const galleryGain=tide?1.23:1.38
const store=paletteStore(tide?'tide.palette':'cast.palette',tide?['#eed5ad','#856241']:['#bab4aa','#45443f'],get=>{
 for(const f of frames){const pair=get(f.key);f.front.material.color.set(pair[0]).multiplyScalar(galleryGain);f.back.material.color.set(pair[1])}
 if(reelRack){
  const pair=get(frames[index].key)
  reelRack.userData.setPair(pair)
  if(kit?.userData.design===index){
   kit.children[0].children[0].material.color.set(pair[0])
   kit.children[1].material.color.set(pair[1])
  }
 }
 sample($('finish'),get(detail?frames[index].key:null));draw()
})
const colors=tide?[['Ivory','#eed5ad'],['Bronze','#856241'],['Parian','#f5f2e9'],['Lapis','#174663'],['Verdigris','#70afa2']]:[['Chalk','#e4dfd4'],['Concrete','#bab4aa'],['Graphite','#45443f'],['Oxide','#ac472c'],['Signal','#ff611c']]
const choose=tray({brand:tide?'tide':'cast',rows:[['Front',colors],['Back',colors]],sets:tide?[['Delos',0,1],['Paros',2,3],['Nereid',4,1]]:[['Cast',1,2],['Kiln',3,0],['Signal',2,4]],store,control:$('finish')})
$('finish').onclick=()=>detail?choose(frames[index].key,frames[index].title):choose()
const paperStock=new Standard({color:0xf9f4e3,roughness:.7})
const reverse=new Standard({color:0x342f30,roughness:.51})
function backing(film,wide,stockOffset){
 // The image sits 7.05 mm off centre in the untrimmed instant print.
 const stock=solid(film,paperStock,stockOffset?stockOffset[0]/1000:wide?.00705:0,stockOffset?stockOffset[1]/1000:wide?0:-.00705,-.0002,wide?.086:.054,wide?.054:.086,.00034)
 stock.name='Instant paper'
 solid(film,reverse,0,0,-.00040,wide?.063:.047,wide?.047:.063,.00005)
}
// Project the actual front onto the tile once. Each scanline follows the
// outer profile, including the arch, pediment and the steps at the plinth.
// The mounted photograph closes the inner opening.
function bathContact(front){
 const g=front.geometry,b=g.boundingBox,p=g.attributes.position
 const canvas=document.createElement('canvas')
 const n=128
 canvas.width=canvas.height=n
 const ctx=canvas.getContext('2d')
 const left=new Float32Array(n).fill(n),right=new Float32Array(n)
 const sx=n/(1.39*(b.max.x-b.min.x)),sy=n/(1.39*(b.max.y-b.min.y))
 const cx=(b.min.x+b.max.x)/2,cy=(b.min.y+b.max.y)/2
 const indices=g.index.array
 for(let k=0;k<indices.length;k+=3){
  for(let j=0;j<3;j++){
   const a=indices[k+j],d=indices[k+(j+1)%3]
   const y0=n/2+(cy-p.getY(a))*sy,y1=n/2+(cy-p.getY(d))*sy
   if(y1===y0)continue
   const x0=n/2+(p.getX(a)-cx)*sx,step=(p.getX(d)-p.getX(a))*sx/(y1-y0)
   for(let y=Math.ceil(Math.min(y0,y1)-.5);y+.5<Math.max(y0,y1);y++){
    const x=x0+(y+.5-y0)*step
    left[y]=Math.min(left[y],x);right[y]=Math.max(right[y],x)
   }
  }
 }
 ctx.beginPath()
 for(let y=0;y<n;y++)if(right[y]>left[y])ctx.rect(left[y]-n,y,right[y]-left[y],1)
 ctx.shadowOffsetX=n;ctx.shadowColor='black';ctx.shadowBlur=5;ctx.fill()
 const texture=new Texture(canvas);texture.needsUpdate=true
 return texture
}
async function loadYield(){
 if(globalThis.scheduler?.yield)return globalThis.scheduler.yield()
 if(typeof setTimeout==='function')return new Promise(resolve=>setTimeout(resolve,0))
}
async function loadPhotos(){
 const catalog=await fetch(folder+'catalogue.json').then(r=>r.json())
 // Decode concurrently, then give the browser a paint opportunity
 // between the individual instant-film pixel passes.
 const photos=await Promise.all(catalog.map((_,i)=>texture(folder+i+'.webp?v=254',true)))
 for(const photo of photos){
  await loadYield()
  photo.image=printImage(photo.image)
  // Upload each developed print once, before the whole wall becomes visible.
  if(typeof render!=='undefined'&&!reduce)render.initTexture?.(photo)
 }
 return {catalog,photos}
}
async function load(){
 const [bin,{catalog,photos}]=await Promise.all([
  fetch(folder+'frames.bin').then(r=>r.arrayBuffer()),
  loadPhotos(),
  finishRoom()
 ])
 const dv=new DataView(bin);let off=0
 function decodeVertices(bin,start,length){
  const packed=new Int16Array(bin,start,length),out=new Float32Array(length)
  for(let i=0;i<length;i++)out[i]=packed[i]/250000
  return out
 }
 function piece(p){
  const n=dv.getUint32(off,true),k=dv.getUint32(off+4,true),geo=new Geometry()
  geo.setAttribute('position',new Attribute(decodeVertices(bin,off+8,n*3),3))
  geo.setIndex(new Attribute(new Uint16Array(bin,off+8+n*6,k),1));off+=8+n*6+2*k
  geo.computeVertexNormals();geo.computeBoundingBox()
  return add(p,new Mesh(geo,new Standard({flatShading:true,roughness:.86})))
 }
 // A malformed frame can fail partway through a previous attempt.
 wall.clear();$('targets').replaceChildren()
 const assembled=[]
 for(const [i,{title,key,photo,stock,loading}] of catalog.entries()){
  if(i)await loadYield()
  const pivot=group(wall),body=group(pivot),front=piece(body),back=piece(body)
  const bounds=front.geometry.boundingBox,size=bounds.getSize(new V())
  const pos=front.geometry.attributes.position,uv=new Float32Array(2*pos.count)
  const span=Math.max(size.x,size.y)*1.14,c=bounds.getCenter(new V())
  for(let j=0;j<pos.count;j++){
   uv[2*j]=.5+(pos.getX(j)-c.x)/span
   uv[2*j+1]=.5+(pos.getY(j)-c.y)/span
  }
  front.geometry.setAttribute('uv',new Attribute(uv,2))
  {
   // Deepen the grooves under the fins and cornices. The concrete
   // atlas already includes some occlusion. Keep the print unlit.
   const shade=new Uint8Array(3*pos.count)
   for(let j=0;j<pos.count;j++){
    const depth=(bounds.max.z-pos.getZ(j))/size.z
    const relief=255-(tide?84:54)*smooth(depth*1.85)
    if(tide){
     // Oblique warm bounce on upper bevels, cooler shade beneath.
     const normals=front.geometry.attributes.normal
     const edge=normals.getY(j)*.82-normals.getX(j)*.46
     const value=relief*(.92+.19*edge)
     shade[3*j]=Math.min(255,Math.round(value+9))
     shade[3*j+1]=Math.min(255,Math.round(value+4))
     shade[3*j+2]=Math.min(255,Math.round(value))
    }else shade.fill(Math.round(relief),3*j,3*j+3)
   }
   front.geometry.setAttribute('color',new Attribute(shade,3,true))
   front.material.vertexColors=true
  }
  bounds.getCenter(body.position).multiplyScalar(-1)
  const rear=body.position.z+Math.min(bounds.min.z,back.geometry.boundingBox.min.z)
  const [x,y,z,w,h]=photo.map(x=>x*.001),map=photos[i]
  map.repeat.set(Math.min(1,w/h),Math.min(1,h/w));map.offset.set((1-map.repeat.x)/2,(1-map.repeat.y)/2)
  const film=add(body,new Mesh(new Plane(w,h),new Basic({map})),x,y,z)
  backing(film,w>h,stock);film.userData.loading=loading
  const shadow=add(pivot,new Mesh(new Plane(size.x*1.39,size.y*1.39),new Basic({transparent:true,depthWrite:false,opacity:.97})),0,-.0016,-.014)
  const btn=document.createElement('button');btn.ariaLabel=title;btn.onclick=()=>inspect(i);$('targets').append(btn)
  btn.onpointerenter=ev=>{if(ev.pointerType==='mouse')highlight(i)}
  btn.onfocus=()=>highlight(i)
  btn.onblur=btn.onpointerleave=()=>highlight(-1)
  assembled.push({pivot,body,front,back,rear,film,shadow,btn,title,key,size,lift:0})
  if(tide)shadow.material.map=bathContact(front)
 }
 frames=assembled
 frames.forEach(({shadow,front},i)=>{
  if(!tide)shadow.material.map=contact===map?dust:contact
  if(contact===map)shadow.material.opacity=.45
  if(tide){
   front.material.map=map;frames[i].tile=map
   // The photographed relief shares one shader. Restrict grazing light
   // to the bevels, leaving flat faces, the photograph and tiles alone.
   const edgeLight=front.material.edgeLight={value:0}
   front.material.onBeforeCompile=shader=>{
    shader.uniforms.uDusk=edgeLight
    shader.fragmentShader='uniform float uDusk;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
     float bronze=smoothstep(.15,.83,normal.y);
     float waterEdge=smoothstep(.35,.94,abs(normal.x));
     outgoingLight+=uDusk*(vec3(.26,.143,.05)*bronze+vec3(.036,.071,.092)*waterEdge);
     #include <opaque_fragment>`)
   }
   return
  }
  if(!relief||relief===map)return
  const tile=relief.clone()
  tile.repeat.set(.2,.5);tile.offset.set((i%5)/5,i<5?.5:0);tile.needsUpdate=true
  front.material.lightMap=front.material.map=tile;frames[i].tile=tile
 })
 store.paint();layout();ready=true;shelf(true)
 // Compile with the exact light count used during and after the reveal.
 // Only do this on parallel-capable drivers and never hold the animation.
 if(!reduce&&!query.has('room')&&render.extensions.has('KHR_parallel_shader_compile')){
  const lit=lamp.visible,shown=room.visible
  room.visible=true
  lamp.visible=false
  try{render.compileAsync(scene,cam).catch(()=>{})}
  finally{room.visible=shown;lamp.visible=lit}
 }
}
let zoom=0,zoomJob=0,high,hover=-1,hoverJob=0
function highlight(i){
 if(detail||turning||hover===i)return
 hover=i
 cancelAnimationFrame(hoverJob)
 const initial=frames.map(f=>f.lift)
 let start
 function lift(now){
  start??=now
  const u=reduce?1:clamp((now-start)/220)
  for(const [j,f] of frames.entries()){
   const target=j===hover?1:0
   f.lift=initial[j]+(target-initial[j])*smooth(u)
  }
  layout();draw()
  if(u<1)hoverJob=requestAnimationFrame(lift)
 }
 hoverJob=requestAnimationFrame(lift)
}
function layout(){
 const cols=a<.78?2:tide?4:5,rows=frames.length/cols,dx=Math.min((tide?5.66:5.5)*a,tide?6:7.1)/cols,dy=(tide?4.04:4.12)/rows
 frames.forEach(({pivot,size,shadow,btn,lift,rear},i)=>{
  const selected=index===i,u=selected?zoom:0
  const x=(i%cols-(cols-1)/2)*dx,y=((rows-1)/2-Math.floor(i/cols))*dy*(tide&&cols===2?.932:1)-(tide&&cols===4?(i<4?.082:.038):0)
  // Preserve the ledge clearance in the bath and leave room for hover.
  const fill=tide?.835:cols===2?.895:.82
  const base=fill*Math.min(dx/size.x,dy/size.y)
  const full=Math.min(3.15*a/size.x,2.38/size.y)
  const rise=lift*(1-zoom)
  pivot.visible=selected||zoom<1
  shadow.visible=zoom<1
  shadow.material.opacity=((tide?.49:.58)-.22*rise)*(1-zoom)
  shadow.position.y=(tide?-.0045:-.0016)-.003*rise
  const mount=mountDepth(rear,base)
  shadow.position.z=(-.113-mount)/base
  pivot.position.set(x*(1-u),y*(1-u),mount*(1-u)+1.7*u+.17*rise)
  pivot.scale.setScalar(selected?base+(full-base)*u:base*(1-smooth(zoom)))
  if(!detail||zoom<1)pivot.rotation.set(-.04*rise,.085*rise,0)
  Object.assign(btn.style,{left:(W/2+x*H/6.25)+'px',top:(H/2-y*H/6.25)+'px',width:dx*H*.15+'px',height:dy*H*.15+'px'})
 })
 reliefLight()
 if(ready&&time>=4.5&&canvas.dataset.view!=='picker'&&!zoom)shelf(true)
 if(ready&&canvas.dataset.view==="picker")shelf()
 bench.scale.setScalar(Math.min(3.22,3.92*a))
 bench.position.x=.059*bench.scale.x
 if(tide)baths.seat(bench)
}
let pending,castMode=true,mould,program=[]
function prepare(){
 return pending??=Promise.all([
  import('../cedar-bench.js?v=280'),
  import('./mount.mjs?v=280'),
  import('../garden/asset.mjs?v=262').then(({asset})=>asset(tide?'tide-printer':'cast-printer')),
  import('../garden/reels.mjs?v=263').then(m=>m.rack())
 ]).then(([{tools,lessons},registration,shell,rack])=>{
  backMount=registration.mount;flatBack=registration.flatBack
  reelRack=rack;shell.add(rack)
  const machine=gantry(bench,shell,dust)
  if(tide){
   workLight=add(bench,new Lamp(0xffefcc,.12+.64*smooth((twilight-.44)/.39),1.46),.38,.62,.19)
   shell.material.map.anisotropy=4
   baths.fit(machine,bench,shade,patch)
  }
  // The baked worktop replaces the upper face. Avoid shading a second slab
  // immediately below it, especially in the close-up printing chapters.
  const apron=box.clone(),idx=apron.index.array,normals=apron.attributes.normal
  apron.setIndex(Array.from(idx).filter(v=>normals.getY(v)<.99))
  solid(bench,dark,0,-.074,0,1.51,.145,.84,tide?box:apron)
  if(tide)solid(bench,light,0,-.015,0,1.51,.03,.84)
  if(!tide)surface(bench,2,0,-.0015,0,1.51,.84)
  if(!tide)surface(bench,3,0,-.054,.421,1.51,.09,false)
  // A recessed fixed support keeps the floor visible below the cantilever.
  if(!tide)solid(faces[1],dark,0,-1.767,-4.91,4.79,1.46,.36)
  if(!tide)surface(faces[1],3,0,-1.837,-4.726,4.78,1.12,false)

  if(!tide)solid(bench,hot,0,-.1,.425,1.45,.012,.008)
  const mount=bench.children.length
  pose=tools(bench,{single:true,tableY:tide?0:-.0015,feed:(id,p,head,single)=>{
   // Box base, wall and master share one continuous spool pass.
   const phase=id===1&&castMode&&!directMold(frames[index].key)?(step+p)/3:p
   rack.userData.feed(id,phase,head,single)
  },height:-1.03,unitScale:()=>bench.scale.x})
  const head=bench.children[mount]?.children[0]
  if(head){
   add(head,new Lamp(0xffcc88,.046,.34),0,.085,.19)
  }
  resetKit();kit.visible=false;pose(kit,1,0)
  lesson=[['Prepare the kit','Slice the relief and the standard back as separate parts.'],['Print the front','Place the flat face on the plate and build the relief upwards.',9],...lessons.slice(2)]
 })
}
function resetKit(){
  kit?.userData.tool?.dispose()
  mould?.dispose();mould=null
  if(kit){for(const m of kit.children[3].children)m.geometry.dispose();kit.children[0].children[0].material.dispose();kit.children[1].material.dispose();bench.remove(kit)}
  kit=group(bench);kit.userData.design=index
  reelRack.userData.setPair(store.get(frames[index].key))
  const {front,back,film}=frames[index]
  for(const [src,parent] of [[front,group(kit)],[back,kit]]){
   const o=src.clone();o.material=src.material.clone();o.material.map=null
   if(src===front){
    o.material.lightMap=null
    o.material.vertexColors=false
    o.material.color.multiplyScalar(1/galleryGain)
   }
   parent.add(o)
  }
  const registration=kit.userData.registration=backMount(film,castMode)
  if(castMode)kit.children[1].geometry=flatBack(registration)
  kit.userData.loading=registration.loading;kit.add(film.clone());kit.userData.photo=film.position.clone()
  const magnets=group(kit)
  const [u,v]=castMode?[.030,.015]:[.036,.018]
  for(const [x,y] of [[-u,v],[-u,-v],[u,0]])solid(magnets,mid,x,y,0,.006,.003,.006,new Cone(.5,.5,1,16)).rotation.x=Math.PI/2
}
function applyPose(assembly,insert,chapter,p){
 const castStep=typeof chapter.id==='string'
 assembly.visible=!castStep&&chapter.id!==0
 if(insert)insert.root.visible=castStep
 if(castStep){
  pose(assembly,0,1)
  insert.play(chapter.id,p)
 }else pose(assembly,chapter.id,p)
}
let progress=0,playing=false,runStep
function setPlaying(value){
 playing=value
 $('pause').textContent=value?'Pause':'Play'
}
function showBench(at=reduce?1:0,run=!reduce){
 const token=++animation
 runStep=null
 if(!lesson)$('operation').textContent='Preparing the printer…'
 prepare().then(()=>{
  if(token!==animation)return
  resetKit()
  const {title}=frames[index]
  program=chapters(lesson,castMode,directMold(frames[index].key))
  if(castMode)for(const row of program){
   if(row.id===4)row.copy='Dry-fit the flat back. Apply a thin bead in each recessed trough. Keep the inner lip and photo channel clean.'
   if(row.id===5)row.copy='Align the flat back with the cured relief. Check the opening and press evenly. Let the adhesive cure.'
   if(row.id===6)row.copy='Slide the untrimmed print in from the '+kit.userData.loading+' edge until seated.'
  }
  if(tide&&castMode)for(const row of program){
   if(row.tool==='base')row.copy='Print the flat base of the mold box. The relief needs flexible silicone to release its undercuts.'
   if(row.id==='pour')Object.assign(row,{label:'Cast in mineral stone',copy:'Support the cured silicone mold. Mix casting plaster or mineral stone as directed and pour slowly into the recesses. Follow the product safety sheet.'})
   if(row.id==='release')row.copy='Peel back the silicone and support the carved edges. Let the casting dry fully. Test a stone patina on a sample before brushing it into recesses. Keep the bonding rim clean.'
  }
  const chapter=program[step],{label,copy,seconds=4}=chapter
  if(chapter.tool){
   const part=kit.children[0].children[0]
   part.geometry=kit.userData.tool=tooling(part.geometry,chapter.tool)
  }
  if(castMode&&chapter.id>=5)kit.children[0].children[0].material.map=map
  if(typeof chapter.id==='string'){
   mould=casting(bench,kit.children[0].children[0],map,tide)
   // Parent every contact to its caster so resets and scrubs cannot leave it behind.
   for(const side of [-1,1]){
    patch(mould.root,shade,.201*side,-.016,0,.086,.53)
    patch(mould.root,shade,0,-.016,.201*side,.53,.086)
   }
  }
  $('molds').setAttribute('aria-pressed',String(castMode))
  $('direct').setAttribute('aria-pressed',String(!castMode))
  $('before').disabled=step===0
  const last=step===program.length-1
  $('after').textContent=last?'Done':'Next ›'
  $('after').setAttribute('aria-label',last?'Done':'Next step')
  $('chapter').textContent='Step '+(step+1)+' / '+program.length+' · '+title
  $('operation').textContent=label
  $('copy').textContent=copy
  const pair=store.get(frames[index].key).map(v=>colors.find(c=>c[1]===v)?.[0]||v)
  $('material').textContent=chapter.view==='printer'?(chapter.tool?'Mold ':castMode?'Master ':'Front ')+pair[0]+' / Back '+pair[1]:''
  const from=focus,prior=printing
  let start,previous,job
  progress=at
  setPlaying(run&&at<1)
  function move(now){
   job=0
   if(token!==animation)return
   start??=now
   const dt=previous==null||document.hidden?0:Math.min(120,Math.max(0,now-previous))
   previous=now
   if(playing)progress=clamp(progress+dt/(1000*seconds))
   const f=reduce?1:smooth((now-start)/730)
   focus=from+((chapter.view==='bench'?1:0)-from)*f
   printing=prior+((chapter.id===1||chapter.id===2?1:0)-prior)*f
   const overall=(step+progress)/program.length
   const percent=Math.round(100*overall)+'%'
   $('steps').value=Math.round(overall*1000)
   $('steps').style.setProperty('--done',percent)
   $('steps').setAttribute('aria-valuetext',label+' · '+percent)
   if($('completion').textContent!==percent)$('completion').textContent=percent
   look();applyPose(kit,mould,chapter,progress);draw()
   if(playing&&progress===1){
    if(!last){step++;showBench(0,true);return}
    setPlaying(false)
   }
   $('pause').disabled=last&&progress===1
   if(playing||f<1)job=requestAnimationFrame(move)
  }
  runStep=()=>{previous=null;if(!job)job=requestAnimationFrame(move)}
  move(performance.now())
 }).catch(error=>{pending=null;console.error(error);$('operation').textContent='Printer unavailable. Select a method to retry.'})
}
let seaTimer,seaFrame,slowPicker=false
function sail(){
 clearTimeout(seaTimer)
 cancelAnimationFrame(seaFrame)
 if(!tide||reduce||leaving||window.castCovered||canvas.dataset.view!=='picker'||document.body.classList.contains('kumiko-travel'))return
 // Only submit a new view of the ships after the previous browser frame.
 // A free-running timer can queue dozens of full pool renders during entry.
 seaTimer=setTimeout(()=>{
  seaFrame=requestAnimationFrame(()=>{
   if(!document.hidden&&!drag?.moved&&!leaving&&!window.castCovered&&canvas.dataset.view==='picker'&&
       !document.body.classList.contains('kumiko-travel')&&!document.querySelector('iframe:not([inert])'))draw()
   sail()
  })
 },document.hidden?900:100)
}
const galleryLabel=canvas.ariaLabel
// Resizing, changing controls, painting finishes and updating the shelf
// all request a render. Only their final state can reach the display.
let composing=false
function settleView(update){
 const prior=composing
 composing=true
 try{update()}finally{composing=prior}
 if(!prior)draw()
}
function controls(resume=[]){
 const bay=plan.name(t),gallery=bay==='gallery',making=bay==='workshop'
 $('targets').hidden=!gallery||detail;$('finish').hidden=!gallery
 $('routes').hidden=bay!=='picker';$('info').hidden=!making
 $('photo').hidden=!detail;$('make').hidden=!detail
 canvas.dataset.view=detail?'frame':bay
 canvas.ariaLabel=detail?frames[index].title+'. Shift and arrows rotate. Home resets. Enter changes photo. Escape returns to gallery.':
  gallery?galleryLabel:making?'Workshop. Escape returns to gallery.':'Choose a collection. Escape returns to gallery.'
 $('options').hidden=making
 if(making)showBench(...resume)
 else if(kit){
  // Park the mechanism off camera. Never carry a completed assembly into a new visit.
  kit.visible=false
  if(mould)mould.root.visible=false
  pose(kit,1,0)
 }
 if(bay==='picker'){shelf();sail()}
 else {window.castSlot?.(null);if(tide){revealAt=undefined;window.kumikoSlot(null)}}
 store.paint()
}
function inspect(i,immediate=false){
 const token=++zoomJob,from=zoom,prior=frames[index]
 cancelAnimationFrame(hoverJob);hover=-1
 if(high){prior.front.material.map=prior.tile||null;high.dispose();high=null}
 const rotation=prior.pivot.rotation.clone()
 detail=i!=null
 if(detail){
  if(i!==index)step=0
  index=i
  if(!tide)texture('./cast/detail-'+i+'.webp').then(tex=>{
   if(token!==zoomJob){tex.dispose();return}
   high=tex;high.anisotropy=4
   frames[i].front.material.map=tex;draw()
  }).catch(()=>{})
 }
 $('targets').hidden=true
 $('options').hidden=true
 let start
 function move(now){
  if(token!==zoomJob)return
  start??=now
  const p=reduce||immediate||from===Number(detail)?1:clamp((now-start)/520)
  const u=smooth(p)
  zoom=from+(Number(detail)-from)*u
  layout()
  if(!detail)prior.pivot.rotation.set(rotation.x*(1-u),rotation.y*(1-u),0)
  else if(p===1)frames[index].pivot.rotation.set(0,0,0)
  if(p<1){draw();requestAnimationFrame(move);return}
  for(const f of frames)f.lift=0
  $('options').hidden=false
  settleView(()=>{resize();controls()})
  // Hiding a focused control sends focus to the body. Leave deliberate tabs alone.
  if(!immediate&&(document.activeElement===document.body||document.activeElement===canvas||document.activeElement.closest('[hidden]'))){
   const target=detail?canvas:frames[index].btn
   target.focus({preventScroll:true})
  }
 }
 if(immediate||reduce)move(performance.now());else requestAnimationFrame(move)
}
// Keep one reduced drawing buffer from the first drag through the snap.
// Restoring the ratio alone avoids a second layout and an extra scene draw.
let panRatio=0,panFrame=0
function beginMotion(){
 if(!handheld||panRatio||reduce)return
 const ratio=render.getPixelRatio()
 if(ratio*ratio*W*H>440000){
  panRatio=ratio
  render.setPixelRatio(Math.sqrt(440000/(W*H)))
 }
}
let turning=false
function turn(to,resume){
 if(plan.name(to)==='workshop'&&!kit)prepare().catch(()=>{pending=null})
 if(!tide)window.kumikoSlot(null)
 if(detail||zoom>0)inspect(null,true)
 goal=to;animation++
 for(const id of ['targets','routes','info','options'])$(id).hidden=true
 canvas.dataset.view='turn'
 if(turning)return
 turning=true
 cancelAnimationFrame(panFrame);panFrame=0
 beginMotion()
 let last,end,from,elapsed,duration,near,initialPrint,slow=0,ratio
 function tick(now){
  if(end!==goal){
   end=goal;from=t;elapsed=0;last=now;near=focus;initialPrint=printing
   duration=clamp(Math.abs(end-from))*1160+180
  }
  slow=now-last>125?slow+1:0
  if(tide&&slow===3&&!ratio&&render.getPixelRatio()**2*W*H>550000){
   slowPicker=true
   ratio=render.getPixelRatio()
   render.setPixelRatio(Math.sqrt(520000/(W*H)))
  }
  elapsed+=Math.min(80,now-last);last=now
  const p=reduce?1:clamp(elapsed/duration)
  t=from+(end-from)*smooth(p)
  if(plan.name(end)!=='workshop'){
   printing=initialPrint*(1-smooth(p*1.9));focus=near*(1-smooth(p*1.9))
  }
  if(p===1){
   t=goal;turning=false
   if(panRatio){render.setPixelRatio(panRatio);panRatio=0}
   settleView(()=>{
    if(ratio)resize()
    $('options').hidden=false;controls(goal===to?resume:undefined)
    look()
   })
   if(document.activeElement===document.body||document.activeElement.closest('[hidden]')){
    const target=plan.name(goal)==='gallery'?frames[index].btn:canvas
    target.focus({preventScroll:true})
   }
  }
  if(turning){look();draw();requestAnimationFrame(tick)}
 }
 requestAnimationFrame(tick)
}
function navigate(dir,scroll=false){
 if(detail&&!scroll)inspect((index+dir+frames.length)%frames.length)
 else if(!scroll&&plan.name(t)==='workshop'&&!turning&&step+dir>=0&&step+dir<program.length){step+=dir;controls()}
 else turn(plan.next(goal,dir))
}
$('steps').oninput=e=>{
 if(!program.length)return
 const tick=+e.target.value*program.length/1000
 const next=Math.min(program.length-1,Math.floor(tick))
 if(step===next&&runStep){setPlaying(false);progress=tick-step;runStep()}
 else{step=next;showBench(tick-step,false)}
}
$('before').onclick=()=>{if(step>0){step--;showBench()}}
$('after').onclick=()=>{if(step+1<program.length){step++;showBench()}else turn(plan.target(t,'gallery'))}
$('pause').onclick=()=>{
 if(!runStep)return
 if(progress===1){if(step+1<program.length){step++;showBench(0,true)}return}
 setPlaying(!playing);runStep()
}
for(const [id,cast] of [['molds',true],['direct',false]])$(id).onclick=()=>{
 if(cast===castMode&&runStep)return
 castMode=cast;step=0;showBench()
}
$(tide?'tideTitle':'castTitle').onclick=()=>turn(plan.target(t,'picker'))
$('make').onclick=()=>{turn(plan.target(t,'workshop'))}
$('photo').onclick=()=>{
 const {film,pivot}=frames[index],wide=film.geometry.parameters.width>.05
 pivot.rotation.set(0,0,0);draw()
 editFilm({photo:film.material.map,frame:{loading:film.userData.loading||(wide?'left':'top')},refresh:draw,render:draw,
 exchange:image=>{
  const map=new Texture(image);map.colorSpace='srgb';map.needsUpdate=true
  const card=add(film,new Mesh(film.geometry,new Basic({map})),0,0,.0004)
  film.visible=true
  return {duration:1,pose(s){card.position[wide?'x':'y']=(1-smooth(s))*(wide||film.userData.loading==='bottom'?-.1:.1)},dispose(){film.remove(card);map.dispose();card.material.dispose()}}
 }})
}
let drag,wheel=0
let spinFrame=0
function rotate(x,y){
 const r=frames[index].pivot.rotation
 r.y+=x;r.x+=y
 if(!spinFrame)spinFrame=requestAnimationFrame(()=>{
  spinFrame=0
  if(detail&&!leaving&&!turning)draw()
 })
}
// Buttons and the floor share a gesture. A short deliberate swipe commits
// to one adjacent stop, even if it starts on a frame.
function begin(e){
 if(!e.isPrimary||!ready||turning||$('ui').hidden||leaving||zoom>0&&zoom<1)return
 const target=e.target
 target.setPointerCapture(e.pointerId)
 drag={target,id:e.pointerId,x:e.clientX,y:e.clientY,start:t,spin:detail&&Math.abs(e.clientX-W/2)<Math.min(W*.4,H*.32)&&Math.abs(e.clientY-H/2)<H*.33}
}
function pan(e){
 if(!drag||drag.id!==e.pointerId)return
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y
 if(drag.spin){rotate(dx*.012,dy*.012);drag.x=e.clientX;drag.y=e.clientY;return}
 if(detail||Math.abs(dx)<6&&!drag.moved)return
 if(!drag.moved){
  animation++;drag.moved=true
  // Hide on the first camera movement. controls() restores the panel
  // when a short drag settles back at the workshop.
  if(tide){$('info').hidden=true;beginMotion()}
 }
 t=drag.start+Math.max(-1,Math.min(1,-dx/Math.min(W*.7,620)))
 printing*=smooth(1-Math.abs(t-plan.target(t,'workshop')));focus*=smooth(1-Math.abs(t-plan.target(t,'workshop')))
 if(!tide){look();draw();return}
 if(!panFrame)panFrame=requestAnimationFrame(()=>{panFrame=0;look();draw()})
}
function release(e){
 if(!drag||drag.id!==e.pointerId)return
 const {spin,start,x,y,target,moved}=drag
 drag=null
 if(spin)return
 const dx=e.clientX-x,dy=e.clientY-y
 const delta=Math.abs(dx)>Math.abs(dy)?-dx:dy
 const swipe=e.type==='pointerup'&&Math.abs(delta)>=Math.min(36,W*.075)
 if(detail){
  if(swipe)turn(plan.next(start,Math.sign(delta)))
  else if(e.type==='pointerup')inspect(null)
  return
 }
 if(!moved&&Math.abs(dx)<6&&Math.abs(dy)<6)return
 if(target===lake)e.stopImmediatePropagation()
 if(target!==canvas)target.addEventListener('click',ev=>ev.stopImmediatePropagation(),{capture:true,once:true,signal:AbortSignal.timeout(300)})
 const resume=!swipe&&plan.name(start)==='workshop'&&runStep?[progress,playing]:undefined
 turn(Math.round(start)+(swipe?Math.sign(delta):0),resume)
}
for(const area of [canvas,$('targets'),$('routes')]){
 area.onpointerdown=begin;area.onpointermove=pan
 area.onpointerup=area.onpointercancel=release
}
const lake=document.getElementById('kumiko-orb')
if(lake){
 lake.style.touchAction='none'
 lake.addEventListener('pointerdown',begin)
 lake.addEventListener('pointermove',pan)
 lake.addEventListener('pointerup',release,true)
 lake.addEventListener('pointercancel',release)
}
document.addEventListener('wheel',e=>{
 if(turning||e.target.closest('#info,#steps')||$('ui').hidden||document.querySelector('dialog[open]')||performance.now()-wheel<480)return
 wheel=performance.now();navigate(Math.sign(e.deltaY||e.deltaX),true)
})
addEventListener('keydown',e=>{
 if($('ui').hidden||document.querySelector('dialog[open]'))return
 if(detail&&RoomControls.inspect(e,rotate,()=>{frames[index].pivot.rotation.set(0,0,0);draw()}))return
 if(e.defaultPrevented||e.metaKey||e.altKey||e.ctrlKey)return
 if(e.key==='Escape'){
  if(detail)inspect(null)
  else if(turning||plan.name(t)!=='gallery')turn(plan.target(t,'gallery'))
  return
 }
 if(e.target===$('steps'))return
 if(e.key==='Enter'&&e.target===canvas){if(detail)$('photo').click();else if(plan.name(t)==='gallery')inspect(index)}
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();navigate(e.key==='ArrowRight'?1:-1)}
})
import {directVisit,carryOrb} from '../study/visit.mjs?v=277'
const gates=[],maps={},quiet=matchMedia('(prefers-reduced-motion: reduce)')
let mini,leaving=false
// Project the same point and diameter as the plinth meshes while turning.
const lakePoint=new V()
// Ease with the physical bearing so reversing a swipe retraces the reveal.
let revealAt,orbFrame
function orbAlpha(){
 if(!tide||reduce)return 1
 const proximity=smooth((.56-Math.abs(t-plan.target(t,'picker')))/.36)
 if(!proximity){revealAt=undefined;return 0}
 const now=performance.now()
 revealAt??=now
 const fade=smooth((now-revealAt)/240)
 if(fade<1&&!orbFrame&&!turning&&!leaving){
  orbFrame=requestAnimationFrame(()=>{
   orbFrame=0
   if(!turning&&!panFrame&&!leaving&&(drag?.moved||canvas.dataset.view==='picker'))draw()
  })
 }
 return proximity*fade
}
function projectFourth(){
 const globe=gates[3]?.globe
 if(!globe||!window.castSlot)return
 const x=1.5*Math.min(W*.245,H*.317)
 globe.position.set(x*4.37/H,.0437,-3.5)
 cam.updateMatrixWorld()
 globe.getWorldPosition(lakePoint).applyMatrix4(cam.matrixWorldInverse)
 const z=-lakePoint.z
 if(z<.1||Math.abs(lakePoint.x)>z*a*.625+1)return window.castSlot(null)
 lakePoint.applyMatrix4(cam.projectionMatrix)
 window.castSlot({x:(1+lakePoint.x)*W/2,y:(1-lakePoint.y)*H/2,opacity:orbAlpha(),disabled:turning||!!drag?.moved})
}
function projectLake(){
 const gate=gates.find(g=>g.w.id==='island')
 if(!gate||!gate.globe.scale.x)return
 cam.updateMatrixWorld()
 gate.globe.getWorldPosition(lakePoint).applyMatrix4(cam.matrixWorldInverse)
 const z=-lakePoint.z,r=gate.globe.scale.x
 if(z<.2||Math.abs(lakePoint.x)>z*a*.625+r){window.kumikoSlot(null);return}
 const d=H*cam.projectionMatrix.elements[5]*r/z
 lakePoint.applyMatrix4(cam.projectionMatrix)
 window.kumikoSlot({opacity:orbAlpha(),left:(W*(1+lakePoint.x)-d)/2+'px',top:(H*(1-lakePoint.y)-d)/2+'px',width:d+'px',height:d+'px',pointerEvents:'none'},night)
}
function shelf(warm=false){
 const d=Math.min(W*.218,H*.277)
 for(const {w,a,globe,i} of gates){
  const x=W/2+(i-1.5)*Math.min(W*.245,H*.317),y=H*.49
  const rect={left:x-d/2+'px',top:y-d/2+'px',width:d+'px',height:d+'px'}
  if(i===3)continue
  if(w.id!=='island')Object.assign(a.style,rect)
  globe.position.set((x-W/2)*4.37/H,.0437,-3.5)
  globe.rotation.y=0
  globe.scale.setScalar(.5*d*4.37/H)
  if(w.id==='island'){
   if(!warm&&!leaving){lake.style.translate='';window.kumikoSlot({...rect,opacity:1,pointerEvents:'auto'},night)}
   continue
  }
  const src=globe.userData.station?'station-side-'+Number(night):'salon-orb'
  if(!maps[src]){
   maps[src]=true
   globe.userData.preview=src
   texture('./study/'+src+'.webp'+(globe.userData.station?'?v=340':'')).then(tex=>{
    maps[src]=tex
    if(!leaving)shelf(canvas.dataset.view!=='picker')
   },()=>{
    delete maps[src]
    if(!globe.visible&&globe.userData.preview===src){
     const label=document.createElement('span')
     label.textContent=w.name
     a.replaceChildren(label)
    }
   })
  }
  if(maps[src]!==true){
   if(a.firstChild?.tagName==='SPAN')a.replaceChildren()
   if(globe.material.map!==maps[src]){globe.material.map=maps[src];globe.material.needsUpdate=true}
   if(tide&&!globe.visible)globe.userData.revealStart=performance.now()
   globe.visible=true
   if(globe.userData.station){if(!warm||(!tide&&!navigator.connection?.saveData))OrbMotion.warmStation(globe,night)}
   else if(!mini&&(!tide||!warm)){
    mini=()=>{}
    import('../study/miniature.mjs?v=243').then(({portraitSalon})=>{
     mini=portraitSalon(globe,()=>{if(!leaving)shelf(canvas.dataset.view!=='picker')})
     if(!leaving)shelf(canvas.dataset.view!=='picker')
    })
   }else{
    mini?.(1,night?.2:1,performance.now())
    if(tide&&globe.children.length)globe.userData.posterWeight=globe.material.opacity
   }
  }
 }
 if(!warm||(!tide&&(turning||drag?.moved)))draw()
}
for(const [i,w] of others(worlds,collection).entries()){
 const a=document.createElement('button')
 const globe=add(picker,new Mesh(new Plane(2,2),new Basic({transparent:true,depthWrite:false})))
 globe.visible=false;globe.userData.station=w.id==='study'
 gates.push({w,a,globe,i})
 if(w.id==='island'||i===3)continue
 a.className='gate';a.ariaLabel='Enter '+w.name;a.title=w.name
 a.onclick=()=>{
  if(leaving)return
  leaving=true;$('ui').hidden=true
  if(slowPicker&&render.getPixelRatio()**2*W*H>520000)render.setPixelRatio(Math.sqrt(520000/(W*H)))
  directVisit(globe.userData.station?'space':'rococo',step=>carryOrb(globe,step,cam,render,scene),
    {quiet,dark:night,resetDeparture(){leaving=false;$('ui').hidden=false;if(slowPicker)resize();shelf();sail()}})
 }
 OrbMotion.watch(a,()=>{if(!leaving&&canvas.dataset.view==='picker')draw()})
 $('routes').append(a)
}
function enter(){
 window.prepareTide?.()
 $('ui').hidden=true
 started=true;t=goal=printing=focus=0;look();time=0;resize()
 let failed=false
 if(!ready){
  const back=document.createElement('button')
  const restore=()=>host&&frameElement?.cancelCast?frameElement.cancelCast():location.reload()
  back.textContent=host?'Return':'Reload'
  back.style.cssText='position:fixed;left:50%;bottom:10%;transform:translateX(-50%);min-height:44px;padding:0 20px;z-index:10'
  back.onclick=restore
  const slow=setTimeout(()=>document.body.append(back),6500)
  const clear=()=>{clearTimeout(slow);back.remove()}
  load().then(clear,()=>{
   failed=true
   clear()
   const retry=document.createElement('button')
   retry.style.cssText='position:fixed;left:50%;top:45%;transform:translateX(-50%);min-height:44px;padding:0 20px;z-index:10'
   retry.textContent='Retry gallery'
   retry.onclick=()=>{retry.remove();back.remove();enter()}
   document.body.append(retry)
   if(host)document.body.append(back)
   retry.focus()
  })
 }
 let last,speed=1,lastUpload=-Infinity
 function tick(now){
  if(failed)return
  const dt=Math.min(tide?.04:.075,(now-(last??now))/1000);last=now
  // Brake before the arch leaves the screen on slow connections.
  // Resume from the current velocity, even if the room arrives mid-brake.
  const skip=reduce||query.has('room')
  if(tide&&!skip)speed=ready?Math.min(1,speed+dt*3):Math.min(1,Math.max(0,(1.22-time)*3))
  if(approachMaps.length){
   if(skip||time>=seal-.08)approachMaps.length=0
   else if(time>.1&&dt<=.025&&now-lastUpload>=100){
    lastUpload=now
    render.initTexture?.(approachMaps.shift())
   }
  }
  const next=skip?4.5:time+dt*speed
  time=!tide&&time<seal&&next>=seal&&!skip?seal:next
  if(!ready&&(time>=seal-.05||speed<.04)){
   time=tide?Math.min(time,1.22):seal-.05
   place();draw()
   return setTimeout(()=>requestAnimationFrame(tick),tide&&!skip?33:140)
  }
  if(time<4.5){place();draw()}
  if(host&&time>=seal&&frameElement?.covered){
   frameElement.covered()
  }
  if(time<4.5)requestAnimationFrame(tick)
  else{
   if(tide){entryMaps=null;baths.releaseEntry()}
   settleView(()=>{resize();$('ui').hidden=false;controls();canvas.focus()})
   if(!host&&query.has('workshop')){index=Math.max(0,frames.findIndex(f=>f.key===query.get('frame')));turn(1)}

  }
 }
 requestAnimationFrame(tick)
}
collectionTheme.bind($('mode'),theme)
addEventListener('resize',resize)
if(host&&frameElement&&!frameElement.hasAttribute('data-requested'))resize()
window.previewPose=({lift,x,y,still})=>{
 if(started)return
 place()
 if(!still){
  cube.rotation.y+=.2*x-.095*lift;cube.rotation.x+=.09*y
  cube.position.y+=cube.scale.y*.09*lift
  cube.scale.multiplyScalar(1+.05*lift)
 }
 lamp.intensity=tide?.08+.08*lift:.65+.48*lift
 draw()
}
window.enterCast=()=>{lamp.intensity=tide?.08:.65;enter()}
if(host&&frameElement)frameElement.ready?.()
else{document.body.classList.add('solo');enter()}
