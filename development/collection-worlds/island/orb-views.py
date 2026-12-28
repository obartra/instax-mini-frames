"""Legacy fish camera only. Use bake-waterline.py for all shelf and entry images."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os,mimetypes,base64,urllib.parse
def serve(r):
 f=Path('dist')/urllib.parse.urlparse(r.request.url).path.strip('/')
 if not f.is_file():return r.abort()
 data=f.read_bytes()
 if f.name=='island.js':
  data=data.replace(b'alpha:false',b'alpha:true')
  data=data.replace(b' travel(dt)\n',b' travel(dt);shelfCamera()\n')
  data=data.replace(b'float detail=1.',b'float angle=atan(p.x,p.y);if(miniature && length(p)>14.+.36*sin(5.*angle)+.17*sin(11.*angle))discard;float detail=1.')
  data=data.replace(b'uniform vec3 ring;',b'uniform vec3 ring;uniform bool miniature;')
  data=data.replace(b' renderer.render(scene,camera)',b' shelfPose();renderer.render(scene,camera);dome.visible=true')
  data=data.replace(b'camera.position.set(distance*Math.sin(a),3.7+pitch*distance,distance*Math.cos(a));camera.lookAt(0,3.7,0)',b'shelfCamera()')
  data=data.replace(b'function request(){',b'function request(){return;')+b"""
 renderer.setClearColor(0,0)

 const keyLamp=new Sun(0xabcfff,0)
 keyLamp.position.set(-8,11,4);scene.add(keyLamp)
 const {gate,vermilion}=makeTorii();scene.add(gate)
 for(const [x,z,r] of [[-5,1,2.1],[-6.9,2,1.38],[5.3,-1,1.3],[6,-.4,.85],[-4.5,2.4,.84]]){
  const obj=new Mesh(outcrop,fieldStone);scene.add(obj);obj.position.set(x,height(x,z),z)
  obj.scale.set(r*.81,r,r*.79);obj.rotation.set(.21,x,.34)
 }
 const shadeWater=new Shader({
  uniforms:{dusk:{value:0}},side:2,
  vertexShader:`varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec3 p;uniform float dusk;
   void main(){
    float d=-p.y;
    float caustic=sin(p.x*3.+sin(p.z*3.+d))+sin(p.z*2.+p.x+d);
    vec3 col=mix(vec3(.09,.62,.62),vec3(.014,.11,.14),smoothstep(0.,3.1,d));
    col+=vec3(.14,.28,.24)*exp(-abs(caustic)*3.-d*.41);
    col+=vec3(.6,.81,.82)*exp(-d*11.);
    gl_FragColor=vec4(col*mix(vec3(1.),vec3(.41,.55,.69),dusk),1.);
   }`
 })
 const bank=new Geometry(),verts=[]
 function shelfShore(i,k){
  const a=i*tau/192
  const r=(14+.36*Math.sin(5*a)+.17*Math.sin(11*a))*(1-.16*k**2)
  return [r*Math.sin(a),-k*(3.6+.6*Math.sin(a*7)+.33*Math.sin(a*23)),r*Math.cos(a)]
 }
 for(let i=0;i<192;i++)for(let j=0;j<6;j++){
  const a=shelfShore(i,j/6),b=shelfShore(i+1,j/6),c=shelfShore(i,(j+1)/6),d=shelfShore(i+1,(j+1)/6)
  verts.push(...a,...b,...c,...b,...c,...d)
 }
 bank.setAttribute('position',new Attribute(new Float32Array(verts),3))
 const lip=new Mesh(bank,shadeWater)
 scene.add(lip)
 water.material.uniforms.miniature={value:true}
 const extra=scene.children.filter(o=>o.geometry===outcrop).map(o=>[o,o.position.y])
 function shelfCamera(){
  const t=window.arcAngle||0
  const ramp=(a,b)=>ease((t-a)/(b-a))
  // Fixed 14-unit shore. Bank over the near side, then change from
  // the island mesh to open water while the rim is outside the frustum.
  const pass=ramp(.02,.63),land=ramp(.57,1)
  const bearing=.076+.57*Math.sin(pi*ramp(.01,.79))-.42*ramp(.28,.86)
  const distance=105.304-62.568*pass
  camera.position.set(distance*Math.sin(bearing),43+32*ramp(.06,.46),distance*Math.cos(bearing))
  camera.position.lerp(skim(0,new V()),land)
  camera.lookAt(-1.1*land,1.87-.67*land,0)
  camera.rotateX(-.021*Math.sin(pi*ramp(.2,.85)))
  const half=(15.38-7.48*ramp(.13,.51))*Math.pow(35/7.9,ramp(.585,.98))/camera.position.length()
  camera.fov=2*Math.atan(half+(.82-half)*ramp(.96,1))*180/pi
  camera.updateProjectionMatrix()
  lip.visible=t<.64
  water.material.uniforms.miniature.value=lip.visible
  for(const [o,y] of extra)o.position.y=y-4*ramp(.26,.60)
 }
 function shelfPose(){
  // Keep the azalea clusters legible at thumbnail resolution throughout the turn.
  groundFlowers(0);fallen.visible=true;fallen.material.size=.62*camera.position.length()/113
  dome.visible=!lip.visible
  for(const item of [bloom,wood,twigBatch,shadeCloud,drift])if(item)item.visible=false
  for(const {model,x,z,pool} of lamps)if(model){
   if(window.arcAngle>.36)continue
   model.visible=true;model.scale.setScalar(3.43);const u=x===-.68?-2.28:x===3.12?4.7:x*1.06
   model.position.set(u,height(u,z)+1.62,z+.55)
   if(pool){pool.position.set(u,height(u,z)+1.8,z+.55);pool.distance=5;pool.intensity=night*14}
   model.material.emissive.set(0xffaf52).multiplyScalar(1+night*6)
  }
 }
  // Bake a single transparent leap with the original Kohaku rig. The
 // miniature never needs to load the fish model or run the simulation.
 window.fishStrip=async()=>{
  await window.orbPose(0)
  await loadKoi()
  const layer=new Scene()
  const mask=new Mesh(new Plane(48,48),new Basic({colorWrite:false}))
  mask.rotation.x=-pi/2;mask.renderOrder=-2
  layer.add(mask,koi,spray,sky,sun,keyLamp)
  illuminate(.16);keyLamp.intensity=2.8
  const out=document.createElement('canvas'),ctx=out.getContext('2d')
  out.width=128*20;out.height=104
  const size=canvas.width
  koi.scale.setScalar(3.85)
  spray.material.opacity=.86
  for(let i=0;i<20;i++){
   const d=-.58+i*.072
   jump(apex+d,0)
   koi.position.set(-2.7+6.6*d,15*(span*span-d*d),11.4+2.6*d)
   koi.rotation.z=Math.atan2(-30*d,7.1)
   scales.emissive.set(0xffead5).multiplyScalar(.48)
   spray.scale.setScalar(3.2)
   const hit=d>.41?span:-span
   spray.position.copy(leap(apex+hit)).multiplyScalar(-3.2).add(new V(-2.7+6.6*hit,0,11.4+2.6*hit))
   spray.material.opacity=.85
   renderer.render(layer,camera)
   ctx.drawImage(canvas,size*.12,size*.40,size*.50,size*.40625,i*128,0,128,104)
   const elapsed=d-hit
   if(elapsed>=0&&elapsed<.5){
    const p=new V(-2.7+6.6*hit,0,11.4+2.6*hit).project(camera)
    ctx.strokeStyle='rgba(222,255,255,'+(.87-1.6*elapsed)+')'
    ctx.beginPath();ctx.ellipse(128*i+((1+p.x)*.5-.12)*128/.50,((1-p.y)*.5-.40)*128/.50,3+34*elapsed,1+12*elapsed,0,0,tau);ctx.stroke()
   }
  }
  return out.toDataURL('image/webp',.94)
 }
 window.orbPose=async n=>{
 await Promise.all([prepare(),finishes])
 shadeWater.uniforms.dusk.value=n
 vermilion.emissive.set(0xc32905).multiplyScalar(.22+.39*n)
 keyLamp.intensity=n*2.7;dark=night=n;label();flight=0;automatic=0;age=0;last=0;dirty=true;previous=-1;uncovered=false
 yaw=.139;pitch=-.003;zoom=.82;draw(100+(window.arcAngle||0)*1000)
 return canvas.toDataURL('image/webp',.96)}
 """
 r.fulfill(body=data,content_type=mimetypes.guess_type(str(f))[0] or 'application/octet-stream')
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--enable-unsafe-swiftshader','--use-angle=swiftshader'])
 p=b.new_page(viewport={'width':512,'height':512},is_mobile=True,has_touch=True)
 p.on('pageerror',lambda e:print(e,flush=True))
 p.on('console',lambda e: print(e.text[:400],flush=True) if e.type=='error' else None)
 p.route('**/*',serve);p.goto('https://fixture.test/island.html?day');p.wait_for_function('!!window.orbPose')
 leap=p.evaluate('fishStrip()')
 Path('dist/kohaku-leap.webp').write_bytes(base64.b64decode(leap.split(',')[1]))
 b.close()
