import {floatPose} from './float-path.mjs'
import * as T from 'three'

const clamp=T.MathUtils.clamp, smooth=T.MathUtils.smoothstep
const ease=(t,duration)=>smooth(t,0,duration)
const decay=(value,goal,dt)=>T.MathUtils.damp(value,goal,17,dt)

// Fold the bottom of the orbit away from the viewer along the normal
// to its plane. Preserve the spacing on the return behind the jukebox.
export function ringPose(group,rank,count){
 const a=(rank-2)*2*Math.PI/(count-1),bend=3.84*(1-Math.cos(a))
 const y=2.25+3.84*Math.sin(a),gap=.86-y
 const back=.5*(gap+Math.hypot(gap,.28))
 group.position.set(-.39+.88*bend-.475*back,y+back,.22-.475*bend-.88*back)
 // Turn the lower return toward the cabinet so it clears the near arc.
 if(typeof innerWidth==='undefined'||innerWidth>720){
  const turn=smooth(-Math.sin(a),.44,.78)
  group.position.x+=-.56*smooth(-Math.sin(a),0,.43)+turn*(.98+.3*smooth(bend,1.4,3))*smooth(6.5-bend,0,2.4)
  group.position.z+=turn*(.72+.60*smooth(bend,1.4,4))*smooth(6.5-bend,0,2.4)
  group.scale.setScalar(1-0.3*turn)
 }else group.scale.setScalar(1)
 group.rotation.set(.30*Math.sin(a),.11-.36*Math.sin(a),-.24*Math.sin(a))
 group.scale.multiplyScalar(.83-.11*smooth(bend,0,.38)-.16*smooth(bend,4,7))
}

// Both exits from the jukebox use the same clearance lanes in cabinet space.
export function collectionPath(pos,origin,end,rank,p){
 const mix=smooth(p,0,1),swell=Math.sin(Math.PI*mix),lerp=T.MathUtils.lerp
 if(!rank){
  pos.copy(origin).lerp(end,smooth(p,.10,1))
  pos.z=lerp(origin.z,end.z,smooth(p,0,.58))+.72*swell
  return
 }
 const far=smooth(rank,3,7),sweep=smooth(p,0,.40),land=smooth(p,.40,.86)
 pos.copy(origin).lerp(end,smooth(p,0,.86))
 const lane=-3.65-1.08*Math.sin((rank-7)*.7)-.32*(rank%3)
 pos.x=lerp(pos.x-.42*swell,lerp(lerp(origin.x,lane,sweep),end.x,land),far)
 pos.z=lerp(pos.z,lerp(lerp(origin.z,1.52,smooth(p,.25,.58)),end.z,land),far)
 if(rank>8)pos.y=lerp(origin.y,end.y,smooth(p,.12,.49))
 else pos.y+=.32*far*swell
}

