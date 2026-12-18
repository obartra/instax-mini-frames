"""Run against a served Studio root. Set CHROMIUM for an external executable."""
import os,sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    root=sys.argv[1].rstrip('/')+'/'
    t=b.new_page(is_mobile=True,has_touch=True,reduced_motion='reduce')
    t.set_default_timeout(20000)
    errors=[]
    t.on('pageerror',lambda e:errors.append(e.stack))
    t.on('response',lambda r:errors.append(str(r.status)+r.url) if r.status>=400 else None)
    t.goto(root+'journeys.html')
    groups=t.locator('article').evaluate_all("els=>els.map(e=>Array.from(e.querySelectorAll('section a'),a=>a.href))")
    assert len(groups)==13
    seen=set()
    for i,links in enumerate(groups):
        width,height=[(390,844),(1280,800),(320,568),(844,390)][i%4]
        t.set_viewport_size(dict(width=width,height=height))
        t.goto(links[0])
        t.wait_for_selector('#bench[data-phase=ready] #chapterMenu')
        key=t.evaluate("new URL(location.href).searchParams.get('frame')")
        assert key==t.locator('#benchCanvas').get_attribute('data-ready')
        assert len(links)==t.locator('#chapterMenu option').count()
        for link in links:
            name=link.split('lesson=')[-1]
            if name in seen and name not in ('tile','trim','shutters'): continue
            seen.add(name)
            t.select_option('#chapterMenu',name)
            t.wait_for_selector('#progress3d:enabled')
            assert t.url==link,(t.url,link)
            t.locator('#progress3d').fill('90')
            t.wait_for_timeout(90)
            assert t.locator('#lessonScroll').evaluate('e=>e.scrollWidth<=e.clientWidth+1')
            assert t.locator('#benchCanvas canvas').is_visible()
            if name=='print' or name=='tile':
                t.click('#materialsKey')
                assert t.locator('#lessonLinks a').count()>=2
                t.click('#nextLesson')
        t.click('#leaveLesson')
        t.wait_for_selector('#journey',state='hidden')
        t.click('#castOpen');t.click('#castJourney')
        t.wait_for_selector('#progress3d:enabled')
        t.go_back();t.wait_for_selector('#journey',state='hidden');t.wait_for_timeout(180)
        print(key,width,errors,flush=True)
        assert not errors,errors
    print(len(seen),'distinct steps',sum(map(len,groups)),'step links')
    b.close()
