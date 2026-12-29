"""Direct gallery captures at the same viewport, device scale and motion setting."""
import sys, base64
from playwright.sync_api import sync_playwright
from render import serve, baseline, root, out

world=sys.argv[3]
def capture(p,key):
    p.screenshot(path=out/(key+'.png'))
    # Preserve the browser's native pixel dimensions in the review log.
    data=base64.b64encode(p.screenshot(type="jpeg",quality=97)).decode()
    for i in range(0,len(data),12000):
        print("NATIVE",key,i,data[i:i+12000],flush=True)

with sync_playwright() as pw, pw.chromium.launch(args=['--enable-unsafe-swiftshader']) as browser:
    for label,folder in [('before',baseline),('after',root)]:
        origin=serve(folder)
        for theme in ('day','night'):
            p=browser.new_page(viewport={'width':390,'height':844},device_scale_factor=2,
                               is_mobile=True,has_touch=True,reduced_motion='reduce')
            errors=[]
            p.on('pageerror',lambda error:errors.append(str(error)))
            p.set_default_timeout(110000)
            p.goto(f'{origin}/{world}.html?{theme}&room&skipFlight&flight',wait_until='domcontentloaded')
            if world=='study':
                p.wait_for_function('window.dinerState?.().ready&&!dinerState().entering')
            else:
                p.wait_for_selector({'rococo':'body.inside main:not([inert])','island':'canvas[data-view=gallery]'}.get(world,'#targets button'))
            p.evaluate('async()=>{await document.fonts.ready;for(let i=0;i<24;i++)await new Promise(requestAnimationFrame)}')
            key=f'{world}-{theme}-{label}'
            print('READY',key,p.locator('canvas').evaluate_all('cs=>cs.map(c=>[c.width,c.height])'),errors,flush=True)
            capture(p,key)
            if world=='study' and label=='after':
                # A shrink-to-fit bar used to wrap the frame name one letter per line.
                assert p.locator('#export-name').evaluate("""name => {
                    const bar = name.closest('nav').getBoundingClientRect()
                    const line = parseFloat(getComputedStyle(name).lineHeight)
                    return bar.left >= 0 && bar.right <= innerWidth &&
                        name.offsetHeight > 0 && name.offsetHeight <= 2 * line + 1
                }"""), f'{key}: check the frame download label'
            if world=='brutalist' and theme=='day':
                p.locator('#targets button').nth(9).click()
                p.wait_for_selector('#photo')
                p.wait_for_timeout(1300)
                capture(p,'B10-'+label)
            p.close()
            assert not errors,errors
