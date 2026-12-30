"""Exercise the camera handoff while holding the destination renderer."""
import os
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright

root=Path('dist')
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--enable-unsafe-swiftshader','--use-angle=swiftshader'])
    ctx=browser.new_context(viewport=dict(width=402,height=671),is_mobile=True,has_touch=True)
    def serve(route):
        path=urlparse(route.request.url).path[1:]
        if path=='island.html':
            return route.fulfill(content_type='text/html',body='''<body>Lake
              <script>addEventListener('keydown',e=>{
                if(e.key==='Escape')window.frameElement.leaveIsland()
              })</script>''')
        if path=='probe.html':
            return route.fulfill(content_type='text/html',body='''<body>
              <script src="/orb-motion.js"></script><script src="/island-orb.js"></script>
              <script>kumikoSlot({left:'20px',top:'90px',width:'90px',height:'90px'},false,false)</script>''')
        if path in ('approach-day.mp4','approach-day-30.mp4','approach-day.webm'):
            return route.fulfill(path=root/path)
        if path=='orb-motion.js':return route.fulfill(path=root/path)
        if path=='island-orb.js':return route.fulfill(content_type='text/javascript',body=(root/path).read_text().replace('if(!constrained()||','if(true||'))
        if path in ('basin-day.webp','skim-day.webp','threshold-day.webp','mist-day.webp'):
            return route.fulfill(path=root/path)
        route.abort()
    ctx.route('**/*',serve)
    page=ctx.new_page()
    page.set_default_timeout(6000)
    page.goto('https://fixture.test/probe.html')
    for slow in [True,False]:
        page.locator('#kumiko-orb').click()
        if slow:
            assert not page.locator('dialog img').count()
            page.wait_for_timeout(1200)
            assert page.locator("iframe").evaluate("e=>e.style.opacity==='0'")
        page.frame_locator("iframe").locator("body").wait_for(state='attached')
        assert page.evaluate("document.querySelector('dialog iframe').enterIsland()")
        page.wait_for_selector('dialog img',state='detached',timeout=1500)
        page.keyboard.press('Escape')
        page.wait_for_selector('dialog',state='detached')
    print('Delayed live handoff, fast entry and return passed')
    # Force the adaptive path only in this fixture. Hold back the wall
    # and seek to the veranda to exercise the same video gate as a cold visit.
    ctx.route('**/island-orb.js',lambda r:r.fulfill(content_type='text/javascript',
        body=(root/'island-orb.js').read_text().replace('if(!constrained()||','if(')))
    page.set_default_timeout(18000)
    page.reload()
    page.locator('#kumiko-orb').tap()
    page.wait_for_selector('iframe',state='attached')
    page.evaluate("document.querySelector('video').currentTime=6.25")
    page.wait_for_function("document.querySelector('video').paused")
    assert page.evaluate("document.querySelector('video').currentTime<6.9")
    page.wait_for_timeout(2700)  # A deliberate pause must not count against playback.
    page.evaluate("document.querySelector('iframe').traceIsland('frames')")
    page.wait_for_function("document.querySelector('video').currentTime>7")
    assert page.evaluate("document.querySelector('iframe').enterIsland()")
    assert not page.evaluate("kumikoPerformance.events.some(([e])=>e==='clip-stall')")
    print('Slow wall, closed screens and playback resume passed')
    # Simulate a player which reports playing but never advances.
    page.reload()
    page.evaluate("""HTMLMediaElement.prototype.play=function(){
       this.dispatchEvent(new Event('playing'));return Promise.resolve()
    }""")
    page.locator('#kumiko-orb').tap()
    page.wait_for_selector('iframe',state='attached',timeout=6000)
    assert page.evaluate("document.querySelector('iframe').playback") is False
    assert page.evaluate("document.querySelector('iframe').enterIsland()")
    assert page.evaluate("kumikoPerformance.events.some(([e])=>e==='live-fallback')")
    print('First tap and stalled video fallback passed')
    browser.close()
