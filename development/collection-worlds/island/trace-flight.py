"""CHROMIUM=/path/to/chromium python island/trace-flight.py OUTPUT [Mbps] [CPU slowdown]"""
from playwright.sync_api import sync_playwright
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from threading import Thread
from pathlib import Path
import time,os,sys,json,base64
out=Path(sys.argv[1]).resolve()
out.mkdir(exist_ok=False)
speed=float(sys.argv[2]) if len(sys.argv)>2 else 8
rate=float(sys.argv[3]) if len(sys.argv)>3 else 4
class Files(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
 def __init__(self,*args,**kw):super().__init__(*args,directory='dist',**kw)
srv=ThreadingHTTPServer(('127.0.0.1',0),Files)
Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
 ctx=b.new_context(viewport=dict(width=402,height=671),is_mobile=True,has_touch=True,device_scale_factor=2,color_scheme='light')
 p=ctx.new_page();p.set_default_timeout(220000)
 c=ctx.new_cdp_session(p)
 c.send('Network.enable');c.send('Network.setCacheDisabled',{'cacheDisabled':True})
 c.send('Network.emulateNetworkConditions',dict(offline=False,latency=80,downloadThroughput=speed*125000,uploadThroughput=125000))
 c.send('Emulation.setCPUThrottlingRate',{'rate':rate})
 frames=[];events=[];errors=[]
 def report(msg):
  if msg.text.startswith('KTRACE '):
   m=json.loads(msg.text[7:]);events.append(m)
   if m[1] not in ['render','movie']:print(m,flush=True)
 def save(e):
  c.send('Page.screencastFrameAck',dict(sessionId=e['sessionId']))
  (out/('%05d.jpg'%len(frames))).write_bytes(base64.b64decode(e['data']))
  frames.append(1000*e['metadata']['timestamp'])
 p.on('console',report);p.on('pageerror',lambda e:errors.append(str(e)))
 p.add_init_script("""(()=>{
 const emit=(name,...data)=>console.log('KTRACE '+JSON.stringify([performance.timeOrigin+performance.now(),name,...data]))
 if(window===top){
  addEventListener('kumiko-open',()=>{
   const player=document.querySelector('#island-portal video')
   requestAnimationFrame(()=>{
    const v=player||document.querySelector('#island-portal video')
    if(!v)return
    const step=(now,metadata)=>{emit('movie',metadata.mediaTime,metadata.presentedFrames);if(v.isConnected)v.requestVideoFrameCallback(step)}
    v.requestVideoFrameCallback(step)
   })
  })
  document.addEventListener('pointerup',e=>{if(e.target.closest('#kumiko-orb'))emit('tap')},true)
  addEventListener('kumiko-open',()=>emit('open'))
  new MutationObserver(entries=>{for(const e of entries)for(const n of e.removedNodes)if(n.tagName==='IMG'&&e.target.id==='island-portal')emit('plate-removed')}).observe(document,{childList:true,subtree:true})
 }else if(location.pathname.endsWith('/island.html')){
  emit('iframe')
  let seen=false,drawn=false
  const orig=WebGL2RenderingContext.prototype.drawElements
  WebGL2RenderingContext.prototype.drawElements=function(...args){
   if(!drawn){drawn=true;emit('first-draw');WebGL2RenderingContext.prototype.drawElements=orig}
   return orig.apply(this,args)
  }
  function sample(){
   const presented=frameElement.style.opacity==='1'
   if(!seen&&presented){seen=true;emit('reveal')}
   if(presented)emit('render')
   if(document.querySelector('canvas')?.dataset.view==='gallery'){requestAnimationFrame(()=>emit('gallery'));return}
   requestAnimationFrame(sample)
  }
  requestAnimationFrame(sample)
 }
})()""")
 c.on('Page.screencastFrame',save)
 p.goto('http://127.0.0.1:%d/index.html#stations'%srv.server_port,wait_until='commit')
 p.locator('#worlds:not([inert])').wait_for()
 print('diner',flush=True)
 c.send('Page.startScreencast',dict(format='jpeg',quality=86,maxWidth=402,maxHeight=671,everyNthFrame=1))
 try:
  p.locator('#worlds').tap()
  p.locator('#kumiko-orb').wait_for()
  print('shelf',flush=True)
  p.wait_for_timeout(550)
  p.locator('#kumiko-orb').tap(force=True)
  child=p.frame_locator('#island-portal iframe')
  child.locator('canvas[data-view=gallery]').wait_for(timeout=340000)
  p.wait_for_timeout(2200)
 finally:
  c.send('Page.stopScreencast')
  resources=[]
  for f in p.frames:
   try:resources+=f.evaluate("performance.getEntriesByType('resource').map(e=>[e.name.split('/').pop(),performance.timeOrigin+e.startTime,performance.timeOrigin+e.responseEnd,e.transferSize])")
   except Exception:pass
  (out/'trace.json').write_text(json.dumps(dict(frames=frames,events=events,errors=errors,resources=resources,speed=speed,rate=rate,version=b.version,stats=p.evaluate('window.kumikoPerformance||null'))))
  print('frames',len(frames),errors,flush=True)
  b.close()
