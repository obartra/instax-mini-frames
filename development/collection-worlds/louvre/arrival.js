// The real gallery is 12 × 10 m. Its open window at local +5 corresponds
// to courtyard Z=107.7. Both scenes use the same camera and depth buffer.
export async function prepareArrival(night){
 const world=palace()
 const photos={}
 await Promise.all(['palais','louvre','salon3','salon0'].map(async key=>{
  const im=new Image()
  im.fetchPriority='high'
  im.src=new URL('fly-'+key+'.webp',import.meta.url)
  await im.decode()
  photos[key]=im
 }))
 return async function visit(gallery,reveal,reduced,hangFrames){
  const {renderer,lock,Ai,Mn,Mt,_t,lt,nt,Qe,cs,Qn,Ze,rt}=gallery.arrival
  const scene=new Ai(),root=new rt(),camera=gallery.arrival.landing.clone(),maps={},materials={}
  const {palette,groups,uv,textures}=world
  let {room,landing,photo,bars,orb}=gallery.arrival
  let keep,preview,releaseRoom
  const clear=renderer.autoClear
  function mount(interior){
   ;({room,landing,photo,bars,orb}=interior)
   keep=orb.visible;photo.visible=false
  }
  // A continuous decorated back wall behind the real room also covers
  // the distant approach while the interactive gallery is decoding.
  world.groups.Backing={salon:[-6.2,19,119.3,6.2,19,119.3,6.2,25.5,119.3,-6.2,19,119.3,6.2,25.5,119.3,-6.2,25.5,119.3]}
  world.uv.Backing={salon:[0,.13,1,.13,1,1,0,.13,1,1,0,1]}
  const shutter=createShutter(renderer,gallery.arrival)
  let skipped=false,skipButton
  const abort=new AbortController()
  const skip=e=>{if(e.key==='Escape'){skipped=true;e.preventDefault()}}
  try{
   // Network and decoding continue in parallel. Keep room GPU work out
   // of the few frames where both worlds are on screen.
   if(gallery.arrival.fromOrb)gallery.arrival.crossed=new Promise(resolve=>{releaseRoom=resolve})
   scene.background=new Ze(night?0x101d38:0xbad8ed)
   const sun=new Qn(night?0xa9c6ff:0xfff0d7,night?.56:2.08)
   sun.position.set(80,110,55)
   scene.add(root,sun,new cs(night?0x8fa8f8:0xfffaff,0xb6a889,night?.64:1.65))
   root.rotation.y=Math.PI
   root.position.set(0,-19.5,112.7)
   for(const [key,image] of Object.entries(photos)){
    const map=maps[key]=new Mn(image)
    map.colorSpace='srgb';map.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy())
   }
   for(const [name,sets] of Object.entries(groups))for(const [key,points] of Object.entries(sets)){
    // Only the 70 cm window return remains from the study's provisional salon.
    if(name==='Jardin'||key==='mullion')continue
    let coords=uv[name]?.[key],vertices=points
    if(name.startsWith('Salon')){
     vertices=[]
     const keepUV=[]
     for(let i=0;i<points.length;i+=9){
      if(Math.max(points[i+2],points[i+5],points[i+8])>107.72)continue
      vertices.push(...points.slice(i,i+9))
      if(coords)keepUV.push(...coords.slice(i/3*2,i/3*2+6))
     }
     if(!vertices.length)continue
     if(coords)coords=keepUV
    }
    const geo=new lt()
    geo.setAttribute('position',new nt(new Float32Array(vertices),3))
    if(coords)geo.setAttribute('uv',new nt(new Float32Array(coords),2))
    geo.computeVertexNormals()
    if(!materials[key]){
     const map=maps[textures[key]]||null
     const glass=key==='glass'
     const emit={jamb:0x83512c,foyer:0xf9ad50,brace:0x996126,joint:0xffdb94,glass:0x9b6a36,room:0x533922,brass:0x251807,light:0x584022,pool:0x173451,stone:0x362319,facade:0x986633,frame:0x735844,floor:0xe5ae75}
     if(key==='facade'){
      const color=new Ze(palette[key])
      if(night)color.multiply(new Ze(key==='facade'?0xb38362:0x485674))
      else color.multiplyScalar(key==='facade'?.88:.88)
      materials[key]=new _t({side:2,map,color,transparent:glass,opacity:glass?.55:1})
     }else materials[key]=key==='pool'?reflectingPool(gallery.arrival.xn,maps.palais,maps.louvre,night):glass?pyramidGlass(gallery.arrival.xn,maps.palais,maps.louvre,night):key==='skyline'?new _t({side:2,map,color:night?0x152546:0xffffff}):
      new Mt({side:2,map,color:palette[key],roughness:.72,transparent:glass,opacity:glass?.47:1,depthWrite:!glass,
       emissive:night?(emit[key]||0):key==='facade'?0x56514a:key==='jamb'?0x49453f:0,emissiveMap:map})
    }
    if(key==='facade')Object.assign(materials[key],{polygonOffset:true,polygonOffsetFactor:-.45,polygonOffsetUnits:-2})
    if(key==='facade')materials[key].onBeforeCompile=shader=>{
     // Recover local edge contrast only within a few metres of the photographed wall.
     shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      float nearWall=1.-smoothstep(9.,36.,(1./gl_FragCoord.w));
      if(nearWall>0.){
       vec2 texel=1./vec2(textureSize(map,0));
       vec3 mean=.25*(texture2D(map,vMapUv+vec2(texel.x,0.)).rgb+texture2D(map,vMapUv-vec2(texel.x,0.)).rgb+
        texture2D(map,vMapUv+vec2(0.,texel.y)).rgb+texture2D(map,vMapUv-vec2(0.,texel.y)).rgb);
       diffuseColor.rgb+=clamp((diffuseColor.rgb-diffuse*mean)*.68,vec3(-.045),vec3(.045))*nearWall;
       diffuseColor.rgb=max(diffuseColor.rgb,vec3(0.));
      }`)
    }
    if(key==='paving')materials[key].onBeforeCompile=courtyardPaving
    if(key==='foyer')materials[key].onBeforeCompile=atriumLights
    const mesh=new Qe(geo,materials[key])
    // Once the camera has cleared the pools only the east wing and sky
    // are in the approach frustum. The large batched bounds span the court.
    mesh.userData.approach=/^(Sully ·|Salon|Horizon|Backing|Parvis)/.test(name)
    mesh.userData.close=/^(Sully ·|Salon|Backing)/.test(name)
    mesh.name=name
    root.add(mesh)
   }
   if(room)mount(gallery.arrival)
   // During the long approach draw the actual first frame on the backing
   // wall. Both instances use identical room coordinates and geometry.
   let hero
   function showHero(){
    if(!hero&&gallery.arrival.hero){
     const first=gallery.arrival.hero
     hero=first.group.clone()
     hero.position.set(-2.35,2.55,-4.76)
     hero.scale.setScalar(2.86/first.span)
     scene.add(hero)
    }
    if(!room&&!hero&&!preview&&gallery.arrival.poster){
     const map=new Mn(gallery.arrival.poster)
     map.colorSpace='srgb';map.needsUpdate=true
     preview=new Qe(new gallery.arrival.tn(2.86,2.86),new _t({map,transparent:true,depthWrite:false,color:night?0xafa7a1:0xffffff}))
     preview.position.set(-2.35,2.55,-4.76)
     scene.add(preview)
    }
    if(preview)preview.visible=!room&&!hero
    if(hero)hero.visible=!room&&time>4.5
   }
   const smooth=(x,a,b)=>{const u=Math.max(0,Math.min(1,(x-a)/(b-a)));return u*u*(3-2*u)}
   const end=9.2,clearWindow=7.9
   const pane=gallery.arrival.paneMs||0
   let time=-pane/1000,clock=0,level=0,waiting=0,paceFactor=1,ready=!!room,watching=false
   // If the room is late, bank around the courtyard before committing
   // to the window. Keep distance to the facade and keep the clock live.
   function paint(){
    gallery.arrival.lastDraw=performance.now()
    showHero()
    const [p,q,bank,lens]=path(time/end)
    const a=innerWidth/innerHeight
    const settle=smooth(time,8.55,end)
    camera.aspect=a
    camera.near=1.6-1.42*smooth(time,1.9,3.4)-.145*smooth(time,6.6,7.53)
    camera.far=850
    // Spread the portrait lens change across the descent so it never cancels forward motion.
    camera.fov=(lens+Math.max(0,1-a)*22*smooth(time,.8,3.55))*(1-settle)+landing.fov*settle
    camera.position.set(-p[0],p[1]-19.5,112.7-p[2])
    camera.position.lerp(landing.position,settle)
    const dir=camera.position.clone().set(p[0]-q[0],q[1]-p[1],p[2]-q[2])
    const target=dir.multiplyScalar(55).add(camera.position)
    if(waiting>.001){
     const weight=smooth(waiting,0,1.3)*(1-smooth(time,5.25,6.6))
     camera.position.x+=6.2*weight*Math.sin(waiting*.72)
     camera.position.y+=1.25*weight*(1-Math.cos(waiting*.92))
     camera.position.z+=3.8*weight*(1-Math.cos(waiting*.72))
    }
    camera.lookAt(target)
    camera.rotateZ(bank)
    camera.quaternion.slerp(landing.quaternion,smooth(time,8.98,end))
    camera.updateProjectionMatrix()
    if(settle){
     camera.projectionMatrix.elements[9]=landing.projectionMatrix.elements[9]*settle
     camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
    }
    if(time>=end)camera.copy(landing)
    if(room){
     // The courtyard switches to the photograph behind the camera.
     for(const bar of bars)bar.visible=time>=clearWindow
     photo.visible=time>=clearWindow
     orb.visible=false
    }
    if(time>=5.96&&time<clearWindow){
     for(const mesh of root.children)mesh.visible=time>7.12?mesh.userData.close:mesh.userData.approach
    }
    const draw=()=>{
     if(time<clearWindow)renderer.render(scene,camera)
     if(room&&time>=5.65){
      renderer.autoClear=time>=clearWindow
      try{renderer.render(room,camera)}finally{renderer.autoClear=clear}
     }
    }
    // Keep the bank streaked, then resolve the stonework before crossing the window.
    const amount=(.75+.25*smooth(time,0,.24))*(1-.84*smooth(time,4.65,5.85))*(1-smooth(time,8.3,8.82))
    if(shutter)shutter.render(camera,clock+Math.min(0,time),amount,draw,level)
    else draw()
   }
   // Gallery initialisation and texture decodes also request draws.
   // Only the flight clock should submit a frame during the approach.
   lock(()=>{})
   paint()
   // Cross the photographed pose at the first transparent pane sample.
   // Track the compositor through the dissolve, then resume bounded steps.
   let covered=!gallery.arrival.fromOrb
   let transport=covered?null:await reveal()
   if(typeof transport!=='function'){time=0;transport=null}
   window.addEventListener('keydown',skip,{capture:true,signal:abort.signal})
   // The button lives outside the inert gallery. Use the same exit path
   // as Escape, and let the host complete the opening before exposing it.
   if(window.document?.body){
    skipButton=document.createElement('button')
    skipButton.type='button';skipButton.textContent='Skip flight'
    skipButton.style.cssText='position:fixed;right:16px;bottom:max(16px,env(safe-area-inset-bottom));min-height:44px;padding:0 18px;border:1px solid #fff7;border-radius:24px;background:#21180fdb;color:#fff7e5;font:15px Georgia;z-index:50'
    skipButton.onclick=()=>{skipped=true;skipButton.remove()}
    document.body.append(skipButton)
   }
   let last=performance.now(),slow=0,pace=0,lastPaneMs=-1
   while(time<end&&!skipped&&!reduced.matches){
    const now=await new Promise(requestAnimationFrame)
    const delta=Math.max(0,now-last)
    if(!delta)continue
    if(transport){
     const ms=transport()
     if(ms!=null&&ms<900){
      // A stalled parent still owns this pose. Reuse its last draw.
      if(ms===lastPaneMs){last=now;continue}
      lastPaneMs=ms
      time=(ms-pane)/1000
      clock=Math.max(0,time)
      if(releaseRoom&&clock>=.33){releaseRoom();releaseRoom=null}
      last=now
      paint()
      continue
     }
     transport=null
     // If the compositor finished while the renderer was busy, enter
     // at the pane and advance by one bounded step, never rewind.
     time=clock
    }
    slow=delta>58?slow+1:Math.max(0,slow-1)
    if((slow>=3||delta>300&&slow>=2)&&level<2){
     level++;slow=0
     if(renderer.setPixelRatio)renderer.setPixelRatio(renderer.getPixelRatio()*(level===1?.8:.76))
     if(level===2)gallery.arrival.lowPower=true
    }
    // Slow devices keep every part of the path. Reduce fill and blur cost.
    // A shader compile is not camera travel. Smooth irregular intervals,
    // tapering the step bound as the window approaches.
    const turn=smooth(time,2.7,3.55)*(1-smooth(time,4.7,5.45))
    const limit=(level===2?.095:.064)*(1-.32*turn-.42*smooth(time,6.55,7.42))
    const sample=Math.min(limit,delta/1000)
    if(sample>0){
     pace=pace?pace+.32*(sample-pace):Math.min(sample,1/30)
     if(!watching&&gallery.arrival.ready){
      watching=true
      gallery.arrival.ready.then(()=>{ready=true},()=>{ready=true})
     }
     const step=Math.min(limit,pace)
     const cruising=ready?1:1-smooth(time,4.52,5.28)
     paceFactor+=(cruising-paceFactor)*(1-Math.exp(-step*6))
     // Keep the original camera spline. Spend time on the bank and
     // threshold, compress straight flight when the room is available.
     clock+=step
     const runway=smooth(time,.12,1.35)*(1-smooth(time,6.45,7.63))
     const speed=1+runway*(.24*smooth(1-camera.aspect,0,.4)+1.16*smooth(time,1.93,3.25)-.72*turn)
     const travel=Math.min(limit,step*speed*paceFactor)
     const advance=ready?travel:Math.min(travel,Math.max(0,5.38-time))
     if(!ready||waiting>0)waiting+=step*(1-paceFactor)
     time=Math.min(end,time+advance)
    }
    last=now
    if(releaseRoom&&clock>=.33){releaseRoom();releaseRoom=null}
    if(time>=5.65&&!room){
     const interior=await gallery.arrival.ready
     if(!interior)return true
     mount(interior)
     last=Math.max(last,performance.now())
    }
    if(time>=8.19&&hangFrames)hangFrames(time-8.19)
    paint()
    if(covered&&time>=.65){
     covered=false
     await reveal()
     last=Math.max(last,performance.now())
    }
   }
   return skipped||reduced.matches
  }finally{
   releaseRoom?.()
   skipButton?.remove()
   abort.abort()
   if(preview){preview.geometry.dispose();preview.material.map.dispose();preview.material.dispose()}
   shutter?.dispose()
   lock(null)
   renderer.autoClear=clear
   if(keep!==undefined){
   photo.visible=true
   for(const bar of bars)bar.visible=true
   orb.visible=keep
   }
   for(const mesh of root.children)mesh.geometry.dispose()
   for(const m of Object.values(materials))m.dispose()
   for(const tex of Object.values(maps))tex.dispose()
  }
 }
}
