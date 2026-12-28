import * as T from 'three'

export function selector(box,housing,camera,request){
 const body=new T.Group()
 const reduce=matchMedia('(prefers-reduced-motion:reduce)')
 const wide=matchMedia('(max-height:520px) and (min-aspect-ratio: 5/4)')
 // The keys and bezel sit on an independent plate over the sloped screen.
 const keys=[],resources=new Set(),backup=new T.Group()
 let chassis,closed=false,ready=false
 function fitShell(w,h){
  const g=chassis.geometry
  if(!g.boundingBox)g.computeBoundingBox()
  const size=g.boundingBox.getSize(new T.Vector3()),center=g.boundingBox.getCenter(new T.Vector3())
  const depth=186
  chassis.scale.set((w+36)/size.x,(h+50)/size.y,depth/size.z)
  chassis.position.copy(center).multiply(chassis.scale).negate().add(new T.Vector3(0,-9,-depth/2-1))
  // Front pads measured from the simplified Meshy shell.
  body.userData.support={node:body,x:5960*chassis.scale.x,y:chassis.position.y-9130*chassis.scale.y,z:chassis.position.z+9500*chassis.scale.z}
  backup.visible=false
  body.add(chassis)
 }
 housing.then(source=>{
  if(closed)return
  ready=true
  if(!source){request();return}
  chassis=source.clone()
  fitShell(...extent());request()
 })
 const use=r=>{resources.add(r);return r}
 const mesh=(parent,geo,material,x,y,z)=>{
  const obj=new T.Mesh(use(geo),use(material))
  obj.position.set(x,-y,z);parent.add(obj);return obj
 }
 // Reflection strips from the ceiling, amber counter and blue window.
 // Work in display space, with a broad gloss on enamel and sharp bands on metal.
 function lacquer(hex,metal=0,lit=0){
  return use(new T.ShaderMaterial({
   uniforms:{paint:{value:new T.Color(hex).convertLinearToSRGB()},metal:{value:metal},lit:{value:lit}},
   vertexShader:`varying vec3 N,V; varying vec2 xy;
    void main(){vec4 p=modelViewMatrix*vec4(position,1.); V=-p.xyz;N=normalMatrix*normal;xy=position.xy;
    gl_Position=projectionMatrix*p;}`,
   fragmentShader:`varying vec3 N,V; varying vec2 xy; uniform vec3 paint;uniform float metal,lit;
   float band(float x,float r){return exp(-x*x/(r*r));}
   void main(){
    vec3 n=normalize(N),v=normalize(V),r=reflect(-v,n);
    float edge=pow(1.-max(0.,dot(n,v)),2.);
    float key=max(0.,dot(n,normalize(vec3(-.38,.76,.66))));
    vec3 warm=vec3(1.,.78,.5);
    vec3 env=vec3(.16,.095,.085)+warm*(.26+.32*r.y);
    env+=vec3(1.,.96,.87)*(1.16*band(r.y-.55,.095)+.82*band(r.y-.82,.024)+.48*band(r.y+.51,.04));
    env+=vec3(.56,.76,1.)*band(r.x+.78,.085)*.95+warm*band(r.x-.83,.06)*1.18;
    env+=warm*.44*band(r.y+.77,.19)+vec3(.4,.26,.16)*band(r.x-.12,.16);
    vec3 color=paint*(.54+.69*key+.07*band(xy.x,64.)+.04*n.y);
    color+=env*(.046+.48*edge)+.75*band(r.y-.565,.065)*band(r.x+.24,.54);
    color+=vec3(1.,.82,.64)*.34*band(r.x+.61,.045)*band(r.y-.22,.66);
    color=mix(color,env*paint,metal);
    gl_FragColor=vec4(mix(color,paint,lit),1.);
   }`
  }))
 }
 const chrome=lacquer(0xfff3e9,1),gold=lacquer(0xffac43,.95),ivory=lacquer(0xffdba4)
 const dark=lacquer(0x241311),black=lacquer(0x0e0706),red=lacquer(0xc32711)
 const amber=lacquer(0xff9415,0,.8),light=lacquer(0xffdb77,0,1),brass=lacquer(0xa55721,.55)
 const shapes=new Map()
 function slab(parent,w,h,d,r,b,mat,x,y,z){
  const id=[w,h,d,r,b].join('/')
  if(!shapes.has(id)){
   // A quarter-round shoulder swept around a rounded rectangle. Reuse each
   // cross section for all matching keys instead of welding extruded paths.
   const vertices=[],normals=[],faces=[],segments=r>18?9:5,loop=4*(segments+1)
   for(let row=0;row<=4;row++){
    const angle=Math.max(0,row-1)*Math.PI/6
    const radius=r-b+b*Math.cos(angle),z=row===0?-d-b:-b+b*Math.sin(angle)
    for(let q=0;q<4;q++)for(let j=0;j<=segments;j++){
     const a=(q+j/segments)*Math.PI/2,c=Math.cos(a),s=Math.sin(a)
     vertices.push((q===0||q===3?1:-1)*(w/2-r)+radius*c,(q<2?1:-1)*(h/2-r)+radius*s,z)
     normals.push(c*Math.cos(angle),s*Math.cos(angle),Math.sin(angle))
     const i=q*(segments+1)+j,now=row*loop+i,next=row*loop+(i+1)%loop
     if(row>0)faces.push(now-loop,next-loop,now,now,next-loop,next)
     if(row===4)faces.push(now,next,5*loop)
    }
   }
   vertices.push(0,0,0);normals.push(0,0,1)
   const geom=new T.BufferGeometry()
   geom.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
   geom.setAttribute('normal',new T.Float32BufferAttribute(normals,3))
   geom.setIndex(faces);shapes.set(id,geom)
  }
  return mesh(parent,shapes.get(id),mat,x,y,z)
 }
 function disc(parent,r,h,mat,x,y,z){
  const obj=mesh(parent,new T.CylinderGeometry(r,r,h,r<1?6:r<6?20:48),mat,x,y,z-h/2)
  obj.rotation.x=Math.PI/2;return obj
 }
 function rim(parent,r,b,mat,x,y,z){
  return mesh(parent,new T.TorusGeometry(r,b,6,36),mat,x,y,z)
 }
 function print(parent,w,h,x,y,z,draw){
  const cv=document.createElement('canvas')
  cv.width=w*4;cv.height=h*4
  const ctx=cv.getContext('2d');ctx.scale(4,4)
  const map=use(new T.CanvasTexture(cv));map.colorSpace=T.SRGBColorSpace
  const obj=mesh(parent,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}),x,y,z)
  const update=()=>{ctx.clearRect(0,0,w,h);ctx.save();draw(ctx,w,h);ctx.restore();map.needsUpdate=true}
  update();return {obj,update}
 }
 function type(c,text,x,y,max,size,color,italic=false){
  c.fillStyle=color;c.textAlign='center';c.textBaseline='middle'
  c.font=(italic?'italic ':'')+'900 '+size+'px Arial, sans-serif'
  c.lineWidth=size*.033;c.strokeStyle=color;c.lineJoin='round'
  c.strokeText(text,x,y+size*.045,max);c.fillText(text,x,y+size*.045,max)
 }
 function clear(){
  body.clear();backup.clear()
  for(const res of resources)res.dispose()
  resources.clear();shapes.clear();keys.length=0
 }
 const head=box.querySelector('h2'),close=box.querySelector('.kit-head button')
 const options=[...box.querySelectorAll('fieldset')],actions=[...box.querySelectorAll('.kit-actions button')]
 const singleAction=actions.length===1
 let last=0,yaw=0,pitch=0,tx=0,ty=0
 function extent(){return wide.matches?[604,272]:[360,singleAction?329:382]}
 function build(){
  const landscape=wide.matches
  const [w,h]=extent()
  body.add(backup)
  body.userData.support={node:body,x:w/2-60,y:-h/2-15,z:-35}
  if(chassis)fitShell(w,h)
  const top=-h/2,base=h/2,reach=w/2
  body.scale.setScalar(3.45/(h+50))
  const plate=(inset,z,r,b,mat,d=4)=>slab(body,w-inset*2,h-inset*2,d,r,b,mat,0,0,z)
  slab(backup,w,h,50,46,17,red,0,0,-19)
  slab(backup,w-8,h-8,26,45,11,ivory,0,0,-7)
  plate(13,-.7,40,4,chrome,28)
  plate(17,-.4,36,2,black)
  plate(19,0,34,2,brass)
  plate(21,1,32,1.5,amber)
  plate(23,1.7,30,1,light)
  plate(24.6,2,28.5,1,amber)
  plate(26,2.5,27,1.5,dark)
  // The download housing includes feet. The offline shell needs its own.
  for(const sign of [-1,1]){
   const leg=mesh(backup,new T.CylinderGeometry(18,16,16,24),chrome,sign*(reach-60),base+4,-35)
   mesh(leg,new T.CylinderGeometry(16,15,4,24),black,0,9,0)
  }
  const headerY=top+53
  for(let i=0;i<3;i++)slab(body,24+i*7,2.7,1,1.3,.85,gold,-126+i*-4,headerY+(i-1)*6,5)
  print(body,201,47,-2,headerY,4,(c,W,H)=>{
   c.shadowColor='#ff6900';c.shadowBlur=22
   type(c,head.textContent.toUpperCase(),W/2,H/2,181,32,'#ffe9a6',true)
  })
  const dotX=reach-60
  disc(body,20,4,black,dotX,headerY,6);rim(body,17.5,2,chrome,dotX,headerY,7)
  const cap=new T.Group();body.add(cap);cap.position.set(dotX,-headerY,0)
  slab(cap,32,32,4,16,4,red,0,0,13)
  print(cap,24,24,0,0,13.6,c=>{
   c.fillStyle='#ffefc9'
   c.fill(new Path2D('M2 10L10 2V7C19 7 22 12 22 21H17C17 14 15 12 10 12V17Z'))
  })
  keys.push({el:close,cap,x:dotX,y:headerY,w:44,h:44})
  function button(el,x,y,width,height,label,action){
   const input=el.querySelector('input')
   slab(body,width+3,height+4,2,13,2,black,x,y+1,4.8)
   slab(body,width,height,3,12,2.5,chrome,x,y,7.5)
   slab(body,width-5,height-5,2,10,1.3,black,x,y,8)
   const cap=new T.Group();body.add(cap);cap.position.set(x,-y,0)
   const plastic=lacquer(0xffb141)
   slab(cap,width-10,height-10,6,8,4.6,plastic,0,0,18)
   const key={el,cap,input,x,y,w:width,h:height,plastic,action}
   if(input){
    const dx=-width/2+16
    disc(cap,4.6,1,brass,dx,0,19)
    key.lamp=disc(cap,3.25,1,light,dx,0,19.6)
   }
   key.text=print(cap,width-12,height-12,0,0,18.3,(c,W,H)=>{
    const ink=input&&!input.checked?'#fff1d0':'#1e100a'
    if(input)type(c,label,W/2+5,H/2,W-32,label.length<5?22:18,ink)
    else{
     const icon=el.querySelector('svg path')
     c.save()
     c.translate(10,H/2-12);c.strokeStyle=ink;c.lineJoin='round';c.lineWidth=2.4
     c.stroke(new Path2D(icon.getAttribute('d')))
     c.restore()
     type(c,label,W/2,H/2,W-76,22,ink)
     c.translate(W-22,H/2);c.fillStyle=ink
     c.fill(new Path2D('M-3 -11H3V-4H8L0 4L-8 -4H-3ZM-11 6H11V10H-11Z'))
    }
   })
   keys.push(key)
  }
  options.forEach((group,i)=>{
   const cx=landscape?(i?1:-1)*132:0
   const cy=landscape?-18:top+(i?203:129)
   const width=landscape?124:139
   const text=group.querySelector('legend').textContent.toUpperCase()
   print(body,254,22,cx,cy-36,4,(c,W,H)=>{
    c.letterSpacing='2px'
    type(c,text,W/2,H/2,204,13,'#ffe9c4')
    const length=Math.max(10,(W-Math.min(204,c.measureText(text).width))/2-10)
    c.fillStyle='#f69a39';c.fillRect(0,11,length,1.4);c.fillRect(W-length,11,length,1.4)
   })
   group.querySelectorAll('label').forEach((cell,j)=>button(cell,cx+(j?1:-1)*(width/2+3),cy,width,48,cell.textContent))
  })
  slab(body,w-71,8,2,4,3.5,chrome,0,landscape?20:top+239,9)
  actions.forEach((el,i)=>button(el,landscape&&!singleAction?(i?132:-132):0,landscape?65:top+272+53*i,landscape?(singleAction?521:257):289,51,el.textContent,el.dataset.scope==='collection'?'#ffab32':'#a1e5b2'))
  // Draw the front plate before the backs of the nested shells.
  body.updateMatrixWorld()
  const center=new T.Vector3()
  body.traverse(obj=>{if(obj.isMesh&&!obj.material.transparent)obj.renderOrder=-obj.getWorldPosition(center).z})
  request()
 }
 const point=new T.Vector3()
 function position(key){
  const {el,cap,w,h}=key
  point.set(0,0,15).applyMatrix4(cap.matrixWorld).project(camera)
  el.style.left=((point.x+1)*50)+'%';el.style.top=((1-point.y)*50)+'%'
  const factor=50*body.scale.x*camera.projectionMatrix.elements[5]/(camera.position.z-cap.matrixWorld.elements[14]-15*body.scale.x)
  el.style.width=factor*w/camera.aspect+'%';el.style.height=factor*h+'%'
 }
 const mathEase=v=>Math.min(1,Math.max(0,v))
 function draw(now,u){
  const follow=reduce.matches?1:1-Math.exp(-Math.min(65,now-last)/56)
  last=now;yaw+=(tx-yaw)*follow;pitch+=(ty-pitch)*follow
  let moving=u<1||Math.abs(tx-yaw)+Math.abs(ty-pitch)>.001
  body.rotation.set(.103+pitch,yaw-.137-.32*(1-u)**3,0)

  for(const key of keys){
   const {el,input,cap,plastic,lamp,text,action}=key
   const enter=mathEase((u-.62)*4-key.y/600)
   cap.visible=enter>0
   const on=input?.checked
   if(plastic&&key.state!==!!on){
    key.state=!!on
    if(lamp)lamp.material=on?light:black
    plastic.uniforms.paint.value.set(action||(on?'#ffab36':'#4c2518')).convertLinearToSRGB()
    text.update()
   }
   const depth=enter<1?-16*(1-enter):el.matches(':active')?-4:on?-2.8:el.matches(':hover')?1.6:0
   cap.position.z+=(depth-cap.position.z)*follow
   if(Math.abs(depth-cap.position.z)>.05)moving=true
  }
  body.updateMatrixWorld()
  if(box.open)
  for(const key of keys)position(key)
  if(moving)request()
 }
 function tilt(e){
  const rect=box.getBoundingClientRect()
  tx=reduce.matches?0:((e.clientX-rect.left)/rect.width-.5)*.095
  ty=reduce.matches?0:((e.clientY-rect.top)/rect.height-.5)*.076
  request()
 }
 function reset(){tx=ty=0;request()}
 function orient(){clear();build()}
 const events={pointercancel:reset,pointermove:tilt,pointerleave:reset,pointerdown:request,pointerup:request,change:request}
 box.classList.add('physical')

 build()
 for(const [type,fn] of Object.entries(events))box.addEventListener(type,fn)
 wide.addEventListener('change',orient)
 return {body,box,draw,get ready(){return ready},lens(a){
  const [w,h]=extent()
  return Math.max((w+67)/a,h+122)*body.scale.x/6.4
 },dispose(){
  closed=true;wide.removeEventListener('change',orient)
  for(const [type,fn] of Object.entries(events))box.removeEventListener(type,fn)
  clear();body.removeFromParent();box.remove()
 }}
}
