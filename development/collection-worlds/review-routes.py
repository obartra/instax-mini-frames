"""Capture picker trips in fresh contexts. Provide an HTTP origin serving public/."""
import argparse
import json
from pathlib import Path
from itertools import permutations
import platform
from time import monotonic

ROOT = Path(__file__).resolve().parent
WORLDS = json.loads((ROOT / 'public/worlds.json').read_text())
SIZES = [(1440,900,1), (1920,1080,1), (1440,900,2), (375,667,2),
         (390,844,3), (430,932,3), (844,390,2), (768,1024,2)]

def cases():
    for src, dst in permutations(WORLDS, 2):
        for theme in ('day','night'):
            for w,h,dpr in SIZES:
                key = f"{src['id']}-{dst['id']}-{theme}-{w}x{h}@{dpr}"
                yield key, src, dst, theme, w,h,dpr

def gate(src,dst):
    if src['id']=='study' and dst['id']=='rococo': return src['gate']
    return {'island':'#kumiko-orb','brutalist':'#cast-orb','greco-roman':'#tide-orb'}.get(
        dst['id'],'[aria-label="Enter '+dst['name']+'"]')

def center(target):
    # Some keyboard buttons deliberately pass pointer hits to the canvas.
    # Wait for an onscreen projection, then send real input through the page.
    target.wait_for(state='visible', timeout=180000)
    target.evaluate("""el=>new Promise((resolve,reject)=>{
      let prev,stable=0
      const deadline=performance.now()+100000
      function check(){
        if(performance.now()>deadline)return reject(Error('Destination never settled'))
        if(!el.isConnected)return reject(Error('Destination removed'))
        const r=el.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2
        if(x>0&&x<innerWidth&&y>0&&y<innerHeight&&r.width>=32&&
           prev&&Math.hypot(prev.x-x,prev.y-y)<2)stable++
        else stable=0
        prev={x,y}
        if(stable>=2)return resolve(true)
        requestAnimationFrame(check)
      }
      check()
    })""",timeout=180000)
    box=target.bounding_box()
    return box['x']+box['width']/2,box['y']+box['height']/2

def ready(frame, world):
    if world['id']=='study':
        frame.wait_for_function("window.dinerState?.().ready && !dinerState().entering")
    elif world['id']=='rococo':
        frame.wait_for_selector("body.inside main:not([inert])")
    else:
        frame.wait_for_selector("canvas[data-view=gallery]")
    frame.locator(world['title']).wait_for(state='visible')

