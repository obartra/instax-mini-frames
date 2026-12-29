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
 baths.sail(0)
 const S=1536,K=S/2-3,images=[]
 const tile=document.createElement('canvas')
 tile.width=tile.height=S
 const ctx=tile.getContext('2d',{willReadFrequently:true})
 render.setPixelRatio(1);render.setSize(S,S,false)
 cam.clearViewOffset();cam.aspect=1;cam.fov=360/Math.PI*Math.atan(S/2/K)
 cam.updateProjectionMatrix();cam.position.set(0,0,0)
 const q=Math.PI/2
 for(const [x,y] of [[0,0],[0,-q],[0,-2*q],[0,q],[q,0],[-q,0]]){
  cam.rotation.set(x,y,0,'YXZ')
  render.render(scene,cam)
  ctx.clearRect(0,0,S,S);ctx.drawImage(canvas,0,0)
  images.push(ctx.getImageData(0,0,S,S).data)
 }
 const dst=document.createElement('canvas'),w=dst.width=4096,h=dst.height=w/2
 const output=dst.getContext('2d'),img=output.createImageData(w,h),pixels=img.data
 let holes=0
 const cx=[],cz=[]
 for(let i=0;i<w;i++){
  const theta=((i+.5)/w-.5)*Math.PI*2
  cx.push(Math.sin(theta));cz.push(-Math.cos(theta))
 }
 for(let j=0;j<h;j++){
  const phi=(.5-(j+.5)/h)*Math.PI,y=Math.sin(phi),r=Math.cos(phi)
  for(let i=0;i<w;i++){
   const x=cx[i]*r,z=cz[i]*r,D=Math.max(Math.abs(x),Math.abs(y),Math.abs(z))
   let face,u,v
   if(Math.abs(y)===D){face=y>0?4:5;u=x;v=y>0?z:-z}
   else if(Math.abs(z)===D){face=z<0?0:2;u=z<0?x:-x;v=y}
   else{face=x>0?1:3;u=x>0?z:-z;v=y}
   const xx=S/2-.5+K*u/D,yy=S/2-.5-K*v/D,ix=xx|0,iy=yy|0
   const fx=xx-ix,fy=yy-iy,off=(iy*S+ix)*4,a=images[face],d=(j*w+i)*4
   if(a[off+3]<120)holes++
   for(let c=0;c<3;c++){
    const p=off+c,t=p+S*4
    pixels[d+c]=(a[p]*(1-fx)+a[p+4]*fx)*(1-fy)+(a[t]*(1-fx)+a[t+4]*fx)*fy
   }
   pixels[d+3]=255
  }
 }
 output.putImageData(img,0,0)
 return {data:dst.toDataURL('image/jpeg',.945).split(',')[1],holes}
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
 record('title-'+theme,base64.b64encode(page.screenshot(type='jpeg',quality=97)).decode())
 page.set_viewport_size({'width':1280,'height':850})
 page.wait_for_timeout(1500)
 page.keyboard.press('ArrowRight')
 page.wait_for_selector('canvas[data-view=workshop]')
 page.wait_for_timeout(900)
 record('bench-'+theme,base64.b64encode(page.screenshot(type='jpeg',quality=84)).decode())
 page.keyboard.press('Escape')
 page.wait_for_selector('canvas[data-view=gallery]')
 page.wait_for_timeout(500)
 result=page.evaluate('captureBath()')
 print('READY',theme,result['holes'],len(result['data']),flush=True)
 record('bath-'+theme,result['data'])
