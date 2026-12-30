from render import serve,root,out
from playwright.sync_api import sync_playwright
import base64,sys,subprocess,imageio_ffmpeg,math,datetime
theme=sys.argv[3]
with sync_playwright() as pw,pw.chromium.launch(args=['--enable-unsafe-swiftshader']) as browser:
 origin=serve(root)
 page=browser.new_page(viewport={'width':960,'height':540},device_scale_factor=1,reduced_motion='no-preference')
 page.set_default_timeout(100000)
 page.on('pageerror',lambda e: print('ERROR',e))
 page.on('console',lambda m:print('WEBGL',m.text[:350]) if m.type=='error' else None)
 page.clock.install(time=datetime.datetime(2026,1,1,tzinfo=datetime.timezone.utc))
 page.goto(origin+'/greco-roman.html?room&'+theme,wait_until='domcontentloaded')
 page.wait_for_selector('#targets button')
 page.wait_for_function('document.querySelector("#cast").dataset.view==="gallery"')
 page.wait_for_timeout(4000)
 page.clock.pause_at(datetime.datetime.fromtimestamp((page.evaluate("Date.now()")+300)/1000,tz=datetime.timezone.utc))
 clip=out/'live.mp4'
 proc=subprocess.Popen([imageio_ffmpeg.get_ffmpeg_exe(),'-loglevel','error','-f','image2pipe','-r','30','-i','-','-an','-vcodec','libx264','-profile:v','baseline','-pix_fmt','yuv420p','-preset','fast','-crf','18','-maxrate','2600k','-bufsize','3600k','-g','45','-movflags','+faststart',str(clip)],stdin=subprocess.PIPE)
 count=0
 def shot():
  global count
  page.clock.fast_forward(34 if count%3==0 else 33)
  proc.stdin.write(page.screenshot(type='jpeg',quality=95,timeout=20000))
  count+=1
 def hold(n):
  for i in range(n):shot()
 def view():return page.evaluate('document.querySelector("#cast").dataset.view')
 try:
  hold(24)
  for dest in ['workshop','picker','gallery']:
   y=83
   print('START',count,view(),page.evaluate("document.elementFromPoint(825,83).outerHTML.slice(0,90)"),flush=True)
   page.mouse.move(825,y)
   page.mouse.down()
   for i in range(1,106):
    x=i/105
    # Slow in and out, with a steady middle.
    u=(x-.16*math.sin(math.pi*2*x)/math.pi)
    u=.65*u+.35*(x*x*(3-2*x))
    page.mouse.move(825-620*u,y)
    if dest=='picker' and 620*u>=6:
     assert page.evaluate("document.getElementById('info').hidden"),i
    shot()
   page.mouse.up()
   hold(40)
   print('STOP',count,view(),flush=True)
   assert view()==dest,(view(),dest)
   assert page.locator('#info').is_visible()==(dest=='workshop')
  page.keyboard.press('ArrowRight')
  for i in range(50):page.clock.fast_forward(40)
  assert view()=='workshop'
  page.evaluate("document.querySelector('#pause').click()")
  def panel():return page.evaluate("[document.querySelector('#chapter').textContent,document.querySelector('#steps').value,document.querySelector('#pause').textContent]")
  paused=panel()
  assert paused[-1]=='Play',paused
  for delta in [14,-14]:
   page.mouse.move(825,83)
   page.mouse.down()
   page.mouse.move(827,83)
   assert page.locator('#info').is_visible()
   page.mouse.move(825+delta,83)
   assert page.locator('#info').is_hidden()
   page.mouse.up()
   for i in range(15):page.clock.fast_forward(40)
   assert page.locator('#info').is_visible()
   assert panel()==paused,(panel(),paused)
  print('PANEL PASS',theme,paused,flush=True)
 finally:
  proc.stdin.close()
  assert proc.wait()==0
  data=base64.b64encode(clip.read_bytes()).decode()
  print("READY",theme,len(data))
  for i in range(0,len(data),24000):print("NATIVE","bath-"+theme,i,data[i:i+24000],flush=True)
