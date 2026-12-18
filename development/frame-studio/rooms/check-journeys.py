"""Run against a served Studio root. Set CHROMIUM for an external executable."""
import os,sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    root=sys.argv[1].rstrip('/')+'/'
    desktop=os.getenv("DESKTOP")=="1"
    t=b.new_page(is_mobile=not desktop,has_touch=not desktop,reduced_motion='reduce')
    t.set_default_timeout(20000)
    errors=[]
    t.on('pageerror',lambda e:errors.append(e.stack))
    t.on('response',lambda r:errors.append(str(r.status)+r.url) if r.status>=400 else None)
    t.goto(root+'journeys.html')
    groups=t.locator('article').evaluate_all("els=>els.map(e=>Array.from(e.querySelectorAll('section a'),a=>a.href))")
    assert len(groups)==13
    seen=set()
    for i,links in enumerate(groups):
        width,height=(1366,830) if desktop else [(390,844),(320,568),(844,390)][i%3]
        t.set_viewport_size(dict(width=width,height=height))
        t.goto(links[0])
        t.wait_for_selector('#bench[data-phase=ready] #chapterMenu')
        key=t.evaluate("new URL(location.href).searchParams.get('frame')")
        assert key==t.locator('#benchCanvas').get_attribute('data-ready')
        assert len(links)==t.locator('#chapterMenu option').count()
        for link in links:
            name=link.split('lesson=')[-1]
            if name in seen and name not in ('tile','trim','shutters') and not os.getenv('FULL_GUIDE_CHECK'): continue
            seen.add(name)
            t.select_option('#chapterMenu',name)
            t.wait_for_selector('#progress3d:enabled')
            assert t.url==link,(t.url,link)
            t.locator('#progress3d').fill('90')
            t.wait_for_timeout(90)
            assert t.locator('#lessonScroll').evaluate('e=>e.scrollWidth<=e.clientWidth+1')
            assert t.locator('#benchCanvas canvas').is_visible()
            assert t.locator('#lessonCard nav').evaluate('e=>e.scrollWidth<=e.clientWidth+1')
            if name=='back':
                t.click('#materialsKey')
                target=t.get_by_text('Materials & quantities').get_attribute('href')
                assert 'frame='+key in target
                guide=b.new_page()
                guide.goto(root+target)
                assert 'frame='+key in guide.get_attribute('#step3d','href')
                guide.close()
                t.click('#materialsKey')
                t.click('#branchLesson')
                assert t.input_value('#chapterMenu')=='tools'
                t.click('#priorLesson')
                assert t.input_value('#chapterMenu')=='back'
            if name=='jig':
                t.click('#nextLesson')
                assert t.input_value('#chapterMenu')=='photo'
                t.click('#priorLesson')
                assert t.input_value('#chapterMenu')=='jig'
            if name=='print' or name=='tile':
                t.click('#materialsKey')
                assert t.locator('#lessonLinks a').count()>=2
                t.click('#nextLesson')
        t.select_option('#chapterMenu','print')
        path=[]
        while len(path)<16:
            t.wait_for_selector('#progress3d:enabled')
            step=t.input_value('#chapterMenu')
            assert t.input_value('#progress3d')=='100',step
            path.append(step)
            if step=='care': break
            t.click('#nextLesson')
        assert path[-5:]==['back','magnets','bond','photo','care'],path
        assert set(path).isdisjoint({'linen','master','tools','patina','jig'}),path
        if key.endswith('C05'): assert 'trim' not in path
        if key.endswith('C08'): assert 'rail' not in path
        if key.startswith('rococo'): assert path[1:3]==['mat','joinMat']
        t.click('#leaveLesson')
        t.wait_for_selector('#journey',state='hidden')
        t.click('#castOpen');t.click('#castJourney')
        t.wait_for_selector('#progress3d:enabled')
        t.go_back();t.wait_for_selector('#journey',state='hidden');t.wait_for_timeout(180)
        print(key,width,errors,flush=True)
        assert not errors,errors
    print(len(seen),'distinct steps',sum(map(len,groups)),'step links')
    b.close()
