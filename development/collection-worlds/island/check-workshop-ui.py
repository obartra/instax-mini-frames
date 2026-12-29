"""Browser regression for first-turn visibility and step controls. CHROMIUM may select a local executable."""
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright
import os,sys,mimetypes
def serve(route):
 path=Path('dist')/urlparse(route.request.url).path.lstrip('/')
 if not path.is_file():return route.abort()
 data=path.read_bytes()
 if path.as_posix()=='dist/cast/world.mjs':
  data=data.replace(b'const draw=()=>{',b'''window.testFrame=()=>frames[index];window.approach=[];window.printerReady=()=>!!kit
 window.shadowState=()=>({
  stray:bench.children.some(o=>o.material===shade&&o.position.x>0),
  caster:!!mould?.root.visible,
  contacts:mould?.root.children.filter(o=>o.material===shade).length||0
 })
 const draw=()=>{
 if(ready&&time>=4.5&&canvas.dataset.view!=='workshop')
  window.approach.push([t,!!kit,!!kit?.visible,!!mould?.root.visible])
 ''')
 route.fulfill(body=data,content_type=mimetypes.guess_type(str(path))[0] or 'application/octet-stream')
def check_keyboard(browser,room,theme,motion):
 p=browser.new_page(viewport=dict(width=390,height=844),reduced_motion=motion)
 p.set_default_timeout(90000)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.route('https://fixture.test/**',serve)
 # Fail one real gallery request, then use only the keyboard to recover.
 folder='cast' if room=='brutalist' else 'greco'
 p.route('**/'+folder+'/0.webp?*',lambda route:route.abort(),times=1)
 p.goto('https://fixture.test/'+room+'.html?room&'+theme,wait_until='domcontentloaded')
 p.wait_for_function("document.activeElement?.textContent==='Retry gallery'")
 press=p.keyboard.press
 press('Enter')
 p.wait_for_selector('#targets button')
 assert p.locator('#targets button').count()==(10 if room=='brutalist' else 8)
 selected=p.locator('#targets button').nth(1)
 selected.focus()
 press('Enter')
 p.wait_for_selector('#cast[data-view=frame]:focus')
 assert selected.get_attribute('aria-label') in p.get_attribute('#cast','aria-label')
 press('Shift+ArrowRight')
 assert p.evaluate('testFrame().pivot.rotation.y')!=0
 press('Home')
 assert p.evaluate('testFrame().pivot.rotation.y')==0
 p.evaluate('''() => {
   const map=testFrame().film.material.map
   const crop=()=>[map.repeat.x,map.repeat.y,map.offset.x,map.offset.y].join()
   const source=map.source,original=crop()
   window.originalFilm=()=>map.source===source&&crop()===original
 }''')
 press('Enter')
 p.locator('#instant [type=file]').first.set_input_files('dist/cast/0.webp')
 p.wait_for_selector('#instant canvas:focus')
 press('ArrowRight')
 p.locator('.rotate-film').press('Enter')
 p.locator('.accept-film').press('Enter')
 p.wait_for_selector('#instant',state='detached')
 assert not p.evaluate('originalFilm()')
 p.wait_for_selector('#cast:focus')
 press('Enter')
 p.locator('.restore-film').press('Enter')
 p.wait_for_selector('#instant',state='detached')
 assert p.evaluate('originalFilm()')
 press('Escape')
 p.wait_for_selector('#targets button:nth-child(2):focus')
 press('Enter')
 p.wait_for_selector('#cast[data-view=frame]:focus')
 p.locator('#make').press('Enter')
 p.wait_for_selector('#chapter:not(:empty)')
 p.locator('#steps').focus()
 press('Escape')
 p.wait_for_selector('#targets button:nth-child(2):focus')
 assert not errors,errors
 print(room,theme,motion,'retry, focus, rotation, upload, restore and slider exit passed',flush=True)
 p.close()

if len(sys.argv)>1:Path(sys.argv[1]).mkdir(parents=True,exist_ok=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
 for room in ("brutalist","greco-roman"):
  for w,h,sky,warm in [(390,780,'day',True),(1240,740,'night',False),(402,662,'night',False),(844,390,'day',True)]:
   p=b.new_page(viewport=dict(width=w,height=h))
   errors=[]
   p.on('pageerror',lambda e:errors.append(str(e)))
   p.route('https://fixture.test/**',serve)
   p.set_default_timeout(90000)
   p.goto('https://fixture.test/'+room+'.html?room&'+sky,wait_until='domcontentloaded')
   p.wait_for_selector('#targets button')
   if warm:p.wait_for_function('window.printerReady()')
   p.mouse.wheel(0,220)
   p.wait_for_selector('#chapter:not(:empty)')
   frames=p.evaluate('approach')
   assert any(0<f[0]<1 for f in frames),frames
   assert all(not (f[2] or f[3]) for f in frames),frames
   if warm:assert any(f[1] for f in frames),frames
   p.click('#pause')
   assert p.inner_text('#pause')=='Play'
   p.wait_for_timeout(750)
   def check(name):
    assert not errors,errors
    shadow=p.evaluate('shadowState()')
    assert not shadow['stray'] and shadow['caster']==(name=='cast'),shadow
    if name=='cast':assert shadow['contacts']==4,shadow
    assert p.evaluate("""()=>['info','steps','before','pause','after','molds','direct'].every(id=>{
     const el=document.getElementById(id),r=el.getBoundingClientRect()
     return r.width>40&&r.height>30&&r.top>=0&&r.bottom<=innerHeight&&r.left>=0&&r.right<=innerWidth&&
      el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))
    })"""),(w,h,name,p.locator('#info').bounding_box())
    if len(sys.argv)>1:p.screenshot(path=Path(sys.argv[1])/f'{room}-{w}-{name}.jpg',quality=90)
   check('printer')
   if room=='greco-roman':p.evaluate("steps.value=355;steps.dispatchEvent(new Event('input'))")
   else:p.click('#after')
   p.wait_for_function("document.querySelector('#operation').textContent.includes('Cast in')")
   p.click('#pause')
   p.wait_for_timeout(950)
   check('cast')
   p.click('#before')
   p.click('#direct')
   p.wait_for_function("document.querySelector('#direct').getAttribute('aria-pressed')==='true'")
   p.click('#after')
   p.wait_for_function("document.querySelector('#operation').textContent==='Print the front'")
   p.evaluate("steps.value=260;steps.dispatchEvent(new Event('input'))")
   p.wait_for_function("document.querySelector('#pause').textContent==='Play'")
   p.click('#pause')
   p.wait_for_function('Number(steps.value)>260')
   assert not errors,errors
   print(w,h,sky,len(frames),'approach frames passed',flush=True)
   p.close()
  check_keyboard(b,room,'day','reduce')
  check_keyboard(b,room,'night','no-preference')
 b.close()
