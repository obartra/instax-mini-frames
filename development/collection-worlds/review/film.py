"""Record direct browser output. Use a fresh context per chapter."""
import base64,json,runpy,sys,time,subprocess
from pathlib import Path
from playwright.sync_api import sync_playwright
from imageio_ffmpeg import get_ffmpeg_exe
from render import out,root,baseline,serve
api=runpy.run_path(str(root.parent/'review-routes.py'))
worlds={w['id']:w for w in api['WORLDS']}
key,ver=sys.argv[3:5]
site=serve(baseline if ver=='before' else root)
name=key+'-'+ver
def record(p,phase):
    def mark(tag):
        stamps.append([tag,round(time.monotonic()-begin,3)])
        print('MARK',name,stamps[-1],flush=True)
    def go(world,query):
        p.goto(f'{site}/{world}.html?day&{query}',wait_until='domcontentloaded')
    wait=p.wait_for_timeout
    if phase=='trip':
        src='greco-roman' if key=='brutalist' else 'brutalist'
        go(src,'room')
        api['ready'](p,worlds[src])
        mark('shelf')
        p.locator(worlds[src]['title']).tap()
        target=p.locator(api['gate'](worlds[src],worlds[key]))
        xy=api['center'](target)
        p.mouse.move(*xy)
        wait(1400)
        mark('depart')
        p.touchscreen.tap(*api['center'](target))
        h=p.wait_for_function("""sel=>Array.from(document.querySelectorAll('iframe')).find(f=>
            f.contentDocument?.querySelector(sel)&&!f.inert&&f.getBoundingClientRect().width>=innerWidth-1
            && f.checkVisibility({opacityProperty:true,visibilityProperty:true}))""",arg=worlds[key]['title'])
        frame=h.as_element().content_frame()
        mark('enter')
        api['ready'](frame,worlds[key])
        mark('gallery')
        wait(3000)
        mark('twilight')
        frame.locator('button[data-world-theme]').first.tap()
        wait(5200)
        mark('end')
        return
    if key in ('brutalist','greco-roman'):
        go(key,'room')
        api['ready'](p,worlds[key])
        mark('inspect')
        p.locator('#targets button').nth(9 if key=='brutalist' else 1).click()
        p.wait_for_selector('#make')
        wait(1300)
        p.keyboard.press('Shift+ArrowRight')
        wait(600)
        p.keyboard.press('Escape')
        p.wait_for_selector('#targets button')
        wait(1200)
        mark('bench')
        go(key,'room&workshop')
        p.wait_for_selector('#chapter:not(:empty)')
        wait(1300)
        for mode in ('molds','direct'):
            if mode=='direct':
                p.locator('#direct').click()
                wait(1200)
            mark(mode)
            count=int(p.locator('#chapter').inner_text().split('/')[1].split('·')[0].strip())
            print('STEPS',name,mode,count,flush=True)
            for j in range(count):
                mark(mode+str(j))
                p.locator('#steps').evaluate("""async(el,[j,count])=>{
                 const set=v=>{el.value=Math.round(1000*(j+v)/count);el.dispatchEvent(new Event('input'))}
                 set(.01)
                 await new Promise(r=>setTimeout(r,780))
                 for(let n=1;n<=22;n++){set(n/22*.99);await new Promise(requestAnimationFrame)}
                }""",[j,count])
                wait(300)
        mark('end')
        if key=='brutalist':
            go('brutalist','room')
            api['ready'](p,worlds[key])
            p.locator('#castTitle').tap()
            gate=p.locator(api['gate'](worlds[key],worlds['rococo']))
            xy=api['center'](gate)
            mark('cancel')
            p.touchscreen.tap(*xy)
            wait(420)
            p.keyboard.press('Escape')
            wait(5200)
            mark('returned')
    if key=='island':
        p.route('**/garden/buds.bin*',lambda r:r.abort())
        mark('fallback')
        go(key,'flight')
        api['ready'](p,worlds[key])
        wait(900)
        mark('scroll')
        p.keyboard.press('Enter')
        wait(3200)
        p.keyboard.press('Escape')
        wait(2800)
        mark('bench')
        p.mouse.move(195,385)
        p.mouse.wheel(240,0)
        p.wait_for_selector('canvas[data-view=workshop]')
        p.wait_for_selector('#stage:not(:empty)')
        for i in range(1,7):
            mark('kit'+str(i))
            p.locator('#nextStep').click()
            wait(5500 if i<3 else 3900)
        mark('return')
        p.keyboard.press('Escape')
        wait(2700)
        mark('picker')
        p.locator('#worldTitle').click()
        wait(6500)
        mark('end')
    if key=='study':
        go(key,'room&skipFlight')
        api['ready'](p,worlds[key])
        wait(1000)
        mark('select')
        p.mouse.move(195,410)
        wait(1700)
        p.mouse.move(320,265)
        wait(1800)
        p.mouse.click(320,265)
        wait(4300)
        mark('return')
        p.keyboard.press('Escape')
        wait(3200)
        mark('picker')
        p.locator('#worlds').click()
        wait(6500)
        mark('end')
    if key=='rococo':
        go(key,'')
        mark('courtyard')
        wait(2800)
        if ver=='after':
            p.get_by_role('button',name='Skip flight').click(timeout=40000)
        else:p.keyboard.press('Escape')
        api['ready'](p,worlds[key])
        wait(2300)
        mark('picker')
        p.locator('#word').click()
        wait(7200)
        mark('end')
with sync_playwright() as pw:
    for phase in ['trip','detail']:
        browser=pw.chromium.launch(args=['--enable-unsafe-swiftshader','--use-angle=swiftshader'])
        size={'width':390,'height':844}
        ctx=browser.new_context(viewport=size,has_touch=True,is_mobile=True,record_video_dir=out,record_video_size=size)
        begin=time.monotonic()
        p=ctx.new_page()
        p.set_default_timeout(135000)
        p.on('pageerror',lambda e:print('ERROR',str(e)[:140],flush=True))
        stamps=[]
        try:record(p,phase)
        except Exception as e:print('STOPPED',name,phase,str(e)[:240],flush=True)
        ctx.close()
        movie=p.video.path()
        browser.close()
        result=out/(name+'-'+phase+'.mp4')
        subprocess.run([get_ffmpeg_exe(),'-loglevel','error','-i',str(movie),'-vf','fps=18','-c:v','libx264','-preset','veryfast','-crf','21','-threads','2','-pix_fmt','yuv420p','-movflags','+faststart',str(result)],check=True)
        print('TIMES',result.stem,json.dumps(stamps),flush=True)
        data=base64.b64encode(result.read_bytes()).decode()
        for i in range(0,len(data),12000):print('FILM',result.stem,i,data[i:i+12000])
        Path(movie).unlink()