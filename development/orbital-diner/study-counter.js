import * as T from 'three'
import {glide,landing} from './inertia.mjs'
import {frameMotion,ringPose,collectionPath} from './study-orbit'

import {machine} from './machine'
import {printerDemo} from './study-print'
import {prepareHousing} from './fabrication'
import {aperture,projector} from './study-projection'
import {exportControls} from './study-exports'
import {paper} from './study-photo'
import {framePanels} from './study-panels'
import {pack,unpack} from './core.mjs'
import {lightBox} from './halo'

const rad=Math.PI/180, surface=-1.94
// Construct one continuous slab. The two returns stay parallel at the entry.
function slab(parent,inner,outer,top,height,round,material,gap=1.68){
 const shape=new T.Shape()
 for(const r of [outer-round,inner+round]){
  const arc=Math.PI-Math.asin((gap+round)/r)
  for(let i=0;i<=256;i++){
   const theta=(i/128-1)*arc*(r===outer-round?1:-1)
   shape[i===0&&r===outer-round?'moveTo':'lineTo'](r*Math.sin(theta),r*Math.cos(theta))
  }
 }
 shape.closePath()
 const geo=new T.ExtrudeGeometry(shape,{depth:height-2*round,bevelSize:round,bevelThickness:round,bevelSegments:5})
 geo.rotateX(-Math.PI/2)
 const part=new T.Mesh(geo,material)
 part.position.y=top-height+round
 part.receiveShadow=true
 parent.add(part)
}
export function counter(scene){
 const finish=(color,metalness,roughness)=>new T.MeshStandardMaterial({color,metalness,roughness})
 const chrome=finish(0xc5bdb2,.9,.22)
 const top=finish(0xbeb3a6,.42,.51)
 // Work in the slab's physical coordinates. The rear and front pairs of
 // printer feet have different spacing, measured on the enclosure mesh.
 const lift=scene.userData.lift={value:0}
 const slope=scene.userData.receiverSlope={value:0}
 // Transform world points into the same local coordinates as each base.
 // GLSL matrix constructors are column-major. Reuse the scene transforms
 // so the contact patches cannot be reflected across the counter.
 const contacts=scene.userData.contacts={gallery:{value:new T.Matrix4()},bench:{value:new T.Matrix4()}}
 top.onBeforeCompile=s=>{
  s.uniforms.lift=lift
  s.uniforms.galleryLocal=contacts.gallery
  s.uniforms.benchLocal=contacts.bench
  s.uniforms.receiverSlope=slope
  // At grazing incidence a constant-depth filter stretches the penumbra.
  // Compare each tap at the depth of the tabletop at that tap.
  const chunk=T.ShaderChunk.shadowmap_pars_fragment.replace(
   'float depth = texture2D( shadowMap, shadowCoord.xy ).r;',`
   float depth = texture2D( shadowMap, shadowCoord.xy ).r;
   float sumDepth=0., blockers=0.;
   float phase=6.283185*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
   for(int i=0;i<10;i++){
    float n=float(i),a=phase+2.399963*n;
    vec2 tap=vec2(cos(a),sin(a))*sqrt(n/9.)*.009;
    float d=texture2D(shadowMap,shadowCoord.xy+tap).r;
    float gap=shadowCoord.z+receiverSlope*tap.y-d;
    if(gap>0.){sumDepth+=gap;blockers+=1.;}
   }
   if(blockers>0.){
    float radius=clamp(sumDepth/blockers*37.9*.055/18.,.0012,.023);
    float sum=0.;
    for(int i=0;i<24;i++){
     float n=float(i)+.5,a=phase+n*2.399963;
     vec2 tap=vec2(cos(a),sin(a))*sqrt(n/24.)*radius;
     sum+=step(shadowCoord.z+receiverSlope*tap.y,texture2D(shadowMap,shadowCoord.xy+tap).r);
    }
    return mix(1.,sum/24.,shadowIntensity);
   }`)
  s.fragmentShader=s.fragmentShader.replace('#include <shadowmap_pars_fragment>',chunk)
  s.vertexShader='varying vec2 worktop;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nworktop=position.xz;')
  s.fragmentShader=`varying vec2 worktop;
  uniform float receiverSlope,lift;
  uniform mat4 galleryLocal,benchLocal;
  float fleck(vec2 p){
   vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
   q+=dot(q,q.yzx+33.33);
   return fract((q.x+q.y)*q.z);
  }
  float stipple(vec2 p){
   vec2 cell=floor(p),u=smoothstep(vec2(0.),vec2(1.),fract(p));
   return mix(mix(fleck(cell),fleck(cell+vec2(1,0)),u.x),
              mix(fleck(cell+vec2(0,1)),fleck(cell+1.),u.x),u.y)-.5;
  }
  float footprint(vec2 p,vec2 halfSize,float bevel){
   vec2 d=abs(p)-halfSize+bevel;
   return length(max(d,0.))+min(max(d.x,d.y),0.)-bevel;
  }
  float occlusion(){
   vec2 j=(galleryLocal*vec4(worktop.x,0.,worktop.y,1.)).xz;
   float edge=max(0.,length(j-vec2(0.,.78))-.91);
   float seat=1.-.48*exp(-edge*28.)-.26*exp(-edge*3.);
   vec2 p=(benchLocal*vec4(worktop.x,0.,worktop.y,1.)).xz;
   vec2 foot=p.y>0.?vec2(1.225,.731):vec2(1.247,-.701);
   float gap=max(0.,length(vec2(abs(p.x),p.y)-foot)-.15);
   float body=max(0.,footprint(p,vec2(1.34,.80),.21));
   float legs=(1.-.28*exp(-body*4.))*(1.-.58*exp(-gap*19.));
   return seat*mix(legs,1.,lift);
  }
  `+s.fragmentShader.replace('#include <roughnessmap_fragment>',`
   #include <roughnessmap_fragment>
   float r=length(worktop);
   float pixel=max(length(dFdx(worktop)),length(dFdy(worktop)));
   float fine=stipple(worktop*174.)*(1.-smoothstep(.003,.011,pixel));
   float grain=stipple(worktop*61.)*(1.-smoothstep(.01,.027,pixel));
   float tooth=stipple(worktop*16.);
   float brush=sin(510.*r+grain)*exp(-95.*fwidth(r));
   roughnessFactor+=.081*fine+.043*grain+.015*brush;
   diffuseColor.rgb*=1.+.135*fine+.068*grain+.019*tooth+.018*brush;
   float groove=min(abs(r-7.29),abs(r-7.35));
   float aa=max(.001,fwidth(r)*.55);
   diffuseColor.rgb*=1.-.36*(1.-smoothstep(.005-aa,.005+aa,groove))*min(1.,.006/aa);
  `).replace('#include <opaque_fragment>',`
   outgoingLight*=occlusion();
   #include <opaque_fragment>
  `).replace('#include <lights_fragment_maps>',`
   #include <lights_fragment_maps>
   #if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
    radiance*=.26;
   #endif
  `)
 }
 slab(scene,2.7,7.6,surface,.19,.065,top)
 slab(scene,2.68,7.62,surface-.155,.115,.042,chrome)
 slab(scene,2.705,7.59,surface-.256,.036,.012,new T.MeshBasicMaterial({color:0xffba63}))
 slab(scene,2.72,7.57,surface-.29,.2,.06,finish(0x802515,.34,.27))
 slab(scene,2.79,7.5,surface-.47,.06,.021,chrome)
 slab(scene,2.96,7.27,surface-.51,3.24,.12,finish(0x321e19,.39,.34),1.94)
}
function station(scene,bearing,radius,route){
 const pivot=new T.Group(),base=new T.Group()
 scene.add(pivot);pivot.rotation.y=-bearing*rad
 pivot.add(base);base.position.set(0,surface,-radius);base.userData.route=route
 const contact=scene.userData.contacts?.[route]
 if(contact){
  base.updateWorldMatrix(true,false)
  contact.value.copy(base.matrixWorld).invert()
 }
 return base
}
// Turned profiles share an axis with the photo, including the recessed lens.
function saucer(parent){
 const base=new T.Group()
 base.name='floating-display'
 base.position.z=.78
 parent.add(base)
 const metal=(color,metalness,roughness)=>new T.MeshStandardMaterial({color,metalness,roughness})
 const chrome=metal(0xe4ddd1,.94,.18),ivory=metal(0xffe3bb,.27,.23)
 const gasket=metal(0x211918,.56,.33)
 const mint=new T.MeshBasicMaterial({color:0x80fff5})
 function turn(material,profile,start=0,angle=2*Math.PI){
  const path=profile.map(([r,y])=>new T.Vector2(r,y))
  base.add(new T.Mesh(new T.LatheGeometry(path,Math.ceil(20*angle),start,angle),material))
 }
 turn(gasket,[[0,.002],[.87,.002],[.92,.023],[.92,.073],[.79,.096],[.79,.18]])
 turn(chrome,[[.9,.024],[.94,.034],[.95,.059],[.94,.076],[.79,.104],[.78,.15]])
 turn(ivory,[[.76,.125],[.98,.147],[1.19,.193],[1.36,.259],[1.465,.329],[1.5,.382],[1.496,.414],[1.46,.449],[1.37,.492],[1.24,.524],[1.13,.534],[1.05,.498]])
 turn(chrome,[[1.477,.331],[1.51,.349],[1.532,.38],[1.526,.419],[1.49,.443],[1.445,.455]])
 turn(chrome,[[1.2,.525],[1.17,.543],[1.135,.55],[1.103,.543],[1.07,.508]])
 turn(mint,[[1.112,.533],[1.084,.541],[1.04,.533],[1.012,.512]])
 turn(metal(0x086062,.62,.22),[[1.06,.524],[.97,.517],[0,.514]])
 const amber=new T.MeshBasicMaterial({color:0xffb452})
 for(const side of [-1,1]){
  const start=side*.64-.23
  turn(chrome,[[1.49,.416],[1.477,.457],[1.36,.512],[1.287,.526]],start,.46)
  turn(amber,[[1.472,.46],[1.442,.481],[1.421,.485]],start+.026,.408)
  turn(amber,[[1.402,.494],[1.369,.513],[1.333,.519]],start+.026,.408)
 }
 const glow=(opacity)=>new T.ShaderMaterial({
  transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  uniforms:{strength:{value:opacity}},
  vertexShader:'varying vec2 v; void main(){v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec2 v;uniform float strength;void main(){float a=max(0.,1.-length(2.*v-1.));gl_FragColor=vec4(.17,1.,.94,strength*a*a);}'
 })
 const pool=new T.Mesh(new T.PlaneGeometry(2.18,2.18),glow(1.1))
 pool.rotation.x=-Math.PI/2;pool.position.y=.529
 const haze=new T.Mesh(new T.PlaneGeometry(2.7,1.45),glow(.74))
 haze.material.depthTest=false
 haze.position.set(0,.63,.06)
 base.add(pool,haze)
}
export async function populate(scene,camera,wake){
 const jukebox=station(scene,-6,5.52,'gallery'),printer=station(scene,49,5.77,'bench')
 const frames=await fetch('frames.json').then(r=>r.json())
 const query=new URLSearchParams(location.search)
 let saved='',last=1
 try{saved=localStorage.getItem('diner.edits')||'';last=localStorage.getItem('diner.frame')||1}catch{}
 const defaults=frames.map(f=>f.palette.slice())
 const edits=unpack(query.get('colors')??saved,frames)
 edits.forEach((palette,i)=>{if(palette)frames[i].palette=palette})
 const wrap=n=>(n+frames.length)%frames.length
 let selected=T.MathUtils.clamp((parseInt(query.get('frame')||last)||1)-1,0,frames.length-1)
 const portal=station(scene,-36,5.35,'next')
 aperture(portal,.86)
 const collectionBeam=projector(portal,true)
 const printerBase=station(scene,96,5.25,'')
 printerBase.name='printer-projector'
 const guide=projector(printerBase)
 const benchBase=station(scene,132,3.38,'')
 benchBase.name='assembly-projector'
 benchBase.visible=false
 let benchBeam
 function projectGuide(state,camera,panel,width,height){
  const split=width<=height
  benchBase.visible=split
  if(split&&!benchBeam)benchBeam=projector(benchBase)
  const start=state.stationYaw??55
  const delta=T.MathUtils.euclideanModulo(state.yaw-start+180,360)-180
  // Fade by actual bearing so manual reversals also follow the correct lens.
  const blend=split?smooth(delta/(132-start),.31,.69):0
  const args=[state.projection,start,state.printerWidth??state.h*state.a,camera,panel,width,height]
  guide.power(...args,1-blend,blend<=.5)
  if(split)benchBeam.power(state.projection,132,0,camera,panel,width,height,blend,blend>.5)
 }
 const loader=new T.TextureLoader(),pending=new Map(),photos=[]
 // Shared by the live prints, their assembly copies and late arrivals.
 // Keep the source textures intact for the separately lit loose print.
 const printLight=scene.userData.printLight=new T.Color()
 const frameFill=scene.userData.frameFill={value:new T.Color(0)}
 const model=machine(jukebox,frames,i=>photos[i],'en',wake,true)
 model.disc.userData.route='inspect'
 // Retain the shared frame loader and scan, with a bare pivot for the preview.
 model.rig.clear()
 model.rig.add(model.disc)
 model.rig.position.set(0,2.01,.492)
 saucer(jukebox)
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const demo=printerDemo(printer,model,frames,wake,reduced)
 function load(i){
  if(!pending.has(i)){
   const name=String(i+1).padStart(2,'0')
   pending.set(i,Promise.all([fetch(name+'.bin').then(r=>{
    if(!r.ok)throw Error(name)
    return r.arrayBuffer()
   }),loader.loadAsync('riviera/'+name+'.webp')]).then(([buf,photo])=>{
    photo.colorSpace=T.SRGBColorSpace
    const image=photo.image
    if(image){
     const aspect=frames[i].photo[3]>frames[i].photo[2]?46/62:62/46
     const ratio=image.width/image.height/aspect
     photo.repeat.set(Math.min(1,1/ratio),Math.min(1,ratio))
     photo.offset.set((1-photo.repeat.x)/2,(1-photo.repeat.y)/2)
    }
    photos[i]=photo;model.parse(buf,i)
    const [shell,print]=model.models.get(i).children
    print.material.color=printLight
    // Soft, camera-facing fill on the printed shells only. Preserve palette
    // changes, the relief shading and the separate scan/transport effects.
    const material=shell.material,decorate=material.onBeforeCompile
    material.customProgramCacheKey=()=>'gallery-fill'
    material.onBeforeCompile=shader=>{
     decorate(shader)
     shader.uniforms.galleryFill=frameFill
     shader.fragmentShader='uniform vec3 galleryFill;\n'+shader.fragmentShader.replace('#include <lights_fragment_end>',`
      // View-space key and cool grazing fill keep relief visible in orbit.
      float galleryKey=max(dot(normal,vec3(-.40,.48,.78)),0.);
      float galleryEdge=pow(1.-clamp(normal.z,0.,1.),2.)*max(normal.x,0.);
      irradiance+=galleryFill*(.28+.92*galleryKey+vec3(.23,.56,.68)*galleryEdge);
      #include <lights_fragment_end>`)
    }
   }).catch(error=>{pending.delete(i);throw error}))
  }
  return pending.get(i)
 }
 const strip=frames.slice(1).map((_,i)=>{
  const offset=frames.length-i-1,group=new T.Group()
  portal.add(group)
  ringPose(group,offset,frames.length)
  group.visible=false
  if(offset<=3)group.userData.route='pick:'+offset
  return {group,offset,k:3-offset,count:frames.length}
 })
 const slots=strip.slice(-3)
 const motion=frameMotion(camera,portal,model.disc,slots,reduced)
 let pos=selected,goal=pos,speed=0,until=0,lastTime=0,origin=null,travel=null,runner=null
 let inGrid=false,exchange=null,anchored=selected,timeline=false,drop=null,previous=-1
 const smooth=T.MathUtils.smoothstep
 const scanAt=t=>t<340?1-smooth(t,0,260):smooth(t,400,600)
 function attach(slot,index){
  const mesh=model.models.get(index)
  if(slot.group.children[0]!==mesh){
   slot.group.clear()
   slot.group.add(mesh)
   slot.lift=slot.turn=slot.pitch=0
  }
  slot.index=index
 }
 function paint(now){
  const base=Math.floor(pos),u=pos-base,t=u*600
  const a=wrap(base),b=wrap(base+1)
  const socket=t<340?a:b
  if(![0,1,2,3,4].every(n=>model.models.has(wrap(base+n))))return
  if(previous!==socket){
   model.show(socket)
   previous=socket
  }
  motion.begin(now)
  model.disc.scale.setScalar(1.83)
  // Reuse the original 600 ms handoff in both directions. B crosses
  // the tabletop before appearing in the socket, even on a reversal.
  const pop=scanAt(exchange?.elapsed??t)
  const visible=Math.min(pop,motion.visibility(now))
  model.disc.visible=visible>0
  model.disc.position.z+=.055*Math.sin(Math.PI*visible)
  model.scan(socket,visible)
  const pull=drop?drop.by*smooth(now-drop.start,135,drop.duration):0
  for(const slot of strip){
   const incoming=slot.k===2
   const group=slot.group
   group.visible=(!incoming||t<340)&&model.models.has(wrap(base+slot.offset))
   if(!group.visible)continue
   attach(slot,wrap(base+slot.offset))
   const amount=incoming?1-smooth(t,0,340):1
   const skipped=drop&&slot.offset<drop.by
   const follow=drop&&slot.offset>drop.by
   motion.pose(slot,now,amount,follow?pull:incoming?0:u)
   // Keep the complete orbit but recede beyond the three selectable seats.
   const depth=slot.offset-(follow?pull:incoming?0:u)
   group.scale.multiplyScalar(Math.max(.001,1-smooth(depth,3,4)))
   if(depth>=4)group.visible=false
   const leaving=skipped?1-smooth(now-drop.start,0,155):1
   if(leaving===0)group.visible=false
   const reveal=leaving
   model.scan(slot.index,exchange?pop:reveal,slot.inPortal?surface+.075:-1000)
  }
 }
 async function commit(i){
  if(i===selected&&demo.state.count)return
  selected=i
  try{localStorage.setItem('diner.frame',String(i+1))}catch{}
  const key=document.querySelector?.('#exports')?.querySelector('[data-scope=frame]')
  key?.setAttribute('aria-label','Download this frame, '+frames[i].title)
  await demo.select(i)
 }
 async function ensure(n){
  await Promise.all([0,1,2,3,4].map(k=>load(wrap(n+k))))
 }
 function animate(now){
  if(inGrid)return
  if(timeline){
   const dt=Math.max(0,Math.min(.05,(now-lastTime)*.001))
   lastTime=Math.max(lastTime,now)
   if(travel){
    const distance=goal-pos
    pos+=Math.sign(distance)*Math.min(Math.abs(distance),dt/.6)
   }else if(origin===null){
    const active=now<until
    ;[pos,speed]=glide(pos,speed,active?goal:Math.round(goal),dt,active?31:17)
    if(!active&&Math.abs(pos-Math.round(goal))<.002&&Math.abs(speed)<.05){
     pos=goal=Math.round(goal);speed=0
    }
   }
  }
  paint(now)
 }
 // Motion never waits on a file load, printer setup or another transition.
 // Only the final selection starts the printer and updates the download.
 function schedule(){
  if(runner)return runner
  timeline=true;lastTime=performance.now()
  runner=new Promise((resolve,reject)=>{
   function tick(now){
    animate(now)
    if(origin!==null||now<until||pos!==goal||speed!==0){
     requestAnimationFrame(tick);return
    }
    timeline=false;travel=null;runner=null
    anchored=pos
    const settled=pos
    ensure(settled).then(()=>{
     if(!timeline&&settled===pos){
      paint(performance.now())
      return commit(wrap(pos))
     }
    }).then(resolve,reject)
   }
   requestAnimationFrame(tick)
  })
  return runner
 }
 async function instant(n){
  await ensure(n)
  pos=goal=anchored=n;speed=until=0;origin=travel=null
  motion.reset();motion.arrived()
  paint(performance.now())
  await commit(wrap(n));wake()
 }
 function step(by){
  if(exchange||drop)return Promise.resolve()
  if(typeof requestAnimationFrame!=='function'||reduced.matches)return instant(anchored+by)
  goal=Math.round(goal)+by;speed=until=0;travel=true;origin=null
  return schedule()
 }
 function wheel(pixels){
  if(exchange||drop||origin!==null)return Promise.resolve()
  if(reduced.matches)return step(Math.sign(pixels))
  const now=performance.now()
  if(now>=until)goal=timeline?Math.round(goal):pos
  travel=null
  goal+=T.MathUtils.clamp(pixels/182,-4,4)
  until=now+135
  return schedule()
 }
 function scrub(delta,velocity,cancel){
  if(exchange||drop)return Promise.resolve()
  if(reduced.matches)return velocity===undefined||cancel?Promise.resolve():step(landing(delta,velocity))
  if(origin===null)origin=pos
  travel=null;until=speed=0
  if(velocity===undefined){
   pos=goal=origin+delta
   return schedule()
  }
  goal=cancel?Math.round(origin):landing(pos,velocity)
  origin=null
  return schedule()
 }
 async function pick(by){
  if(exchange||drop||timeline)return
  if(motion.landing()===null)return chooseFrame(wrap(anchored+by))
  const next=anchored+by
  drop={start:performance.now(),by,duration:435+by*88}
  try{
   await ensure(next)
   if(!reduced.matches)await new Promise(resolve=>{
    function tick(now){
     if(now>=Math.max(motion.finish(),drop.start+drop.duration))return resolve()
     requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
   })
   drop=null
   await instant(next)
  }finally{if(drop)motion.reset();drop=null}
 }
 function place(){guide.place(camera.aspect)}
 await Promise.all([ensure(selected),prepareHousing()])
 model.show(selected);model.tint(0);model.update(1,1000,0,0,false)
 await instant(selected)
 // Warm adjacent meshes in both directions without blocking first paint.
 for(let n=1;n<=5;n++){
  load(wrap(selected-n)).catch(console.error)
  load(wrap(selected+4+n)).catch(console.error)
 }
 place()
 scene.userData.meterLight=printer.getObjectByName("printer-meter")?.material.color
 for(const base of [jukebox,printer])base.traverse(o=>{
  if(o.isMesh&&!o.material.transparent&&o.parent?.parent!==model.disc)o.castShadow=true
 })
 function saveColors(i,palette){
  saveCollection(frames.map((f,j)=>i===j?palette:f.palette))
 }
 function saveCollection(palettes){
  let refresh=false
  palettes.forEach((palette,i)=>{
   if(frames[i].palette.every((v,j)=>v===palette[j]))return
   if(i===selected)refresh=true
  frames[i].palette=palette.slice()
  edits[i]=palette.every((c,k)=>c===defaults[i][k])?null:palette
  model.recolor(i,palette)
  })
  try{localStorage.setItem('diner.edits',pack(edits))}catch{}
  if(query.has('colors')&&typeof history!=='undefined'){
   query.set('colors',pack(edits))
   history.replaceState(null,'','?'+query+location.hash)
  }
  if(refresh)return demo.select(selected)
 }
 // Direct picks share the wheel scan, skipping intervening designs.
 // Swap the mesh and its orbit neighbours only inside the dark interval.
 async function chooseFrame(i){
  await ensure(i)
  if(runner)await runner
  if(exchange)await exchange.done
  if(i===selected||drop)return
  if(reduced.matches||typeof requestAnimationFrame!=='function')return instant(i)
  motion.reset();motion.arrived()
  let last=performance.now(),resolve
  const job=exchange={elapsed:0,done:new Promise(r=>resolve=r)}
  wake()
  function tick(now){
   const prev=job.elapsed
   job.elapsed+=Math.min(50,Math.max(0,now-last))
   last=now
   if(prev<340&&job.elapsed>=340){
    pos=goal=anchored=i
    speed=until=0;origin=travel=null
   }
   paint(now)
   if(job.elapsed<600)return requestAnimationFrame(tick)
   exchange=null
   resolve(commit(i))
   wake()
  }
  requestAnimationFrame(tick)
  await job.done
 }
 // A separate shell carries the file. It never uses the slicer's height
 // uniform, and the real build stays parked until the last glow has gone.
 const hologram=new T.ShaderMaterial({
  transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  uniforms:{power:{value:0}},
  vertexShader:`varying vec3 mm;varying vec3 n;
   void main(){mm=position;n=normalMatrix*normal;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec3 mm;varying vec3 n;uniform float power;
   void main(){
    vec2 p=mm.xy/6.;
    vec2 d=abs(fract(p-.5)-.5)/max(fwidth(p),vec2(.0001));
    float line=1.-smoothstep(.15,1.15,min(d.x,d.y));
    float rim=pow(1.-abs(normalize(n).z),2.);
    #ifdef ASSEMBLY_EXIT
     float stroke=min(1.,line*1.4+rim);
     gl_FragColor=vec4(mix(vec3(.01,.16,.19),vec3(.21,1.,.95),stroke),power*(.46+.54*stroke));
    #else
     gl_FragColor=vec4(.16,1.,.91,power*(.14+.68*line+.67*rim));
    #endif
   }`
 })
 const carrier=new T.Group(),wire=new T.Mesh(undefined,hologram)
 carrier.name="file-preview";carrier.visible=false;scene.add(carrier);carrier.add(wire)
 // The machine, its file and all parts share one pivot at the viewer.
 // Solve the physical handoff in room space before the presentation tilt.
 const stage=new T.Group(),right=new T.Vector3(),turn=new T.Quaternion()
 scene.add(stage);stage.add(printer.parent,carrier)
 function compose(state){
  const {portrait=0,yaw,h,pitch,assemblyWeight=0,gridMix=0,gridYaw}=state
  if(portrait){
   right.set(Math.cos(yaw*rad),0,Math.sin(yaw*rad))
   const rise=pitch*rad+Math.atan(.37*h)+.025
   stage.quaternion.setFromAxisAngle(right,rise*portrait)
    .multiply(turn.setFromAxisAngle(axis,-(state.stationYaw-49)*rad*portrait*(1-assemblyWeight)))
  }
  if(scene.userData.lift)scene.userData.lift.value=portrait
  const grid=state.a<=1&&innerWidth<=720&&inGrid?gridMix:0
  portal.parent.rotation.y=(36+((360-(gridYaw||324))-36)*grid)*rad
  portal.scale.setScalar(1-.46*grid)
 }
 let source,copy
 const axis=new T.Vector3(0,1,0),flat=new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),-Math.PI/2)
 // On the printer side the grid stays in the room without mounting its editor.
 const home=new T.Vector3(),park=new T.Vector3(),basis=new T.Quaternion()
 function parkCollection(progress,bearing){
  const turn=-bearing*rad
  basis.setFromAxisAngle(axis,turn)
  for(const slot of strip){
   const {group,offset}=slot
   if(!group.children.length)continue
   const cell=offset>7?offset:offset-1
   park.set((cell%5-2)*.65,(1-Math.floor(cell/5))*.65,-2.62).applyQuaternion(basis)
   jukebox.worldToLocal(park)
   jukebox.worldToLocal(portal.localToWorld(home.copy(group.position)))
   collectionPath(group.position,home,park,offset,progress)
   portal.worldToLocal(jukebox.localToWorld(group.position))
   group.visible=true
   group.scale.lerp(park.setScalar(.32),smooth(progress,0,1))
   group.quaternion.slerp(homeRotation.setFromAxisAngle(axis,turn-36*rad),smooth(progress,0,1))
  }
 }
 const homeRotation=new T.Quaternion()
 // Sweep the physical assembly in its own coordinates. Per-mesh uniforms
 // keep the front, loose photo and backing on the same scan plane even
 // when portrait framing tilts the entire stage.
 const trace=new T.Mesh(undefined,hologram.clone())
 // Opaque cyan lines over smoked glass stay legible against the day sky.
 trace.material.blending=T.NormalBlending
 trace.material.defines={ASSEMBLY_EXIT:1}
 trace.name='assembly-grid'
 trace.visible=false
 trace.matrixAutoUpdate=false
 demo.bay.root.add(trace)
 const rearTrace=trace.clone()
 rearTrace.name='assembly-back-grid'
 demo.bay.root.add(rearTrace)
 const slices=new WeakMap(),restore=[]
 function dissolve(bay,travel){
  trace.visible=rearTrace.visible=false
  if(travel<=0||!bay.payload.visible)return
  if(travel>=34){bay.payload.visible=false;return}
  const phase=smooth(travel,.5,10)
  trace.material.uniforms.power.value=smooth(travel,0,6)*(1-smooth(travel,19,34))
  bay.payload.updateWorldMatrix(true,true)
  // A loose back needs its own scan origin. Once seated, the front
  // represents the entire assembly, including the inserted photo.
  const face=bay.delivered.children[0]
  const rear=bay.backInFlight
  const split=rear&&bay.separate
  const project=(wire,part)=>{
   wire.geometry=part.geometry
   wire.matrix.copy(bay.root.matrixWorld).invert().multiply(part.matrixWorld)
   wire.matrixWorldNeedsUpdate=true
   wire.visible=true
  }
  if(bay.delivered.visible)project(trace,face)
  if(split)project(rearTrace,rear)
  if(phase>=1){bay.payload.visible=false;return}
  for(const group of bay.payload.children){
   const anchor=split&&group.name==='back-in-flight'?rear:face
   const local=anchor.matrixWorld.clone().invert()
   const {min,max}=anchor.geometry.boundingBox
   const height=T.MathUtils.lerp(max.y+3,min.y-3,phase)
   group.traverseVisible(mesh=>{
    if(!mesh.isMesh)return
    const original=mesh.material
    let slice=slices.get(mesh)
    if(!slice||slice.original!==original){
     const plane={value:new T.Vector4()}
     const material=original.clone()
     material.customProgramCacheKey=()=>original.customProgramCacheKey()+'-assembly-exit'
     material.onBeforeCompile=(shader,renderer)=>{
      original.onBeforeCompile(shader,renderer)
      shader.uniforms.slicePlane=plane
      shader.vertexShader='uniform vec4 slicePlane; varying float scanGap;\n'+shader.vertexShader.replace('#include <begin_vertex>',
       '#include <begin_vertex>\nscanGap=dot(slicePlane,vec4(position,1.));')
      shader.fragmentShader='varying float scanGap;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',
       'if(scanGap<0.)discard; outgoingLight+=vec3(.15,1.,.91)*(1.-smoothstep(0.,2.5,scanGap));\n#include <opaque_fragment>')
     }
     slice={original,material,plane}
     slices.set(mesh,slice)
    }
    const m=new T.Matrix4().multiplyMatrices(local,mesh.matrixWorld).elements
    slice.plane.value.set(-m[1],-m[5],-m[9],height-m[13])
    restore.push([mesh,original])
    mesh.material=slice.material
   })
  }
 }
 function journey({departure,journey:span,yaw,bench,gridYaw,room}){
  for(const [mesh,original] of restore)mesh.material=original
  restore.length=0
  const u=room?0:T.MathUtils.clamp((departure-6)/(span-6),0,1)
  const active=!inGrid&&u>0&&u<.945
  if(!room&&!inGrid&&departure>6)parkCollection(smooth(u,0,.68),gridYaw)
  const bay=demo.bay
  demo.receive(!inGrid&&u>0?1-smooth(u,.945,1):0)
  carrier.visible=active
  if(active){
   const current=model.disc.children[0]
   if(!current){carrier.visible=false;return}
   if(current!==source){
    source=current
    if(copy)carrier.remove(copy)
    copy=current.clone();carrier.add(copy)
    copy.position.setScalar(0);copy.quaternion.identity();copy.scale.setScalar(1)
    wire.geometry=current.children[0].geometry
    wire.position.copy(current.children[0].position)
   }
   const size=wire.geometry.boundingBox.getSize(new T.Vector3())
   const start=current.getWorldPosition(new T.Vector3())
   const end=printer.localToWorld(new T.Vector3(0,1.168,.129))
   const lay=smooth(u,.43,.715),land=smooth(u,.66,.91)
   const arc=Math.sin(Math.PI*smooth(u,0,.91))
   carrier.position.copy(start).lerp(end,smooth(u,.08,.91))
   // Rotate outside the housing, then slide the flat preview under the parked rail.
   carrier.position.z+=.90*arc
   const lip=1.38*smooth(u,.42,.68)*(1-smooth(u,.71,.90))
   carrier.position.x-=lip*Math.sin(49*rad)
   carrier.position.z+=lip*Math.cos(49*rad)
   carrier.position.y+=.21*arc+.15*lay*(1-land)
   carrier.quaternion.copy(current.getWorldQuaternion(new T.Quaternion()))
    .slerp(printer.getWorldQuaternion(new T.Quaternion()).multiply(flat),lay)
   carrier.scale.setScalar(T.MathUtils.lerp(current.getWorldScale(new T.Vector3()).x,Math.min(1.7/size.x,1.12/size.y),lay))
   const up=axis.clone().applyQuaternion(carrier.quaternion.clone().invert())
   const extent=.5*carrier.scale.x*(Math.abs(up.x)*size.x+Math.abs(up.y)*size.y+Math.abs(up.z)*size.z)
   // Keep even the lowest bevel clear until opacity reaches zero.
   carrier.position.y=Math.max(carrier.position.y,end.y+extent+.035)
   const scan=smooth(u,.08,.37)
   model.disc.visible=false
   copy.visible=scan<1
   model.scan(wrap(Math.round(pos)),1-scan)
   hologram.uniforms.power.value=smooth(u,.08,.30)*(1-smooth(u,.82,.945))
  }
  const travel=(yaw-bench+360)%360
  dissolve(bay,!room&&travel<=gridYaw-bench?travel:0)
  if(inGrid)bay.payload.visible=false
 }
 function takeOrbit(){
  motion.reset();motion.arrived()
  paint(performance.now())
  inGrid=true
  return [model.disc,...strip.map(s=>s.group).reverse()].map(parent=>({
   position:parent.getWorldPosition(new T.Vector3()),
   rotation:parent.getWorldQuaternion(new T.Quaternion()),
   scale:parent.getWorldScale(new T.Vector3()).x
  }))
 }
 function returnOrbit(i){
  inGrid=false
  previous=-1
  pos=goal=anchored=i
  motion.reset();motion.arrived()
  paint(performance.now())
  return commit(i)
 }
 return {stage,compose,journey,projectGuide,collectionBeam,saveCollection,takeOrbit,returnOrbit,busy:()=>timeline||!!drop||!!exchange,motion,demo,model,load,defaults,saveColors,chooseFrame,guide,bases:[jukebox,printer],portal,frames,current:()=>wrap(Math.round(pos)),animate,place,
  get moving(){return timeline||!!drop||!!exchange},print:()=>({photo:photos[selected],frame:frames[selected]}),
  wheel,scrub,step,pick}
}

