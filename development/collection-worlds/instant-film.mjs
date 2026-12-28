import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
const {smoothstep:ease,smootherstep:sweep,lerp:mix}=T.MathUtils

// Millimetres in the frame's CAD coordinates. Keep the same 62 x 46
// opening from the first exposure through the last millimetre of travel.
export function instantFilm(cam,wake){
 let shot
 const pos=new T.Vector3(),size=new T.Vector3(),rot=new T.Quaternion()
 const approach=new T.Vector3(),end=new T.Vector3(),turn=new T.Quaternion()
 const tilt=new T.Euler(),edge=new T.Vector3(),shift=new T.Vector3()
 function finish(){
  if(!shot)return
  const {image,material,film,stock,cover,empty,flash}=shot
  if(shot.home)image.parent.position.copy(shot.home)
  if(shot.rest)image.parent.quaternion.copy(shot.rest)
  shot=null
  image.remove(film);image.material=material
  stock.geometry.dispose();stock.material.dispose();cover.material.dispose();empty.dispose()
  flash?.remove()
  wake()
 }
 function start(image,left,mode,eject=false,wide=left,right=false,sourceRight=right){
  finish()
  const film=new T.Group(),material=image.material
  const empty=new T.MeshBasicMaterial({colorWrite:false,depthWrite:false})
  image.material=empty
  image.add(film)
  const stock=new T.Mesh(new RoundedBoxGeometry(left?86:54,left?54:86,.46,2,.21),
    new T.MeshStandardMaterial({color:0xeaf0fb,roughness:.52,metalness:0,emissive:0x28282a}))
  stock.position.set(left?(right?8:-8):0,left?0:-8,-.26)
  const picture=new T.Mesh(image.geometry,material)
  // One translucent emulsion layer. It clears progressively, then catches a
  // diagonal reflection from the diner window as the print turns.
  const cover=new T.Mesh(image.geometry,new T.ShaderMaterial({
   transparent:true,depthWrite:false,uniforms:{time:{value:0}},
   vertexShader:`varying vec2 v;
    void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
   fragmentShader:`varying vec2 v;
    uniform float time;
    void main(){
     float grain=fract(52.982*fract(dot(floor(v*600.),vec2(.06711,.00584))))-.5;
     float t=time-.18*(1.-v.y)-.055*v.x;
     float opacity=1.-smoothstep(.02,.71,t+grain*.047);
     float d=v.x+.46*v.y-(time-.50)*3.3;
     float glint=.21*exp(-36.*d*d)+.08*exp(-180.*(d-.24)*(d-.24));
     vec3 tone=mix(vec3(.99,.965,.91),vec3(.24,.20,.18),smoothstep(.04,.55,t));
     gl_FragColor=vec4(mix(tone+grain*.053,vec3(1.,.98,.91),1.-opacity),opacity+glint*(1.-opacity));
    }`
  }))
  cover.position.z=.025
  film.add(stock,picture,cover)
  const flash=document.createElement('div')
  flash.setAttribute('aria-hidden','true')
  flash.style.cssText='position:fixed;inset:0;z-index:9999;pointer-events:none;background:white'
  if(!eject)document.body.append(flash)
  // Let the compositor fade the flash even on a slow first WebGL draw.
  if(!eject)flash.animate?.([{opacity:1},{opacity:0}],{delay:60,duration:288,easing:'ease-in-out',fill:'both'})
  const home=mode==='printer'?null:image.parent.position.clone()
  const bounds=image.parent.children[0].geometry?.boundingBox
  const distance=home&&bounds?(right?54:42)-(left?bounds.min.x:bounds.min.y):90
  shot={image,film,stock,material,cover,empty,flash:eject?null:flash,left,right,sourceRight,mode,home,distance,eject,wide,rest:eject&&home?image.parent.quaternion.clone():null}
  wake()
 }
 function tick(now){
  if(!shot)return
  const {image,film,cover,flash,left,right}=shot
  if(shot.start==null)shot.start=now
  const elapsed=now-shot.start
  const ms=shot.eject?2120-1850*sweep(elapsed,-1,970):elapsed
  if(shot.eject&&shot.rest){
   const mount=image.parent
   mount.quaternion.copy(shot.rest)
   mount.rotateY(-.46*sweep(elapsed,0,340)-2.68*sweep(elapsed,420,975))
  }
  if(!shot.eject&&ms>=2120){finish();return}
  if(flash){
   if(!flash.animate)flash.style.opacity=1-ease(ms,60,348)
   if(ms>=348){flash.remove();shot.flash=null}
  }
  cover.material.uniforms.time.value=ms*.001
  cover.visible=ms<1200
  // Lift the frame off its seat to admit the print. Reserve screen space
  // for the trailing border, especially above the counter on small phones.
  const {home,distance,mode}=shot
  if(home){
   const mount=image.parent
   mount.position.copy(home)
   const lift=sweep(ms,680,1300)*(1-sweep(ms,1660,2120))
   mount.position.z+=lift*(mode==='gallery'?.11:.49)
   image.updateWorldMatrix(true,false)
   edge.set(left?-distance-(right?35:51):0,left?0:-distance-51,0).applyMatrix4(image.matrixWorld)
   const depth=cam.position.z-edge.z
   edge.project(cam)
   const offset=left?Math.max(0,-.92-edge.x):Math.max(0,(mode==='gallery'?-.435:-.87)-edge.y)
   const axis=left?0:5
   const move=lift*(.08+offset*depth/cam.projectionMatrix.elements[axis])
   shift.set(left?move:0,left?0:move,0)
   mount.parent.getWorldQuaternion(rot)
   mount.position.add(shift.applyQuaternion(rot.invert()))
  }
  image.updateWorldMatrix(true,false)
  image.matrixWorld.decompose(end,turn,size)
  const scale=size.x
  const float=ease(ms,0,1100),arc=sweep(ms,734,1595)
  const feed=sweep(ms,1460,2050)
  const ring=Math.max(0,ms-1860)/260
  const gap=distance*(1-feed)+Math.sin(ring*Math.PI*2)*Math.sin(Math.PI*ring)**2*.84
  // Move completely clear of the bezel before descending to the slot.
  approach.set(left?-gap:0,left?0:-gap,0).applyMatrix4(image.matrixWorld)
  const depth=2.45+.15*float
  const lens=cam.projectionMatrix.elements
  const wide=2*depth/lens[0],high=2*depth/lens[5]
  // Develop the print upright, then turn the entire sheet to match the slot.
  const turns=shot.wide?(left?(shot.sourceRight===right?0:2):(shot.sourceRight?1:-1)):(left?(right?-1:1):0)
  const roll=turns*Math.PI/2*(1-sweep(ms,480,1080))
  const c=Math.abs(Math.cos(roll)),d=Math.abs(Math.sin(roll))
  const hero=Math.min(.73*wide/(left?86*c+54*d:54*c+86*d),.515*high/(left?54*c+86*d:86*c+54*d))
  const x=(left?-.04:.035)*(1-float),y=.27-.155*float
  pos.set((lens[8]+x)*wide/2,(lens[9]+y)*high/2,-depth).applyMatrix4(cam.matrixWorld)
  // Interpolate the projected position and size as well as depth. A world
  // space lerp alone sends the paper past the edge on narrow viewports.
  const side=sweep(ms,750,1480),drop=sweep(ms,910,1595)
  const far=cam.position.z-approach.z
  const range=mix(depth,far,drop)
  const bank=Math.sin(arc*Math.PI)
  const sign=left?-1:1
  pos.sub(cam.position).multiplyScalar(1/depth)
  approach.sub(cam.position).multiplyScalar(1/far)
  pos.lerp(approach,side)
  pos.x+=left?0:.085*bank/lens[0]
  pos.y+=(left?.12:.095)*bank/lens[5]
  pos.multiplyScalar(range).add(cam.position)
  rot.setFromEuler(tilt.set(-.30+.36*float+.30*bank,sign*(.28-.34*float+.42*bank),roll+sign*(.21-.25*float+.25*bank)))
  rot.slerp(turn,arc)
  const k=mix(hero*(.92+.08*float)/depth,scale/far,sweep(ms,710,1430))*range
  // Express the camera pose in the live photograph's local space. The last
  // pose is identity, including while the jukebox orbits or resizes.
  film.position.copy(image.worldToLocal(pos))
  film.quaternion.copy(turn.invert()).multiply(rot)
  film.scale.setScalar(k/scale)
  if(!shot.eject||elapsed<980)wake()
 }
 return {start,tick,finish,get active(){return !!shot}}
}
