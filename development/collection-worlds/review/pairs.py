"""Capture both revisions with the same inputs. Keep the two raw recordings."""
import json, runpy, subprocess, sys
from imageio_ffmpeg import get_ffmpeg_exe
from playwright.sync_api import sync_playwright
from render import out, root, baseline, serve

api=runpy.run_path(str(root.parent/'review-routes.py'))
worlds={w['id']:w for w in api['WORLDS']}
key=sys.argv[3]
source='greco-roman' if key=='brutalist' else 'brutalist'
src,dst=worlds[source],worlds[key]
errors=[]
paths=[]
for version,folder in [('before',baseline),('after',root)]:
    with sync_playwright() as pw:
        browser=pw.chromium.launch(args=['--enable-unsafe-swiftshader','--use-angle=swiftshader'])
        size=dict(width=390,height=844)
        ctx=browser.new_context(viewport=size,has_touch=True,is_mobile=True,
            record_video_dir=out/version,record_video_size=size)
        p=ctx.new_page()
        p.set_default_timeout(150000)
        p.on('pageerror',lambda e:errors.append([version,str(e)[:200]]))
        base=serve(folder)
        try:
            p.goto(f'{base}/{source}.html?day&room',wait_until='domcontentloaded')
            api['ready'](p,src)
            p.locator(src['title']).tap()
            target=p.locator(api['gate'](src,dst))
            p.mouse.move(*api['center'](target))
            p.wait_for_timeout(1500)
            p.touchscreen.tap(*api['center'](target))
            handle=p.wait_for_function("""sel=>Array.from(document.querySelectorAll('iframe')).find(f=>
              f.contentDocument?.querySelector(sel)&&!f.inert&&f.getBoundingClientRect().width>=innerWidth-1
              && f.checkVisibility({opacityProperty:true,visibilityProperty:true}))""",arg=dst['title'])
            frame=handle.as_element().content_frame()
            api['ready'](frame,dst)
            print('Reached',version,key,flush=True)
            p.wait_for_timeout(2500)
            for night in [True,False]:
                frame.locator('button[data-world-theme]').first.tap()
                frame.wait_for_function('v=>collectionTheme.night===v',arg=night)
                p.wait_for_timeout(3600)
            print('Lighting',version,key,flush=True)
            # Explicit cut to the shipped workshop link. Keep its load time.
            query={'study':'view=assembly','rococo':'workshop=gilding','island':'flight'}.get(key,'room&workshop')
            p.goto(f'{base}/{key}.html?day&{query}',wait_until='domcontentloaded')
            if key=='island':
                api['ready'](p,dst)
                p.mouse.move(195,385)
                p.mouse.wheel(240,0)
                p.wait_for_selector('canvas[data-view=workshop]')
                p.wait_for_selector('#stage:not(:empty)')
                for _ in range(3):
                    p.wait_for_timeout(3300)
                    p.locator('#nextStep').click()
            elif key=='study':
                api['ready'](p,dst)
                p.wait_for_function("!document.querySelector('#guide').hidden && !document.querySelector('#guide').inert")
                p.wait_for_timeout(5000)
                for _ in range(2):
                    step=p.locator('#guide [aria-label="Next step"]')
                    if step.is_enabled() and step.is_visible(): step.click()
                    p.wait_for_timeout(4000)
            else:
                slider=p.locator('#timeline' if key=='rococo' else '#steps')
                slider.wait_for(state='visible')
                p.wait_for_timeout(3000)
                for value in [45,160,230,380,730,825,985]:
                    slider.evaluate("(e,t)=>{e.value=t;e.dispatchEvent(new Event('input'))}",value)
                    p.wait_for_timeout(1500)
            p.wait_for_timeout(2500)
            print('Workshop sample',version,key,flush=True)
        except Exception as exc:
            errors.append([version,str(exc)[:300]])
            print('Capture stopped',errors[-1],flush=True)
        finally:
            ctx.close()
            paths.append(p.video.path())
            browser.close()
(out/'errors.json').write_text(json.dumps(errors))
# Keep normal playback speed. The shorter side holds its last frame.
subprocess.run([get_ffmpeg_exe(),'-loglevel','error','-i',str(paths[0]),'-i',str(paths[1]),
 '-filter_complex','[0:v]setpts=PTS-STARTPTS[a];[1:v]setpts=PTS-STARTPTS[b];[a][b]xstack=inputs=2:layout=0_0|394_0:fill=black',
 '-c:v','libx264','-crf','19','-pix_fmt','yuv420p','-movflags','+faststart',str(out/(key+'-before-after.mp4'))],check=True)
if errors:raise RuntimeError(errors)
