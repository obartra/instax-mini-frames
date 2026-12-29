"""Matched cold gallery samples. Instrument WebGL only in the review page."""
from pathlib import Path
from PIL import Image
import json, sys, base64, io
from time import monotonic
from playwright.sync_api import sync_playwright
from render import serve, baseline, root, out

probe="""(()=>{
 const gl=WebGL2RenderingContext.prototype
 const stats=window.sample={calls:0,triangles:0,active:[]}
 let lastCalls=0,lastTriangles=0,prev=0
 function monitor(t){
   if(stats.calls>lastCalls)stats.active.push([t-prev,stats.calls-lastCalls,stats.triangles-lastTriangles])
   prev=t;lastCalls=stats.calls;lastTriangles=stats.triangles
   if(!stats.done)requestAnimationFrame(monitor)
 }
 requestAnimationFrame(monitor)
 for(const [key,index] of [['drawElements',1],['drawArrays',2],['drawElementsInstanced',1],['drawArraysInstanced',2]]){
   const draw=gl[key]
   gl[key]=function(...args){
     stats.calls++
     if(args[0]===this.TRIANGLES)stats.triangles+=args[index]/3*(key.endsWith('Instanced')?args.at(-1):1)
     return draw.apply(this,args)
   }
 }
})()"""
metrics="""async()=> {
 const frames=[];sample.done=true
 let previous
 for(let n=0;n<=30;n++){
   const t=await new Promise(requestAnimationFrame)
   if(n)frames.push([t-previous,sample.calls,sample.triangles])
   sample.calls=sample.triangles=0
   previous=t
 }
 const entries=performance.getEntriesByType('resource')
 return {active:sample.active,frames,bytes:entries.reduce((a,b)=>a+b.transferSize,0),heap:performance.memory?.usedJSHeapSize,
   buffers:Array.from(document.querySelectorAll('canvas'),c=>[c.width,c.height])}
}"""

def thumb(p,label):
    data=p.screenshot(path=out/(label+'.png'))
    im=Image.open(io.BytesIO(data)).convert('RGB')
    im.thumbnail((384,450))
    buf=io.BytesIO()
    im.save(buf,'JPEG',quality=74)
    print('PREVIEW',label,base64.b64encode(buf.getvalue()).decode(),flush=True)
    return im

def sample(browser,origin,version,world,theme,w,h):
    label=f'{version}-{world}-{theme}-{w}'
    p=browser.new_page(viewport=dict(width=w,height=h),reduced_motion='reduce')
    p.set_default_timeout(90000)
    p.add_init_script(probe)
    start=monotonic()
    p.goto(f'{origin}/{world}.html?{theme}&room&skipFlight&flight',wait_until='domcontentloaded')
    if world=='study':
        p.wait_for_function('window.dinerState?.().ready&&!dinerState().entering')
    elif world=='rococo':
        p.wait_for_selector('body.inside main:not([inert])')
    elif world=='island':
        p.wait_for_selector('canvas[data-view=gallery]')
    else:
        p.wait_for_selector('#targets button')
    elapsed=monotonic()-start
    m=p.evaluate(metrics)
    m.update(ready=elapsed,browser=browser.version,version=version)
    (out/(label+'.json')).write_text(json.dumps(m))
    from statistics import median
    print('STATS',label,round(elapsed,2),m['bytes'],m['heap'],[round(median(v),2) for v in zip(*m['frames'])],flush=True)
    print('ACTIVE',label,len(m['active']),[round(median(v),2) for v in zip(*m['active'])],flush=True)
    image=thumb(p,label)
    if world=='brutalist':
        for idx in (8,9):
            p.locator('#targets button').nth(idx).click()
            card=p.locator('#loosePrint')
            p.wait_for_selector('#photo')
            if version=='after':
                card.wait_for(state='visible')
                box=card.bounding_box()
                # Include the angled paper corners, border and the widest B10 silhouette.
                if w==1440: assert box['x']>w/2+.47*h,box
                else: assert box['y']>h/2+.15*h,box
            thumb(p,label+'-print'+str(idx+1))
            p.keyboard.press('Escape')
            card.wait_for(state='hidden')
            p.wait_for_selector('#targets button')
        p.locator('#targets button').first.click()
        assert not card.is_visible()
        p.keyboard.press('Escape')
        p.wait_for_selector('#targets button')
    if world in ('brutalist','greco-roman') and w==390 and theme=='night':
        p.mouse.wheel(0,220)
        p.wait_for_selector('#chapter:not(:empty)')
        for tick in [10,45,80,160,230,380,730,825,985]:
            p.locator('#steps').evaluate("(el,t)=>{el.value=t;el.dispatchEvent(new Event('input'))}",tick)
            p.wait_for_function("t=>Math.abs(+document.querySelector('#steps').value-t)<=1",arg=tick)
            p.wait_for_timeout(250)
            thumb(p,label+'-'+str(tick))
    p.close()
    return image

with sync_playwright() as pw:
    b=pw.chromium.launch(args=['--enable-unsafe-swiftshader','--use-angle=swiftshader','--enable-precise-memory-info'])
    origins=[('before',serve(baseline)),('after',serve(root))]
    for w,h in [(390,844),(1440,900)]:
        sheet=Image.new('RGB',(4*384,5*450),'#111111')
        for i,world in enumerate(['greco-roman','brutalist','island','study','rococo']):
            for j,theme in enumerate(['night','day']):
                for k,(version,origin) in enumerate(origins):
                    img=sample(b,origin,version,world,theme,w,h)
                    sheet.paste(img,((2*j+k)*384+(384-img.width)//2,i*450))
                    sheet.save(out/f'comparison-{w}.jpg',quality=91)
    b.close()
