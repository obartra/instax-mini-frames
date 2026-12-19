import * as T from 'three'
import {hardware} from './reels.mjs'
import {softboxes} from './scenery.mjs'
export function createLathe(){
const r=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'})
const p=hardware(),scene=new T.Scene(),camera=new T.OrthographicCamera(-.71,.71,.71,-.71,.01,9)
camera.position.z=3
scene.environment=softboxes();scene.environmentIntensity=.68
scene.add(new T.HemisphereLight(0xfff4de,0xb9abc1,.85))
for(const [x,y,z,n,c] of [[-3,5,4,1.9,0xfff5ed],[4,1,1,.85,0xf3f6ff],[2,4,-3,2.8,0xffc889]]){
 const lamp=new T.DirectionalLight(c,n);lamp.position.set(x,y,z);scene.add(lamp)
}
const roll=new T.Group();scene.add(roll)
const thread=new T.MeshStandardMaterial({vertexColors:true,roughness:.32})
p.resin.color.setHex(0x353033);p.resin.metalness=.23
for(const [g,m] of [[p.sides,p.resin],[p.slots,p.dark],[p.trim,thread],[p.drum,thread],[p.axle,p.steel]])roll.add(new T.Mesh(g,m))
const cache=new Map()
r.setSize(400,400,false)
function paint(el,angle=0,yaw=0){
 const big=el.classList.contains('giant'),s=big?400:174,hex=el.dataset.tint,ctx=el.getContext('2d')
 if(el.width!==s)el.width=el.height=s
 if(!big&&cache.has(hex)){ctx.drawImage(cache.get(hex),0,0);el.classList.add('painted');return}
 roll.rotation.set(.09,-.55+yaw,-1.53,'YXZ');roll.rotateY(angle)
 thread.color.set(hex)
 r.setViewport(0,0,s,s);r.render(scene,camera)
 ctx.clearRect(0,0,s,s);ctx.drawImage(r.domElement,0,400-s,s,s,0,0,s,s);el.classList.add('painted')
 if(!big){const snap=document.createElement('canvas');snap.width=snap.height=s;snap.getContext('2d').drawImage(el,0,0);if(cache.size>=60)cache.delete(cache.keys().next().value);cache.set(hex,snap)}
}
const observer=new IntersectionObserver(items=>{for(const {target,isIntersecting} of items)if(isIntersecting){paint(target);observer.unobserve(target)}})
return ()=>{
 observer.disconnect()
 document.querySelectorAll('#picker canvas[data-tint]').forEach(el=>{
 if(!el.classList.contains('giant')){observer.observe(el);return}
 let pos,angle=0,yaw=0,animation
 function spin(){
  cancelAnimationFrame(animation)
  const start=performance.now(),turn=matchMedia('(prefers-reduced-motion:reduce)').matches?0:1
  function draw(t){if(!el.isConnected)return;const k=turn*Math.pow(Math.max(0,1-(t-start)/680),3);paint(el,angle+k*2,yaw-.52*k);if(k>0)animation=requestAnimationFrame(draw)}
  draw(start)
 }
 el.repaint=()=>paint(el,angle,yaw)
 el.onpointerdown=e=>{cancelAnimationFrame(animation);el.setPointerCapture(e.pointerId);pos=e.clientX}
 el.onpointermove=e=>{if(pos==null)return;const dx=e.clientX-pos;angle+=dx*.035;yaw=Math.max(-.89,Math.min(1.7,yaw+dx*.012));pos=e.clientX;el.repaint()}
 el.onlostpointercapture=()=>pos=null
 spin()
 })
}
}
