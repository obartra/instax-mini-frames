"""Run from site root with Playwright and a Chromium install. R lands in Rococo, S in Space Age."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import os,tempfile,base64,time,sys,mimetypes,urllib.parse,json
root=Path("dist").resolve()
def fixture(route):
 path=urllib.parse.urlparse(route.request.url).path.strip('/') or 'index.html'
 if path in ('study','rococo'):path+='.html'
 f=(root/path).resolve()
 if path.startswith(('study.html','study/view-','study/counter-','study/station187')):print(path,round(time.time()-t,1),flush=True)
 if not f.is_file() or root not in f.parents:return route.abort()
 data=f.read_bytes()
 if path.startswith('study/view-') or path=='study/view.js':
  data=data.replace(b'if(fromRococo)yaw=180',b'if(fromRococo||top===window)yaw=180').replace(b'readyShown=true',b'''readyShown=true
 if(top===window)setTimeout(()=>{console.log("BENCH start");arriveSalon()},450)''').replace(b'function endEntry(dest){',b'function endEntry(dest){console.log("BENCH end");').replace(b'e.lastPose=t',b'console.log("BENCH air",t);e.lastPose=t')
 if path=='rococo.html':
  data=data.replace(b'if(gallery)gallery.startVisitors(hallLink)',b'''if(window===top)setTimeout(()=>{console.log("BENCH start");$('#space').click()},450)
 else console.log("BENCH end")
 if(gallery)gallery.startVisitors(hallLink)''')
 if path=='study/louvre-arrival.js':
  data=data.replace(b'function paint(){',b'function paint(){console.log("BENCH court",time);')
 route.fulfill(body=data,content_type=mimetypes.guess_type(path)[0] or 'application/octet-stream')
with sync_playwright() as pw:
 for name in sys.argv[2:]:
  assert name in ('R','S')
  out=Path(tempfile.mkdtemp(prefix='flight-'+name+'-',dir=sys.argv[1]));print(out,flush=True)
  b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
  ctx=b.new_context(viewport=dict(width=402,height=671),is_mobile=True,has_touch=True,device_scale_factor=2)
  ctx.route('**/*',fixture)
  p=ctx.new_page();done=[];start=[];frames=[];log=[]
  p.on('pageerror',lambda e:print('ERR',str(e)[:140],flush=True))
  def report(msg):
   if msg.type in ["warning","error"]:print(msg.text[:130],flush=True)
   if msg.text.startswith('BENCH'):
    if 'start' in msg.text:start.append(time.time())
    if 'end' in msg.text:done.append(time.time())
    if 'start' in msg.text or 'end' in msg.text or 'air' in msg.text and len(log)<4:print(name,msg.text,flush=True)
    log.append([time.time(),msg.text])
  p.on('console',report)
  c=ctx.new_cdp_session(p)
  c.send('Network.setCacheDisabled',{'cacheDisabled':True})
  c.send('Emulation.setCPUThrottlingRate',{'rate':4})
  def frame(e):
   c.send('Page.screencastFrameAck',dict(sessionId=e['sessionId']))
   if start:
    (out/('%05d.jpg'%len(frames))).write_bytes(base64.b64decode(e['data']))
    frames.append(e['metadata']['timestamp'])
  c.on('Page.screencastFrame',frame)
  c.send('Page.startScreencast',dict(format='jpeg',quality=84,maxWidth=402,maxHeight=671,everyNthFrame=1))
  t=time.time()
  p.goto('https://fixture.test/'+dict(R='index.html#stations',S='rococo.html?view=worlds',island='island.html')[name],wait_until='commit')
  while time.time()-t<(240) and not done:
   p.wait_for_timeout(300)
  p.wait_for_timeout(650)
  c.send('Page.stopScreencast')
  print(name,len(frames),log[-2:],time.time()-t,flush=True)
  (out/'data.json').write_text(json.dumps([frames,log,start,done]))
  b.close()
  if not (frames and start and done):raise RuntimeError('Incomplete flight. Check injected markers, rendering and timeouts.')
