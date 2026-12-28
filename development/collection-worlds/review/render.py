"""Compare the same doorway on two revisions and capture the five galleries."""
import functools
import http.server
import sys
import threading
from pathlib import Path
from playwright.sync_api import sync_playwright

out = Path(sys.argv[1])
out.mkdir(parents=True, exist_ok=True)
root = Path(__file__).resolve().parents[1] / 'public'
baseline = Path(sys.argv[2]).resolve() if len(sys.argv)>2 else None

class Handler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path == "/favicon.ico":
            self.send_response(204)
            self.end_headers()
            return
        super().do_GET()
    def log_message(self, *args):
        pass

def serve(folder):
    server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Handler, directory=folder))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    return 'http://127.0.0.1:' + str(server.server_port)

def capture(page, label):
    page.evaluate('()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve(true))))')
    page.screenshot(path=out/(label+'.png'))
    # Keep compact, inspectable previews in the logs of the public fixture.
    # Only a synthetic local session and the shipped default photographs are used.
    if label.endswith('day-390x844') or label.startswith('after-') and label.endswith('-night'):
        session=page.context.new_cdp_session(page)
        image=session.send('Page.captureScreenshot',dict(format='jpeg',quality=65,
            clip=dict(x=0,y=0,width=390,height=844,scale=.62)))
        session.detach()
        print('PREVIEW',label,image['data'],flush=True)

def picker(browser, folder, version, theme):
    page=browser.new_page(viewport={'width':390,'height':844}, reduced_motion='reduce')
    page.set_default_timeout(60000)
    errors=[]
    page.on('pageerror',lambda exc:errors.append(str(exc)))
    page.on('console',lambda m:errors.append(m.text[:350]) if m.type=='error' else None)
    page.goto(serve(folder)+'/island.html?flight&'+theme)
    page.wait_for_selector('canvas[data-view=gallery]')
    capture(page, version+'-island-'+theme)
    page.locator('#worldTitle').click()
    page.wait_for_selector('#tide-orb')
    for w,h in [(390,844),(375,667),(768,1024),(844,390),(1440,900)]:
        page.set_viewport_size({'width':w,'height':h})
        label=f'{version}-{theme}-{w}x{h}'
        capture(page,label)
        boxes=page.locator('.destination,#cast-orb,#tide-orb').evaluate_all(
            'nodes=>nodes.map(n=>{const {x,y,width,height}=n.getBoundingClientRect();return [x,y,width,height]})')
        print(label,boxes,flush=True)
        if version=='after':
            assert len(boxes)==4 and all(b[2]>=44 for b in boxes)
            for i,(x,y,d,e) in enumerate(boxes):
                for a,b,c,f in boxes[i+1:]:
                    assert x+d<=a or a+c<=x or y+e<=b or b+f<=y, label
    page.close()
    assert not errors,errors

if __name__=='__main__':
    with sync_playwright() as pw:
        browser=pw.chromium.launch(args=['--enable-unsafe-swiftshader','--use-angle=swiftshader'])
        print('Chromium',browser.version,'software WebGL',flush=True)
        for theme in ('day','night'):
            for version,folder in [('before',baseline),('after',root)]:
                picker(browser,folder,version,theme)
            for world in ('study','rococo','greco-roman','brutalist'):
                p=browser.new_page(viewport={'width':390,'height':844}, reduced_motion='reduce')
                p.set_default_timeout(60000)
                p.goto(serve(root)+'/'+world+'.html?'+theme+'&room&skipFlight')
                if world=='study':
                    p.wait_for_function('window.dinerState?.().ready&&!dinerState().entering')
                elif world=='rococo':
                    p.wait_for_selector('body.inside main:not([inert])')
                else:
                    p.wait_for_selector('#targets button')
                capture(p,'after-'+world+'-'+theme)
                p.close()
        browser.close()
