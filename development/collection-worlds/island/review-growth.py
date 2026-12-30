"""Check the overlap of the approach, branch flush and closing ridge."""
import base64,runpy
from playwright.sync_api import sync_playwright
views=runpy.run_path('island/review-views.py')
serve,out=views['serve'],views['out']
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=__import__('os').environ.get('CHROMIUM'),args=['--enable-unsafe-swiftshader','--use-angle=swiftshader'])
 p=b.new_page(viewport={'width':384,'height':640},is_mobile=True,has_touch=True)
 p.on('pageerror',lambda e:print(e,flush=True));p.on('console',lambda m:print(m.text[:600],flush=True) if m.type=='error' else None)
 p.route('**/*',serve);p.goto('https://fixture.test/island.html?day');p.wait_for_function('!!window.pose')
 for n in (0,1):
  for i,t in enumerate([0,1.45,2.4,2.98,3.45,3.86,4.13,4.5,4.87,5.14,5.5,6.2]):
   jpg=p.evaluate('args=>window.pose(...args)',[t/8.75,n])
   (out/f'{n}-{i:02d}.jpg').write_bytes(base64.b64decode(jpg.split(',')[1]))
   print(n,t,flush=True)
 b.close()
