// One approach clock for every shelf. The renderer owns the miniature,
// the destination owns the flight after the miniature is presented.
;(()=>{
 const lead=1080
 const smooth=u=>u*u*(3-2*u)
 function pose(ms){
  const u=Math.min(1,Math.max(0,ms/lead)),p=smooth(u)
  const t=Math.max(0,ms-lead)/1000
  const drift=t*t/(t+.55)
  const arc=p*(1-p)
  return {ms,p,kick:0,sway:0,turn:.39*p,bank:-.085*arc,
   lift:.086*arc,span:.76+.009*Math.sin(drift*1.45)}
 }
 // The station rig is rendered offline along an orbital arc. Upload
 // a single sheet during departure. Hover uses the smaller canvas tile.
 const turns=new WeakMap()
 function sheet(kind,index,cols,start){
  const strip=new Image(),view={strip,cols,start,tile:-1}
  strip.fetchPriority='low'
  strip.src='./study/station-'+kind+'-'+index+'.webp?v=340'
  strip.decode().then(()=>view.ready=true,()=>view.failed=true)
  return view
 }
 function warmStation(mesh,night){
  const index=night?1:0
  let view=turns.get(mesh)
  if(view?.index===index||typeof Image==='undefined')return
  view?.releaseStrip?.()
  for(const part of [view,view?.arc,view?.near,view?.fallback])part?.map?.dispose()
  // Keep the compact full turn for small touch targets and data saver.
  const large=!navigator.connection?.saveData&&
   (matchMedia('(hover:hover)').matches||Math.min(innerWidth,innerHeight)*(window.devicePixelRatio||1)>1280)
  view=sheet(large?'hover':'turn',index,large?5:8,0)
  Object.assign(view,{index,large})
  turns.set(mesh,view)
 }
 function stationMap(mesh,phase,hover=false){
  const shelf=turns.get(mesh),base=mesh.material?.map
  if(!shelf||!base||phase==null)return
  // The hover arc fits in 20 tiles. Fetch forward travel only on activation.
  if(!hover&&!navigator.connection?.saveData){
   if(shelf.large)shelf.arc??=sheet('arc',shelf.index,4,20)
   shelf.near??=sheet('near',shelf.index,4,32)
  }
  const frame=Math.min(47,Math.max(0,Math.round(47*phase)))
  if(shelf.large&&(shelf.failed||shelf.arc?.failed||shelf.near?.failed))
   shelf.fallback??=sheet('turn',shelf.index,8,0)
  const view=frame>=32&&shelf.near?.ready?shelf.near:
   frame>=20&&shelf.arc?.ready?shelf.arc:
   shelf.fallback?.ready?shelf.fallback:shelf
  if(!view.ready)return
  const {cols}=view,edge=view.strip.naturalWidth/cols
  const tile=Math.min(frame-view.start,cols*(view.strip.naturalHeight/edge)-1)
  // Only for the actual departure. Keep one sheet resident even on a
  // long connection. Tile centres respect flipped WebGL texture rows.
  if(!hover&&base.isTexture&&base.flipY&&!navigator.connection?.saveData){
   if(shelf.activeStrip!==view){
    shelf.releaseStrip?.()
    const texture=new base.constructor(view.strip)
    texture.colorSpace=base.colorSpace
    texture.generateMipmaps=false
    texture.minFilter=base.magFilter
    texture.needsUpdate=true
    const rows=view.strip.naturalHeight/edge
    texture.repeat.set(1/cols,1/rows)
    shelf.activeStrip=view
    shelf.atlas=texture
    shelf.releaseStrip=()=>{
     clearTimeout(shelf.cleanup)
     texture.dispose()
     shelf.atlas=shelf.activeStrip=shelf.releaseStrip=null
    }
   }
   const map=shelf.atlas
   map.offset.set((tile%cols)/cols,1-(Math.floor(tile/cols)+1)*map.repeat.y)
   clearTimeout(shelf.cleanup)
   shelf.cleanup=setTimeout(shelf.releaseStrip,2200)
   mesh.material.map=map
   return base
  }
  if(!view.map){
   const canvas=document.createElement('canvas')
   canvas.width=canvas.height=edge
   view.context=canvas.getContext('2d')
   view.context.globalCompositeOperation='copy'
   view.map=new base.constructor(canvas)
   view.map.colorSpace=base.colorSpace
   view.map.generateMipmaps=false
   view.map.minFilter=base.magFilter
  }
  if(tile!==view.tile){
   view.context.drawImage(view.strip,tile%cols*edge,Math.floor(tile/cols)*edge,edge,edge,0,0,edge,edge)
   view.tile=tile
   view.map.needsUpdate=true
  }
  mesh.material.map=view.map
  return base
 }
 // Cubic Hermite continuation preserves both position and velocity at
 // readiness. A late model approaches its limit without swinging back.
 function stationPath(ms,finish=0,ratio=1){
  // Carry forward speed through slow loads. A logarithmic approach
  // keeps moving even after the final turn tile has been reached.
  const u=Math.min(ms/lead,1),late=Math.max(0,ms-lead)
  const coast=late/1250,turn=late/700
  const phase=.62*u+.36*turn/(1+turn)
  const span=.54+.31*u+.24*Math.log1p(coast)
  const t=finish,remain=1-smooth(t),tangent=t*(1-t)*(1-t)
  const angle=phase*remain+smooth(t)+.325/(1+turn)**2*tangent
  const breadth=span*(remain+ratio*smooth(t))+.121344/(1+coast)*tangent+.41*ratio*span*t*t*(t-1)
  const bend=Math.sin(Math.PI*angle)
  return {phase:angle,span:breadth,sway:.024*bend,
   lift:.022*bend,bank:-.048*bend}
 }
 // Move only the selected object along its camera ray. The original matrix
 // is restored even when WebGL is interrupted or a load is cancelled.
 function place(mesh,camera,step){
  const station=mesh.userData.station
  if(station&&step.ms!=null)step={...step,...stationPath(step.ms,step.finish,step.ratio)}
  const view=station&&turns.get(mesh)
  if(view?.hover){
   step.phase+=view.hover*(1-step.phase)
   step.bank+=(view.bank||0)*(1-step.p)
  }
  const oldMap=station&&!mesh.userData.stationView&&stationMap(mesh,step.phase)
  const pos=mesh.position.clone(),q=mesh.quaternion.clone()
  const child=mesh.children.find(item=>item.visible&&item.isMesh)
  const face=child||mesh,rot=face.quaternion.clone()
  camera.updateMatrixWorld()
  mesh.updateWorldMatrix(true,false)
  const center=mesh.position.clone().setFromMatrixPosition(mesh.matrixWorld).applyMatrix4(camera.matrixWorldInverse)
  const scale=mesh.getWorldScale(pos.clone()).x
  const projection=camera.projectionMatrix
  const radius=scale*projection.elements[5]/(-2*center.z)
  const target=.5*step.span*Math.min(1,innerWidth/innerHeight)
  const initial=radius*(1+(view?.lift||0)*.056)
  const size=(initial+(target-initial)*step.p)*(1+.09*step.kick)
  const projected=center.clone().applyMatrix4(projection)
  center.multiplyScalar(radius/size)
  const pt=center.clone().applyMatrix4(projection)
  pt.x=projected.x*(1-step.p)+2*(step.sway||0)*Math.min(1,innerHeight/innerWidth)
  pt.y=(projected.y+.166*radius*(view?.lift||0))*(1-step.p)+2*step.lift
  mesh.position.copy(mesh.parent.worldToLocal(pt.clone().unproject(camera)))
  // A station poster is already projected. Flatten its temporary bank
  // before the flight takes over. A live station turns its own camera.
  const flatten=1-smooth(Math.max(0,(step.p-.32)/.68))
  face.rotateY(-step.turn*(station?(mesh.userData.stationView||oldMap?0:flatten):1));face.rotateZ(step.bank)
  mesh.updateMatrixWorld(true)
  // Project the salon's arched window after the vertex shader's
  // off-axis correction. The station enters at the hull centre.
  const pane=child?pt.clone().set(-.82,.02,-.09):pt.clone().set(-.745,.013,0)
  pane.applyMatrix4(face.matrixWorld).applyMatrix4(camera.matrixWorldInverse)
  const ratio=pane.z/center.z-1
  pane.x+=center.x*ratio;pane.y+=center.y*ratio
  pane.applyMatrix4(projection)
  // Magnify only the model in clip space. Moving the near plane through
  // its mesh would slice the moulding off before the window filled the view.
  const lens=face.userData.salonLens
  const fallbackScale=step.dive&&!lens?face.scale.clone():null
  let zoom=1
  if(step.dive){
   const focus=smooth(Math.min(1,step.dive/.56))
   zoom=step.magnify
   const x=pane.x*(1-focus),y=pane.y*(1-focus)
   if(lens)lens.set(focus,2*size*zoom*innerHeight/innerWidth,2*size*zoom)
   else{
    // A data-saving shelf can skip the optional salon shader altogether.
    // Reproject only its flat card, preserving the original hit target.
    face.rotateY(step.turn*focus)
    face.scale.multiplyScalar(zoom)
    pt.x+=focus*1.49*size*zoom*innerHeight/innerWidth
    pt.y-=focus*.026*size*zoom
    mesh.position.copy(mesh.parent.worldToLocal(pt.clone().unproject(camera)))
    mesh.updateMatrixWorld(true)
   }
   pane.x=x;pane.y=y
  }
  const cover=station?Math.max(1.86*size,.77*Math.hypot(innerWidth,innerHeight)/innerHeight):0
  return {anchor:{cx:(1+pt.x)/2,cy:(1-pt.y)/2,radius:size,...(station?{station:true,eye:mesh.userData.stationView,flightRadius:cover}:null)},
   flat:!child,pane:[(1+pane.x)*innerWidth/2,(1-pane.y)*innerHeight/2],
   restore(){if(oldMap)mesh.material.map=oldMap;if(fallbackScale)face.scale.copy(fallbackScale);lens?.set(0,0,0);face.quaternion.copy(rot);mesh.position.copy(pos);mesh.quaternion.copy(q);mesh.updateMatrixWorld(true)}}
 }
 function start(paint,reduced,initial){
  let resolve,raf,last,ms=0,stopped=false,slowFrames=0
  const presented=new Promise(r=>resolve=r)
  const move={paint,presented,anchor:initial,pane:null,stop(){
   if(stopped)return
   stopped=true;cancelAnimationFrame(raf);resolve()
  }}
  // DOM siblings cannot depth-test against a WebGL hull. Carry them
  // out of the camera frustum before the selected world crosses them.
  let siblings
  function clearSightline(anchor,p){
   if(typeof document.getElementById!=='function'||document.body?.classList?.contains('salon-approach'))return
   if(!siblings){
    siblings=[]
    for(const id of ['kumiko-orb','cast-orb','tide-orb']){
     const lens=document.getElementById(id)
     if(!lens||lens.hidden)continue
     const b=lens.getBoundingClientRect(),x=b.left+b.width/2
     const offset=x>=anchor.cx*innerWidth?innerWidth-b.left+b.width:-b.right-b.width
     // A live portal and its transparent target must move together.
     for(const el of [lens,lens.portalLayer].filter(Boolean)){
      siblings.push({el,offset,prior:el.style.translate,origin:parseFloat(el.style.translate)||0})
     }
    }
    const carried=siblings
    move.resetSiblings=()=>{for(const {el,prior} of carried)el.style.translate=prior}
   }
   for(const {el,origin,offset} of siblings)el.style.translate=origin+offset*smooth(Math.min(1,p*1.55))+'px 0'
   if(p>=1/1.55)siblings=[]
  }
  function tick(now){
   if(stopped)return
   if(!document.hidden&&(last===undefined||now-last>=(ms<lead||move.anchor?.station?14:50))){
    // A single decode stall must not skip the flight. Sustained slow rendering
    // can otherwise use up the entire visit timeout before the handoff.
    const dt=Math.max(0,now-(last??now))
    slowFrames=dt>50?slowFrames+1:0
    const limit=ms>=lead?65:(slowFrames>=3?120:40)
    ms+=Math.min(limit,dt);last=now
    try{
     move.pose=pose(ms);const result=paint(move.pose)
     if(result){
      if(result.anchor)clearSightline(result.anchor,move.pose.p)
      move.anchor=result.anchor;move.pane=result.pane;move.flat=result.flat
      const origin=move.pose
      if(move.anchor?.station)move.anchor.push=progress=>paint({...origin,
       finish:progress,ratio:result.anchor.flightRadius/result.anchor.radius})
     }
    }catch(error){console.warn('Miniature unavailable',error);move.stop();return}
    if(ms>=lead)resolve()
   }
   raf=requestAnimationFrame(tick)
  }
  if(reduced||!paint)resolve()
  else raf=requestAnimationFrame(tick)
  return move
 }
 // Advance only on submitted frames. A texture decode or a background
 // tab cannot consume a turn, a blend or the start of the next flight.
 function clock(paint){
  let frame,last,ms=0,stopped=false
  function tick(now){
   if(stopped)return
   if(!document.hidden){
    ms+=Math.min(32,Math.max(0,now-(last??now)))
    if(paint(ms)===false)return
   }
   last=now
   if(!stopped)frame=requestAnimationFrame(tick)
  }
  frame=requestAnimationFrame(tick)
  return ()=>{stopped=true;cancelAnimationFrame(frame)}
 }
 // The source may itself be a modal. Cut the same opening through that
 // top layer when the incoming canvas is behind it. Neither layer scales.
 function opening(layer,outgoing,shape){
  const style=layer.style
  style.opacity='1'
  style.clipPath=outgoing?'polygon(evenodd,0 0,100% 0,100% 100%,0 100%,0 0,'+shape+')':'polygon('+shape+')'
 }
 function clearOpening(layer,outgoing){
  layer.style.opacity=outgoing?'0':'1'
  layer.style.clipPath=''
 }
 // Keep the entire old scene opaque through the final covering frame.
 function cover(layer,outgoing){
  layer.style.opacity=outgoing?'1':'0'
  layer.style.clipPath=''
 }
 function windowDive(move,layer,outgoing=false){
  move.stop()
  const origin=move.pose||pose(lead),short=Math.min(innerWidth,innerHeight)
  let ms=0,resolve,done=false
  const finished=new Promise(r=>resolve=r)
  const opacity=layer.style.opacity
  cover(layer,outgoing)
  const stop=clock(elapsed=>{
   ms=Math.min(elapsed+14,900)
   const dive=ms/900
   // Follow the arched opening. The window accelerates past the edges
   // while the camera outside keeps moving at its surveyed velocity.
   const radius=short*origin.span*.5
   // Once squared, the nearer jamb has .34 radii of room to its left.
   // Clear all four corners before the casements begin to move.
   const fill=(move.flat?Math.max(3*innerWidth,1.8*innerHeight):Math.max(2*innerWidth,1.22*innerHeight))/radius
   const travel=dive/.54
   const zoom=1+.52*travel+(fill-1.52)*travel**2.35
   const result=move.pose&&move.paint({...origin,dive,magnify:zoom,span:origin.span})
   const [x,y]=result?.pane||[innerWidth/2,innerHeight/2]
   const u=Math.max(0,(dive-.54)/.46)
   if(u>0&&zoom>=fill){
    const half=short*.081*origin.span*zoom+innerWidth*.62*u**7
    const h=short*.18*origin.span*zoom+innerHeight*.63*u**7
    // Open the casements symmetrically under a fixed arch.
    const slide=smooth(Math.min(1,u*1.8)),w=half*slide
    const arc=[]
    for(let i=0;i<=16;i++){
     const a=(i/8-1)*slide
     arc.push((x+half*a)+'px '+(y-h*(.66+.34*Math.sqrt(Math.max(0,1-a*a))))+'px')
    }
    arc.push((x+w)+'px '+(y+h)+'px',(x-w)+'px '+(y+h)+'px',arc[0])
    opening(layer,outgoing,arc.join(','))
   }
   if(ms===900){done=true;clearOpening(layer,outgoing);resolve();return false}
  })
  return {time:()=>ms,finished,cancel(){stop();if(!done){clearOpening(layer,outgoing);layer.style.opacity=opacity}}}
 }
 function sky(layer,outgoing,anchor){
  if(anchor)anchor.waiting=true
  cover(layer,outgoing)
  let covered=false
  return new Promise(resolve=>clock(ms=>{
   // Advance the miniature alone, with zero incoming sky outside the hull.
   // The next submitted frame uses the same eye and projected radius.
   if(!covered){
    const t=Math.min(1,(ms+12)/632)
    anchor?.push?.(t)
    covered=t===1
    return
   }
   anchor?.paintHull?.(1)
   clearOpening(layer,outgoing)
   if(anchor){anchor.waiting=false;delete anchor.push;delete anchor.paintHull}
   resolve();return false
  }))
 }
 // Pointer tracking is shared even for ray-picked worlds whose accessible
 // buttons pass pointer events through to a canvas. Never move the target.
 const reactions=new Map()
 let focused,pointed,pressed,tickId,caption
 function nameTarget(button){
  const name=button?.getAttribute?.('aria-label')?.replace(/^Enter /,'')
  if(!name||!button.isConnected||button.hidden||button.disabled){
   caption?.remove();caption=null;return
  }
  const r=button.getBoundingClientRect()
  if(!caption){
   caption=document.createElement('span')
   caption.setAttribute('aria-hidden','true')
   caption.style.cssText='pointer-events:none;position:fixed;z-index:64;transform:translateX(-50%);white-space:nowrap;border-radius:14px;background:#171510e8;color:#fffaed;font:13px/26px system-ui;padding:0 10px'
   document.body.append(caption)
  }
  caption.textContent=name
  caption.style.left=Math.min(innerWidth-57,Math.max(57,r.left+r.width/2))+'px'
  caption.style.top=Math.min(innerHeight-32,r.bottom+8)+'px'
 }
 function watch(button,paint){
  if(!button||reactions.has(button))return
  reactions.set(button,{paint,lift:0,x:0,y:0,dx:0,dy:0})
 }
 function cancelHover(){
  nameTarget(null);lastNamed=null
  focused=pointed=pressed=null
  schedule()
 }
 function schedule(){
  if(!tickId)tickId=requestAnimationFrame(animate)
 }
 function animate(){
  tickId=0
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches
  const active=pressed||pointed||focused
  const now=performance.now()
  for(const [button,r] of reactions){
   const on=active===button&&button.isConnected&&!button.hidden&&!button.disabled
   if(!on&&!r.lift)continue
   const dt=Math.min(100,now-(r.last||now-17))
   r.last=now
   const target=on?(pressed===button ? .65 : 1):0
   const mix=still?1:1-Math.exp(-dt/(on?68:92))
   const ease=(a,b)=>Math.abs(a-b)<.009?b:a+(b-a)*mix
   const lift=ease(r.lift,target)
   const x=ease(r.x,on&&!still?r.dx:0),y=ease(r.y,on&&!still?r.dy:0)
   if(lift!==r.lift||x!==r.x||y!==r.y||still!==r.still){
    Object.assign(r,{lift,x,y,still})
    r.paint(r)
   }
   if(lift!==target||on&&!still&&(x!==r.dx||y!==r.dy))schedule()
   else r.last=0
  }
 }
 let lastNamed
 function pointer(e){
  if(!e.isPrimary||e.type==='pointermove'&&(e.buttons||e.pointerType==='touch'))return
  let hit
  for(const [button,r] of reactions){
   if(!button.isConnected||button.hidden||button.disabled||button.closest('[hidden],[inert]'))continue
   const rect=button.getBoundingClientRect()
   if(!rect.width||!rect.height)continue
   const x=2*(e.clientX-rect.left)/rect.width-1,y=2*(e.clientY-rect.top)/rect.height-1
   if(Math.abs(x)>1||Math.abs(y)>1)continue
   hit=button;r.dx=x;r.dy=y;break
  }
  if(e.type==='pointerdown')pressed=hit
  if(e.pointerType!=='touch')pointed=hit
  if(e.type==='pointerdown'||hit!==lastNamed){nameTarget(hit);lastNamed=hit}
  if(hit||tickId||[...reactions.values()].some(r=>r.lift))schedule()
 }
 if(typeof document!=='undefined'&&document.addEventListener){
  for(const event of ['pointermove','pointerdown'])document.addEventListener(event,pointer,{passive:true,capture:true})
  const hideName=()=>{nameTarget(null);lastNamed=null}
  for(const event of ['click','wheel','keydown','pointerup'])document.addEventListener(event,hideName,{passive:true,capture:true})
  window.addEventListener('resize',hideName)
  document.addEventListener('pointerup',()=>{if(pressed){pressed=null;schedule()}},true)
  document.addEventListener('focusin',e=>{
   if(!reactions.has(e.target)||!e.target.matches(':focus-visible'))return
   focused=e.target;pointed=null;nameTarget(focused)
   const r=reactions.get(focused);r.dx=r.dy=0;schedule()
  })
  document.addEventListener('focusout',()=>{if(focused){focused=null;hideName();schedule()}})
  for(const event of ['pointercancel','pointerleave','visibilitychange'])document.addEventListener(event,cancelHover)
  window.addEventListener('blur',cancelHover)
 }
 // Apply a temporary pose only around drawing. Picking, projections and
 // flight anchors always see the authored transform.
 function stationTurn(button,step){
  const r=reactions.get(button)
  const turn=r&&!r.still ? .09*r.lift+.06*r.x-.035*r.y : 0
  return step?step.turn+turn*(1-step.p):turn
 }
 function accent(button,mesh){
  const r=reactions.get(button)
  if(!mesh||!r?.lift||button.hidden||!button.isConnected){
   const view=mesh&&turns.get(mesh)
   if(view)view.hover=view.bank=view.lift=0
   return
  }
  const {lift,x,y,still}=r
  const view=mesh.userData?.station&&turns.get(mesh)
  let poster
  if(view){
   view.hover=still?0:Math.max(0,.21*lift+.09*x-.075*y)
   view.bank=still?0:-.044*x
   view.lift=still?0:lift
   if(!still&&!mesh.userData.stationView)poster=stationMap(mesh,view.hover,true)
  }
  const scale=mesh.scale.clone(),rotation=mesh.quaternion.clone(),pos=mesh.position.clone()
  const colors=new Map()
  function highlight(node){
   const color=node.material?.color
   if(!color||colors.has(color))return
   colors.set(color,color.clone())
   color.multiplyScalar(1+.24*lift)
  }
  if(!still){
   mesh.position.y+=scale.y*.083*lift
   mesh.scale.multiplyScalar(1+.056*lift)
   if(!poster&&!mesh.userData?.stationView){
    mesh.rotateY(.155*x-.07*lift)
    mesh.rotateX(.095*y)
   }
   mesh.rotateZ(poster?view.bank:-.038*x)
  }
  if(still)mesh.traverse(highlight)
  else highlight(mesh)
  return ()=>{
   if(poster)mesh.material.map=poster
   mesh.scale.copy(scale);mesh.position.copy(pos);mesh.quaternion.copy(rotation)
   for(const [color,original] of colors)color.copy(original)
   mesh.updateMatrixWorld(true)
  }
 }
 // At rest use the very same tile in the projected hit target at
 // device density. Restore the mesh for motion, picking and departure.
 let inset,insetImage,insetVersion
 function clearStationInset(){if(inset)inset.hidden=true}
 function stationInset(button,mesh,renderer){
  const tex=mesh.material.map
  if(!mesh.visible||!tex?.image||button.hidden||!button.isConnected||
     renderer.getPixelRatio()>=Math.min(devicePixelRatio,3))return
  if(!inset){
   inset=document.createElement('canvas')
   inset.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none'
  }
  if(inset.parentNode!==button)button.append(inset)
  if(insetImage!==tex||insetVersion!==tex.version){
   const size=tex.image.width
   if(inset.width!==size||inset.height!==size)inset.width=inset.height=size
   const ctx=inset.getContext('2d')
   if(!ctx)return
   ctx.globalCompositeOperation='copy'
   ctx.drawImage(tex.image,0,0)
   insetImage=tex;insetVersion=tex.version
  }
  const r=reactions.get(button),lift=r?.still?0:r?.lift||0
  inset.style.transform='translateY('+(-4.15*lift)+'%) rotate('+(.044*(r?.x||0))+'rad) scale('+(1+.056*lift)+')'
  inset.style.opacity=mesh.material.opacity
  inset.style.filter=mesh.material.color.r>1?'brightness('+Math.sqrt(mesh.material.color.r)+')':''
  inset.hidden=false
  mesh.visible=false
  return mesh
 }
 window.OrbMotion={clearStationInset,stationInset,watch,accent,stationTurn,cancelHover,lead,pose,place,warmStation,stationPath,start,clock,windowDive,sky,clearOpening}
})()
