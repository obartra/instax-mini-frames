"""Exercise real picker clicks. Check the first entry draw and the settled room."""
import os
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright
routes=[
 ('study.html?day','#worlds',1360,830),
 ('rococo.html?night&skipFlight','#word',390,780),
 ('island.html?flight&day','#worldTitle',970,650)
]
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
 for destination,path,title,w,h in [
  *((name,*route) for name in ('Brutalist','Greco-Roman') for route in routes),
  ('Brutalist','greco-roman.html?room&night','#tideTitle',390,780),
  ('Greco-Roman','brutalist.html?room&day','#castTitle',720,560)]:
  selector='#tide-orb' if destination=='Greco-Roman' else '#cast-orb'
  p=browser.new_page(viewport=dict(width=w,height=h),reduced_motion='reduce')
  errors=[]
  p.on('pageerror',lambda error:errors.append(str(error)))
  p.set_default_timeout(90000)
  p.route('https://fixture.test/**',lambda r:r.fulfill(path=Path('dist')/urlparse(r.request.url).path.lstrip('/')))
  p.goto('https://fixture.test/'+path,wait_until='domcontentloaded')
  if title=='#worlds':p.wait_for_function('window.dinerState?.().ready&&!dinerState().entering')
  elif title=='#word':p.wait_for_selector('body.inside')
  else:p.wait_for_selector('canvas[data-view=gallery]')
  p.locator(title).evaluate('e=>e.click()')
  p.wait_for_selector(selector)
  p.hover(selector)
  child=p.frame_locator(f'iframe[title="{destination}"]')
  canvas=child.locator('#cast')
  canvas.wait_for()
  p.wait_for_function("typeof document.querySelector('iframe[title=DEST]')?.contentWindow.enterCast==='function'".replace("DEST",destination))
  canvas.evaluate("""c=>{
   const rect=()=>{const r=c.getBoundingClientRect();return [r.x,r.y,r.width,r.height]}
   window.previewSize=rect()
   const enter=window.enterCast
   window.enterCast=()=>{enter();window.firstSize=rect()}
  }""")
  p.click(selector)
  child.locator('#targets button').first.wait_for()
  preview,first=canvas.evaluate('()=>[window.previewSize,window.firstSize]')
  assert preview[2]==preview[3]<min(w,h),preview
  assert first==[0,0,w,h],(path,first)
  for width,height in [(w,h),(h,w)]:
   p.set_viewport_size(dict(width=width,height=height))
   p.wait_for_function("([w,h])=>{const r=document.querySelector('iframe[title=DEST]').contentDocument.querySelector('#cast').getBoundingClientRect();return !r.x&&!r.y&&r.width===w&&r.height===h}".replace("DEST",destination),arg=[width,height])
   assert canvas.bounding_box()==dict(x=0,y=0,width=width,height=height)
  assert not errors,errors
  print(path,preview,first,flush=True)
  p.close()
 browser.close()
