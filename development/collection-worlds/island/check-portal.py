"""Run from the checkout root with Playwright, Python 3 and Chromium."""
import mimetypes
import os
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright, expect

root = Path("dist").resolve()
probe = """<!doctype html><meta name="viewport" content="width=device-width, initial-scale=1">
<body><main><canvas></canvas><canvas style="position:fixed"></canvas></main><script src="orb-motion.js"></script><script src="island-orb.js"></script><script>
window.kumikoSlot({left:'20px',top:'90px',width:'90px',height:'90px'},false,false)
addEventListener('kumiko-light',e=>window.returned=e.detail)
for(const route of ['resume-diner','visit-salon'])addEventListener(route,()=>{
 const portal=document.querySelector('#island-portal')
 portal.trip.claimed=true
 setTimeout(()=>portal.trip.reveal(document.createElement('iframe')),150)
})
</script>"""
fail = True

def fixture(route):
    path = urlparse(route.request.url).path.strip('/')
    if path == 'probe.html':
        return route.fulfill(content_type='text/html', body=probe)
    if path == 'island.js' and fail:
        return route.fulfill(content_type='text/javascript',body='throw Error("Simulated renderer failure")')
    asset = (root / path).resolve()
    if not asset.is_file() or root not in asset.parents:
        return route.abort()
    route.fulfill(body=asset.read_bytes(), content_type=mimetypes.guess_type(path)[0] or 'application/octet-stream')

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'),
        args=['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
    ctx = browser.new_context(viewport=dict(width=402,height=671),is_mobile=True,
        has_touch=True,device_scale_factor=1,reduced_motion='reduce')
    ctx.route('**/*',fixture)
    page = ctx.new_page()
    page.set_default_timeout(90000)
    page.goto('https://fixture.test/probe.html')
    # A transparent loading dialog must preserve the shelf until the window covers it.
    for motion in ('no-preference', 'reduce'):
        page.emulate_media(reduced_motion=motion)
        page.evaluate("""moving=>{
            const salon=document.createElement('dialog')
            salon.id='salon'
            document.body.append(salon)
            salon.showModal()
            document.body.classList.add('salon-approach')
            document.body.classList.toggle('boarding',moving)
        }""", motion=='no-preference')
        orb=page.locator('#kumiko-orb')
        expect(orb).to_be_visible()
        expect(orb).to_have_css('opacity','1')
        expect(orb).to_have_css('pointer-events','none')
        assert page.evaluate("""()=>{
            const lens=document.querySelector('main > #kumiko-orb')
            return +getComputedStyle(document.querySelector('main canvas + canvas')).zIndex >
                   +getComputedStyle(lens).zIndex
        }""")
        page.evaluate("document.body.classList.remove('salon-approach','boarding')")
        expect(orb).to_be_hidden()
        page.evaluate("document.querySelector('#salon').remove()")
        expect(orb).to_be_visible()
    print('Kumiko remains behind the approaching salon until coverage',flush=True)
    page.locator('#kumiko-orb').click()
    expect(page.get_by_role('alert')).to_be_visible(timeout=30000)
    fail = False
    page.get_by_role('button',name='Try again').click()
    child = page.frame_locator('#island-portal iframe')
    child.locator('canvas[data-view=gallery]').wait_for()
    assert not page.locator('#island-portal > button:visible').count()
    assert not child.locator('#exit').count()
    cdp=ctx.new_cdp_session(page)
    def sweep(direction,name):
        for i in range(7):
            points=[dict(x=201+direction*(114-i*38),y=290)]
            cdp.send('Input.dispatchTouchEvent',dict(type='touchMove' if i else 'touchStart',touchPoints=points))
        cdp.send('Input.dispatchTouchEvent',dict(type='touchEnd',touchPoints=[]))
        child.locator('canvas[data-view='+name+']').wait_for(timeout=30000)
        print('Swipe to',name,flush=True)
    for name in ('workshop','entrance','gallery'):sweep(1,name)
    for name in ('entrance','workshop','gallery'):sweep(-1,name)
    child.locator('#mode').click()
    page.set_viewport_size(dict(width=671,height=402))
    child.locator('#mode').press('Escape')
    page.wait_for_selector('#island-portal',state='detached')
    assert page.evaluate("window.returned && document.activeElement.id==='kumiko-orb'")
    print('Failure, retry, reduced motion, gallery, theme return, Escape and focus passed')
    for i in [0,1]:
        page.locator('#kumiko-orb').click()
        child=page.frame_locator('#island-portal iframe')
        child.locator('canvas[data-view=gallery]').wait_for()
        page.evaluate("window.transferred=false;addEventListener('visit-salon',()=>window.transferred=true,{once:true})")
        title=child.get_by_role('button',name='Kumiko, turn to the entrance and worlds')
        expect(title).to_be_enabled()
        expect(title.locator('svg[aria-hidden=true]')).to_be_visible()
        assert title.evaluate('''el=>{
            const b=el.getBoundingClientRect()
            const mode=el.ownerDocument.querySelector('#mode').getBoundingClientRect()
            return b.width>=44 && b.height>=44 && b.left>=0 && b.right<mode.left
        }''')
        if i:title.press('Enter')
        else:title.tap()
        child.locator('canvas[data-view=entrance]').wait_for()
        link=child.locator('.destination').nth(i)
        box=link.bounding_box()
        page.touchscreen.tap(box['x']+box['width']/2,box['y']+box['height']/2)
        page.wait_for_selector('#island-portal',state='detached',timeout=20000)
        assert page.evaluate('transferred')==bool(i)
    print('Title tap, keyboard shortcut and both destination taps passed')
    browser.close()
