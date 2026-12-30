"""Bake the threshold mesh and the actual first lake pose. Run from site root."""
import os,base64
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

source=Path('dist/island.js').read_text().split('label();size()\nrequestAnimationFrame(')[0]
source=source.replace('alpha:false','alpha:true').replace('function request(){','function request(){return;')
source=source.replace(' travel(dt)\n',' travel(dt);camera.fov=360*Math.atan(1.476)/pi;camera.updateProjectionMatrix()\n')
source+="""
label();size()
await Promise.all([prepare(),finishes])
renderer.setPixelRatio(1);renderer.setSize(2304,1536,false)
camera.aspect=1.5;dirty=true;clock=0;last=0;draw(0)
const lake=canvas.toDataURL('image/webp',.94)
const front=new Scene(),entryGate=makeTorii()
front.add(entryGate.gate,sky,sun)
entryGate.gate.position.set(0,0,0)
entryGate.gate.rotation.y=0
entryGate.vermilion.emissive.set(0xd92e09).multiplyScalar(.17+.44*night)
{
const rim=new Sun(night?0x9bc9ff:0xffe6bd,night?2.2:3.1)
rim.position.set(-9,6,4)
front.add(rim)
const brass=new Standard({color:0xbe914b,roughness:.43,metalness:.22})
const trim=new Standard({color:0x321e1d,roughness:.55})
const add=(g,m,x,y,z)=>{const o=new Mesh(g,m);o.position.set(x,y,z);entryGate.gate.add(o);return o}
for(const s of [-1,1]){
 for(const y of [1.19,1.39,5.74,6.57,7.72]){
  const radius=y<2?.572:.574-.017*y
  add(new Cone(radius,radius,.056,32),brass,s*(3.52-.058*y),y,0).rotation.z=.058*s
 }
 for(const y of [1.47,7.65]){
  const r=y<2?.555:.46
  add(new Cone(r,r,.104,32),trim,s*(3.52-.058*y),y,0).rotation.z=.058*s
 }
 for(const y of [6.01,6.29])for(const x of [3.92,4.7])
  add(new Sphere(.068,12,8),brass,s*x,y,.304)
}
add(new Box(10.25,.071,.64),trim,0,6.46,0)
add(new Box(10.24,.04,.64),brass,0,6.4,0)
for(let i=0;i<8;i++){
 const a=i*Math.PI/4
 const leaf=add(new Sphere(.102,14,8),brass,.173*Math.sin(a),7.32+.173*Math.cos(a),.574)
 leaf.scale.set(.64,1.32,.29);leaf.rotation.z=-a
}
}
renderer.setClearColor(0,0)
renderer.setSize(1536,1536,false)
camera.aspect=1;camera.fov=360*Math.atan(11.8/28)/pi
camera.position.set(0,.145,28);camera.lookAt(0,.145,0);camera.updateProjectionMatrix()
renderer.render(front,camera)
window.layers=[lake,canvas.toDataURL('image/webp',.97)]
"""
def serve(route):
 path=Path('dist')/urlsplit(route.request.url).path.lstrip('/')
 if path.name=='island.js':return route.fulfill(body=source,content_type='text/javascript')
 if path.is_file():return route.fulfill(path=path.resolve())
 route.abort()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ['CHROMIUM'],args=['--enable-unsafe-swiftshader','--use-angle=swiftshader'])
 for theme in ['day','night']:
  p=b.new_page(viewport=dict(width=1024,height=512))
  p.route('**/*',serve)
  p.on('pageerror',lambda e:print('ERROR',e,flush=True))
  p.goto('https://fixture.test/island.html?flight&'+theme)
  p.wait_for_function('!!window.layers',timeout=60000)
  for name,uri in zip(['skim','threshold'],p.evaluate('window.layers')):
   Path(f'dist/{name}-{theme}.webp').write_bytes(base64.b64decode(uri.split(',')[1]))
  p.close()
 b.close()

# The beam and its distorted reflection bound the opening on all four sides.
# Keep the same draw routine in the shelf thumbnail and the moving viewport.
orb=Path('dist/island-orb.js').read_text()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ['CHROMIUM'],args=['--enable-unsafe-swiftshader'])
 for theme in ['day','night']:
  p=b.new_page()
  p.route('**/*',serve)
  p.goto('https://fixture.test/threshold-'+theme+'.webp')
  p.add_script_tag(content=orb[orb.index(' function waterline('):orb.index(' const views=')])
  p.add_script_tag(path='island/threshold-depth.js')
  pair=p.evaluate("""async theme=>{
   const load=async url=>{const i=new Image();i.src=url;await i.decode();return i}
   const raw=await load('/threshold-'+theme+'.webp'),lake=await load('/skim-'+theme+'.webp')
   const gate=document.createElement('canvas'),ctx=gate.getContext('2d')
   gate.width=gate.height=1536
   const mist=poolDepth(ctx,theme==="night")
   ctx.drawImage(raw,0,0,1536,806,0,0,1536,806)
   // The near pool ends in a low ellipse. Its open centre and the
   // gap between the posts are one uninterrupted view of the real lake.
   ctx.save()
   ctx.beginPath();ctx.ellipse(768,978,570,210,0,0,2*Math.PI);ctx.clip()
   ctx.drawImage(lake,0,795,2304,741,198,768,1140,420)
   poolSurface(ctx,theme==="night")
   for(let y=0;y<416;y++){
    const off=(1.2+7*y/416)*(Math.sin(y*.23)+.45*Math.sin(y*.71)+.3*Math.cos(y*.83))
    ctx.globalAlpha=.72-.0012*y
    const src=767-Math.floor(y*1.71)
    ctx.drawImage(raw,0,src,1536,1,Math.round(off),768+y,1536,1)
   }
   ctx.restore()
   ctx.clearRect(589,768,358,14)
   waterGlints(ctx,theme==="night")
   const thumb=document.createElement('canvas')
   thumb.width=thumb.height=480
   paintWaterline(thumb.getContext('2d'),gate,lake,240,231.36,513.6,.57*513.6)
   return [gate.toDataURL('image/webp',.90),thumb.toDataURL('image/webp',.90),mist]
  }""",theme)
  for name,uri in zip(['threshold','basin','mist'],pair):
   Path(f'dist/{name}-{theme}.webp').write_bytes(base64.b64decode(uri.split(',')[1]))
  p.close()
 b.close()
