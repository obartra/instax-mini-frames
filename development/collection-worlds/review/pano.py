from render import serve,root,out
from playwright.sync_api import sync_playwright
import base64,sys
theme=sys.argv[3]
def record(name,data):
 (out/(name+'.jpg')).write_bytes(base64.b64decode(data))
 for i in range(0,len(data),24000):print("NATIVE",name,i,data[i:i+24000],flush=True)

script=r"""
window.captureBath=async()=>{
 await prepare()
 // The navigation previews are UI layers, not part of the room.
 for(const {globe} of gates)globe.visible=false
 render.setPixelRatio(1);render.setSize(960,600,false)
 cam.clearViewOffset();cam.aspect=1.6;cam.fov=72;cam.position.set(0,0,0)
 cam.updateProjectionMatrix()
 window.takeFrame=i=>{
   baths.sail(5.2+i/24)
   const top=i<84
   cam.rotation.set((top?58:-51)*Math.PI/180,(top?-23:-105)*Math.PI/180,0,'YXZ')
   render.render(scene,cam)
   return canvas.toDataURL('image/jpeg',.946).split(',')[1]
 }
}
"""
with sync_playwright() as pw,pw.chromium.launch(args=['--enable-unsafe-swiftshader']) as browser:
 origin=serve(root)
 page=browser.new_page(viewport={'width':390,'height':844},device_scale_factor=2,reduced_motion='reduce')
 page.set_default_timeout(120000)
 page.on('pageerror',lambda e: print('ERROR',e))
 page.on('console',lambda m:print('WEBGL',m.text[:350]) if m.type=='error' else None)
 page.route('**/cast/world.mjs*',lambda route:route.fulfill(content_type='application/javascript',body=(root/'cast/world.mjs').read_text()+'\n'+script))
 page.goto(origin+'/greco-roman.html?room&'+theme,wait_until='domcontentloaded')
 page.wait_for_selector('#targets button')
 page.wait_for_function('document.querySelector("#cast").dataset.view==="gallery"')
 page.wait_for_timeout(1200)

 page.set_viewport_size({'width':1280,'height':850})
 page.wait_for_timeout(1500)
 page.keyboard.press('ArrowRight')
 page.wait_for_selector('canvas[data-view=workshop]')
 page.wait_for_timeout(900)

 page.keyboard.press('Escape')
 page.wait_for_selector('canvas[data-view=gallery]')
 page.wait_for_timeout(500)
 page.evaluate("captureBath()")
 import subprocess,imageio_ffmpeg
 clip=out/'light.mp4'
 proc=subprocess.Popen([imageio_ffmpeg.get_ffmpeg_exe(),'-loglevel','error','-f','image2pipe','-r','24','-i','-','-an','-vcodec','libx264','-pix_fmt','yuv420p','-preset','fast','-crf','17','-movflags','+faststart',str(clip)],stdin=subprocess.PIPE)
 for i in range(168):proc.stdin.write(base64.b64decode(page.evaluate("i=>takeFrame(i)",i)))
 proc.stdin.close()
 assert proc.wait()==0
 data=base64.b64encode(clip.read_bytes()).decode()
 print("READY",theme,len(data))
 for i in range(0,len(data),24000):print("NATIVE","bath-"+theme,i,data[i:i+24000],flush=True)
