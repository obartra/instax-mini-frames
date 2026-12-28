"""Record an uninterrupted, normal-motion visit in one browser context."""
from pathlib import Path
import json, runpy
from playwright.sync_api import sync_playwright
from render import out, root, serve

api=runpy.run_path(str(root.parent/'review-routes.py'))
worlds={w['id']:w for w in api['WORLDS']}
order=['study','rococo','brutalist','greco-roman','island']
with sync_playwright() as pw:
    b=pw.chromium.launch(args=['--enable-unsafe-swiftshader','--use-angle=swiftshader'])
    ctx=b.new_context(viewport=dict(width=390,height=844),has_touch=True,is_mobile=True,
        record_video_dir=out,record_video_size=dict(width=390,height=844))
    p=ctx.new_page()
    p.set_default_timeout(240000)
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    frame=p.main_frame
    try:
        p.goto(serve(root)+'/study.html?day',wait_until='domcontentloaded')
        for i,key in enumerate(order):
            api['ready'](frame,worlds[key])
            print('Arrival',key,len(p.frames),flush=True)
            p.wait_for_timeout(1200)
            p.screenshot(path=out/(key+'-arrival.png'))
            light='button[data-world-theme]'
            for theme in ['night','day']:
                frame.locator(light).first.tap()
                frame.wait_for_function('night=>window.collectionTheme.night===night',arg=theme=='night')
                p.wait_for_timeout(2800)
                p.screenshot(path=out/(key+'-'+theme+'.png'))
            if i==len(order)-1:break
            dest=worlds[order[i+1]]
            frame.locator(worlds[key]['title']).tap()
            target=frame.locator(api['gate'](worlds[key],dest))
            api['center'](target)
            p.screenshot(path=out/(key+'-picker.png'))
            p.touchscreen.tap(*api['center'](target))
            handle=frame.wait_for_function("""sel=>Array.from(document.querySelectorAll('iframe')).find(f=>
              f.contentDocument?.querySelector(sel)&&!f.inert&&f.getBoundingClientRect().width>=innerWidth-1
              && f.checkVisibility({opacityProperty:true,visibilityProperty:true}))""",arg=dest['title'])
            frame=handle.as_element().content_frame()
        assert not errors,errors
    finally:
        (out/'errors.json').write_text(json.dumps(errors))
        ctx.close()
        b.close()
