"""Render matched stills, timed approach samples or room turns using the production renderer.
Set REV to a baseline commit (same island models), BENCH to the number
of laps, WIDTH for stills, and ONLY to a space-separated list of poses.
"""
from pathlib import Path
import sys,os,base64,urllib.parse,mimetypes
from playwright.sync_api import sync_playwright
dest=Path(sys.argv[1]);dest.mkdir(exist_ok=True,parents=True)
assets=Path('dist').resolve()
import subprocess
revision=os.getenv('REV')
overrides={}
if revision:
 for name in ['island.js','island.html','kumiko.js','cedar-bench.js','study/workshop.mjs']:
  overrides[assets/name]=subprocess.check_output(['git','show',revision+':dist/'+name])
def serve(route):
 path=(assets/urllib.parse.urlsplit(route.request.url).path.lstrip('/')).resolve()
 if not path.is_relative_to(assets) or not path.is_file():return route.abort()
 body=overrides[path] if path in overrides else path.read_bytes()
 if path.name=="island.js":
  body=body.replace(b'function request(){',b'function request(){return;')+b"""
  window.pose=async(h,t,n,bench)=>{
   await Promise.all([prepare(),finishes])
   if(!station)buildStation()
   warmTools();await Promise.all([pendingTools,loadPrinter()])
   await frames.painted
   if(bench&&t<1&&!scales)await loadKoi()
   flight=t;goal=1;automatic=true;age=6;uncovered=true;assemblingFirstView=false
   dark=night=n;label();heading=destination=h;dragRoom=null
   if(kit.userData.design!==index)prepareKit()
   size();dirty=true;last=0;previous=-1;clock=2;draw(100);draw(100)
   const result=()=>[renderer.info.render.calls,renderer.info.render.triangles,renderer.info.memory.textures]
   if(t===1&&h===2){
    await new Promise(resolve=>setTimeout(resolve,700))
    draw(100);await new Promise(resolve=>setTimeout(resolve,700));draw(100)
   }
   if(!bench)return [canvas.toDataURL('image/jpeg',.965),result()]
   if(t<1){
    const rows=[],gl=renderer.getContext(),pixel=new Uint8Array(4)
    // Force the water and shadow passes at each fixed camera sample.
    // Read one pixel for synchronization. Compare distributions, not FPS.
    for(let i=0;i<bench*12;i++){
     const phase=i%12
     flight=.14+.061*phase;last=0;age=buildAge(flight*openingTime)
     previous=-1;clock=flight*openingTime
     const start=performance.now()
     draw(100)
     gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel)
     rows.push([phase,performance.now()-start,...result()])
    }
    return [null,rows]
   }
   // Include the real door miniatures in both runs. Yield for image decoding
   // before timing the synchronous sweep, then allow the mesh fade to settle.
   heading=destination=2
   for(let wait=0;wait<100;wait++){
    draw(100)
    if(globes[1].children.length&&globes[0].userData.maps[+!!n])break
    await new Promise(resolve=>setTimeout(resolve,80))
   }
   if(!globes[1].children.length)throw Error('Missing salon orb')
   draw(100);await new Promise(resolve=>setTimeout(resolve,390));draw(100)
   const rows=[],gl=renderer.getContext(),pixel=new Uint8Array(4)
   function frame(i){
    heading=destination=(i%16)/4;dragRoom={};draw(100+i*16)
    gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel)
   }
   for(let i=0;i<16*bench;i++){
    const start=performance.now();frame(i)
    rows.push([i%16,performance.now()-start,...result()])
   }
   return [null,rows]
  }
  """
 route.fulfill(body=body,content_type=mimetypes.guess_type(str(path))[0] or 'application/octet-stream')
import json
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
 bench=int(os.getenv("BENCH","0"))
 width=int(os.getenv("WIDTH","896"))
 p=b.new_page(viewport=dict(width=402,height=671) if bench else dict(width=width,height=round(width*.65)),is_mobile=True,has_touch=True)
 p.on('pageerror',lambda e:print(e,flush=True))
 p.on('console',lambda e:print(e.text[:600],flush=True) if e.type=='error' else None)
 p.route('**/*',serve);p.goto('https://fixture.test/island.html?day')
 p.wait_for_function('!!window.pose',timeout=60000)
 for name,h,t in ([('flight',0,.12),('loop',0,1)] if bench else [('house',0,.706),('door',2,1),('gallery',0,1),('side',2.55,1),('bank',0,.56),('wide',0,0)]):
  if os.getenv('ONLY') and name not in os.environ['ONLY'].split():continue
  for n in (0,1):
   data,stats=p.evaluate('args=>pose(...args)',[h,t,n,bench])
   tag=name+('-night' if n else '-day')
   if bench:(dest/(tag+'.json')).write_text(json.dumps(stats))
   else:(dest/(tag+'.jpg')).write_bytes(base64.b64decode(data.split(',')[1]))
   print(tag,stats[-1] if bench else stats,flush=True)
 b.close()
