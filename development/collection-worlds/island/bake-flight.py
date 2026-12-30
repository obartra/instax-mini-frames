"""Render the low-throughput portrait flight from the real island camera and assembly. Run from the repository root."""
import os,sys,subprocess,base64,tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright
from urllib.parse import urlsplit
base='https://island.invalid'
assets=Path('dist').resolve()
def asset(route):
 path=(assets/urlsplit(route.request.url).path.lstrip('/')).resolve()
 if path.is_relative_to(assets) and path.is_file():return route.fulfill(path=path)
 route.abort()
source=Path('dist/island.js').read_text()
# Use a fixed integration step only when creating the movie. No UI or synthetic timing in the performance capture.
source=source.replace('const dt=last?Math.min(.085,(now-last)*.001)*(1-.28*slow):0','const dt=automatic&&last?(1-.28*slow)/60:0')
source=source.replace('lakeArrival=false;uncovered=true','await Promise.all([prepare(),finishes]);await new Promise(resolve=>setTimeout(resolve,400));lakeArrival=false;uncovered=true')
source=source.replace(' if(insideRoom&&!outside)previous=clock',""" if(insideRoom&&!outside)previous=clock
 if(automatic){
  if(!scales||courses.length!==20||frames.length!==8)throw Error('Not ready to bake')
  window.storePose(canvas.toDataURL('image/jpeg',.957),flight)
 }
""")
with sync_playwright() as pw:
 for theme in sys.argv[1:]:
  with tempfile.TemporaryDirectory() as path:
   b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--enable-unsafe-swiftshader','--use-angle=swiftshader'])
   p=b.new_page(viewport=dict(width=384,height=640),is_mobile=True,has_touch=True)
   p.route('**/*',asset)
   p.route('**/island.js?*',lambda r:r.fulfill(body=source,content_type='text/javascript'))
   done=[];numbers=[]
   def save(jpg,t):
    if done:return
    (Path(path)/('%04d.jpg'%len(numbers))).write_bytes(base64.b64decode(jpg.split(',')[1]))
    numbers.append(t)
    if len(numbers)%50==0:print(theme,len(numbers),t,flush=True)
    if t>=1:done.append(1)
   p.expose_function('storePose',save)
   p.on('pageerror',lambda e:print(e,flush=True))
   p.goto(base+'/island.html?flight&'+theme,wait_until='commit')
   for _ in range(3000):
    if done:break
    p.wait_for_timeout(200)
   b.close()
   assert done and len(numbers)==550
   args=['ffmpeg','-loglevel','error','-y','-framerate','60','-i',path+'/%04d.jpg','-an','-pix_fmt','yuv420p','-threads','3']
   subprocess.run(args+['-c:v','libx264','-crf','19','-movflags','+faststart','-g','90',path+'/master.mp4'],check=True)
   args=['ffmpeg','-loglevel','error','-y','-i',path+'/master.mp4','-an','-threads','2']
   subprocess.run(args+['-c:v','libx264','-crf','26','-maxrate','690k','-bufsize','810k','-movflags','+faststart','dist/approach-'+theme+'.mp4'],check=True)
   subprocess.run(args+['-c:v','libvpx-vp9','-b:v','480k','-crf','33','-cpu-used','4','-row-mt','1','dist/approach-'+theme+'.webm'],check=True)

   # Preserve the same real poses and duration on bandwidth-limited phones.
   subprocess.run(['ffmpeg','-y','-loglevel','error','-i','dist/approach-'+theme+'.mp4',
    '-vf',r'select=not(mod(n\,2)),setpts=N/(30*TB)','-r','30','-threads','3',
    '-c:v','libx264','-crf','21','-maxrate','560k','-bufsize','610k','-g','45',
    '-movflags','+faststart','dist/approach-'+theme+'-30.mp4'],check=True)
