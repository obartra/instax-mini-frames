from playwright.sync_api import sync_playwright
from pathlib import Path
import base64,sys,mimetypes,urllib.parse
out=Path(sys.argv[1]);out.mkdir(exist_ok=True)
def serve(r):
 f=Path('dist')/urllib.parse.urlparse(r.request.url).path.strip('/')
 if not f.is_file():return r.abort()
 data=f.read_bytes()
 if f.name=='island.js':
  data=data.replace(b'function request(){',b'function request(){return;')+b"""
 window.pose=async(t,n,y=.14,z=1)=>{
 await Promise.all([prepare(),finishes]);await new Promise(r=>setTimeout(r,180))
 yaw=y;zoom=z;dark=night=n;label();flight=Math.max(0,t);goal=automatic=t>=0?1:0;age=t<0||t===1?6:buildAge(flight*openingTime);last=0;dirty=true;previous=-1;uncovered=true;refresh();draw(100);return canvas.toDataURL('image/jpeg',.95)}
 """
 r.fulfill(body=data,content_type=mimetypes.guess_type(str(f))[0] or 'application/octet-stream')
if __name__=='__main__':
 with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path=__import__('os').environ.get('CHROMIUM'),args=['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
  p=b.new_page(viewport={'width':402,'height':671},is_mobile=True,has_touch=True)
  p.on('pageerror',lambda e:print(e,flush=True));p.on('console',lambda m:print(m.text[:300],flush=True) if m.type=='error' else None)
  p.route('**/*',serve);p.goto('https://fixture.test/island.html?day');p.wait_for_function('!!window.pose')
  for name,pose in dict(sunset=[-1,.29],twilight=[-1,.54],rising=[-1,.78],island=[-1,0],bank=[.49,0],gallery=[1,0],day=[0,0],dusk=[0,.48],night=[0,1],moon=[-1,1],near=[-1,0,.35,.41],shore=[.39,0],wall=[1,1]).items():
   print(name,flush=True);s=p.evaluate('args=>window.pose(...args)',pose)
   (out/(name+'.jpg')).write_bytes(base64.b64decode(s.split(',')[1]))
  b.close()
