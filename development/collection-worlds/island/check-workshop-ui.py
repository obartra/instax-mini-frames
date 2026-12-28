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
  data=data.replace(b'const draw=()=>{',b'''window.approach=[];window.printerReady=()=>!!kit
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
 b.close()
