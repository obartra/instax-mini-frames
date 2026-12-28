"""Render deterministic workshop and room poses offline from the production scenes."""
from pathlib import Path
import sys,os,base64,urllib.parse,mimetypes
from playwright.sync_api import sync_playwright
dest=Path(sys.argv[1]);dest.mkdir(exist_ok=True,parents=True)
assets=Path('dist').resolve()
def serve(route):
 path=(assets/urllib.parse.urlsplit(route.request.url).path.lstrip('/')).resolve()
 if not path.is_relative_to(assets) or not path.is_file():return route.abort()
 body=path.read_bytes()
 if path.name=="island.js":
  body=body.replace(b'function request(){',b'function request(){return;')+b"""
  window.pose=async(h,i,t,n=0)=>{
   await Promise.all([prepare(),finishes])
   if(!station)buildStation()
   warmTools();await Promise.all([pendingTools,loadPrinter()])
   if(!lessons)throw Error('missing workshop')
   flight=goal=1;automatic=true;age=6;uncovered=true;assemblingFirstView=false
   dark=night=n;label();heading=destination=h;dragRoom=null
   if(kit.userData.design!==index)prepareKit()
   if(h===1&&!working)workshop(true)
   step=i;notes();progress=t;zoomStep=+(step>0);printingFocus=+(i===1||i===2)
   size();dirty=true;last=0;draw(100);draw(116)
   return [canvas.toDataURL('image/jpeg',.92),renderer.info.render.calls,renderer.info.render.triangles]
  }
  """
 route.fulfill(body=body,content_type=mimetypes.guess_type(str(path))[0] or 'application/octet-stream')
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--enable-unsafe-swiftshader','--use-angle=swiftshader'])
 p=b.new_page(viewport=dict(width=402,height=671),is_mobile=True,has_touch=True)
 p.on('pageerror',lambda e:print(e,flush=True))
 p.route('**/*',serve);p.goto('https://fixture.test/island.html?day')
 p.wait_for_function('!!window.pose',timeout=15000)
 def pose(name,*args):
  data,calls,tris=p.evaluate('args=>window.pose(...args)',args)
  (dest/(name+'.jpg')).write_bytes(base64.b64decode(data.split(',')[1]))
  print(name,calls,tris,flush=True)
 pose('gallery',0,0,1)
 for i,t in [(0,1),(1,.67),(2,.41),(3,.49),(4,.63),(4,1),(5,.35),(5,.65),(6,.37),(6,1)]:
  pose('step%d-%s'%(i,t),1,i,t)
 pose('door',2,0,1)
 pose('west',3,0,1)
 pose('day',2,0,1)
 pose('night',2,0,1,1)
 p.set_viewport_size(dict(width=812,height=375))
 pose('wide',2,0,1);pose('wideglue',1,4,.51)
 b.close()
