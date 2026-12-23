import * as T from 'three'
import {mountCollection} from './collection.js'

// Use the live geometry and its real photo. The thumbnail has its own scan
// uniforms so an offscreen frame can be shown even during a socket change.
export function framePanels(gpu,data) {
 const {frames,model,load,current}=data
 const stage=new T.Scene(),cam=new T.OrthographicCamera(-.86,.86,.78,-.78,.01,10)
 cam.position.z=4
 const key=new T.DirectionalLight(0xfff3dc,2.4)
 key.position.set(-2,3,4)
 stage.add(key,new T.HemisphereLight(0xfff7ed,0x91786a,1.65))
 const rt=new T.WebGLRenderTarget(352,320,{samples:2})
 rt.texture.colorSpace=T.SRGBColorSpace
 const bytes=new Uint8Array(352*320*4)
 function exhibit(i){
  const obj=model.exhibit(i)
  obj.rotation.set(-.09,.13,0)
  for(const mesh of obj.children){
   const source=mesh.material,mat=mesh.material=source.clone()
   mat.onBeforeCompile=shader=>{
    source.onBeforeCompile(shader)
    shader.uniforms.transportCut={value:new T.Vector3(1,0,1)}
    shader.uniforms.portalPlane={value:-100000}
   }
   mat.customProgramCacheKey=()=>mesh===obj.children[0]?'preview-solid':'preview-photo'
  }
  return obj
 }
 function preview(canvas,i){
  const obj=exhibit(i)
  stage.add(obj)
  const before=gpu.getRenderTarget()
  try{
   gpu.setRenderTarget(rt)
   gpu.render(stage,cam)
   gpu.setRenderTarget(before)
   gpu.readRenderTargetPixels(rt,0,0,352,320,bytes)
   canvas.width=352;canvas.height=320
   canvas.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(bytes.buffer),352,320),0,0)
  }finally{
   gpu.setRenderTarget(before)
   stage.remove(obj)
   obj.children.forEach(m=>m.material.dispose())
  }
 }
 let arrange
 function open(mode){
  if(arrange)return
  if(document.querySelector('dialog[open]'))return
  const id=current(),f=frames[id]
  const add=(parent,tag,text='',name='')=>{
   const el=document.createElement(tag)
   el.textContent=text;el.className=name;parent.append(el);return el
  }
  if(mode==='gallery'){
   if(data.busy())return
   const field=add(document.body,'section','','collection-grid')
   field.setAttribute('aria-label','Frame gallery')
   return grid(field,add,id)
  }
  const box=document.createElement('dialog')
  box.id='studio';box.className='lightfield '+mode
  box.setAttribute('aria-labelledby','studio-title')
  const header=add(box,'div','','kit-head')
  add(header,'h2','Filament colors').id='studio-title'
  const close=add(header,'button','×');close.setAttribute('aria-label','Close')
  let rollback=()=>{},exiting=false
  function leave(action){
   if(exiting)return
   exiting=true
   if(!action)rollback()
   const done=()=>{box.close();box.remove();action?.()}
   if(matchMedia('(prefers-reduced-motion: reduce)').matches)return done()
   box.classList.add('closing')
   setTimeout(done,195)
  }
  close.onclick=()=>leave()
  box.oncancel=e=>{e.preventDefault();leave()}
  {
   const original=f.palette.slice(),draft=original.slice()
   const body=add(box,'div','','editor')
   const image=add(body,'canvas'),controls=add(body,'div')
   const layers=add(controls,'div','','layers')
   let layer=0
   function swatch(el,value){
    el.style.setProperty('--filament',value)
    el.style.color=new T.Color(value).getHSL({}).l>.36?'#132425':'#fff'
   }
   const labels=draft.map((value,n)=>{
    const key=add(layers,'button',String(n+1))
    key.setAttribute('aria-label','Color '+(n+1))
    key.onclick=()=>{layer=n;refresh()}
    return key
   })
   const info=add(controls,'p')
   const paints=add(controls,'div','','paints')
   const palette=[...new Set([...data.defaults.flat(),...original,'#17191a','#fefaf1','#ff8959','#946eb3','#72d5b3','#155c56','#6694c1','#902c38'])]
   const keys=palette.map(value=>{
    const key=add(paints,'button')
    swatch(key,value);key.setAttribute('aria-label','Use '+value)
    key.onclick=()=>paint(value)
    return key
   })
   const custom=add(controls,'label','Custom filament','custom')
   const input=add(custom,'input');input.type='color'
   input.oninput=()=>paint(input.value)
   function refresh(){
    labels.forEach((el,n)=>{swatch(el,draft[n]);el.setAttribute('aria-pressed',String(n===layer))})
    info.textContent=layer?'After layer '+f.after[layer-1]:'First layer'
    keys.forEach((el,n)=>el.setAttribute('aria-pressed',String(draft[layer]===palette[n])))
    input.value=draft[layer]
    model.recolor(id,draft)
    preview(image,id)
   }
   function paint(value){draft[layer]=value;refresh()}
   rollback=()=>model.recolor(id,original)
   const actions=add(box,'div','','options')
   add(actions,'button','Original colors').onclick=()=>{draft.splice(0,draft.length,...data.defaults[id]);refresh()}
   add(actions,'button','Apply colors').onclick=()=>leave(()=>data.saveColors(id,draft))
   refresh()
  }
  document.body.append(box);box.showModal()

 }
 // The panorama owns the camera. No grid timer, scroll capture or exit animation.
 open.gallery=(amount,bearing,shift=0,signal=0)=>{
  if(!arrange&&amount>0)arrange=open('gallery')
  if(!arrange)return
  const lens=arrange(amount,bearing,shift,signal)
  if(!amount)arrange=null
  return lens
 }
 function grid(field,add,id){
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  const group=new T.Group(),rim=marker()
  group.name='gallery'
  data.scene.add(group)
  let last=performance.now(),ready=false,selected=id
  const smooth=T.MathUtils.smoothstep
  const endpoints=data.takeOrbit()
  let editor
  const portal=data.portal
  const slots=frames.map((f,i)=>{
   const button=add(field,'button')
   button.setAttribute('aria-pressed',String(id===i))
   button.setAttribute('aria-label',f.title)
   button.disabled=true
   const slot={button,phase:i*2.4,zoom:0}
   button.onclick=()=>{if(ready){editor?.apply();selected=i;data.toJukebox()}}
   function place(){
    if(!group.parent)return
    const obj=slot.obj=model.models.get(i)
    slot.scale=obj.scale.x
    editor?.sync(i)
    model.scan(i,1)
    group.attach(obj)
    button.disabled=!ready
    if(editor)data.refresh()
   }
   if(model.models.has(i))place()
   else load(i).then(place).catch(()=>{button.textContent='Unavailable'})
   return slot
  })
  if(field.ownerDocument){
   editor=mountCollection(field,data,slots)
   for(const event of ['click','change','pointerover','pointerout','focusin','focusout'])editor.panel.addEventListener(event,data.refresh)
   for(const event of ['pointerover','pointerout','focusin','focusout'])field.addEventListener(event,data.refresh)
  }
  const plane=new T.Quaternion(),targetPos=new T.Vector3(),targetRot=new T.Quaternion()
  const angle=new T.Euler(),center=new T.Vector3()
  const loop=new T.Vector3(),origin=new T.Vector3(),view=new T.Quaternion()
  // Assign cells around the perimeter in orbit order, keeping the original
  // selected design at the center. Picking a different frame never moves a cell.
  const cabinet=data.bases[0].matrixWorld.clone()
  const local=cabinet.clone().invert(),end=new T.Vector3()
  const mouth=portal.getWorldPosition(new T.Vector3())
  mouth.y+=.16
  const anchor=new T.Vector3(),bottom=new T.Vector3()
  // One moving hoop. Station numbers run clockwise from the projector.
  // Round the ends of the feed without changing the spacing in the middle.
  function roll(x){
   if(x<=0)return 0
   if(x>=1)return 1
   if(x>.86)return 1-roll(1-x)
   return (x<.14?x*x/.28:x-.07)/.86
  }
  const layouts=new Map()
  function order(cols,rows){
   if(!layouts.has(cols)){
    const cells=slots.map((_,i)=>{
     const row=Math.floor(i/cols),n=Math.min(cols,slots.length-row*cols)
     const x=(i%cols-(n-1)/2)/cols,y=((rows-1)/2-row)/rows
     return {i,d:x*x+y*y,a:(Math.atan2(y,-x)+2.5*Math.PI)%(2*Math.PI)}
    })
    const middle=cells.sort((a,b)=>a.d-b.d).shift()
    layouts.set(cols,[middle,...cells.sort((a,b)=>a.a-b.a)].map(cell=>cell.i))
   }
   return layouts.get(cols)
  }
  return (progress,bearing,shift,power)=>{
   const now=performance.now(),dt=Math.min(65,Math.max(0,now-last))
   last=now
   const mix=smooth(progress,0,1)
   const w=editor?innerWidth:field.clientWidth,h=editor?innerHeight:field.clientHeight
   const mobile=w<=720&&h>w
   const compact=h<=500
   let cols=w/h>1.13?5:3
   let top=Math.min(34,h*.05),left=w*.03,fieldBottom=h
   let width=w*.94,height=h-top-Math.min(94,h*.18)
   // On the aisle side only the camera eases back. The meshes have already
   // passed the right edge and must never fly back through the view.
   group.visible=shift<w
   if(editor){
    const {panel}=editor
    panel.style.setProperty('--signal',power)
    panel.inert=power<.85
    panel.style.translate=shift+"px 0"
    field.inert=progress<.99||!group.visible
    panel.dataset.beam=mobile||compact?'0':String(power)
    top=Math.max(...[...document.querySelectorAll('header nav')].map(el=>el.getBoundingClientRect().bottom))+9
    const bottom=mobile?panel.offsetTop-7:document.querySelector('#exports').getBoundingClientRect().top-8
    left=5
    const right=mobile?5:w-panel.offsetLeft+12
    height=Math.max(72,bottom-top)
    fieldBottom=top+height
    width=w-left-right
    field.style.cssText='left:'+left+'px;top:'+top+'px;height:'+height+'px;right:'+right+'px;translate:'+shift+'px 0'
    field.style.opacity=String(smooth(progress,.86,1))
    // Maximize the smallest cell dimension, with a centered final row.
    const fit=n=>Math.min(width/n,height/Math.ceil(slots.length/n))
    cols=[3,5,4].reduce((a,b)=>fit(b)>fit(a)?b:a)
   }
   const rows=Math.ceil(slots.length/cols)
   const cell=Math.min(width/cols,height/rows)
   const dx=Math.min(width/cols,cell*1.14),dy=Math.min(height/rows,cell*1.08)
   const padY=(height-rows*dy)*.5
   const size=Math.min(dx,dy),time=reduced.matches?0:now*.001
   const zoom=w>h?Math.min(.52,.96*h/w):.74
   let tilt=Math.atan(zoom-.405)
   if(editor){
    // Solve the camera around the fixed tabletop emitter. No moving the counter hardware.
    const panel=editor.panel
    const sx=mobile?.47:1-2*(parseFloat(getComputedStyle(panel).right)+panel.offsetWidth/2)/w
    const sy=mobile?.74:Math.min(.73,2*(fieldBottom-30)/h-1)
    const radius=-portal.position.z,rise=-portal.position.y-.04
    const x=sx*zoom*w/h,y=sy*zoom
    const depth=Math.hypot(radius,rise)/Math.hypot(1,x,y)
    const offset=Math.asin(x*depth/radius)
    tilt=Math.atan(y)-Math.atan2(rise,radius*Math.cos(offset))
   }
   const depth=Math.min(2.62,1.56/zoom),unit=2*zoom*depth/h
   plane.setFromEuler(angle.set(tilt,-bearing*Math.PI/180,0,'YXZ'))
   center.set(0,0,-depth).applyQuaternion(plane)
   const layout=order(cols,rows)
   const unfold=smooth(progress,0,.39),spread=smooth(progress,.69,1)
   const lens=T.MathUtils.lerp(Math.max(.59,.67*h/w,.72*(1-smooth(w/h,1.32,1.52))),zoom,mix)
   view.setFromEuler(angle.set(T.MathUtils.lerp((mobile?-6:-2)*Math.PI/180,tilt,mix),-bearing*Math.PI/180,0,'YXZ'))
   const loopDepth=Math.min(2.62,1.72/lens),pixel=2*lens*loopDepth/h
   const step=2*Math.PI/(slots.length-1)
   const rx=Math.min(.39*w,.40*h),ry=Math.min(.325*h,.435*w)
   const cx=mobile?0:-Math.min(.065*w,.1*h),cy=mobile?.035*h:0
   const firstReturn=7
   const advance=(slots.length-firstReturn-.25)*roll((progress-.19)/.425)
   const release=smooth(progress,.555,.63)
   bottom.set(cx*pixel,(cy-ry)*pixel,-loopDepth).applyQuaternion(view)
   anchor.copy(mouth).sub(bottom)
   const right=bottom.set(1,0,0).applyQuaternion(view)
   ready=progress>=.99&&group.visible
   for(const [i,slot] of slots.entries()){
    const {obj,phase:p,button}=slot
    if(!obj)continue
    if(button.disabled===ready)button.disabled=!ready
    const hover=button.matches(':enabled:hover,:focus-visible')?1:0
    slot.zoom=reduced.matches?hover:slot.zoom+(hover-slot.zoom)*(1-Math.exp(-dt/95))
    const t=time*(.52+.06*(i%4))+p
    const cellIndex=layout[(i-id+slots.length)%slots.length]
    const row=Math.floor(cellIndex/cols),count=Math.min(cols,slots.length-row*cols)
    const x=left+(width-count*dx)*.5+(cellIndex%cols+.5)*dx+.018*size*Math.cos(t)
    const y=top+padY+(row+.5)*dy+.026*size*Math.sin(t)
    const scale=.485+.04*slot.zoom,side=size*scale*1.65
    button.style.cssText='width:'+side+'px;height:'+side+'px;transform:translate('+(x-side/2-(editor?left:0))+'px,'+(y-side/2-(editor?top:0))+'px)'
    const rank=(i-selected+slots.length)%slots.length
    const point=endpoints[rank]
    const lean=1-slot.zoom
    targetPos.set((x+shift-w/2)*unit,(h/2-y)*unit,0).applyQuaternion(plane).add(center)
    targetRot.setFromEuler(angle.set(.105*Math.sin(t)*lean,.17*Math.cos(t*.79+p)*lean,.035*Math.cos(t)*lean,'XYZ')).premultiply(plane)
    const feed=rank>=firstReturn
    const travel=advance-(rank-firstReturn)
    const emerge=feed?smooth(travel,0,.74):1
    const phi=feed?1.5*Math.PI-step*Math.max(0,travel-.25):
     -Math.PI/2+(rank-.5)*step
    // Shape the lower tangent back to the actual emitter, with depth
    // falling away as each print turns the corner toward the viewer.
    const join=feed?1-smooth(travel,0,2.8):0
    const bend=join*(1-release)
    const middleSize=Math.min(rx,ry)*(rank?.245:.43)*pixel
    loop.set((cx-(rank?rx*Math.cos(phi):0))*pixel,(cy+(rank?ry*Math.sin(phi):0))*pixel,-loopDepth).applyQuaternion(view)
    const pos=obj.position
    if(feed){
     pos.copy(loop).addScaledVector(anchor,bend)
     pos.y+=.32*bend*emerge
    }else if(rank===0){
     origin.copy(point.position).applyMatrix4(local)
     end.copy(loop).applyMatrix4(local)
     pos.copy(origin).lerp(end,smooth(progress,.07,.55))
     pos.z=T.MathUtils.lerp(origin.z,end.z,smooth(progress,0,.47))
     pos.applyMatrix4(cabinet)
    }else{
     // The crown passes over the cabinet before descending on its near side.
     pos.copy(point.position).lerp(loop,unfold)
     pos.addScaledVector(right,-(rank===1?.56:.32)*Math.sin(Math.PI*smooth(progress,0,.45)))
     if(rank>=4)pos.y+=Math.sin(Math.PI*unfold)*.48*(rank-3)
    }
    const inner=row>0&&row<rows-1&&cellIndex%cols>0&&cellIndex%cols<cols-1&&rank!==0
    const settle=inner?smooth(progress,.68,.87):spread
    pos.lerp(targetPos,settle)
    obj.quaternion.copy(point.rotation).slerp(view,feed?1:unfold).slerp(targetRot,spread)
    const radius=feed?T.MathUtils.lerp(middleSize,.34,bend)*emerge:
     T.MathUtils.lerp(point.scale,middleSize,rank?unfold:smooth(progress,0,.55))*(1-.14*Math.sin(Math.PI*smooth(progress,0,.54)))
    obj.scale.setScalar(slot.scale*T.MathUtils.lerp(radius,size*scale*unit,settle)*(1-.21*Math.sin(Math.PI*spread)))
    obj.visible=emerge>0
    if(!rank)rim.show(obj,w,h,reduced.matches?.57:smooth(progress,0,.1)*(1-.45*smooth(progress,.76,1)))
   }
   if(progress===0){
    if(editor){
     data.collectionBeam.power(0,0,0,null,null,w,h)
     editor.close()
    }
    rim.dispose()
    for(const {obj,scale} of slots)if(obj){
     obj.removeFromParent()
     obj.position.set(0,0,0);obj.quaternion.identity();obj.scale.setScalar(scale);obj.visible=true
    }
    group.removeFromParent()
    arrange=null
    data.returnOrbit(selected)
    field.remove()
   }
   return {mix,zoom,tilt}
  }
 }
 return open
}

// Draw an expanded back shell in screen space so the line stays fine at
// both the jukebox and thumbnail distances. The front and photo mask it.
function marker(){
 const uniforms={pixel:{value:new T.Vector2()},level:{value:0}}
 const mat=new T.ShaderMaterial({
  side:T.BackSide,transparent:true,depthWrite:false,uniforms,
  vertexShader:`
   uniform vec2 pixel;
   void main(){
    vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);
    vec2 n=(normalMatrix*normal).xy;
    p.xy+=p.w*pixel*n/max(.12,length(n));
    gl_Position=p;
   }`,
  fragmentShader:`
   uniform float level;
   void main(){gl_FragColor=vec4(1.,.72,.22,level);}`
 })
 let rim
 return {
  show(obj,w,h,intensity){
   const face=obj.children[0]
   if(!rim){rim=new T.Mesh(face.geometry,mat);rim.renderOrder=9}
   if(rim.parent!==face){rim.geometry=face.geometry;face.add(rim)}
   uniforms.pixel.value.set(2/w,2/h).multiplyScalar(1.3+intensity*.7)
   uniforms.level.value=intensity
  },
  dispose(){rim?.removeFromParent();mat.dispose()}
 }
}