// Project a pointer at a chosen camera depth, then work in the orbit's
// coordinates so the interaction follows the same arc at every bearing.
export function frameMotion(camera,portal,disc,slots,reduced){
 let hover=null,carry=null,tilt=null,last=0,dt=0
 // The socket can empty before a drop. Reverse from its current scan line
 // when the pointer leaves, even during a quick pass across the bezel.
 let scanStart=0,from=1,target=1
 const visibility=now=>reduced.matches?target:T.MathUtils.lerp(from,target,ease(now-scanStart,260*Math.abs(target-from)||1))
 function aim(value){
  if(target===value)return
  const now=performance.now()
  from=visibility(now);target=value;scanStart=now
 }
 const center=new T.Vector3(),cursor=new T.Vector3(),seat=new T.Vector3()
 const find=route=>slots.find(slot=>slot.group.userData.route===route)
 const normal=(x,y)=>cursor.set(x,y,.5).unproject(camera)
 function socket(){
  disc.getWorldPosition(seat)
  const depth=-center.copy(seat).applyMatrix4(camera.matrixWorldInverse).z
  seat.project(camera)
  return camera.projectionMatrix.elements[5]*.94/depth
 }
 function grab(route,x,y){
  hover=null
  if(route==='inspect'){
   tilt={x,y,dx:0,dy:0}
   return
  }
  const slot=find(route)
  if(!slot)return
  const p=slot.group.getWorldPosition(center).project(camera)
  carry={slot,ox:p.x-x,oy:p.y-y,x:p.x,y:p.y,start:performance.now(),near:0}
 }
 function move(x,y){
  if(tilt){
   tilt.dx=clamp((x-tilt.x)*camera.aspect*2.6,-1.04,1.04)
   tilt.dy=clamp((tilt.y-y)*1.7,-.46,.46)
  }
  if(!carry)return false
  const c=carry,r=socket()
  c.x=x+c.ox;c.y=y+c.oy
  const distance=Math.hypot((c.x-seat.x)*camera.aspect,c.y-seat.y)/r
  c.near=1-smooth(distance,.55,1.4)
  c.accept=distance<=1.08
  aim(c.accept?0:1)
  return c.accept
 }
 function release(cancel){
  const c=carry
  carry=tilt=null
  if(!c)return
  if(!cancel&&c.accept){
   carry=c
   c.landing=performance.now()
   c.dock=Math.max(c.landing+160,scanStart+260*from)
   return c.slot.offset
  }
  aim(1)
  c.slot.returning={from:c.slot.group.position.clone(),scale:c.slot.group.scale.x,time:performance.now()}
 }
 function reset(){
  aim(1)
  hover=null;carry=tilt=null
  for(const slot of slots)slot.returning=null
 }
 function begin(now){
  dt=reduced.matches?1:clamp((now-last)/1000,0,.08)
  last=Math.max(now,last)
  disc.rotation.y=decay(disc.rotation.y,tilt?.dx||0,dt)
  disc.rotation.x=decay(disc.rotation.x,tilt?.dy||0,dt)
  // Lift the frame clear of its bezel before rotating it.
  disc.position.z=.288+.84*Math.sin(Math.abs(disc.rotation.y))+.42*Math.sin(Math.abs(disc.rotation.x))
 }
 function pose(slot,now,amount,progress){
  const {group,k}=slot
  const suspended=carry?.slot===slot
  slot.lift=decay(slot.lift||0,hover?.slot===slot?1:0,dt)
  slot.turn=decay(slot.turn||0,hover?.slot===slot?hover.x:0,dt)
  slot.pitch=decay(slot.pitch||0,hover?.slot===slot?hover.y:0,dt)
  const phase=reduced.matches?0:now*.00078+1.6*slot.index
  const rank=k+progress
  const drift=floatPose(slot.index,progress*.6,reduced.matches?0:1,0)
  const sway=Math.sin(Math.PI*(progress%1))
  const lift=slot.lift
  ringPose(group,3-rank,slot.count)
  group.position.x+=.04*Math.cos(phase)
  group.position.y+=.032*Math.sin(phase)+sway*drift.bob
  group.position.z+=.06*Math.sin(phase)+.21*lift
  group.rotation.x+=sway*drift.tilt+.04*Math.sin(phase)-slot.pitch*.17
  group.rotation.y+=sway*drift.yaw+.084*Math.sin(phase)+slot.turn*.26
  group.rotation.z+=sway*drift.roll+.035*Math.cos(phase)
  group.scale.setScalar(group.scale.x+.033*lift)
  // Align the frame to the mouth before crossing the physical cut plane.
  // Dragged frames and cancelled drops always remain above the metal.
  slot.inPortal=k===2&&!suspended&&!slot.returning&&amount<1
  if(slot.inPortal){
   const align=smooth(amount,.875,1)
   group.position.x*=align;group.position.z*=align
   group.rotation.set(group.rotation.x*align,group.rotation.y*align,group.rotation.z*align)
   group.scale.setScalar(T.MathUtils.lerp(.725,group.scale.x,align))
   group.position.y=T.MathUtils.lerp(-.56,group.position.y,amount)
  }
  if(suspended){
   const c=carry,land=c.landing?(reduced.matches?1:ease(now-c.dock,205)):0
   const hold=c.landing?(reduced.matches?1:ease(now-c.landing,150)):0
   const pull=T.MathUtils.lerp(.46*c.near,1,hold)
   socket()
   const point=normal(T.MathUtils.lerp(c.x,seat.x,pull),T.MathUtils.lerp(c.y,seat.y,pull))
   const depth=-group.getWorldPosition(center).applyMatrix4(camera.matrixWorldInverse).z
   const z=reduced.matches?1:ease(now-c.start,130)
   const ray=point.sub(camera.position)
   const seatDepth=-disc.getWorldPosition(center).applyMatrix4(camera.matrixWorldInverse).z
   const float=seatDepth-.95+.052*Math.sin((now-c.start)*.005)
   const distance=T.MathUtils.lerp(T.MathUtils.lerp(T.MathUtils.lerp(depth,3.22,z),float,hold),seatDepth,land)
   ray.multiplyScalar(distance/ray.dot(camera.getWorldDirection(center))).add(camera.position)
   group.position.copy(portal.worldToLocal(ray))
   group.scale.setScalar(T.MathUtils.lerp(group.scale.x*distance/depth*(1+.12*z+.14*c.near),1.1,hold))
   group.rotation.set(0,-.42-.104*land,0)
  }else if(slot.returning){
   const r=slot.returning,u=reduced.matches?1:ease(now-r.time,230)
   group.position.lerp(r.from,1-u)
   group.scale.setScalar(T.MathUtils.lerp(r.scale,group.scale.x,u))
   group.rotation.y=T.MathUtils.lerp(-.42,group.rotation.y,u)
   if(u===1)slot.returning=null
  }
  // Clamp the lowest rotated corner, including during scrub overshoot,
  // a low pointer drag and the flight back from a cancelled drop.
  const frame=group.children[0],face=frame?.children[0]
  if(face&&!slot.inPortal){
   const span=face.geometry.boundingBox.getSize(center)
   group.updateMatrix()
   const a=group.matrix.elements
   const half=.5*frame.scale.x*(Math.abs(a[1])*span.x+Math.abs(a[5])*span.y+Math.abs(a[9])*span.z)
   group.position.y=Math.max(group.position.y,.105+half)
  }
 }
 return {visibility,arrived(){from=target=1},finish:()=>carry?.dock+205,grab,move,release,reset,begin,pose,landing:()=>carry?.landing?carry.slot.index:null,

  hover(route,x,y){
   const slot=find(route)
   if(!slot||reduced.matches){hover=null;return}
   slot.group.getWorldPosition(center).project(camera)
   hover={slot,x:clamp((x-center.x)*camera.aspect*5,-1,1),y:clamp((y-center.y)*5,-1,1)}
  }}
}
