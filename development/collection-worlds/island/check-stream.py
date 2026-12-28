"""Cold, immediate touch on a narrow connection, isolated from diner and gallery traffic."""
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from threading import Thread
from playwright.sync_api import sync_playwright
import os

class Files(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
 def __init__(self,*args,**kw):super().__init__(*args,directory='dist',**kw)
 def do_GET(self):
  if self.path.startswith('/island.html'):body=b'<body>Waiting for frames'
  elif self.path=='/probe':body=b'''<meta name="viewport" content="width=device-width"><body>
  <script src="/orb-motion.js"></script><script src="/island-orb.js"></script>
  <script>function launch(night){
   kumikoSlot({left:'20px',top:'90px',width:'90px',height:'90px'},night,false)
   document.querySelector('#kumiko-orb').click()
  }</script>'''
  else:return super().do_GET()
  self.send_response(200)
  self.send_header('Content-Type','text/html');self.end_headers();self.wfile.write(body)

srv=ThreadingHTTPServer(('127.0.0.1',0),Files)
Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'))
 for night in (False,True):
  p=b.new_page(viewport=dict(width=402,height=671),is_mobile=True,has_touch=True,device_scale_factor=2)
  c=p.context.new_cdp_session(p)
  c.send('Network.enable');c.send('Network.setCacheDisabled',{'cacheDisabled':True})
  c.send('Network.emulateNetworkConditions',dict(offline=False,latency=100,downloadThroughput=125000,uploadThroughput=125000))
  c.send('Emulation.setCPUThrottlingRate',{'rate':4})
  p.goto('http://127.0.0.1:%d/probe'%srv.server_port)
  p.evaluate('launch',night)
  p.wait_for_function("kumikoPerformance.events.some(([e])=>['clip-playing','live-fallback'].includes(e))",timeout=8000)
  stats=p.evaluate("""()=>{const v=document.querySelector('video')
    return [kumikoPerformance.events,v?.currentSrc,v?.buffered.length?v.buffered.end(0):0,v?.duration]}""")
  print('night' if night else 'day',stats,flush=True)
  assert stats[0][-1][0]=='clip-playing' and 0<stats[2]<stats[3]
  assert abs(stats[3]-550/60)<.002
  if '.mp4' in stats[1] and p.evaluate('navigator.connection?.downlink<=1.5'):
   assert '-30.mp4' in stats[1]
  p.close()
 b.close()
