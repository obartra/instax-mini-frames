from render import serve,root,out,baseline
from playwright.sync_api import sync_playwright
import base64,sys,subprocess,imageio_ffmpeg
rev=sys.argv[3]
folder=baseline if rev=='before' else root
script=r"""
window.testLight=async()=>{
 await prepare()
 await new Promise(resolve=>requestAnimationFrame(resolve))
 for(const {globe} of gates)globe.visible=false
 let now=launchTime+5200,callbacks=new Map(),seq=0
 performance.now=()=>now
 window.requestAnimationFrame=f=>{callbacks.set(++seq,f);return seq}
 window.cancelAnimationFrame=id=>callbacks.delete(id)
 cam.rotation.set(-.159,-214*Math.PI/180,0,'YXZ')
 cam.fov=65;cam.updateProjectionMatrix()
 canvas.dataset.view='gallery'
 const frame=()=>{
  const todo=[...callbacks.values()];callbacks.clear()
  for(const f of todo)f(now)
  for(const {globe} of gates)globe.visible=false
  draw()
 }
 function toggle(){document.getElementById('mode').click()}
 function state(){const o=baths.ocean.uniforms;return [twilight,o.night.value,o.source?.value.z]}
 window.nextShot=(i)=>{
  now+=1000/24
  let k=Math.min(1,Math.max(0,(i-26)/50)),ease=k*k*(3-2*k)
  cam.rotation.set(-.102-.50*ease,-(222+6*ease)*Math.PI/180,0,'YXZ')
  cam.fov=39+ease*32;cam.updateProjectionMatrix()
  if(i===78||i===144){
   const prev=state()
   toggle()
   if(prev[0]!==state()[0])throw Error('jump at reversal')
  }
  frame()
  const s=state()
  if(Math.abs(s[0]-s[1])>1e-7)throw Error('pool out of sync')
  if(s[2]!=null&&Math.abs(s[0]-.5)<.055&&s[2]>.0001)throw Error('disc still visible')
  return [s,canvas.toDataURL('image/jpeg',.92).split(',')[1]]
 }
}
"""
with sync_playwright() as pw,pw.chromium.launch(args=['--enable-unsafe-swiftshader']) as browser:
 page=browser.new_page(viewport={'width':704,'height':704},reduced_motion='no-preference')
 errors=[]
 page.on('pageerror',lambda e: print(e,flush=True) or errors.append(str(e)))
 page.on('console',lambda m:print(m.text[:1200],flush=True) or errors.append(m.text[:600]) if m.type=='error' else None)
 page.route('**/cast/world.mjs*',lambda route:route.fulfill(content_type='application/javascript',body=(folder/'cast/world.mjs').read_text()+'\n'+script))
 page.goto(serve(folder)+'/greco-roman.html?room&day',wait_until='domcontentloaded',timeout=45000)
 page.wait_for_selector('#targets button',timeout=120000)
 page.evaluate("testLight()")
 assert not errors,errors
 dest=out/(rev+'.mp4')
 ff=subprocess.Popen([imageio_ffmpeg.get_ffmpeg_exe(),'-loglevel','error','-f','image2pipe','-framerate','24','-vcodec','mjpeg','-i','-','-c:v','libx264','-threads','2','-crf','26','-pix_fmt','yuv420p',str(dest)],stdin=subprocess.PIPE)
 for i in range(206):
  state,data=page.evaluate('i=>nextShot(i)',i)
  if i in (0,25,37,44,68,96,98,120,205):print('READY',i,state,flush=True)
  if i in (0,68,140):print("STILL",i,data,flush=True)
  ff.stdin.write(base64.b64decode(data))
  assert not errors,errors
 ff.stdin.close()
 assert ff.wait()==0
 assert state[0]==0
 data=base64.b64encode(dest.read_bytes()).decode()
 for i in range(0,len(data),24000):print("NATIVE",rev,i,data[i:i+24000],flush=True)
