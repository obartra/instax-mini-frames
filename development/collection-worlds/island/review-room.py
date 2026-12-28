exec(open('island/review-views.py').read().split('with sync_playwright()')[0].replace("data=data.replace(b'function request(){',b'function request(){return;')+b","data=data+b"))
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=__import__('os').environ.get('CHROMIUM'),args=['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
 p=b.new_page(viewport={'width':402,'height':671},is_mobile=True,has_touch=True,reduced_motion='reduce')
 p.on('pageerror',lambda e:print('error',e,flush=True));p.on('console',lambda m:print(m.text[:300],flush=True) if m.type=='error' else None)
 p.route('**/*',serve);p.goto('https://fixture.test/island.html?day');p.set_default_timeout(85000)
 p.wait_for_function('!!window.pose')
 p.evaluate('window.pose(1,0)')
 def shot(name):
  p.evaluate('new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(true))))')
  p.screenshot(path=out/(name+'.jpg'),quality=90);print(name,flush=True)

 # Settle deliberately between each pair of views to inspect the
 # interior returns, then complete each turn with the keyboard.
 for j in range(3):
  p.mouse.move(310,300);p.mouse.down();p.mouse.move(175,300,steps=3)
  p.wait_for_timeout(250);p.mouse.up()
  shot('between'+str(j))
  p.keyboard.press('ArrowRight')
 p.locator('#worldTitle').click()
 p.locator('canvas[data-view=entrance]').wait_for()
 shot('title-shortcut')
 p.keyboard.press('ArrowRight')
 for j,name in enumerate(['gallery','workshop','entrance','gallery','entrance','workshop','gallery']):
  if j:p.keyboard.press('ArrowRight' if j<=3 else 'ArrowLeft')
  p.wait_for_function('v=>document.querySelector("canvas").dataset.view===v',arg=name)
  if j in (1,3):p.wait_for_timeout(650)
  if j<4:shot(str(j)+name)
  if j==3:p.locator('#mode').click()
  if j>3:shot(str(j)+name)
 p.set_viewport_size({'width':812,'height':375})
 for j in range(3):
  shot('wide'+str(j))
  p.keyboard.press('ArrowRight')
 b.close()
