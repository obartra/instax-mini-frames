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
 let toggleBack
 function open(mode){
  if(toggleBack)return toggleBack()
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
   const toggle=document.querySelector('#gallery')
   function icon(active){
    const label=active?'Switch to orbit':'Switch to grid'
    toggle.setAttribute('aria-label',label)
    toggle.setAttribute('aria-expanded',String(active))
    toggle.title=label
   }
   icon(true)
   let exiting=false
   let after
   field.exitTo=callback=>{after=callback;leave()}
   const leave=()=>{
    if(exiting)return
    exiting=true
    depart(()=>{
     field.remove()
     toggleBack=null
     icon(false)
     toggle.focus({preventScroll:true})
     if(after)queueMicrotask(after)
    })
   }
   toggleBack=leave
   const depart=grid(field,add,id,leave)
   return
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
 // The four visible parents (disc and three orbit positions) are the
 // endpoints in both directions. Each frame keeps its own mesh and index.
 function grid(field,add,id,leave){
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  const group=new T.Group(),rim=marker()
  group.name='gallery'
  data.scene.add(group)
  let exit=null,progress=0,last=performance.now(),ready=false,selected=id
  const smooth=T.MathUtils.smoothstep
  const endpoints=data.takeOrbit()
  let editor,dirty=true,layoutKey=''
  const portal=data.portal,home=portal.parent.rotation.y,radius=portal.position.z
  const slots=frames.map((f,i)=>{
   const button=add(field,'button')
   button.setAttribute('aria-pressed',String(id===i))
   button.setAttribute('aria-label',f.title)
   button.disabled=true
   const slot={button,phase:i*2.4,zoom:0}
   button.onclick=()=>{if(ready){selected=i;leave()}}
   function place(){
    if(!group.parent)return
    const obj=slot.obj=model.models.get(i)
    slot.scale=obj.scale.x
    editor?.sync(i)
    dirty=true
    model.scan(i,1)
    if((i-id+frames.length)%frames.length<endpoints.length)group.attach(obj)
    else{group.add(obj);obj.visible=false}
    button.disabled=!ready
   }
   if(model.models.has(i))place()
   else load(i).then(place).catch(()=>{button.textContent='Unavailable'})
   return slot
  })
  if(field.ownerDocument){
   editor=mountCollection(field,data,slots)
   const mark=()=>{dirty=true}
   for(const event of ['click','change','pointerover','pointerout','focusin','focusout'])editor.panel.addEventListener(event,mark)
   for(const event of ['pointerover','pointerout','focusin','focusout','scroll'])field.addEventListener(event,mark)
  }
  const plane=new T.Quaternion(),targetPos=new T.Vector3(),targetRot=new T.Quaternion()
  const angle=new T.Euler(),center=new T.Vector3()
  function animate(now){
   if(ready&&!exit&&!dirty&&now-last<32){requestAnimationFrame(animate);return}
   if(editor&&ready&&!exit){
    const key=[innerWidth,innerHeight,field.scrollTop,editor.panel.offsetHeight,reduced.matches].join('/')
    if(!dirty&&layoutKey===key&&reduced.matches){requestAnimationFrame(animate);return}
    layoutKey=key
    dirty=false
   }
   const dt=Math.min(65,Math.max(0,now-last))
   last=now
   progress=reduced.matches?(exit?0:1):T.MathUtils.clamp(progress+(exit?-1:1)*dt/duration,0,1)
   const mix=smooth(progress,0,1)
   const w=editor?innerWidth:field.clientWidth,h=editor?innerHeight:field.clientHeight
   if(!w||!h){requestAnimationFrame(animate);return}
   const mobile=w<=720&&h>w
   const compact=h<=500
   const cols=editor?(mobile?3:w/h>2.02?5:3):w/h>1.13?5:3
   const rows=Math.ceil(slots.length/cols)
   let top=Math.min(34,h*.05),dx=w*.94/cols,dy=(h-top-Math.min(94,h*.18))/rows
   let left=w*.03,scroll=0,fieldBottom=h
   if(editor){
    const {panel,spacer}=editor
    const power=smooth(progress,.63,.99)
    panel.style.setProperty('--signal',power)
    panel.inert=!ready&&progress<1||!!exit
    panel.dataset.beam=mobile||compact?'0':String(power)
    top=Math.max(...[...document.querySelectorAll('header nav')].map(el=>el.getBoundingClientRect().bottom))+9
    const bottom=mobile?panel.offsetTop-7:document.querySelector('#exports').getBoundingClientRect().top-8
    left=mobile?5:panel.offsetLeft+panel.offsetWidth+12
    const height=Math.max(72,bottom-top)
    fieldBottom=top+height
    field.style.cssText='left:'+left+'px;top:'+top+'px;height:'+height+'px;right:5px'
    dx=field.clientWidth/cols
    dy=Math.max(height/rows,Math.min(dx*.88,mobile?118:compact?90:210))
    spacer.style.height=Math.ceil(dy*rows)+'px'
    scroll=field.scrollTop
    // Slide the existing orbital emitter under the pane after lift-off.
    const slide=smooth(progress,.16,.91)
    const pitch=Math.atan((w>h?Math.min(.46,.86*h/w):.62)-.405)
    const zoom=Math.tan(pitch)+.405
    // The camera looks upward. Intersect its downward screen ray with the counter.
    const sy=Math.min(.72,2*(bottom-28)/h-1)
    const depth=(-portal.position.y-.022)/Math.max(.18,sy*zoom*Math.cos(pitch)-Math.sin(pitch))
    const lateral=(1-2*(panel.offsetLeft+panel.offsetWidth/2)/w)*depth*zoom*w/h
    const forward=depth*(Math.cos(pitch)+sy*zoom*Math.sin(pitch))
    const target=94*Math.PI/180+Math.atan2(lateral,forward)
    portal.parent.rotation.y=T.MathUtils.lerp(home,target,slide)
    portal.position.z=T.MathUtils.lerp(radius,-Math.hypot(forward,lateral),slide)
    portal.scale.setScalar(1-slide*(mobile||compact?.999:.51))
    field.style.opacity=String(power)
    if(mix===1)document.body.style.setProperty('--clip-grid','linear-gradient(transparent '+(top-8)+'px,black '+(top+10)+'px,black '+(bottom-10)+'px,transparent '+(bottom+6)+'px)')
    else document.body.style.removeProperty('--clip-grid')
   }
   const size=Math.min(dx,dy),time=reduced.matches?0:now*.001
   const zoom=w>h?Math.min(.46,.86*h/w):.62
   const tilt=Math.atan(zoom-.405),depth=4.2,unit=2*zoom*depth/h
   plane.setFromEuler(angle.set(tilt,Math.PI*94/180,0,'YXZ'))
   center.set(0,0,-depth).applyQuaternion(plane)
   ready=progress===1&&!exit
   for(const [i,slot] of slots.entries()){
    const {obj,phase:p,button}=slot
    if(!obj)continue
    if(button.disabled===ready)button.disabled=!ready
    const hover=button.matches(':enabled:hover,:focus-visible')?1:0
    slot.zoom=reduced.matches?hover:slot.zoom+(hover-slot.zoom)*(1-Math.exp(-dt/95))
    const t=time*(.52+.06*(i%4))+p
    const x=left+(i%cols+.5)*dx+.018*size*Math.cos(t)
    const y=top-scroll+(Math.floor(i/cols)+.5)*dy+.026*size*Math.sin(t)
    const scale=.485+.04*slot.zoom,side=size*scale*1.65
    button.style.cssText='width:'+side+'px;height:'+side+'px;transform:translate('+(x-side/2-(editor?left:0))+'px,'+(y-side/2+(editor?scroll-top:0))+'px)'
    const rank=(i-selected+slots.length)%slots.length
    const point=endpoints[rank]
    const lean=1-slot.zoom
    targetPos.set((x-w/2)*unit,(h/2-y)*unit,0).applyQuaternion(plane).add(center)
    targetRot.setFromEuler(angle.set(.105*Math.sin(t)*lean,.17*Math.cos(t*.79+p)*lean,.035*Math.cos(t)*lean,'XYZ')).premultiply(plane)
    if(point){
     // Travel around the viewer. A straight chord would cut through the
     // near plane. The selected piece lifts clear before turning.
     const u=rank===0?smooth(progress,.075,1):smooth(progress,.025*rank,.94+.019*rank)
     const start=point.position
     const a=Math.atan2(start.x,-start.z),b=Math.atan2(targetPos.x,-targetPos.z)
     const heading=a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*u
     const lift=rank===0?1.08*Math.sin(Math.PI*smooth(progress,0,1)):(.24-.18*rank)*Math.sin(Math.PI*u)
     const radius=T.MathUtils.lerp(Math.hypot(start.x,start.z),Math.hypot(targetPos.x,targetPos.z),u)-lift
     obj.position.set(radius*Math.sin(heading),T.MathUtils.lerp(start.y,targetPos.y,u)+lift*.16,-radius*Math.cos(heading))
     obj.quaternion.copy(point.rotation).slerp(targetRot,u)
     obj.scale.setScalar(slot.scale*T.MathUtils.lerp(point.scale,size*scale*unit,u))
     obj.visible=true
    }else{
     // Offscreen members of the orbit stream in from the left, already
     // ordered by column. Never spawn a second copy of a visible frame.
     const u=smooth(progress,.1+.018*(cols-1-i%cols),.91+.016*(i%cols))
     obj.position.copy(targetPos).addScaledVector(center,.24*(1-u))
     obj.position.applyAxisAngle(up,(1-u)*(.84+.12*(1-i%cols/cols)))
     obj.quaternion.copy(targetRot).premultiply(turn.setFromAxisAngle(up,(1-u)*.84))
     obj.scale.setScalar(slot.scale*size*scale*unit)
     obj.visible=u>0
    }
    if(editor&&progress===1&&(y+side<top||y-side>fieldBottom))obj.visible=false
    if(!rank)rim.show(obj,w,h,reduced.matches?.57:smooth(progress,0,.1)*(1-.45*smooth(progress,.76,1)))
   }
   if(exit&&progress===0){
    if(editor){
     data.collectionBeam.power(0,0,0,null,null,w,h)
     editor.close()
     document.body.style.removeProperty('--clip-grid')
    }
    rim.dispose()
    for(const {obj,scale} of slots)if(obj){
     obj.removeFromParent()
     obj.position.set(0,0,0);obj.quaternion.identity();obj.scale.setScalar(scale);obj.visible=true
    }
    group.removeFromParent()
    data.returnOrbit(selected)
    exit.done()
   }
   data.setGallery(mix,zoom,tilt)
   if(group.parent)requestAnimationFrame(animate)
  }
  const up=new T.Vector3(0,1,0),turn=new T.Quaternion()
  let duration=data.duration()
  requestAnimationFrame(animate)
  return done=>{
   ready=false
   if(progress===1)duration=data.duration(true)
   exit={done}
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
