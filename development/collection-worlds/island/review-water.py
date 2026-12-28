"""Scrub the real shelf every 1/30 s. This tests composition, not speed.
Usage: CHROMIUM=/path/to/chromium python island/review-water.py OUTPUT [night]
"""
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
import sys,os,subprocess
from playwright.sync_api import sync_playwright

out=Path(sys.argv[1]).resolve()
out.mkdir(exist_ok=False)
theme=sys.argv[2] if len(sys.argv)>2 else 'day'
class Files(SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
    def __init__(self,*a,**kw):super().__init__(*a,directory='dist',**kw)
srv=ThreadingHTTPServer(('127.0.0.1',0),Files)
Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'),
      args=['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
    p=browser.new_page(viewport=dict(width=402,height=671),has_touch=True,is_mobile=True,device_scale_factor=2)
    p.set_default_timeout(150000)
    p.on('pageerror',lambda err:print(err,flush=True))
    # Keep the destination renderer out of this camera-only sample.
    p.route('**/island.html*',lambda r:r.fulfill(content_type='text/html',body='<body></body>'))
    p.goto('http://127.0.0.1:%d/index.html?%s#stations'%(srv.server_port,theme),wait_until='commit')
    p.locator('#worlds:not([inert])').tap()
    p.wait_for_function("window.dinerState?.().camera[0]===180 && !document.querySelector('#kumiko-orb').hidden")
    p.wait_for_timeout(850)
    p.evaluate("""()=>{
      window.moves=[]
      const animate=Element.prototype.animate
      Element.prototype.animate=function(keys,opt){
        const anim=animate.call(this,keys,opt)
        if(this.matches('main > canvas,#kumiko-orb,#kumiko-orb > div,#island-portal video')){
          anim.pause();moves.push(anim)
        }
        return anim
      }
    }""")
    p.locator('#kumiko-orb').tap(force=True)
    p.wait_for_function("moves.some(a=>a.effect.target.tagName==='VIDEO')")
    p.evaluate("""()=>{
      const v=document.querySelector('#island-portal video')
      v.pause();v.ontimeupdate=null
      if(!moves.some(a=>a.effect.target.tagName==='CANVAS'))throw Error('no camera movement')
      if(document.querySelectorAll('#kumiko-orb').length!==1)throw Error('duplicated orb')
      for(const a of moves){
        const timing=a.effect.getTiming()
        if(timing.duration===570)a.effect.updateTiming({delay:730})
        if(a.effect.target===v)a.effect.updateTiming({delay:870})
      }
    }""")
    for i in range(51):
        p.evaluate("""async t=>{
          for(const a of moves)a.currentTime=t
          const v=document.querySelector('#island-portal video')
          await new Promise(resolve=>{
            v.onseeked=resolve
            v.currentTime=.07+Math.min(t,1410)*.00055+Math.max(0,t-1410)*.001
          })
        }""",1000*i/30)
        p.screenshot(path=out/f'{i:03d}.jpg',quality=94,scale='css')
    browser.close()
srv.shutdown()
subprocess.run(['ffmpeg','-loglevel','error','-framerate','30','-i',str(out/'%03d.jpg'),'-vf','pad=ceil(iw/2)*2:ceil(ih/2)*2','-pix_fmt','yuv420p','-crf','16',str(out/'scrub.mp4')],check=True)