// MeshBasicMaterial skips scene lighting. Match the warm cove light
// in linear RGB and restore the unmodified photograph at full daylight.
const nightPaper=new T.Color(.55,.50,.46),dayPaper=new T.Color(1,1,1)
export function illuminate(key,ambient,overhead,scene,az,alt,direct,fill){
 const day=T.MathUtils.clamp((fill-.2)/.8,0,1)
 scene.userData?.meterLight?.setScalar(.32+.68*day)
 scene.userData?.frameFill?.value.setRGB(1.04,.98,.92).multiplyScalar(1-day)
 scene.userData?.printLight?.lerpColors(nightPaper,dayPaper,day)
 if(scene.userData?.receiverSlope)scene.userData.receiverSlope.value=18/(37.9*Math.tan(alt*rad))
 const horizontal=16*Math.cos(alt*rad)
 key.position.set(horizontal*Math.sin(az*rad),16*Math.sin(alt*rad),-horizontal*Math.cos(az*rad))
 key.intensity=2.32*direct
 ambient.intensity=.18+.96*day
 overhead.intensity=4+16*day
 scene.environmentIntensity=.085+.745*day
}
// Leave the lower wall clear for the hatch, delivery tube and booth.
function worldShelf(scene,rearLens){
 const shelf=new T.Group()
 scene.add(shelf)
 const sphere=new T.SphereGeometry(1,64,40)
 const globes=[0x24c9ce,0xff9557,0xffd164,0x719aff,0xf04a56,0xb885ee].map(color=>{
  const material=new T.MeshStandardMaterial({color,roughness:.17,metalness:.52,emissive:color,emissiveIntensity:.26,
   transparent:true,opacity:.84,envMapIntensity:1.24})
  material.onBeforeCompile=shader=>{
   // Project each globe about its own optical axis. The center still follows
   // the room camera, without stretching the outer globes into ellipses.
   shader.vertexShader=shader.vertexShader.replace('#include <project_vertex>',`
    #include <project_vertex>
    vec3 center=modelViewMatrix[3].xyz;
    if(center.z<-.1){
     mvPosition.xy+=center.xy*(mvPosition.z-center.z)/center.z;
     gl_Position=projectionMatrix*mvPosition;
    }`)
   shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
    float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.);
    outgoingLight+=rim*(.34+diffuse*.8);
    diffuseColor.a=mix(.73,1.,rim)*opacity/.84;
    #include <opaque_fragment>`)
  }
  const globe=new T.Mesh(sphere,material)
  shelf.add(globe)
  return globe
 })
 // Lay out the six silhouettes in the rear camera's plane, then leave them
 // anchored in the room as the viewer turns. Allow for perspective at the edges.
 return (state,time)=>{
  const distance=Math.abs((state.yaw+360)%360-180)
  // Keep the near edge of the world shelf out of the assembly workspace.
  const reveal=state.yaw<=180?T.MathUtils.smoothstep(state.yaw,136,166):1
  shelf.visible=!state.room&&reveal>0&&distance<Math.atan(state.a*state.h)/rad+59
  if(!shelf.visible)return
  const a=state.a,cols=a<1.04?3:6,rows=6/cols
  const top=Math.max(.115,Math.min(.24,72/innerHeight))
  const bottom=rows===2?.556:.455
  const step=Math.min(.96*a/cols,(bottom-top)/rows)
  const center=top+rows*step/2
  const {zoom,tilt}=rearLens(a)
  shelf.rotation.set(tilt*rad,-Math.PI,0,'YXZ')
  globes.forEach((globe,i)=>{
   globe.material.opacity=.84*reveal
   const t=i*2.3+time*.001
   const x=(i%cols-(cols-1)/2+.011*Math.sin(t))*step
   const y=.5-center+((rows-1)/2-Math.floor(i/cols)+.021*Math.cos(t))*step
   const depth=4.6+.09*Math.sin(t)
   const k=2*zoom*depth
   globe.position.set(x*k,y*k,-depth)
   globe.scale.setScalar(.45*step*k/Math.hypot(1,.9*step*zoom))
  })
 }
}

