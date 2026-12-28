from pathlib import Path
import base64
import os, mimetypes
from playwright.sync_api import sync_playwright

# Run from the repository root with CHROMIUM set. Capture only the
# transparent foreground on the first fully modelled station frame.
def serve(r):
 p=Path('dist')/r.request.url.split('fixture.test/')[-1].split('?')[0]
 if not p.is_file():return r.abort()
 data=p.read_bytes()
 if p.name.startswith('counter-'):
  data=data.replace(b'_(c,ke,$);return',b'''if(!window.baked&&L.flightRadius&&r&&Ne===1){
    // Orbit the actual station rig. Sweep in one direction into the live orbital tangent.
    window.baked=[]
    for(const near of [false,true]){
    const film=document.createElement('canvas'),ctx=film.getContext('2d')
    const edge=near?608:256,cols=near?4:8,start=near?32:0
    film.width=edge*cols;film.height=edge*(near?4:6)
    i.setSize(edge,edge,false)
    for(let j=start;j<48;j++){
     const lens=ke.clone(),u=j/47,t=u*u*(3-2*u)
     const eye=lens.position.clone().sub(ye)
     const up=new z(0,1,0)
     const right=eye.clone().cross(up).normalize()
     eye.applyAxisAngle(right,-.085*(1-t))
     eye.applyAxisAngle(up,-.96*(1-t))
     lens.position.copy(eye).add(ye)
     lens.lookAt(ye)
     lens.clearViewOffset();lens.aspect=1;lens.zoom=1;lens.fov=360*Math.atan(8.63/eye.length())/Math.PI;lens.updateProjectionMatrix()
     i.render(c,lens)
     const x=j%cols*edge,y=Math.floor((j-start)/cols)*edge
     ctx.fillStyle=window.location.search.includes('night')?'#080e22':'#172d47'
     ctx.beginPath();ctx.arc(x+edge/2,y+edge/2,edge*.352,0,Math.PI*2);ctx.fill()
     ctx.drawImage(i.domElement,x,y,edge,edge)
    }
    if(!near){const first=document.createElement("canvas");first.width=first.height=edge;first.getContext("2d").drawImage(film,0,0);window.baked.push(first.toDataURL("image/webp",.95))}
    window.baked.push(film.toDataURL('image/webp',near?.88:.80))
    }
   }_(c,ke,$);return''')
 if p.name=='orb-motion.js':
  data=data.replace(b'if(view?.index===index',b'if(true||view?.index===index')
 r.fulfill(body=data,content_type=mimetypes.guess_type(str(p))[0] or 'application/octet-stream')

with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
 for ix,theme in enumerate(['day','night']):
  p=b.new_page(viewport=dict(width=332,height=566),has_touch=True,is_mobile=True,reduced_motion='reduce')
  p.route('https://fixture.test/**',serve)
  p.on('pageerror',lambda e:print('ERROR',str(e)[:165]))
  p.goto('https://fixture.test/rococo.html?'+theme+'&view=worlds',wait_until='domcontentloaded')
  p.wait_for_selector('body.inside',timeout=120000)
  p.emulate_media(reduced_motion='no-preference')
  p.evaluate("document.querySelector('#space').click()")
  p.wait_for_function("document.querySelector('#space-flight')?.contentWindow.baked!==undefined",timeout=270000)
  uri=p.evaluate("document.querySelector('#space-flight').contentWindow.baked")
  for kind,data in zip(["side","turn","near"],uri):
   Path(f'dist/study/station-{kind}-{ix}.webp').write_bytes(base64.b64decode(data.split(',')[1]))
  p.close()
 b.close()
