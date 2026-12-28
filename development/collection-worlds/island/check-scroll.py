"""Step through the real open, turn, and close sequences. Optional image directory."""
import base64, mimetypes, os, sys
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright
probe = b"""
window.stepScroll=async action=>{
 if(action==='start'){
  await prepare()
  age=6;flight=goal=1;automatic=uncovered=true;lakeArrival=false
  dirty=true;index=2;draw(100)
  window.wall=frames.map(x=>x.matrixWorld.clone())
 }
 if(action==='open')inspect=true
 if(action==='turn')spin(Math.PI/21,0)
 if(action==='tilt')spin(.095,.021)
 if(action==='verify'&&Math.abs(hanging.pivot.quaternion.w)<.99999)throw Error('Incomplete revolution')
 if(action==='close')inspect=false
 draw(last+1000/24)
 if(!frames.every((x,i)=>x.visible&&x.matrixWorld.equals(window.wall[i])))throw Error('original changed')
 if(closeUp){
  const copy=hanging.pivot.children[0]
  if(copy===frames[index]||copy.children[0].geometry!==frames[index].children[0].geometry)throw Error('duplicate mismatch')
 }
 return [closeUp,canvas.toDataURL('image/jpeg',.94)]
}
"""
def route(r):
 f=Path('dist')/urlparse(r.request.url).path.lstrip('/')
 if not f.is_file():return r.abort()
 data=f.read_bytes()
 if f.name=='island.js':
  data=data.replace(b'function request(){',b'function request(){return;')+probe
 r.fulfill(body=data,content_type=mimetypes.guess_type(str(f))[0] or 'application/octet-stream')
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--use-angle=swiftshader','--enable-unsafe-swiftshader'])
 p=b.new_page(viewport={'width':402,'height':671},has_touch=True,is_mobile=True)
 p.route('**/*',route)
 p.goto('https://fixture.test/island.html?day')
 p.wait_for_function('!!window.stepScroll',timeout=90000)
 for i,action in enumerate(['start']*7+['open']*12+['pause']*8+['turn']*42+['verify']+['tilt']*7+['pause']*8+['close']*10+['pause']*5):
  progress,src=p.evaluate('a=>stepScroll(a)',action)
  print(i,action,progress,flush=True)
  if len(sys.argv)>1:(Path(sys.argv[1])/('step%02d.jpg'%i)).write_bytes(base64.b64decode(src.split(',')[1]))
  if action in ('turn','tilt'):assert progress==1
 assert progress==0
 b.close()