export function install(background,draw,onFailure,layout){
 const gpu=new T.WebGLRenderer({alpha:true,antialias:true})
 gpu.debug.onShaderError=()=>onFailure?.('3D shader link failed')
 const canvas=gpu.domElement
 canvas.style.pointerEvents='none';canvas.setAttribute('aria-hidden','true')
 background.after(canvas)
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(60,1,.1,32)
 scene.environment=lightBox()
 const ambient=new T.HemisphereLight(0xfff1e0,0x9c6b53)
 const key=new T.DirectionalLight(0xffedcf)
 const overhead=new T.PointLight(0xffd695,20,11)
 overhead.position.set(0,4,0)
 scene.add(ambient,key,overhead)
 gpu.shadowMap.enabled=true;gpu.shadowMap.type=T.BasicShadowMap
 key.castShadow=true
 key.shadow.intensity=.56
 Object.assign(key.shadow.camera,{left:-9,right:9,bottom:-9,top:9,near:.1,far:38})
 key.shadow.camera.updateProjectionMatrix()
 key.shadow.mapSize.set(2048,2048);key.shadow.normalBias=.002;key.shadow.bias=-.00008
 gpu.shadowMap.autoUpdate=false
 counter(scene)
 const worlds=worldShelf(scene,layout.rearLens)
 const room=new T.Scene()
 const fillLight=ambient.clone(),sun=key.clone()
 room.add(fillLight,sun)
 let sheet
 let panels,models,previous='',lastAz,lastAlt,until=0,frame,manualFrame
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 // Pointer motion can update just the foreground between room renders.
 function refresh(now){
  frame=undefined
  if(!models||canvas.hidden||document.hidden)return
  models.animate(now)
  gpu.render(scene,camera)
  if(now<until||models.moving)frame=requestAnimationFrame(refresh)
 }
 function follow(ms){
  until=Math.max(until,performance.now()+(reduced.matches?0:ms))
  frame??=requestAnimationFrame(refresh)
 }
 function wake(){previous='';gpu.shadowMap.needsUpdate=true;draw()}
 function fail(error){console.error(error);onFailure?.('3D assets: '+(error?.name||'load error'));document.querySelector('footer output').textContent='Could not load frame. Try again.'}
 populate(scene,camera,wake).then(data=>{
  panels=framePanels(gpu,{...data,scene,...layout,returnOrbit(i){data.returnOrbit(i).then(wake,fail)}})
  models=data
  exportControls(data.frames,data.current)
  wake()
 }).catch(fail)
 const ray=new T.Raycaster()
 const bounds=new T.Box3()
 return {canvas,ready:()=>!!models,current:()=>models?.current()??0,
  motion(action,...args){
   if(!models)return
   const result=models.motion[action](...args)
   if(action!=='hover'||args[0])follow(350)
   return result
  },
  eject(item){sheet?.dispose();sheet=paper(item);previous=''},
  discard(){sheet?.dispose();sheet=null;previous=''},
  open:mode=>panels?.(mode),
  gallery:(...args)=>panels?.gallery(...args),
  print:()=>models?.print(),
  wheel(px){follow(400);models?.wheel(px).catch(fail)},
  scrub(...args){follow(400);models?.scrub(...args).catch(fail)},
  assembling:()=>models?.demo.assembling,
  castStart(phase){models?.demo.method(true,phase)},
  station:true,
  changePhoto(){if(models&&!models.moving)instantPhoto(models.print().photo,wake)},
  assemblyStart(){models?.demo.seek(models.demo.state.count-4)},
  phase(by){models?.demo.seek(by)},
  step(by){follow(1150);models?.step(by).catch(fail)},
  pick(by){follow(1150);models?.pick(by).catch(fail)},
  hit(x,y){
  if(!models||models.moving)return
  ray.setFromCamera(new T.Vector2(x,y),camera)
  const near=[...models.bases,models.portal].filter(base=>ray.ray.intersectsBox(bounds.setFromObject(base)))
  const hit=ray.intersectObjects(near,true).find(o=>{
   if(!o.object.isMesh||o.object.material.transparent||o.point.y<surface+.044)return false
   for(let node=o.object;node;node=node.parent)if(!node.visible)return false
   return true
  })
  if(!hit)return
  let g=hit.object
  while(g&&!g.userData.route)g=g.parent
  return g?.userData.route==='gallery'?undefined:g?.userData.route
 },render(state){
  const {yaw,pitch,h,a,fill,direct,az,alt}=state
  const w=background.width,height=background.height
  const now=performance.now()
  const moving=state.gridMix||(!reduced.matches&&Math.abs(yaw-180)<100)||models&&(Math.cos((yaw+36)*rad)>.05||Math.cos((yaw-94)*rad)>.05)&&!reduced.matches
  const focused=!!models&&state.focused&&!document.hidden&&!document.querySelector('dialog[open]')?.open
  const signature=[state.room,state.elapsed,focused&&models.demo.running?now:moving?Math.floor(now/33):0,yaw,pitch,h,w,height,fill,direct,az,state.projection].join('/')
  if(!state.gridMix&&(signature===previous||!sheet&&frame&&previous&&previous.slice(previous.indexOf('/'))===signature.slice(signature.indexOf('/'))&&!focused))return
  previous=signature
  if(canvas.width!==w||canvas.height!==height){
   gpu.setSize(w,height,false)

  }
  if(camera.aspect!==a){camera.aspect=a;models?.place()}
  models?.stage.quaternion.identity()
  models?.animate(now)
  models?.demo.tick(now,focused&&state.departure>=state.journey-.001)
  models?.journey(state)
  models?.compose(state)
  worlds(state,reduced.matches?0:now)
  if(focused&&models.demo.running&&reduced.matches&&!manualFrame)manualFrame=requestAnimationFrame(()=>{manualFrame=0;draw()})
  camera.fov=2*Math.atan(h)/rad;camera.aspect=a;camera.updateProjectionMatrix()
  camera.rotation.set(pitch*rad,-yaw*rad,0,'YXZ')
  models?.projectGuide(state,camera,document.querySelector('#guide'),innerWidth,innerHeight)
  if(models&&state.gridMix){
   const panel=document.getElementById('collection')
   if(panel)models.collectionBeam.power(Number(panel.dataset.beam),0,0,camera,panel,innerWidth,innerHeight)
  }
  illuminate(key,ambient,overhead,scene,az,alt,direct,fill)
  if(direct>0&&(lastAz!==az||lastAlt!==alt)){
   lastAz=az;lastAlt=alt
   gpu.shadowMap.needsUpdate=true
  }
  if(sheet){
   sheet.update(state.elapsed)
   const layer=state.room?room:scene
   if(sheet.pivot.parent!==layer)layer.add(sheet.pivot)
   if(state.room){
    sun.position.copy(key.position);sun.intensity=key.intensity
    fillLight.intensity=ambient.intensity
    gpu.render(room,camera)
    return
   }
  }
  gpu.render(scene,camera)
 }}
}

