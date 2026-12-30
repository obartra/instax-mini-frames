from pathlib import Path
import base64
import os, mimetypes, subprocess
from playwright.sync_api import sync_playwright

# Run from the repository root with CHROMIUM set. Capture only the
# transparent foreground on the first fully modelled station frame.
def serve(r):
 p=Path('dist')/r.request.url.split('fixture.test/')[-1].split('?')[0]
 if not p.is_file():return r.abort()
 data=p.read_bytes()
 if p.name.startswith('counter-'):
  data=data.replace(b'_(c,ke,$);return',b'''if(!window.baked&&L.flightRadius&&r&&Ne===1){
    const lens=ke.clone()
    lens.clearViewOffset();lens.aspect=1;lens.zoom=1;lens.fov=360*Math.atan(8.63/lens.position.distanceTo(ye))/Math.PI;lens.updateProjectionMatrix()
    i.setSize(832,832,false);i.render(c,lens)
    window.baked=i.domElement.toDataURL('image/webp',.87)
   }_(c,ke,$);return''')
 r.fulfill(body=data,content_type=mimetypes.guess_type(str(p))[0] or 'application/octet-stream')

with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
 for ix,theme in enumerate(['day','night']):
  p=b.new_page(viewport=dict(width=332,height=566),has_touch=True,is_mobile=True,reduced_motion='reduce')
  p.route('https://fixture.test/**',serve)
  p.on('pageerror',lambda e:print('ERROR',str(e)[:165]))
  p.goto('https://fixture.test/rococo.html?'+theme+'&view=worlds',wait_until='domcontentloaded')
  p.wait_for_selector('body.inside',timeout=80000)
  p.emulate_media(reduced_motion='no-preference')
  p.evaluate("document.querySelector('#space').click()")
  p.wait_for_function("document.querySelector('#space-flight')?.contentWindow.baked!==undefined",timeout=90000)
  uri=p.evaluate("document.querySelector('#space-flight').contentWindow.baked")
  print(theme,len(uri))
  # Close the tiny portholes over the departure room with the station sky.
  subprocess.run(['convert','webp:-','-resize','640x640','-background','none',
   '(','-size','640x640','xc:none','-fill','#172d47' if not ix else '#080e22',
   '-draw','circle 320,320 548,320',')','-compose','DstOver','-composite','-quality','83',
   'dist/study/station-card-%d.webp'%ix],input=base64.b64decode(uri.split(',')[1]),check=True)
  p.close()
 b.close()