def run(browser, args, case):
    key,src,dst,theme,w,h,dpr = case
    out = args.out / key
    out.mkdir(parents=True,exist_ok=False)
    phone = min(w,h)<500
    ctx = browser.new_context(viewport=dict(width=w,height=h), device_scale_factor=dpr,
        has_touch=phone or w==768, is_mobile=phone, reduced_motion=args.motion,
        record_video_dir=str(out) if args.video else None)
    page=ctx.new_page()
    page.set_default_timeout(210000)
    errors=[]
    result=dict(case=key, browser=browser.version, os=platform.platform(), errors=errors,
                motion=args.motion, origin=args.origin, revision=args.revision,
                cache='fresh context', throttle='none', video=args.video)
    page.on('console',lambda msg: result.setdefault('warnings',[]).append(msg.text[:240]) if msg.type in ('warning','error') and len(result.get('warnings',[]))<12 else None)
    page.on('pageerror',lambda e: errors.append((e.stack or str(e))[:480]))
    page.on('response',lambda r: errors.append([r.status,r.url]) if r.status>=400 else None)
    def shot(label):
        page.screenshot(path=out/(label+'.png'),scale='css')
    try:
        t=monotonic()
        # The directed edge starts in the origin room. Test the destination
        # entrance in full, without an unrelated origin intro on each trip.
        entry={'island':'&flight','rococo':'&skipFlight','brutalist':'&room','greco-roman':'&room'}
        page.goto(args.origin.rstrip('/')+'/'+src['id']+'.html?'+theme+entry.get(src['id'],''),wait_until='domcontentloaded')
        shot('01-start')
        ready(page,src)
        result['source_elapsed_s']=monotonic()-t
        shot('02-room')
        def activate(loc):
            loc.tap() if phone or w==768 else loc.click()
        activate(page.locator(src['title']))
        target=page.locator(gate(src,dst))
        x,y=center(target)
        shot('03-picker')
        if not phone and w!=768:
            page.mouse.move(x,y)
            shot('04-hover')
        x,y=center(target)
        page.evaluate("""() => {
          const trace = window.routeTrace = []
          const log = event => trace.push([Math.round(performance.now()), event])
          document.addEventListener('click', e=>log('click '+(e.target.id||e.target.tagName)),true)
          new MutationObserver(records=>{
            for(const r of records){
              for(const n of r.addedNodes){
                if(n.tagName==='IFRAME')log('mount '+n.title)
                if(n.getAttribute?.('role')==='alert')log(n.textContent)
              }
              for(const n of r.removedNodes)if(n.tagName==='IFRAME')log('remove '+n.title)
              if(r.attributeName==='inert'&&r.target.tagName==='IFRAME')log('inert='+r.target.inert+' '+r.target.title)
            }
          }).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['inert']})
        }""")
        t=monotonic()
        if phone or w==768: page.touchscreen.tap(x,y)
        else: page.mouse.click(x,y)
        # An already-warmed, hidden iframe is not an arrival.
        page.wait_for_function("""id=>Array.from(document.querySelectorAll('iframe')).some(f=>{
          const r=f.getBoundingClientRect(), d=f.contentDocument
          return d?.querySelector(id) && !f.inert && f.checkVisibility({opacityProperty:true,visibilityProperty:true})
            && r.width>=innerWidth-1 && r.height>=innerHeight-1
        })""",arg=dst['title'])
        frame=next(f for f in page.frames if f.parent_frame==page.main_frame and
                   f.locator(dst['title']).count() and not f.frame_element().evaluate('el=>el.inert'))
        ready(frame,dst)
        result['arrival_elapsed_s']=monotonic()-t
        result['night']=frame.evaluate('!!window.collectionTheme.night')
        result['buffers']=frame.evaluate("Array.from(document.querySelectorAll('canvas'),c=>[c.width,c.height])")
        result['iframes']=len(page.frames)-1
        result['raf_ms']=frame.evaluate("""()=>new Promise(resolve=>{
            const deltas=[];let prev
            function tick(t){if(prev!==undefined)deltas.push(t-prev);prev=t
              if(deltas.length===12)resolve(deltas);else requestAnimationFrame(tick)}
            requestAnimationFrame(tick)
        })""")
        shot('05-arrival')
        result['ok']=not errors and (result['night']==(theme=='night'))
    except Exception as exc:
        result.update(ok=False,error=str(exc))
        print(key,str(exc)[:350],flush=True)
        if not page.is_closed():
            try:
                shot('error')
                import base64
                print('PREVIEW',key,base64.b64encode(page.screenshot(type='jpeg',quality=55,scale='css')).decode(),flush=True)
            except Exception: pass
    finally:
        if not page.is_closed():
            try:
                result['trace']=page.evaluate('window.routeTrace?.slice(-24)')
                print('TRACE',key,result['trace'],result.get('raf_ms'),flush=True)
            except Exception as exc:
                print('Trace unavailable',str(exc)[:100])
        (out/'result.json').write_text(json.dumps(result,indent=2))
        ctx.close()
    print(key,result['ok'],errors[:3],round(result.get('arrival_elapsed_s',0),2),flush=True)
    return result['ok']

if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--origin',default='http://127.0.0.1:8080')
    parser.add_argument('--out',type=Path)
    parser.add_argument('--revision')
    parser.add_argument('--source',choices=[w['id'] for w in WORLDS])
    parser.add_argument('--core',action='store_true',help='Desktop and phone in both themes')
    parser.add_argument('--filter',default='')
    parser.add_argument('--motion',choices=['reduce','no-preference'],default='no-preference')
    parser.add_argument('--video',action='store_true')
    parser.add_argument('--list',action='store_true')
    args=parser.parse_args()
    selected=[c for c in cases() if args.filter in c[0]]
    if args.source: selected=[c for c in selected if c[1]['id']==args.source]
    if args.core: selected=[c for c in selected if c[-3:] in ((1440,900,1),(390,844,3))]
    if not selected: parser.error('No matching routes')
    if args.list:
        for c in selected: print(c[0])
    else:
        if not args.revision or not args.out or args.out.resolve().is_relative_to(ROOT):
            parser.error('Supply --revision and a new --out path outside the project')
        from playwright.sync_api import sync_playwright
        with sync_playwright() as pw:
            b=pw.chromium.launch(args=['--enable-unsafe-swiftshader','--use-angle=swiftshader'])
            try: results=[run(b,args,c) for c in selected]
            finally: b.close()
        raise SystemExit(0 if all(results) else 1)