// Keep the original texture object so the gallery, assembly and ejector all
// see the same local photo. Only the downsampled crop survives the dialog.
function instantPhoto(texture,wake){
 if(!texture||document.querySelector('dialog[open]'))return
 const dialog=document.createElement('dialog')
 dialog.id='instant'
 dialog.setAttribute('aria-label','Change frame photo')
 dialog.innerHTML=`<div class="emulsion">
  <canvas hidden></canvas>
  <button type="button">Upload photo</button>
  <button type="button">Take a photo</button>
  <input hidden type="file" accept="image/*">
  <input hidden type="file" accept="image/*" capture="environment">
  <div class="flash"></div>
 </div><div class="margin"><span role="status"></span><button aria-label="Close">×</button></div>`
 const [upload,shoot,close]=dialog.querySelectorAll('button')
 const inputs=dialog.querySelectorAll('input')
 const film=dialog.querySelector('canvas'),status=dialog.querySelector('span')
 const img=texture.image
 const aspect=img.width*texture.repeat.x/(img.height*texture.repeat.y)
 film.width=Math.round(1200*Math.min(1,aspect))
 film.height=Math.round(1200/Math.max(1,aspect))
 dialog.style.setProperty('--aspect',aspect)
 document.body.append(dialog)
 dialog.onclose=()=>dialog.remove()
 close.onclick=()=>dialog.close()
 dialog.onclick=e=>{
  const r=dialog.getBoundingClientRect()
  if(e.target===dialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dialog.close()
 }
 ;[upload,shoot].forEach((button,i)=>{
  const input=inputs[i]
  button.onclick=()=>input.click()
  input.onchange=async()=>{
   const file=input.files[0]
   if(!file)return
   upload.disabled=shoot.disabled=true
   const url=URL.createObjectURL(file)
   try{
    const image=new Image()
    image.src=url
    await image.decode()
    if(!dialog.open)return
    const w=Math.min(image.naturalWidth,image.naturalHeight*aspect),h=w/aspect
    film.getContext('2d').drawImage(image,(image.naturalWidth-w)/2,(image.naturalHeight-h)/2,w,h,0,0,film.width,film.height)
    film.hidden=false
    upload.hidden=shoot.hidden=true
    dialog.classList.add('exposed')
    status.textContent='Developing…'
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
    if(!reduced)dialog.querySelector('.flash').animate([{opacity:1},{opacity:0}],{duration:310,easing:'ease-out'})
    await film.animate([{opacity:0,filter:'sepia(1) brightness(.3)'},{opacity:.8,filter:'sepia(.72) brightness(.79)',offset:.55},{opacity:1,filter:'none'}],{duration:reduced?0:1200,easing:'ease-out'}).finished
    if(!dialog.open)return
    texture.image=film
    texture.repeat.set(1,1);texture.offset.set(0,0)
    texture.needsUpdate=true
    wake()
    status.textContent=''
    setTimeout(()=>{if(dialog.open)dialog.close()},reduced?0:380)
   }catch{
    status.textContent='Try a different image.'
    upload.disabled=shoot.disabled=false
    input.value=''
   }finally{URL.revokeObjectURL(url)}
  }
 })
 dialog.showModal()
}
