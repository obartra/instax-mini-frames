from playwright.sync_api import sync_playwright
from pathlib import Path
import urllib.parse,mimetypes,os

def serve(r):
 f=Path('dist')/urllib.parse.urlparse(r.request.url).path.lstrip('/')
 if not f.is_file():return r.abort()
 r.fulfill(body=f.read_bytes(),content_type=mimetypes.guess_type(str(f))[0] or 'application/octet-stream')
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage','--no-sandbox'])
 for w,h in [(390,780),(1100,700)]:
  errors=[]
  p=b.new_page(viewport={'width':w,'height':h},device_scale_factor=1,reduced_motion='no-preference')
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.on("console",lambda m: errors.append(m.text[:420]) if m.type=="error" else None)
  p.route('**/*',serve);p.set_default_timeout(45000)
  p.route('**/cast/world.mjs*',lambda r:r.fulfill(content_type='application/javascript',body=Path('dist/cast/world.mjs').read_text()+"""
  window.readSky=()=>[twilight,baths.ocean.uniforms.night.value,strip.color.r]

  """))
  p.goto('https://fixture.test/greco-roman.html?room&day')
  p.wait_for_selector('#targets button')
  # Drive the real switch with deterministic frame timestamps, including cancellation.
  p.evaluate("window.ticks=new Map();window.i=0;window.requestAnimationFrame=fn=>{ticks.set(++i,fn);return i};window.cancelAnimationFrame=id=>ticks.delete(id);true")
  p.evaluate("window.when=performance.now();document.getElementById('mode').click()")
  def advance(ms):
   return p.evaluate("""ms=>{const todo=[...ticks.values()];ticks.clear();todo.forEach(fn=>fn(when+ms));return readSky()}""",ms)
  frames=[advance(ms) for ms in [0,555,1080,1700]]
  assert frames[-1][2]>frames[0][2]
  assert all(abs(x-y)<1e-6 for x,y,z in frames)
  assert 0<frames[1][0]<frames[2][0]<frames[3][0]<1
  prev=p.evaluate("when=performance.now();document.getElementById('mode').click();readSky()")
  assert prev==frames[-1]
  assert advance(2500)[0]==0
  p.evaluate("when=performance.now();document.getElementById('mode').click()")
  assert advance(2700)[0]==1
  print('reversal and both endpoints passed',flush=True)
  assert not errors,errors
  p.close()
