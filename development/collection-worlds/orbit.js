import {orbitPath,stage,floatPose,transfer} from './float-path.mjs'
import {loungeLens} from './framing.mjs'

import {dockLens,galleryLens} from './framing.mjs'
import {overview,focusPull} from './overview'
import {hatch} from './hatch'
import * as T from 'three'
import {wrap,nearest,landing,glide} from './inertia.mjs'
const tau=Math.PI*2, clamp=T.MathUtils.clamp, mix=T.MathUtils.lerp, smooth=T.MathUtils.smoothstep
export function orbit({gpu,env,instant,badge,fetchModel,cam,scene:cabinet,film,m,getPosition,game,extraHit},surface,buttons,select,reduce,keyPress){
 const grid=overview(buttons,reduce),blur=focusPull(gpu)
 const scene=new T.Scene()
 scene.environment=env;scene.environmentIntensity=HALO?.79:1.6
 for(const light of cabinet.children)if(light.isLight)scene.add(light.clone())
 const nodes=buttons.map(()=>new T.Group())
 scene.add(...nodes)
 const portal=HALO?null:hatch(scene)

 const world=new T.Vector3()
 // The diner is film. A depth-only proxy puts the returning arc behind its cabinet.
 const shape=new T.Shape()
 shape.moveTo(-1.31,-1.56);shape.lineTo(-1.31,1.25)
 shape.quadraticCurveTo(-1.31,1.60,-1.01,1.60);shape.lineTo(1.01,1.60)
 shape.quadraticCurveTo(1.31,1.60,1.31,1.25);shape.lineTo(1.31,-1.56)
 shape.lineTo(1.37,-1.56);shape.lineTo(1.37,-1.73);shape.lineTo(-1.37,-1.73);shape.lineTo(-1.37,-1.56);shape.closePath()
 const mask=new T.Mesh(new T.ShapeGeometry(shape),new T.MeshBasicMaterial({colorWrite:false,side:T.DoubleSide}))
 mask.position.z=.56;mask.renderOrder=-100;scene.add(mask)
 let reducedIndices
 async function indices(){
  const res=await fetch('outer.bin'+window.rev)
  if(!res.ok)throw Error('Gallery detail unavailable')
  const data=await res.arrayBuffer()
  let offset=0
  return nodes.map(()=>{
   const count=new DataView(data).getUint32(offset,true)
   offset+=4
   const part=new T.BufferAttribute(new Uint16Array(data,offset,count),1)
   offset+=count*2
   return part
  })
 }
 let guide=null,running=false,raf=0,focus=0,shown=0,rotation=0,tilt=0,drag=null,opening=0,last=0,close=null
 let w,h,cx,cy,rx,ry,mini,shift,crop,base,unit,stride
 let pos=0,target=0,speed=0,wheelUntil=0,coasting=false,wheelGoal=0
 const deckPlane=new T.Plane()
 const stirs=nodes.map(()=>-1e4)
 const waiting=nodes.map(()=>false),born=nodes.map(()=>-1e5)
 let clearing=false,fromDetail=false,launch=null,lean=0,previous=0,settling=false
 let carry=null,interrupted=null,initialLoad=null
 const socket={x:0,y:0,r:1}
 function aim(e){
  const ms=Math.max(8,e.timeStamp-carry.time)
  carry.vx=clamp((e.clientX-carry.x)/ms,-1.5,1.5)
  carry.vy=clamp((e.clientY-carry.y)/ms,-1.5,1.5)
  carry.x=e.clientX;carry.y=e.clientY;carry.time=e.timeStamp
  carry.distance=Math.hypot(e.clientX-socket.x,e.clientY-socket.y)/carry.radius
 }
 const docks=nodes.map(()=>[0,0])
 function size(){
  w=innerWidth;h=innerHeight;grid.size(w,h);blur.reset()
  const asp=w/h
  base=dockLens(asp)
  ;({shift,crop}=HALO?loungeLens(asp):galleryLens(asp))
  unit=crop/h
  const cabinetX=w*(.5+shift)
  const left=Math.max(.164*w,cabinetX-.405/unit)
  rx=(cabinetX-left)*.56
  cx=left+rx
  cy=h/2-.24/(unit*5.562)
  ry=Math.max(h*.55,rx*1.03)
  stride=HALO?h*.226:ry*tau/15*.64
  mini=Math.min(stride*.98,w*.293)
 }
 function setFocus(i,quiet=false){
  if(i===focus)return
  focus=i
  select(i,quiet)
 }
 function exchange(i){
  if(close||!running||drag?.scrub||carry)return
  wheelUntil=0
  if(coasting){coasting=false;launch=null;pos=target=nearest(pos,shown)}
  const next=nearest(target,i)
  m.keys[next>pos?3:1].pressed=performance.now()
  target=next;speed=0
  setFocus(i);wake()
 }
 function draw(now){
  raf=0
  if(!running||document.body.classList.contains('at-downloads')||!guide&&document.querySelector("#notes").open)return
  const dt=clamp((now-last)/1000,0,.1);last=now
  const panel=grid.tick(now,dt)
  const residual=interrupted?1-smooth(now-interrupted.at,0,360):0
  if(!residual)interrupted=null
  const start=reduce.matches?1:clamp((now-opening)/1550,0,1)
  const printing=!!close?.printing
  const exit=close?(reduce.matches?1:clamp((now-close.start)/(printing?575:HALO?1160:810),0,1)):0
  const handoff=printing?{feed:smooth(exit,.07,.95),wide:1,pop:1-smooth(exit,.03,.54)}:HALO&&close?transfer(exit):null
  const open=smooth(start,0,1)*(1-smooth(exit,0,1))
  mask.visible=HALO||panel.amount<.035
  const scrub=drag?.scrub||now<wheelUntil||drag&&!drag.moved&&pos!==target
  if(carry?.released){
   carry.age+=Math.min(50,dt*1000)
   if(reduce.matches||carry.age>=(carry.accept?430:320)){
    if(carry.accept&&shown!==carry.i){shown=carry.i;m.show(shown)}
    stirs[carry.i]=now;carry=null
   }
  }
  // One reversible timeline. A stays in the cabinet, B owns the desk.
  // Reversing mid-gesture changes only the sign of the clock.
  if(HALO){
   // The fractional index drives the same reversible transfer as the keys.
   // Keep the index unwrapped so a fling can pass through frame 15.
   if(grid.phase||reduce.matches||close||carry){launch=null;coasting=false}
   else if(coasting){
    if(!drag?.scrub){
     const goal=now<wheelUntil?wheelGoal:target
     ;[pos,speed]=glide(pos,speed,goal,dt,now<wheelUntil?31:17)
     if(!scrub&&Math.abs(pos-target)<.002&&Math.abs(speed)<.05){
      pos=target;speed=0;coasting=false
     }
    }
    const a=Math.floor(pos)
    launch=coasting?{a:wrap(a),b:wrap(a+1),t:(pos-a)*600,last:now,down:speed>=0}:null
    const j=wrap(Math.round(pos))
    setFocus(j,true)
    if(j!==shown&&nodes[j].children.length){shown=j;m.show(j)}
   }
   else if(!carry&&!launch&&shown!==focus&&nodes[focus].children.length){
    const down=nearest(shown,focus)>shown
    launch={a:down?shown:focus,b:down?focus:shown,t:down?0:600,last:now,down}
   }
   if(launch&&!coasting){
    if(focus===launch.a||focus===launch.b)launch.down=focus===launch.b
    const step=clamp(now-launch.last,0,50)
    launch.last=now
    launch.t=clamp(launch.t+(launch.down?step:-step),0,600)
    const label=launch.t>400?launch.b:launch.t<260?launch.a:shown
    if(label!==shown){shown=label;m.show(shown)}
    if(launch.t===(launch.down?600:0))launch=null
   }
   clearing=!!carry||!!launch||focus!==shown&&!grid.phase
  }
  if(!scrub&&!clearing){
   if(reduce.matches||Math.abs(target-pos)<.001&&Math.abs(speed)<.02){pos=target;speed=0}
   else [pos,speed]=glide(pos,speed,target,dt)
  }
  if(!drag){rotation*=Math.exp(-8*dt);tilt*=Math.exp(-8*dt)}
  const t=mix(getPosition(),1,smooth(start,0,.46))
  const wide=handoff?handoff.wide:close?smooth(open,0,.56):film.arrive?(fromDetail?smooth(start,.445,.69):1):smooth(start,.42,.73)
  const lift=HALO?.046*smooth(w/h,.86,1.48)*wide*(1-panel.amount):0
  const pose=film.update(cam,t,base*5.87,wake,1,shift*wide,t===1?mix(base,crop,wide):0,lift)
  const landing=film.arrive?.(cam,now,!!close||!!drag||grid.phase>0||reduce.matches||target!==pos)
  if(landing){
   opening=now-1550*smooth(film.progress,.65,1)
   if(!film.freeze)wake()
  }
  cam.updateMatrixWorld()
  if((!HALO||grid.phase||reduce.matches)&&focus!==shown&&nodes[focus].children.length){m.show(focus);shown=focus}
  // The cabinet pass owns the exhibit during the scan. A mesh that
  // missed the scan appears in its socket once the beam clears.
  if(initialLoad&&(initialLoad.i!==focus||launch||carry||close||grid.open))initialLoad=null
  let arrival=1
  if(initialLoad&&nodes[shown].children.length){
   if(!initialLoad.ready){
    m.show(shown);film.invalidate?.()
    initialLoad.ready=true
    if(reduce.matches||landing&&film.progress<=.24||!landing&&!initialLoad.waited)initialLoad=null
   }
   if(initialLoad){
    if(!landing||film.progress>.62)initialLoad.at??=now
    arrival=initialLoad.at==null?0:clamp((now-initialLoad.at)/310,0,1)
    if(arrival===1)initialLoad=null
    else if(!film.freeze)wake()
   }
  }else if(initialLoad)initialLoad.waited=true
  m.update(pose,now,0,0,true,null,true);game.gallery()
  const yawCase=HALO?-(mix(.29,.385,smooth(w/h,.83,1.65))+.36*(1-smooth(film.progress,.48,.948)))*wide:0
  if(HALO){
   m.rig.rotation.y=yawCase
   m.disc.position.x=-.33*Math.tan(yawCase)
   mask.rotation.y=yawCase
   mask.position.set(.56*Math.sin(yawCase),0,.56*Math.cos(yawCase))
   film.yaw(yawCase)
  }
  const fade=close?smooth(open,.42,.72):smooth(start,.56,.73)
  m.disc.visible=fade<.015||!nodes[focus].children.length
  if(HALO){
   const p=film.progress,light=smooth(p,.726,.868)
   m.jewels.tube.color.setHex(0x752404).lerp(new T.Color(0xffeda5),light)
   m.jewels.pin.color.setHex(0x682e08).lerp(new T.Color(0xffdf85),light)
   m.name.visible=initialLoad?initialLoad.ready&&arrival>.24:landing?p>.24:handoff?handoff.pop>0||exit<.06:!launch||launch.t<260||launch.t>400
   m.disc.visible=!printing&&!!close&&exit>=1||!!landing&&p<=.62&&!initialLoad&&!!nodes[shown].children.length
   if(arrival<1){
    const flash=Math.sin(Math.PI*arrival)
    m.jewels.tube.color.lerp(new T.Color(0xfff7d4),flash)
    m.jewels.pin.color.lerp(new T.Color(0xffffff),flash)
   }
   m.body.position.y=p<.74?0:.047*Math.sin((p-.74)*62)*Math.exp(-22*(p-.74))*(1-smooth(p,.87,.96))
   for(const key of m.keys)if(key.id)key.hit.material.emissiveIntensity*=light
  }
  const travel=close?smooth(exit,.04,.57):1-smooth(start,.66,1)
  const table=Math.min(h-Math.min(48,h*.065),h*.5+.34/unit)
  const depth=(table-cy)/.72
  const slotS=.72
  const slotX=cx-rx*Math.sqrt(Math.max(0,1-slotS**2))-rx*.12*slotS
  const radius=Math.min(mini*.79,w*.19)
  let heat=0,moving=panel.active||!!interrupted
  const deck=stage(w,h)
  const feed=HALO?(landing?1-smooth(film.progress,.65,1):handoff?handoff.feed:1-smooth(start,.36,1)):travel
  const renderUnit=2*Math.tan(cam.fov*Math.PI/360)/h
  const centerX=(1-cam.projectionMatrix.elements[8])*w/2
  const centerY=(1+cam.projectionMatrix.elements[9])*h/2
  // Project the socket with the same lens and yaw as the actual cabinet.
  const dockX=-.33*Math.tan(yawCase)
  const dx=dockX*Math.cos(yawCase)+.838*Math.sin(yawCase)
  const dz=.838*Math.cos(yawCase)-dockX*Math.sin(yawCase)
  const unitAtSeat=renderUnit*(6.4-dz)
  socket.x=centerX+dx/unitAtSeat;socket.y=centerY-.24/unitAtSeat
  socket.r=1.10/unitAtSeat
  if(HALO){
   // Anchor the return to the projected casing, independent of the
   // angled display face and the foreground track.
   deck.behind=centerX
   deck.crown=centerY-1.60/(renderUnit*(6.4-.56/Math.cos(yawCase)))
  }
  const direct=carry?.accept
  const release=carry?.released?smooth(carry.age,0,direct?280:300):0
  if(carry){
   const pull=carry.released?Number(direct):1-smooth(carry.distance,.52,1.48)
   carry.pull=reduce.matches?pull:mix(carry.pull,pull,1-Math.exp(-dt*23))
   carry.vx*=Math.exp(-dt*9);carry.vy*=Math.exp(-dt*9)
   if(carry.pull>.7)m.name.visible=false
   if(direct&&carry.age>=195){
    if(shown!==carry.i){shown=carry.i;m.show(shown)}
    m.name.visible=true
   }
   m.jewels.pin.color.lerp(new T.Color(0xffffff),carry.pull)
  }
  if(HALO){
   const tangent=(mix(deck.cut,1.45*h,panel.amount)-centerY)*renderUnit
   deckPlane.setComponents(0,1,-tangent,6.4*tangent).normalize()
   const diff=pos-previous;previous=pos
   lean=reduce.matches?0:mix(lean,clamp(diff/(dt+.001)*.16,-1,1),1-Math.exp(-7*dt))
   const activity=!!scrub||Math.abs(diff)>.006||feed>0
   if(settling&&!activity)stirs.fill(now)
   settling=activity
  }
  for(let i=0;i<15;i++){
   const obj=nodes[i],chosen=i===focus,b=buttons[i]
   const goal=chosen&&(!scrub&&Math.abs(target-pos)<.32||close)?1:0
   let [dock,v]=docks[i]
   if(HALO){dock=Number(i===shown);v=0}
   else if(reduce.matches||Math.abs(dock-goal)<.001&&Math.abs(v)<.02){dock=goal;v=0}
   else {[dock,v]=glide(dock,v,goal,dt,goal?16:24);moving=true}
   docks[i]=[dock,v]
   let legacyFront=false
   if(!HALO){
    // The near side of the orbit follows the finger vertically. The distant
    // side returns behind the machine, with a small diagonal tilt in depth.
    const phase=(i-pos)*tau/15
    const home=phase-.2*Math.sin(2*phase)
    // Feed the near arc through the slot in order, then reverse it on exit.
    const lead=smooth(Math.cos(home),0,.42)
    const a=Math.asin(Math.sin(home))
    const angle=home+lead*Math.min(Math.max(0,1.48-a),travel*2.85)
    const c=Math.cos(angle),s=Math.sin(angle);legacyFront=c>0
    const x=mix(cx-rx*c-rx*.12*s,slotX,smooth(s,.47,.69)*smooth(c,.1,.56))
    const front=smooth(c,0,.55)
    const y=cy+mix(ry,depth,front*smooth(s,-.15,.24))*s
    const z0=-.68+2.13*c+.36*s
    const near=.5+.5*c
    const edge=smooth(y,30,Math.min(110,h*.17))*mix(smooth(table-y,0,mini*.6),1,front)
    if(c>.24)heat=Math.max(heat,1-smooth(Math.abs(y-table),0,mini*.72))
    const diameter=edge*mini*(.56+.44*near)*(.84+.16*c)
    const z=mix(z0,.838,dock)+.45*Math.sin(Math.PI*dock)
    const px0=(x-w*(.5+shift))*unit*(6.4-z0)
    const py0=(h*.5-y)*unit*(6.4-z0)
    const fly=(1-fade)*(1-dock)*(1-lead)
    obj.position.set(mix(px0,0,dock),mix(py0,.24,dock)+.065*Math.sin(dock*Math.PI),z-2*fly)
    obj.scale.setScalar(mix(diameter*unit*(6.4-z0)/1.52,1,dock)*(1-fly))
    const yaw=Math.atan2(-px0,6.4-z0)+.55*s-.23*c
    obj.rotation.set(mix(.27*s,tilt,dock),mix(yaw,rotation,dock)+.36*Math.sin(dock*Math.PI),-.11*s*(1-dock)+.006*v)
   }else{
    // Unpack late previews at the same counter opening as the returning arc.
    const late=reduce.matches?0:1-smooth(now-born[i],0,615)
    const elapsed=launch?.t??0
    const from=carry?.from??launch?.a??shown,to=direct?carry.i:launch?.b??shown
    const rank=wrap(i-from),nextRank=wrap(i-to)
    const incoming=i===to,departing=i===from&&(!!launch||!!carry)
    const queueRank=n=>n>=1&&n<=6?n:7
    const advance=coasting?elapsed/600:direct?smooth(carry.age,0,425):smooth(elapsed,0,385)
    const place=mix(queueRank(rank),queueRank(nextRank),advance)
    const travelIn=landing?1-smooth(film.progress,.64+.016*rank,.90+.016*rank):feed
    const path=orbitPath(i,place,travelIn,w,h,deck)
    if(late>0&&!landing&&place<=4&&i!==shown){
     path.x=mix(path.x,deck.gate,late)
     path.y=mix(path.y,deck.cut+path.diameter*.84,late)
     path.turn+=.38*late
    }else if(late>0&&place>4)Object.assign(path,orbitPath(i,place,Math.max(late,travelIn),w,h,deck))
    if(late>0&&!landing)moving=true
    const time=reduce.matches?10:(now-stirs[i])/1000
    const drift=floatPose(i,time,1,lean)
    const pop=landing?1:handoff?handoff.pop:
      departing&&carry?1-Math.max(carry.pull,direct?smooth(carry.age,0,155):0):departing?1-clamp(elapsed/260,0,1):launch?clamp((elapsed-400)/200,0,1):1
    const receiving=departing||incoming&&(handoff||pop>0)
    const falling=incoming&&!receiving
    const d=receiving?1:0
    const loft=Math.sin(Math.PI*d)
    // Only B crosses the counter. A dematerializes in its socket
    // while B descends, or reforms there while B rises.
    if(falling){
     const u=smooth(elapsed,0,340)
     const source=orbitPath(i,queueRank(rank),0,w,h,deck)
     const bend=smooth(u,0,.27)
     path.x=mix(source.x,deck.gate,bend)
     path.y=mix(source.y,deck.cut+deck.span*.72,u)
     path.z=mix(source.z,1.55,bend)+.68*Math.sin(u*Math.PI)
     path.diameter=mix(source.diameter,deck.span*.76,bend)
     for(const key of ['turn','tilt','roll'])path[key]=source[key]*(1-bend)
    }
    const r=path.diameter
    const ax=path.x
    const ay=path.y
    const az=path.z
    const k=renderUnit*(6.4-az)
    const waver=(1-.66*d)*(1-panel.amount)*(1-travel*Number(close!==null))
    const ox=(ax-centerX)*k
    const side=smooth(d,.24,1),up=d*(1.39-.39*d)
    obj.position.set(mix(ox,dx,side),
      mix((centerY-ay)*k,.24,up)+loft*.059+drift.bob*r*k*waver,
      mix(az,dz,d)+loft*1.02)
    obj.scale.setScalar(mix(r*k/1.55,1,side))
    const turn=Math.atan2(-ox,6.4-az)+(path.turn)
    obj.rotation.set(mix(path.tilt,tilt,d)+drift.tilt*waver,
      mix(turn,yawCase+rotation,d)+loft*.21+drift.yaw*waver,
      (path.roll)*(1-d)+drift.roll*waver)
    if(launch&&receiving&&pop<1){
     m.scan(i,smooth(pop,0,1))
     const pulse=Math.sin(Math.PI*pop)
     m.jewels.tube.color.lerp(new T.Color(0x9fffff),pulse)
     obj.position.z+=.055*pulse
    }else if(carry&&departing&&pop<1){
     m.scan(i,smooth(pop,0,1))
    }else if(receiving&&pop<1){
     const kick=Math.sin(Math.PI*pop)*(1-pop)
     obj.scale.multiplyScalar(departing||printing||handoff&&exit<.5?smooth(pop,0,1):smooth(pop,0,.64)+.25*kick)
     obj.position.z+=.36*kick
     obj.rotation.z-=.15*kick
    }
    if(incoming&&arrival<1){
     const wave=Math.sin(Math.PI*arrival)
     m.scan(i,smooth(arrival,0,1))
     obj.position.z+=.12*wave
     obj.rotation.z-=.045*wave
    }
    if(carry?.i===i){
     // Keep the grab point under the pointer while lifting the mesh
     // toward the lens. Release into the live socket or its orbit slot.
     const c=carry,magnet=.36*c.pull
     const x=mix(c.x+c.ox,socket.x,magnet)
     const y=mix(c.y+c.oy,socket.y,magnet)
     const lift=reduce.matches?1:smooth(now-c.start,0,145)
     const z=mix(c.z,2.54,lift)
     const k=renderUnit*(6.4-z)
     const scale=mix(c.width*(1+.13*lift),1.36/unitAtSeat,c.pull)*k/1.55
     const kick=reduce.matches?0:Math.sin(release*Math.PI)
     const settle=direct&&!reduce.matches?Math.sin(clamp((c.age-165)/265,0,1)*Math.PI*2)*(1-smooth(c.age,180,430)):0
     obj.position.lerpVectors(c.point.set((x-centerX)*k,(centerY-y)*k,z),obj.position,release)
     obj.position.z+=kick*.15+.105*settle
     obj.position.y+=kick*.095+.025*settle
     obj.scale.setScalar(mix(scale,obj.scale.x,release))
     const sway=reduce.matches?0:Math.sin((now-c.start)*.006)*.045
     c.pose.setFromEuler(c.euler.set(.08+c.vy*.18,mix(.12,yawCase,c.pull)-c.vx*.21,sway-c.vx*.11))
     c.pose.slerp(c.initial,1-lift)
     obj.quaternion.slerp(c.pose,1-release)
     obj.rotation.z+=.048*settle
    }
    if(interrupted){
     const prev=interrupted.poses[i]
     obj.position.lerp(prev.at,residual)
     obj.scale.lerp(prev.scale,residual)
     obj.quaternion.slerp(prev.orientation,residual)
    }
    if(!grid.phase){
     b.tabIndex=chosen?0:-1
     world.copy(obj.position).project(cam)
     const px=(world.x+1)*w/2,py=(1-world.y)*h/2
     const diameter=1.55*obj.scale.x/(renderUnit*(6.4-obj.position.z))
     const distance=(py-deck.cut)/Math.max(.001,diameter)
     obj.visible=!(handoff&&incoming&&!pop)&&(!departing||pop>0)&&distance<1.05&&py>-diameter&&(!chosen||!m.disc.visible)
     if(obj.visible&&!obj.children.length)waiting[i]=true
     if(obj.visible&&obj.children.length){
      if(!receiving&&px<w*.51)film.shadow(px/w,py/h,diameter/h,m.frameColor(i))
      if(!landing&&time<3.55)moving=true
      const pressure=1-smooth(Math.abs(distance),.18,.69)
      if(falling)heat=Math.max(heat,pressure)
     }
     const behindCase=obj.position.z<0&&py>=deck.crown
     const hit=!behindCase&&!launch&&obj.visible&&obj.children.length>0&&!landing&&!close&&distance<.14&&py>=0
     b.style.pointerEvents=hit?'auto':'none'
     b.style.width=b.style.height=Math.max(44,diameter)+'px'
     b.style.transform='translate3d('+px+'px,'+py+'px,0) translate(-50%,-50%)'
     b.style.clipPath=obj.position.z<0?'inset(0 0 '+Math.max(0,py+Math.max(44,diameter)/2-deck.crown)+'px 0)':''
     b.style.zIndex=receiving?'3':obj.position.z>0?'2':'1'
     continue
    }
   }
   if(grid.phase>0){
    if(HALO){
     const ready=reduce.matches?1:smooth(now-born[i],0,615)
     if(!obj.children.length)waiting[i]=true
     if(ready<1)moving=true
     b.style.clipPath=''
     grid.place(i,obj,now,renderUnit,centerX/w-.5,w,h,chosen,centerY,ready)
    }else grid.place(i,obj,now,unit,shift,w,h,chosen)
    obj.visible=obj.scale.x>.0001
    const face=obj.children[0]?.children[0]
    if(face?.userData.outer)face.geometry=panel.amount>.94||dock>.12?face.userData.full:face.userData.outer
    continue
   }
   b.tabIndex=chosen?0:-1
   world.copy(obj.position).project(cam)
   const px=(world.x+1)*w/2,py=(1-world.y)*h/2
   const d=1.55*obj.scale.x/(unit*(6.4-obj.position.z))
   const outside=(legacyFront&&py-d*.65>table)||py+d*.62<0||py-d*.62>h||px+d*.62<0||px-d*.62>w
   const hidden=obj.position.z<0&&Math.abs(px-w*(.5+shift))+d*.55<.21/unit&&Math.abs(py-h/2)+d*.55<.25/unit
   obj.visible=fade>=.015&&d>1&&!outside&&!hidden&&(!m.disc.visible||!chosen)
   const face=obj.children[0]?.children[0]
   if(face?.userData.outer)face.geometry=dock>.12?face.userData.full:face.userData.outer
   b.style.pointerEvents=obj.visible&&(!legacyFront||py<table)&&(obj.position.z>0||Math.abs(py-h/2)>.29/unit)&&d>18?'auto':'none'
   b.style.width=b.style.height=Math.max(44,d)+'px'
   b.style.transform='translate3d('+px+'px,'+py+'px,0) translate(-50%,-50%)'
   b.style.zIndex=dock>.5?'2':'1'
  }
  if(!HALO)portal(slotX,table,radius,w,h,unit,shift,fade*(1-smooth(panel.amount,0,.29)),heat)
  if(HALO)film.gate(deck.gate/w,1-deck.cut/h,deck.span*mix(.88,1,deck.wide)/h,heat,(printing?1-smooth(exit,.68,1):1)*wide*(1-panel.amount)*smooth(film.progress,.44,.61))
  if(guide)film.reframe(cam,guide.amount,true)
  blur.draw(panel.amount,()=>{
   if(HALO){
    const stable=!guide&&!initialLoad&&!carry&&!launch&&!landing&&!close&&start>=1&&!m.disc.visible&&!panel.amount&&!m.keys.some(k=>k.held||now-k.pressed<340)
    return film.compose(gpu,cam,cabinet,true,stable?shown:null)
   }
   if(ULTRA)film.draw(gpu,cam);else{gpu.clear();gpu.render(film.scene,cam);gpu.clearDepth()}
   if(landing)gpu.clippingPlanes=[film.clip]
   if(!landing||film.clip.constant>-1.72)gpu.render(cabinet,cam)
   if(landing)gpu.clippingPlanes=[]
  })

  if(landing&&(!HALO||film.progress<=.62)){window.landCabinet();return}
  gpu.clearDepth()
  if(HALO)gpu.clippingPlanes=[deckPlane]
  instant?.tick(now)
  badge?.(!launch&&!landing&&!close&&!initialLoad&&!carry&&!drag&&!grid.phase&&start>=1,scene)
  gpu.render(scene,cam)
  if(HALO&&carry)m.scan(carry.from,1)
  if(HALO&&arrival<1)m.scan(shown,1)
  if(launch&&HALO){m.scan(launch.a,1);m.scan(launch.b,1)}
  if(HALO)gpu.clippingPlanes=[]
  if(landing){window.landCabinet();return}
  window.landCabinet()
  if(exit===1){const done=close.done;close=null;running=false;done();return}
  if(start<1||close||clearing||moving||now<wheelUntil||!scrub&&pos!==target||!drag&&Math.abs(rotation)+Math.abs(tilt)>.002)wake()
 }
 function wake(){if(running&&!raf)raf=requestAnimationFrame(draw)}
 function resize(){if(running){size();wake()}}
 window.addEventListener('resize',resize)
 new ResizeObserver(resize).observe(surface)
 function buttonAt(x,y){
  let best=Math.min(46,Math.max(21,.24/unit/5.55)),id=0
  for(const key of m.keys.slice(1)){
   key.hit.getWorldPosition(world).project(cam)
   const d=Math.hypot((x-(world.x+1)*w/2),y-(1-world.y)*h/2)
   if(d<best){id=key.id;best=d}
  }
  return id||extraHit(game.targets(),x,y)
 }
 function preview(){
  target=Math.round(pos);setFocus(wrap(target),true)
 }
 surface.onpointerdown=e=>{
  if(carry||grid.phase||grid.open||close||drag||e.button!==0||!running)return
  const i=buttons.indexOf(e.target.closest('button'))
  if(HALO){if(!coasting)pos=target;else preview();speed=wheelUntil=0}
  else if(Math.abs(target-pos)>.04||performance.now()<wheelUntil){
   speed=wheelUntil=0;preview()
  }
  drag={id:e.pointerId,i,x:e.clientX,y:e.clientY,turn:rotation,moved:false,origin:pos,speed:0,time:e.timeStamp}
  surface.setPointerCapture(e.pointerId)
 }
 surface.onpointermove=e=>{
  if(!drag||e.pointerId!==drag.id)return
  const x=e.clientX-drag.x,y=e.clientY-drag.y
  if(!drag.moved){
   if(Math.hypot(x,y)<5)return
   if(HALO&&!launch&&drag.i>=0&&drag.i!==shown&&nodes[drag.i].visible){
    // Allow diagonal pulls from the very top and bottom previews.
    if(x>0&&x>Math.abs(y)*.29||nodes[drag.i].position.z<0&&y>0){
     const n=nodes[drag.i],z=n.position.z
     world.copy(n.position).project(cam)
     carry={i:drag.i,from:shown,radius:Math.min(socket.r,.74*Math.hypot(drag.x-socket.x,drag.y-socket.y)),start:performance.now(),time:drag.time,x:drag.x,y:drag.y,
      ox:(world.x+1)*w/2-drag.x,oy:(1-world.y)*h/2-drag.y,z,
      width:1.55*n.scale.x*h/((6.4-z)*2*Math.tan(cam.fov*Math.PI/360)),
      initial:n.quaternion.clone(),pose:new T.Quaternion(),point:new T.Vector3(),euler:new T.Euler(),
      pull:0,age:0,accept:false,released:false}
    }else if(Math.hypot(x,y)<13)return
   }
   drag.moved=true
   drag.rotate=drag.i===focus&&Math.abs(x)>Math.abs(y)
   drag.horizontal=Math.abs(x)>1.25*Math.abs(y)
   drag.origin=pos
  }
  if(carry){aim(e);wake();return}
  if(HALO&&drag.horizontal){
   // A short pull still inspects the rim. A committed swipe changes stations.
   rotation=clamp(drag.turn+x*.002,-.23,.23)
   wake();return
  }
  if(drag.rotate){
   rotation=clamp(drag.turn+x*.011,-1.21,1.21);tilt=clamp(y*.004,-.38,.38)
  }else{
   drag.scrub=true;wheelUntil=0
   const delta=(drag.horizontal?-x:HALO?y:-y)/stride
   coasting=HALO&&!reduce.matches
   const next=drag.origin+delta
   const ms=Math.max(4,e.timeStamp-drag.time)
   drag.speed=mix(drag.speed,clamp((next-pos)*1000/ms,-15,15),1-Math.exp(-ms/38))
   drag.time=e.timeStamp
   pos=next;speed=0;preview()
  }
  wake()
 }
 function finishDrag(e,cancel){
  const {scrub,time,origin}=drag
  if(carry){
   if(!cancel)aim(e)
   carry.released=true
   carry.accept=!cancel&&carry.distance<=1.0
   if(carry.accept){
    pos=target=nearest(target,carry.i);speed=0
    setFocus(carry.i)
   }
  }else if(scrub){
   speed=cancel||reduce.matches||e.timeStamp-time>85?0:drag.speed
   target=cancel?Math.round(origin):landing(pos,speed)
   if(HALO)speed=clamp(speed,-6,6)
   if(!coasting)setFocus(wrap(target))
  }
  drag=null;wake()
 }
 surface.onpointercancel=e=>{if(drag)finishDrag(e,true)}
 surface.onlostpointercapture=surface.onpointercancel
 surface.onpointerup=e=>{
  if(e.pointerId!==drag?.id)return
  const {moved,i,x:startX}=drag
  const visit=HALO&&!carry&&drag.horizontal&&Math.abs(e.clientX-drag.x)>Math.min(w*.2,106)
  finishDrag(e,false)
  if(visit){keyPress(e.clientX<startX?5:4);return}
  if(!moved){
   const k=buttonAt(e.clientX,e.clientY)
   if(k){if(m.keys[k])m.keys[k].pressed=performance.now();wake();keyPress(k)}
   else if(surface.dataset?.photo!=null)keyPress(9)
   else if(surface.dataset?.band!=null)buttons[focus].click()
   else if(i>=0)buttons[i].click()
  }
 }
 surface.addEventListener('wheel',e=>{
  if(!running||carry||drag||close||e.ctrlKey||surface.inert)return
  e.preventDefault()
  if(grid.open||grid.phase)return
  const delta=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY
  const pixels=delta*(e.deltaMode===1?20:e.deltaMode===2?h:1)
  if(!pixels)return
  if(HALO&&!reduce.matches){
   const now=performance.now()
   if(!coasting){pos=launch?nearest(pos,launch.a)+launch.t/600:nearest(pos,shown);speed=0}
   if(now>=wheelUntil)wheelGoal=coasting?target:pos
   coasting=true
   wheelGoal+=clamp(pixels/182,-4,4)
   target=Math.round(wheelGoal)
   wheelUntil=now+135;wake()
   return
  }
  if(reduce.matches){exchange(wrap(target+Math.sign(pixels)));return}
  pos+=clamp(pixels/Math.min(120,stride),-2,2);speed=0
  wheelUntil=performance.now()+85;preview();wake()
 },{passive:false})
 buttons.forEach((b,j)=>{
  const highlight=n=>{
   if(grid.open&&grid.highlight(n))wake()
   if(HALO&&n>=0&&!grid.phase&&!reduce.matches&&!drag){
    stirs[n]=performance.now();wake()
   }
  }
  b.onpointerenter=b.onfocus=()=>highlight(j)
  b.onpointerleave=b.onblur=()=>highlight(-1)
 })
 function arrange(open,chosen=focus,instant=false){
  if(HALO&&open&&!grid.phase&&(carry||launch||film.opening)&&!instant&&!reduce.matches){
   interrupted={at:performance.now(),poses:nodes.map(n=>({
    at:n.position.clone(),scale:n.scale.clone(),orientation:n.quaternion.clone()
   }))}
  }
  coasting=false;carry=null;launch=null;drag=null;wheelUntil=speed=rotation=tilt=0
  if(!open&&chosen!==focus){
   setFocus(chosen,true)
   docks.forEach((_,n)=>docks[n]=[n===focus?1:0,0])
  }
  pos=target=nearest(pos,focus)
  grid.move(open,instant);wake()
 }
 return {tableGate(angle,offset,rise,lens){
   if(!w||!h)return
   const d=stage(w,h),aspect=w/h
   const ray=(d.gate/w-.5-shift)*aspect*crop
   const depth=Math.cos(angle)-ray*Math.sin(angle)
   if(depth<.15)return
   const scale=crop/(lens*depth)
   const x=.5+offset+(ray*Math.cos(angle)+Math.sin(angle))/(aspect*lens*depth)
   const y=.5+rise+(.5-d.cut/h-.046*smooth(aspect,.86,1.48))*scale
   film.gate(x,y,d.span/h*scale*mix(.88,1,d.wide),0,1-smooth(Math.abs(angle),.78,1.24))
  },travel(){
   gpu.clearDepth();gpu.clippingPlanes=[deckPlane]
   gpu.render(scene,cam)
   gpu.clippingPlanes=[]
  },get running(){return running},guide(i,amount){
   guide={amount}
   if(i!==focus){focus=i;target=nearest(pos,i);speed=0;wheelUntil=0}
   wake()
  },endGuide(){guide=null;film.invalidate?.();wake()},get exhibit(){return !grid.phase&&!launch&&!carry&&nodes[shown].visible&&shown===focus?nodes[shown].children[0]:null},arrange,get columns(){return grid.cols},exchange,wake,resize,stop(){guide=null;carry=null;running=false;grid.move(false,true);blur.reset();document.querySelector('#gridbar').hidden=true;drag=null;if(close)close.done();close=null;cancelAnimationFrame(raf);raf=0},
  async load(i){
   if(!nodes[i].children.length){
    if(!HALO)reducedIndices??=indices().catch(()=>null)
    const model=await fetchModel(i)
    const parts=i===focus?null:await reducedIndices
    if(parts){
     const face=model.children[0],full=face.geometry,outer=new T.BufferGeometry()
     outer.setAttribute('position',full.attributes.position)
     outer.setAttribute('normal',full.attributes.normal)
     outer.setIndex(parts[i]);outer.boundingSphere=full.boundingSphere
     face.userData={outer,full}
    }
    if(!nodes[i].children.length){
     if(HALO&&waiting[i]&&running)born[i]=performance.now()
     waiting[i]=false
     nodes[i].add(model)
     // The functional back belongs to the assembly demo. Its exposed
     // clips project past the silhouette on oblique gallery views.
    }
   }
   wake()
  },
  start(i,direct,settled=false){
   film.invalidate?.();running=true;shown=focus=i;last=performance.now();opening=last-(settled?1550:direct?1020:710*getPosition());close=drag=null
   initialLoad=HALO&&!nodes[i].children.length?{i,ready:false,waited:false}:null
   coasting=false;interrupted=carry=null;clearing=false;fromDetail=!direct;launch=null;lean=0;previous=i;stirs.fill(last);settling=false
   born.fill(-1e5);pos=target=i;rotation=tilt=speed=wheelUntil=0
   nodes.forEach((_,j)=>docks[j]=[i===j?1:0,0])
   size();wake()
  },
  leave(printing=false){return new Promise(done=>{carry=null;drag=null;wheelUntil=0;close={start:performance.now(),done,printing};wake()})}
 }
}
