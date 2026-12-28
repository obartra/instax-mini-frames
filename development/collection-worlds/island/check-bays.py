"""Mobile gallery navigation and lighting. Optional output directory for visual review."""
from playwright.sync_api import sync_playwright
from pathlib import Path
from urllib.parse import urlparse
import os,sys
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
 p=b.new_page(viewport=dict(width=402,height=671),is_mobile=True,has_touch=True,reduced_motion='reduce')
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.route('https://fixture.test/**',lambda r:r.fulfill(path=Path('dist')/urlparse(r.request.url).path.lstrip('/')))
 p.set_default_timeout(60000)
 p.goto('https://fixture.test/island.html?flight&day')
 def check(view,shot=None):
  p.locator('canvas[data-view='+view+']').wait_for()
  p.evaluate('new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(true))))')
  assert not errors,errors
  if view=='gallery':assert not p.locator("footer,#galleryNav,header small").count()
  if shot and len(sys.argv)>1:p.screenshot(path=Path(sys.argv[1])/(shot+'.jpg'),quality=92)
  print(view,shot,flush=True)
 def swipe(dx):
  y=502 if p.locator('canvas').get_attribute('data-view')=='frame' else 340
  p.mouse.move(200,y);p.mouse.down();p.mouse.move(200+dx,y+1,steps=3);p.mouse.up()
 check('gallery','sun')
 p.locator('#mode').tap();check('gallery','moon')
 p.touchscreen.tap(148,279);check('frame','inspectNight')
 p.touchscreen.tap(200,311)
 p.locator('#instant[open]').wait_for()
 p.keyboard.press('Escape')
 p.locator('#instant').wait_for(state='detached')
 check('frame')
 p.touchscreen.tap(25,510);check('gallery')
 p.locator('#mode').tap();check('gallery')
 p.touchscreen.tap(148,279);check('frame','inspect')
 p.mouse.move(200,341);p.mouse.down();p.mouse.move(306,362,steps=5);p.mouse.up()
 check('frame','turned')
 assert p.locator('#hint').text_content()=='Senbon Transom'
 labels=set()
 for i in range(8):
  swipe(-138);check('frame','scroll'+str(i))
  labels.add(p.locator('#hint').text_content())
 assert len(labels)==8 and '' not in labels
 p.set_viewport_size(dict(width=671,height=402));check('frame','wide')
 p.set_viewport_size(dict(width=402,height=671));check('frame')
 swipe(-138);check('frame')
 p.touchscreen.tap(25,510);check('gallery')
 swipe(-138);check('workshop')
 swipe(138);check('gallery')
 swipe(138);check('entrance','outside')
 b.close()
