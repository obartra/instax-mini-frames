import * as T from 'three'

// The ball rides between the faceplate and the near orbit. Keep a two-pixel
// aiming point even when the ball is fully eclipsed by a photograph.
export function probe(scene,surface,wake){
 const group=new T.Group()
 const ball=new T.Mesh(new T.SphereGeometry(1,32,20),new T.MeshStandardMaterial({color:0x23394c,metalness:.84,roughness:.18}))
 const rim=new T.Mesh(new T.TorusGeometry(1.42,.106,8,56),new T.MeshStandardMaterial({color:0xffcf8c,roughness:.19,metalness:.66,emissive:0x914a18}))
 rim.rotation.set(1.08,-.28,-.26)
 group.add(ball,rim);scene.add(group);group.visible=false
 const shade=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
  transparent:true,depthWrite:false,uniforms:{opacity:{value:0}},
  vertexShader:'varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec2 q;uniform float opacity;void main(){gl_FragColor=vec4(.043,.009,.004,opacity*(1.-smoothstep(.25,1.,length(q))));}'
 }))
 shade.rotation.x=-Math.PI/2;shade.visible=false;scene.add(shade)
 const style=document.createElement('style')
 style.textContent='.stack.eclipse,.stack.eclipse *{cursor:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'8\' height=\'8\'%3E%3Ccircle cx=\'4\' cy=\'4\' r=\'2\' stroke=\'%23261710\' fill=\'%23fff9d4\'/%3E%3C/svg%3E") 4 4,crosshair!important}'
 document.head.append(style)
 let point
 function leave(){point=null;surface.classList.remove('eclipse');wake()}
 function move(e){
  if(e.pointerType==='touch'&&!e.buttons)return
  point=[e.clientX,e.clientY];wake()
 }
 surface.addEventListener('pointermove',move)
 surface.addEventListener('pointerdown',move)
 surface.addEventListener('pointerup',e=>{if(e.pointerType==='touch')leave()})
 surface.addEventListener('pointerleave',leave)
 surface.addEventListener('pointercancel',leave)
 return (cam,enabled)=>{
  group.visible=!!point&&enabled
  surface.classList.toggle('eclipse',group.visible)
  shade.visible=false
  if(!group.visible)return
  const z=.725,d=cam.position.z-z
  const p=group.position.set(point[0]/innerWidth*2-1,1-point[1]/innerHeight*2,0).unproject(cam)
  p.sub(cam.position).multiplyScalar(d/-p.z).add(cam.position)
  const r=Math.min(.126,11*2*d*Math.tan(cam.fov*Math.PI/360)/innerHeight)
  group.scale.setScalar(r)
  group.rotation.z=-.24+p.x*.21
  // Project the moving sphere from the left lamp onto the horizontal tabletop.
  if(p.y<.1&&p.y>-1.73){
   const k=1.912/(.18-p.y),x=-3.05+(p.x+3.05)*k,zs=-.36+(p.z+.36)*k
   if(Math.hypot(x,zs+.85)<5.9&&Math.abs(x)>1.42){
    shade.visible=true;shade.position.set(x,-1.732,zs)
    shade.scale.setScalar(k*(r+.065));shade.material.uniforms.opacity.value=.52/k
   }
  }
 }
}
