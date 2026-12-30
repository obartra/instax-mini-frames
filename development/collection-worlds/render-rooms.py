"""Capture matched room cameras. Run from repo root with CHROMIUM set.
BASE points to a baseline dist tree. BENCH controls laps including warm-up."""
from pathlib import Path
import base64, json, mimetypes, os, sys, urllib.parse
from playwright.sync_api import sync_playwright
root=Path(os.getenv('BASE','dist')).resolve()
out=Path(sys.argv[1]);out.mkdir(exist_ok=True,parents=True)
laps=int(os.getenv("BENCH","0"))
def serve(route,root=root):
 p=(root/urllib.parse.urlsplit(route.request.url).path.lstrip('/')).resolve()
 if not p.is_relative_to(root) or not p.is_file():return route.abort()
 body=p.read_bytes()
 if p.name=='atelier.js':
  body=body.replace(b'function Ee(ue){',b'''
   window.sampleRoom=(angle,n)=>{hung=0;if(phase.value!==n)illuminate(n);Ee(angle)}
   window.rgb=[o.domElement];window.gpu=o;window.loadSky=prepareSky
   function Ee(ue){''')
 if p.name.startswith('counter-'):
  body=body.replace(b'r.shadowMap.enabled=!0',b'window.gpu=r,r.shadowMap.enabled=!0')
 if p.name.startswith('view-'):
  body+=b'''
  window.lockSize=()=>{window.slowShelf=()=>false;slowShelf=scaled=false;setResolution(1)}
  window.roomReady=()=>readyShown&&foreground?.ready()
  window.sampleRoom=(angle,n)=>{yaw=angle;blend=dark=n;destination=undefined;draw()}
  window.loadSky=()=>{window.rgb=[canvas,foreground.canvas];return stops}
  '''
 route.fulfill(body=body,content_type=mimetypes.guess_type(str(p))[0] or 'application/octet-stream')
with sync_playwright() as pw:
 device=os.getenv("IPHONE")
 b=pw.webkit.launch() if device else pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
 width=int(os.getenv('WIDTH','1280'))
 for world in os.getenv('ONLY','rococo space').split():
  roc=world=='rococo'
  paired=laps and os.getenv('PAIR')
  pages=[]
  for base in ([Path(paired).resolve(),root] if paired else [root]):
   p=b.new_page(**pw.devices[device],reduced_motion='reduce') if device else b.new_page(viewport=dict(width=402,height=671) if laps else dict(width=width,height=round(width*.65)),is_mobile=True,has_touch=True,reduced_motion='reduce')
   p.on('pageerror',lambda e:print('ERROR',str(e)[:280],flush=True))
   p.on('console',lambda e:print(e.text[:450],flush=True) if e.type=='error' else None)
   p.route('**/*',lambda route,request,base=base:serve(route,base))
   p.goto('https://fixture.test/'+('rococo' if roc else 'index')+'.html?'+('night' if os.getenv("DARK") else 'day'),wait_until='domcontentloaded')
   p.wait_for_function('!!window.sampleRoom && (!window.roomReady||roomReady())',timeout=60000)
   print(world,p.evaluate('loadSky()'),flush=True)
   if laps and not roc:p.evaluate('lockSize()')
   p.wait_for_timeout(1200)
   pages.append(p)
  angles=([0,47,90,116,130,180,236,270,306,330] if roc else [0,32,84,134,180,228,275,315]) if not laps else list(range(0,360,30))
  if not laps and os.getenv("ANGLES"):angles=list(map(int,os.environ["ANGLES"].split()))
  for n in ([1] if os.getenv("DARK") else (0,1)):
   name=world+('-night' if n else '-day')
   if not laps:p.evaluate('n=>window.kumikoImage?.(!!n)?.decode()',n)
   for p in pages:
    p.evaluate('n=>sampleRoom(180,n)',n);p.wait_for_timeout(650)
   def run(p,count):
    rows=p.evaluate('''([angles,n,laps])=>{
     const contexts=rgb.map(c=>c.getContext('webgl2')||c.getContext('webgl'))
     const pix=new Uint8Array(4),rows=[]
     const sheet=document.createElement('canvas'),ctx=sheet.getContext('2d')
     sheet.width=innerWidth;sheet.height=innerHeight
     for(let i=0;i<angles.length*(laps||1);i++){
      const a=angles[i%angles.length],t=performance.now()
      sampleRoom(a,n)
      for(const g of contexts)g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,pix)
      const stats=[a,performance.now()-t,gpu.info.render.calls,gpu.info.render.triangles,gpu.info.memory.textures,...rgb.flatMap(c=>[c.width,c.height])]
      if(!laps){for(const c of rgb)ctx.drawImage(c,0,0,sheet.width,sheet.height)
       const slot=document.getElementById('kumiko-orb')
       if(slot&&!slot.hidden){
        const box=slot.getBoundingClientRect()
        ctx.globalAlpha=Number(getComputedStyle(slot).opacity)
        ctx.drawImage(kumikoImage(!!n),box.x,box.y,box.width,box.height)
        ctx.globalAlpha=1
       }
       stats.push(sheet.toDataURL('image/jpeg',.97).split(',')[1])}
      rows.push(stats)
     }
     return rows
    }''',[angles,n,count])
    return rows
   if paired:
    # Each page gets a full warm-up. Alternate AB, BA for the timed laps.
    samples=[[],[]]
    for i in range(laps):
     for u in ([1,0] if i and i%2==0 else [0,1]):
      samples[u].extend(run(pages[u],1))
    assert all(a[5:]==b[5:] for a,b in zip(*samples)), "A/B canvas dimensions differ"
    for label,rows in zip(['before','after'],samples):
     directory=out/label
     directory.mkdir(exist_ok=True)
     (directory/(name+'.json')).write_text(json.dumps(rows))
     print(label,name,rows[-1],flush=True)
    continue
   rows=run(p,laps)
   if not laps:
    for row in rows:(out/(name+'-'+str(row[0])+'.jpg')).write_bytes(base64.b64decode(row.pop()))
   (out/(name+'.json')).write_text(json.dumps(rows))
   print(name,rows[-1],flush=True)
  for page in pages:page.close()
 b.close()
