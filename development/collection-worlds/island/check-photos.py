"""Exercise the real editors on a phone viewport with local collection assets."""
import os,sys,mimetypes
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright

def route(r):
 f=Path('dist')/urlparse(r.request.url).path.lstrip('/')
 if not f.is_file():return r.abort()
 data=f.read_bytes()
 if f.name=='island.js':
  data+=b'''\nwindow.openFrame=async()=>{
   await prepare()
   age=6;flight=goal=1;automatic=uncovered=true;lakeArrival=false
   dirty=true;index=0;inspect=true;refresh();request()
  }'''
 if f.name.startswith('view-'):
  data+=b'\nwindow.openFrame=()=>{yaw=stops[0];draw();foreground.changePhoto()}'
 return r.fulfill(body=data,content_type=mimetypes.guess_type(str(f))[0] or 'application/octet-stream')

with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
 for name in sys.argv[1:] or ['island','rococo','study']:
  print(name,flush=True)
  p=b.new_page(viewport=dict(width=402,height=662),has_touch=True,reduced_motion='reduce')
  errors=[]
  p.on('pageerror',lambda e:(errors.append(str(e)),print(str(e)[:165],flush=True)))
  p.on('console',lambda msg:print(msg.text[:160],flush=True) if msg.type=='error' else None)
  p.route('**/*',route)
  p.goto('https://test.local/'+name+'.html?day',wait_until='domcontentloaded')
  if name=='island':
   p.wait_for_function('!!window.openFrame')
   p.evaluate('openFrame()')
   def edit():p.tap('#changePhoto')
  elif name=='rococo':
   p.wait_for_selector('body.inside')
   p.eval_on_selector('#easel','e=>e.click()')
   def edit():p.tap('#photo')
  else:
   p.wait_for_function('window.dinerState?.().ready')
   def edit():p.evaluate('openFrame()')
  for i in range(3):
   edit()
   p.wait_for_selector('#instant[open]')
   restore=p.locator('.restore-film')
   assert restore.is_visible()==bool(i)
   if i==2:restore.tap()
   else:
    p.locator('#instant input[type=file]').first.set_input_files('dist/japan/'+['shiba','torii'][i]+'.webp')
    p.tap('.rotate-film')
    p.locator('#instant canvas').press('ArrowRight')
    if i==1 and os.getenv('MOTION'):p.emulate_media(reduced_motion='no-preference')
    p.tap('.accept-film')
   p.wait_for_selector('#instant',state='detached')
   print('pass',i,flush=True)
   p.emulate_media(reduced_motion='reduce')
  edit()
  p.wait_for_selector('#instant[open]')
  assert not restore.is_visible()
  p.keyboard.press('Escape')
  p.wait_for_selector('#instant',state='detached')
  assert not errors,errors
  p.close()
 b.close()
