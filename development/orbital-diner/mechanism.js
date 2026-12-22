import {engrave} from './icons'
import {toolhead} from './toolhead'
import * as T from 'three'
import {printPath} from './print-path.mjs'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {panel} from './machine'
import {recipe} from './core.mjs'
const {smoothstep:s,lerp:mix,clamp}=T.MathUtils,pi=Math.PI
const mat=(color,metalness=.22,roughness=.26)=>new T.MeshStandardMaterial({color,metalness,roughness})
const flat=color=>new T.MeshBasicMaterial({color})
const brass=mat(0xe19e47,.86),silver=mat(0xffefd2,.93,.18),dark=mat(0x221619,.38),cream=mat(0xffedc3),candy=mat(0xcc310b,.32),lamp=flat(0xffce77)
function put(p,o,x=0,y=0,z=0){p.add(o);o.position.set(x,y,z);return o}
const group=(p,...v)=>put(p,new T.Group(),...v)
const mesh=(p,g,m,...v)=>put(p,new T.Mesh(g,m),...v)
const box=(p,m,w,h,d,r,...v)=>mesh(p,new RoundedBoxGeometry(w,h,d,1,r),m,...v)
function disk(p,m,r,h,...v){const a=mesh(p,new T.CylinderGeometry(r,r,h,36),m,...v);a.rotation.x=pi/2;return a}
function write(obj,value,color='#381c12',scale=.78){
 if(obj.userData.value===value+color)return
 obj.userData.value=value+color
 obj.paint((c,w,h)=>{c.fillStyle=color;c.textAlign='center';c.textBaseline='middle';c.font='900 '+h*scale+'px Arial';c.fillText(value,w/2,h*.54,w*.96)})
}
function label(p,w,h,x,y,z){return panel(p,w,h,x,y,z,()=>{},512)}
export function drum(p){
 const obj=group(p),thread=mat(0xff6942,.08,.38)
 // One continuous ridged winding, two polished, stepped flanges and a hollow hub.
 const profile=[]
 for(let j=0;j<=17;j++)profile.push(new T.Vector2(.38,j*.033-.29),new T.Vector2(.394,j*.033-.274))
 mesh(obj,new T.LatheGeometry(profile,32),thread)
 for(const side of [-1,1]){
  const edge=[[.09,.23],[.43,.26],[.47,.29],[.47,.34],[.445,.36],[.34,.36],[.31,.325],[.18,.325],[.17,.38],[.09,.38],[.09,.23]]
  const g=new T.LatheGeometry(edge.map(([r,y])=>new T.Vector2(r,y*side)),32)
  mesh(obj,g,dark)
  mesh(obj,new T.TorusGeometry(.441,.015,5,32),brass,0,.355*side).rotation.x=pi/2
  mesh(obj,new T.TorusGeometry(.247,.063,6,32),thread,0,.323*side).rotation.x=pi/2
  mesh(obj,new T.TorusGeometry(.135,.032,6,24),silver,0,.375*side).rotation.x=pi/2
 }
 obj.rotation.x=.56;obj.rotation.z=-.19
 obj.thread=thread
 return obj
}
dark.side=T.DoubleSide
export async function loadBack(path="back.bin"){
 const b=await fetch(path).then(r=>r.arrayBuffer())
 const n=new Uint32Array(b,0,1)[0],g=new T.BufferGeometry()
 g.setAttribute('position',new T.BufferAttribute(Float32Array.from(new Int16Array(b,4,n*3),v=>v/100),3))
 g.setIndex(new T.BufferAttribute(new Uint16Array(b,4+6*n),1));g.computeVertexNormals()
 return g
}
export function mechanism(m,api,wake){
 const {t,colors,frames,initial,inks,band,fmt,name,caption}=api
 const rack=group(m.body,0,.24,.86),lever=group(m.body,-.74,-1.59,.68),slot=group(m.body,.36,-1.59,.68)
 const info=group(m.body,0,1.33,.57)
 box(info,brass,1.72,.266,.05,.025)
 const plaque=box(info,dark,1.68,.24,.055,.027,0,0,.01)
 const title=label(info,1.56,.196,0,0,.042)
 if(HALO){
  info.children.slice(0,2).forEach(o=>o.visible=false)
  title.paint((c,w,h)=>{
   c.fillStyle='#fff1c8';c.textBaseline='middle';c.textAlign='center';c.shadowColor='#ff7014';c.shadowBlur=h*.18
   c.font='italic 900 '+h*.9+'px Arial';c.fillText('SPACE AGE',w*.5,h*.54,w*.94)
  })
 }
 for(const x of [-.794,.794])disk(info,silver,.021,.018,x,0,.04)
 box(slot,brass,1.28,.24,.105,.05)
 box(slot,dark,1.23,.205,.107,.046,0,0,.008)
 const fileLabel=label(slot,1.11,.145,0,0,.07)
 const advanced=group(slot,-.25,0,.066),settings=label(advanced,.69,.138,0,0,.01)
 box(advanced,brass,.015,.17,.013,.006,.356,0,.007)
 const downloadKey=group(slot,.36,0,.072)
 const keyCap=box(downloadKey,mat(0xfa802f,.29),.475,.193,.081,.03)
 const shortKit=label(downloadKey,.414,.132,0,0,.046)
 let requestTime=-1000
 const shuttle=drum(rack)
 let hovered=-1,depart=0,draft=null
 box(lever,brass,.8,.24,.105,.05)
 box(lever,dark,.75,.2,.109,.045,0,0,.008)
 const bar=group(lever,-.24,0,.056)
 disk(bar,silver,.102,.07)
 disk(bar,candy,.082,.12,0,0,.049)
 const returnLabel=label(lever,.49,.137,.095,0,.07)
 const stub=group(slot,0,-.07,.03)
 const paper=box(stub,cream,1.13,.38,.012,.006,0,-.19)
 const receipt=label(stub,.98,.17,0,-.165,.009)
 for(let j=0;j<19;j++)box(stub,dark,.027,.009,.005,.001,(j-9)*.056,-.32,.01)
 const shelf=group(rack),stock=group(shelf,0,-.635,.15),active=group(rack)
 const favorites=group(shelf,0,-.354,.15)
 const pinned=HALO?Array.from({length:4},()=>drum(favorites)):[]
 const rows=[]
 for(const [y,w] of [[-.635,1.94],[-.22,1.61],[-.354,1.61]]){
  const rail=group(shelf);rows.push(rail)
  box(rail,brass,w,.37,.105,.05,0,y,-.044)
  box(rail,dark,w-.025,.34,.12,.055,0,y,-.036)
  box(rail,silver,w-.1,.022,.022,.009,0,y,.046)
 }
 rows[2].visible=false
 const rolls=Array.from({length:4},()=>drum(active))
 const options=Array.from({length:HALO?8:7},()=>drum(stock))
 const plus=group(stock,-.782,0,.135)
 disk(plus,brass,.17,.052);disk(plus,dark,.148,.067)
 for(const a of [0,pi/2])box(plus,lamp,.159,.036,.022,.011,0,0,.044).rotation.z=a
 plus.visible=HALO
 // A lit collar sits inside the selected reel's raised brass hub.
 const hubLight=flat(0xfff3bd)
 const collars=rolls.map(r=>{
  const g=group(r,0,.39,0)
  mesh(g,new T.TorusGeometry(.144,.023,8,36),hubLight).rotation.x=pi/2
  mesh(g,new T.TorusGeometry(.425,.012,6,40),hubLight,0,-.032,0).rotation.x=pi/2
  return g
 })
 const lift=[0,0,0,0]
 const feeder=group(rack),feedMat=mat(0xffffff)
 const feed=box(feeder,feedMat,.018,1,.019,.008)
 const carriage=group(rack)
 for(const x of [-.81,.81]){
  box(carriage,brass,.05,1.32,.04,.02,x,.04,-.086)
  box(carriage,silver,.025,1.32,.036,.01,x,.04,-.062)
 }
 const bed=group(carriage)
 bed.position.y=-.222;bed.rotation.x=pi/2-1.12
 box(bed,brass,1.54,.072,1.16,.03,0,-.062,0)
 box(bed,dark,1.51,.026,1.13,.012,0,-.013,0)
 const gantry=group(carriage)
 box(gantry,silver,1.71,.048,.047,.02,0,.12,-.082)
 const head=group(gantry)
 box(head,dark,.27,.21,.34,.044,0,.14)
 box(head,candy,.235,.17,.125,.036,0,.14,.162)
 for(let j=-1;j<=1;j++)box(head,brass,.13,.012,.009,.004,0,.14+.033*j,.229)
 mesh(head,new T.CylinderGeometry(.065,.014,.073,18),brass,0,.02,.15)
 const nozzle=disk(head,lamp,.018,.022,0,-.018,.15)
 const motion=toolhead({bed,head,gantry,carriage,box,mesh,disk,brass,silver,dark,candy,group,wake})
 const slide=box(gantry,silver,.052,.038,1,.006)
 const led=flat(0xfbb467),track=group(rack)
 for(let j=0;j<28;j++){
  const a=(j-13.5)*.16
  const seg=box(track,led,.077,.024,.022,.009,.853*Math.sin(a),.853*Math.cos(a),-.12)
  seg.rotation.z=-a
 }
 const back=group(rack),photos=group(rack)
 const magnets=[[36,0],[-36,18],[-36,-18]].map(([x,y])=>disk(back,silver,3,3,x,y,-7))
 const border=box(photos,cream,86,54,.29,.1)
 const backing=loadBack().then(g=>{mesh(back,g,mat(0xb8c8c3,.31,.34),0,0,-8.5);wake();return g})
 let model,index,angle=0,rot=0,choice=0,spin=0,lastChange=-1e6,picked=0,origin,photo,face,bbox,side,scale,stamp='',now=0
 let visibleKeys=[],leverTime=-1000,drawer=true
 const targets=()=>[]
 function set(j,obj){
  motion.load(j)
  if(model)rack.remove(model)
  draft=null;hovered=-1;model=obj;index=j;scale=obj.scale.x;side=frames[j].loading==='left'
  ;[face,photo]=obj.children
  origin=photo.position.clone();bbox=face.geometry.boundingBox
  model.visible=true;rack.add(model);choice=spin=Math.max(0,inks().indexOf(colors(j)[band()]))
  rot=angle=0;stamp='';lastChange=-1e6
 }
 function controls(browse,phase,doc){
  const left=t('Previous','Anterior','Anterior'),right=t('Next','Siguiente','Següent')
  const signature=[api.hasPhoto(),api.lang(),browse,phase,band(),initial(),colors(initial()),inks(),HALO&&api.personal()].join('/')
  if(stamp!==signature){
   stamp=signature
   const printer=!browse&&phase===1
   const download=t('Download','Descargar','Baixa')
   visibleKeys=printer?[null,left,null,right,t('Jukebox','Rocola','Tocadiscs'),download]:
    [null,left,t('Filaments','Filamentos','Filaments'),right,t('Print','Imprimir','Imprimeix'),download]
   engrave(m.keys[2].legend,'color')
   engrave(m.keys[2].back,'color','#fff3ca')
   engrave(m.keys[4].back,'printer')
   engrave(m.keys[4].legend,'printer')
   engrave(m.keys[5].legend,'download')
   const nav=document.querySelector('#access');nav.replaceChildren()
   const access=(id,text)=>{const b=document.createElement('button');b.textContent=text;b.onclick=()=>api.action(id);nav.append(b)}
   visibleKeys.forEach((v,k)=>{if(v)access(k,v)})
   access(9,t('Choose photo','Elige una foto','Tria una foto'))
   if(api.hasPhoto())access(90,t('Restore sample photo','Recuperar foto original','Recupera la foto original'))
   if(printer)recipe(colors(initial())).colors.forEach((v,n)=>access(30+n,name(v)))
   if(!browse&&phase===0){
    if(!HALO)access(8,t("Add color","Añadir color","Afegeix un color"))
    recipe(colors(index)).colors.forEach((v,k)=>access(10+k,t('Spool ','Bobina ','Bobina ')+(k+1)+' '+name(v)))
    colors(index).forEach((v,k)=>access(30+k,t('Band ','Franja ','Franja ')+(k+1)+' '+name(v)))
    if(HALO)api.personal().slice(0,4).forEach((v,k)=>access(130+k,name(v)))
    inks().forEach((v,k)=>access(100+k,name(v)))
   }
  }
 }
 function gallery(){
  rack.visible=stub.visible=false;lever.visible=slot.visible=info.visible=true
  returnLabel.visible=shortKit.visible=true
  m.heightLimit.value=999;m.name.visible=m.note.visible=true
  controls(true,-1)
  if(HALO)m.note.visible=lever.visible=slot.visible=false
  write(m.note,t('TAP TO MAKE','TOCA PARA CREAR','TOCA PER CREAR'),'#ffda9c')
 }
 function hitList(){
  const list=targets()
  if(drawer){
   rolls.forEach((r,j)=>{if(r.visible)list.push([10+j,r,.18,.17])})
   pinned.forEach((r,j)=>{if(shelf.visible&&r.visible)list.push([130+j,r,.158,.15])})
   options.forEach(r=>{if(shelf.visible&&r.visible)list.push([100+r.userData.ink,r,.185,.19])})

  }
  return list
 }
 function choose(k){
  const pal=colors(index),list=inks()
  hovered=-1
  if(k>=100){
   const v=k>=130?api.personal()[k-130]:list[k-100];if(!v)return
   if(HALO){
    if(pal[band()]!==v)api.change(v)
    else refreshInks()
    return
   }
   if(pal[band()]!==v){
    const before=recipe(pal).steps[band()]-1
    api.change(v);m.recolor(index,colors(index),true)
    m.colors[1][1]=parseInt(v.slice(1),16);m.cue(2,0,1,1)
    depart=options.find(o=>o.userData.ink===k-100)?.position.x||0
    shuttle.thread.color.set(v)
    picked=before;lastChange=performance.now();api.sound.run(2,630,true)
   }
  }else{
   const n=k>=30?k-30:recipe(pal).steps.indexOf(k-9)
   if(n>=0)api.setBand(n,k<30)
  }
  if(HALO){refreshInks();return}
  const n=inks().indexOf(colors(index)[band()])
  choice+=n-choice-Math.round((n-choice)/list.length)*list.length
  wake()
 }
 function previewInk(palette){
  draft=palette
  m.recolor(index,draft);wake()
 }
 function refreshInks(){
  draft=null
  hovered=-1;finishChange();m.recolor(index,colors(index),HALO?'fade':false)
  spin=choice=Math.max(0,inks().indexOf(colors(index)[band()]))
  wake()
 }
 function finishChange(){
  if(lastChange<0)return
  m.advance(1);m.recolor(index,colors(index));m.tint(0);lastChange=-1e6
 }
 function before(ms){
  now=ms
  if(lastChange>=0){
   if(ms-lastChange>=630)finishChange()
   else m.advance(clamp((ms-lastChange)/630,0,1))
  }
 }

 const molds=group(rack)
 let pending
 function loadCasting(){
  return pending??=Promise.all([0,1,2,3].map(n=>loadBack('cast'+n+'.bin'))).then(parts=>{
   parts.forEach((g,n)=>mesh(molds,g,mat([0x46aaa3,0xf3b358,0xe16729,0xffecc6][n])).scale.setScalar(.0114))
  })
 }
 function update(p,dt,reduce,arrival,doc){
  lever.visible=slot.visible=false
  molds.visible=false
  rack.visible=true;m.disc.visible=false;m.glass.material.opacity=.29
  const f=frames[index],pal=doc?.inks||colors(index),plan=recipe(pal),list=inks(),selected=(plan.steps[band()]||1)-1
  const crop=false
  const phase=p<.57?0:HALO?1:p<2.35?1:p<6.48?2:4
  drawer=phase===0
  if(doc?.inks){
   const target=list.indexOf(pal[band()])
   if(target>=0)choice+=target-choice-Math.round((target-choice)/list.length)*list.length
  }
  controls(false,phase,doc)
  const dtEase=reduce?1:1-Math.exp(-15*dt)
  spin=Math.abs(choice-spin)<.002?choice:mix(spin,choice,dtEase)
  angle=Math.abs(angle-rot)<.001?rot:mix(angle,rot,dtEase)
  const bounce=reduce?0:Math.sin(pi*clamp((now-lastChange)/630,0,1))
  // While the cabinet is entirely outside the camera, skip updating its
  // labels, hidden mechanisms and materials. Keep the accessible keys live.
  if(HALO&&p>=1&&(!doc||doc.page==='files')){
   if(!doc&&p>=2.92){
    const n=p<4?Math.min(3,Math.floor((p-3.43)/.255)+1):3
    const line=p<4?t('Seat the magnets','Encaja los imanes','Encaixa els imants')+' · '+Math.max(0,n)+' / 3':p<5?t('Join the halves','Une las piezas','Uneix les peces'):p<6?t('Slide in the photo','Inserta la foto','Insereix la foto'):t('Ready','Listo','A punt')
    caption(f.title,line,api.side(f))
   }
   return lastChange>=0
  }
  const stow=crop?1:1-arrival*(1-s(p,.04,.77)),print=s(p,.38,.97)*(1-s(p,2,2.74)),build=clamp(p-1,0,1)
  const flip=s(p,2.05,3),join=s(p,4,5),insert=s(p,5,6)
  const complete=s(p,6,7)*arrival
  const a=flip*(1-join),yTurn=2.89*a+.34*Math.sin(pi*join)
  const fit=1-.23*(flip-insert)-.06*complete
  const dims=bbox.getSize(new T.Vector3())
  // Give even the thinnest color band a usable amount of scroll travel.
  const {band:which,elevation,layer}=printPath(f,bbox.min.z,bbox.max.z,build)
  const slotIndex=plan.steps[which]-1

  m.heightLimit.value=p<.73||p>=2?999:build===0?-999:elevation
  const withdrawing=1-s(p,.22,.71)
  const saved=HALO?api.personal():null,extra=!!saved?.length&&drawer&&!crop
  rows[2].visible=extra
  rows[0].position.y=extra?-.065:0
  rows[1].position.y=extra?.245:0
  stock.position.y=extra?-.70:-.635
  pinned.forEach((r,k)=>{
   r.visible=extra&&k<saved.length
   if(!r.visible)return
   r.position.x=(k-(Math.min(4,saved.length)-1)/2)*.38
   r.thread.color.set(saved[k])
   r.scale.setScalar(hovered===30+k?.332:.292)
   r.rotation.x=.43
  })
  const bodyScale=mix(extra?.432:.547,fit,stow)-.25*print+.33*a
  const px=(side?.255:0)*(join-insert),py=(side?0:.19)*(join-insert)
  model.scale.setScalar(scale*bodyScale)
  model.position.set(px,(extra?.545:.37)*(1-stow)+py+print*(-.21+dims.z*scale*.34),.26*flip+.075*complete)
  model.rotation.set(-.055-1.065*print-.17*Math.sin(pi*join),angle*(1-print)+yTurn,.028*Math.sin(pi*insert))
  if(print>.001){
   const half=dims.z*scale*.375
   model.position.y=mix(model.position.y,bed.position.y+half*Math.sin(1.12),print)
   model.position.z=mix(model.position.z,.02+half*Math.cos(1.12),print)
  }
  face.visible=p<(HALO?.74:2.83)||p>4.01
  if(HALO){
   face.scale.setScalar(1)
   face.position.y=-bbox.getCenter(new T.Vector3()).y+(p>4?3.3*(1-s(p,4.01,4.41))/scale:0)
  }
  else face.scale.setScalar(1-.999*s(p,2.57,2.83)*(1-s(p,4.01,4.27)))
  face.position.z=-bbox.getCenter(new T.Vector3()).z+Math.sin(pi*join)*.22/scale
  photo.visible=p<.44||p>=5
  photo.position.copy(origin)
  const distance=(1-insert)*64
  if(p>=5)side?photo.position.x-=distance:photo.position.y-=distance
  const local=(o,v)=>{
   o.scale.copy(model.scale);o.quaternion.copy(model.quaternion)
   o.position.copy(v).multiply(model.scale).applyQuaternion(model.quaternion).add(model.position)
   if(!side)o.rotateZ(pi/2)
  }
  local(photos,photo.position);border.position.x=frames[index].wideRight?8:-8;border.position.z=-.28;photos.visible=p>=5
  const spread=.42*Math.sin(pi*join)
  if(HALO&&back.children[3])back.children[3].material.color.set(pal[0])
  local(back,origin);back.translateX((frames[index].wideRight?8:-8)*model.scale.x);back.translateZ(-spread)
  back.visible=HALO?p>=3.05:p>2.18
  magnets.forEach((d,j)=>{
   const u=s(p,3+j*.255,3.43+j*.255)
   d.visible=p>=3
   const coast=HALO?1-s(p,3,3.16+j*.12):0
   d.position.z=-7-22*(1-u)
   d.position.y=(j===0?0:j===1?18:-18)+coast*(j===2?-96:96)
   d.rotation.y=.42*(1-u)+coast*1.5
  })
  shelf.visible=!crop&&withdrawing>.01&&arrival>.025
  shelf.position.y=-.37*stow;shelf.scale.y=Math.max(.01,withdrawing*arrival);shelf.position.z=.04-.24*stow
  const light=drawer?selected:slotIndex
  active.visible=!crop&&p<2.54&&arrival>.025
  active.position.y=mix(extra?.035:-.20,.568,stow)
  active.scale.setScalar((extra?.86:1)*arrival*(1-.32*stow)*(1-.99*s(p,2,2.54)))
  rolls.forEach((r,j)=>{
   r.visible=j<plan.colors.length
   if(!r.visible)return
   r.thread.color.set(draft&&j===selected?draft[band()]:plan.colors[j])
   const raised=Number(j===light)
   lift[j]=reduce||Math.abs(lift[j]-raised)<.003?raised:mix(lift[j],raised,1-Math.exp(-20*dt))
   const rise=lift[j]
   collars[j].visible=!!raised
   r.rotation.z=mix(-.21,-.035,rise)
   r.rotation.x=mix(.49,.69,rise)
   r.position.set((j-(plan.colors.length-1)/2)*.38,-.018+.093*rise,.075+.164*rise)
   r.scale.setScalar((.299+.074*rise)*(1-(j===picked?.42*bounce:0)))
   r.rotation.y=build*27+(j===light?bounce*5:0)
  })

  shuttle.visible=bounce>.001&&drawer
  if(shuttle.visible){
   const v=s(now-lastChange,0,630)
   shuttle.scale.setScalar(.34*bounce)
   shuttle.position.set(mix(depart,rolls[selected].position.x,v),mix(-.635,-.18,v),.21+bounce*.31)
   shuttle.rotation.y=pi*v*2
  }
  options.forEach((r,j)=>{
   const offset=Math.round(spin)+j-3,x=offset-spin
   const n=((offset%list.length)+list.length)%list.length
   r.visible=HALO?x>-.56&&x<3.57:Math.abs(x)<2.55;r.userData.ink=n;r.thread.color.set(list[n])
   r.position.set(HALO?-.387+x*.392:x*.354,HALO?0:-.01*x*x,HALO?.093:.062-.024*x*x)
   r.scale.setScalar((extra?.88:1)*(n===hovered?.395:.341)*(HALO?s(x,-.56,-.06)*(1-s(x,3.03,3.57)):1-s(Math.abs(x),2.07,2.55)))
   r.rotation.y=spin*1.35+j
  })
  carriage.visible=!HALO&&print>.001
  carriage.scale.setScalar(Math.max(.001,print));carriage.position.z=.02*print
  let tracing=false
  if(carriage.visible){
   tracing=motion.move(model,face,elevation,layer,build,plan.colors[slotIndex],now,!reduce&&p>1&&p<2&&doc?.amount!==1)
   slide.position.set(head.position.x,.12,(head.position.z-.08)/2)
   slide.scale.z=Math.abs(head.position.z+.08)+.04
   nozzle.material.color.set(plan.colors[slotIndex])
  }
  feeder.visible=!HALO&&print>.9&&p<=2.08
  if(feeder.visible){
   const start=new T.Vector3(rolls[slotIndex].position.x*active.scale.x,active.position.y,.09)
   const end=new T.Vector3(head.position.x,gantry.position.y+.232,head.position.z+.062)
   feed.position.copy(start).lerp(end,.5)
   feed.scale.y=start.distanceTo(end)
   feed.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),end.sub(start).normalize())
   feedMat.color.set(plan.colors[slotIndex])
  }
  track.visible=!drawer
  track.children.forEach((o,j)=>o.material=j<=p*27/7?led:dark)
  bar.rotation.x=1.27*Math.sin(pi*clamp((now-leverTime)/320,0,1));bar.position.y=-bar.rotation.x*.046
  const press=reduce?0:Math.sin(pi*clamp((now-requestTime)/380,0,1))
  downloadKey.position.z=.072-.039*press
  keyCap.material.emissive.setRGB(.6*press,.34*press,.06*press)
  stub.visible=complete>.02;stub.scale.y=Math.max(.001,complete)
  stub.rotation.x=-.17-.25*(1-complete)
  m.name.visible=m.note.visible=true
  const file=t('Ticket ready','Ficha lista','Fitxa a punt')
  let lines
  if(drawer)lines=[t('Choose your colors','Elige los colores','Tria els colors'),t('Tap a reel, then a color below. Press the printer to print.','Toca una bobina y un color abajo. Pulsa la impresora para imprimir.','Toca una bobina i un color a baix. Prem la impressora per imprimir.'),name(pal[band()]||pal[0]),t('BAND','FRANJA','FRANJA')+' '+(band()+1)+' / '+pal.length]
  else if(p<=1)lines=[t('Load the printer','Prepara la impresora','Prepara la impressora'),t('Scroll to print. Reverse to unwind.','Desliza para imprimir o retroceder.','Llisca per imprimir o retrocedir.'),'PLA  ·  Ø '+fmt(.4)+' mm',api.dim(f)]
  else if(p<2.35)lines=[t('Print the front','Imprime el frente','Imprimeix el frontal'),t('First layer 0.18 mm, then 0.08 mm.','Primera capa de 0,18 mm, luego 0,08 mm.','Primera capa de 0,18 mm, després 0,08 mm.'),t('LAYER ','CAPA ','CAPA ')+layer+'  ·  '+name(pal[which]),api.spools(plan.colors.length)]
  else if(p<3.02)lines=[t('Print the back','Imprime el dorso','Imprimeix el dors'),t('Opaque PLA, no supports. Scroll to fit the magnets.','PLA opaco, sin soportes. Desliza para encajar los imanes.','PLA opac, sense suports. Llisca per encaixar els imants.'),t('SHARED BACK','DORSO COMÚN','DORS COMÚ'),'15%  ·  GYROID']
  else if(p<=4)lines=[t('Seat the magnets','Encaja los imanes','Encaixa els imants'),t('Glue three 6 × 3 mm discs into the pockets. Let them cure.','Pega tres discos de 6 × 3 mm. Deja secar.','Enganxa tres discs de 6 × 3 mm. Deixa assecar.'),'Ø 6 × 3 mm',magnets.filter(d=>d.position.z>=-7.01).length+' / 3']
  else if(p<5)lines=[t('Join the halves','Une las piezas','Uneix les peces'),t('Dry-fit first. Keep glue out of the photo slot and springs.','Prueba primero. Evita poner cola en la ranura y los muelles.','Prova primer. Evita posar cola a la ranura i les molles.'),t('DRY FIT','PRUEBA','PROVA'),t('NO PHOTO','SIN FOTO','SENSE FOTO')]
  else if(p<6.48)lines=[t('Slide in your photo','Inserta la foto','Insereix la foto'),t('Once cured, slide the untrimmed print in ','Cuando seque, inserta la foto sin cortar ','Quan sigui sec, insereix la foto sense retallar ')+api.side(f)+'.','INSTAX MINI','86 × 54 mm']
  else lines=[f.title,t('Press Download.','Pulsa Descargar.','Prem Baixa.'),file,api.spools(plan.colors.length)]

  if(doc){
   const {page,stage,turn}=doc
   lever.visible=slot.visible=false
   const about=page==='about',palette=page==='palette'
   if(palette){
    shelf.visible=false
    model.scale.setScalar(scale*.81)
    model.position.y=.18
    active.position.y=-.52
    lines[2]=doc.theme||name(pal[band()]||pal[0])
    lines[3]=doc.whole?t('ALL 15','LOS 15','TOTS 15'):api.spools(plan.colors.length)
   }
   if(about||page==='files'&&p===6){
    if(about){
     model.position.z-=.46*(1-doc.arrive)
     model.rotation.z+=.045*Math.sin(doc.arrive*pi)
    }
    model.rotation.y=turn;model.rotation.x=-.09
    back.visible=photos.visible=track.visible=false
    lines[2]=f.title;lines[3]=api.dim(f)
   }
   if(page==='casting'){
    molds.visible=true;model.visible=back.visible=photos.visible=track.visible=false
    molds.rotation.set(-.56,.6*turn-.3,.04)
    molds.children.forEach((o,j)=>{
     o.visible=j===stage||j===1&&stage>=2
     o.rotation.y=j===2?.56*(1-turn):0
     o.position.z=j===2?.115+.39*(1-turn):j===1&&stage===3?.14+.28*turn:0
     o.scale.z=j===1&&stage===1?.0114*(.1+.9*turn):.0114
    })
    lines[2]=t('CASTING','MOLDEO','MOTLLE');lines[3]='0'+(stage+1)+' / 04'
   }else model.visible=true
  }
  write(m.name,lines[2].toUpperCase(),'#ffe6b4',.85)
  write(m.note,lines[3].toUpperCase(),'#ffc884',.93)
  if(HALO&&!doc){
   m.name.visible=m.note.visible=false
  }
  if(!doc&&p<.77)caption(f.title,drawer?lines[2]:lines[0],lines[1])
  return rolls.some((r,j)=>r.visible&&lift[j]!==Number(j===light))||tracing||spin!==choice||angle!==rot||lastChange>=0||now-leverTime<330||now-requestTime<390
 }
 function releaseFrame(t){
  const u=s(t,0,.76)
  model.scale.multiplyScalar(1-u)
  model.position.z+=.09*Math.sin(Math.PI*u)
  model.rotation.z-=.055*Math.sin(Math.PI*u)
  model.visible=u<1
  shelf.position.y-=s(t,.15,1)*.52
  shelf.scale.y=1-s(t,.15,1)
  active.scale.multiplyScalar(1-s(t,.15,1))
  if(t===1)rack.visible=false
 }
 return {get addKey(){return drawer&&rack.visible&&shelf.visible?plus:null},releaseFrame,get exhibit(){return model},get backTarget(){return back.children[3]},previewInk,refreshInks,dispense(){requestTime=performance.now()},loadCasting,endRead(){stamp='';molds.visible=false;if(model)model.visible=true;lever.visible=slot.visible=false},set,update,gallery,hitList,targets,choose,before,finishChange,backing,
  // Hover only lifts the spool. Reordering history under the pointer
  // must never repaint the model after the user commits a color.
  hover(n){if(n!==hovered){hovered=n;wake()}},
  pull(){leverTime=performance.now();wake()},
  nudge(v){angle=v;rot=0;wake()},
  turn(v){rot=clamp(v,-1.1,1.1);wake()},get angle(){return rot},
  spin(v){choice=v;wake()},get choice(){return choice},get drawer(){return drawer}}
}
