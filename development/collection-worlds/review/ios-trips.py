"""Run on macOS with Xcode and an iOS runtime. Only the test host gets the timing probe."""
from pathlib import Path
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import re,subprocess,json,threading,queue,shutil,tempfile,os,sys
from urllib.parse import urlsplit
root=Path(__file__).resolve().parents[1]
os.chdir(root)
def sim(*args):
 return subprocess.check_output(['xcrun','simctl',*args],text=True).strip()
devices=json.loads(sim('list','devices','available','-j'))['devices']
runtime,model=max(((k,d) for k,v in devices.items() if 'iOS-' in k for d in v if d['name'].startswith('iPhone')),key=lambda x:(x[0],x[1]['name']=='iPhone 16 Pro',x[1]['name']))
uid=model['udid']
print('DEVICE',runtime,model['name'],uid)
if model['state']!='Booted':sim('boot',uid)
sim('bootstatus',uid,'-b')
# A dedicated iOS WebKit shell avoids the first-run Safari setup sheet.
import plistlib,platform
app=Path(tempfile.mkdtemp())/'Trips.app'
app.mkdir()
bundle='org.instaxreview.trips'
with (app/'Info.plist').open('wb') as f:
 plistlib.dump(dict(CFBundleIdentifier=bundle,CFBundleExecutable='Trips',CFBundleName='Trips',CFBundleVersion='1',CFBundleShortVersionString='1.0',CFBundlePackageType='APPL',MinimumOSVersion='16.0',UILaunchScreen={},NSAppTransportSecurity={'NSAllowsLocalNetworking':True}),f)
src=app.parent/'Trips.m'
src.write_text("""#import <UIKit/UIKit.h>
#import <WebKit/WebKit.h>
@interface App : UIResponder<UIApplicationDelegate>
@property(nonatomic,strong) UIWindow *window;
@end
@implementation App
- (BOOL)application:(UIApplication*)app didFinishLaunchingWithOptions:(NSDictionary*)options {
 self.window=[[UIWindow alloc] initWithFrame:UIScreen.mainScreen.bounds];
 UIViewController *vc=[UIViewController new];
 WKWebViewConfiguration *config=[WKWebViewConfiguration new];
 config.websiteDataStore=[WKWebsiteDataStore nonPersistentDataStore];
 config.allowsInlineMediaPlayback=YES;
 config.mediaTypesRequiringUserActionForPlayback=WKAudiovisualMediaTypeNone;
 WKWebView *web=[[WKWebView alloc] initWithFrame:self.window.bounds configuration:config];
 vc.view=web;
 self.window.rootViewController=vc;
 [self.window makeKeyAndVisible];
 NSURL *url=[NSURL URLWithString:NSProcessInfo.processInfo.arguments[1]];
 [web loadRequest:[NSURLRequest requestWithURL:url]];
 return YES;
}
@end
int main(int argc,char**argv) {
 @autoreleasepool { return UIApplicationMain(argc,argv,nil,NSStringFromClass(App.class)); }
}
""")
sdk=subprocess.check_output(['xcrun','--sdk','iphonesimulator','--show-sdk-path'],text=True).strip()
subprocess.run(['xcrun','--sdk','iphonesimulator','clang','-fobjc-arc','-framework','UIKit','-framework','Foundation','-framework','WebKit','-isysroot',sdk,'-target',platform.machine()+'-apple-ios16.0-simulator',str(src),'-o',str(app/'Trips')],check=True)
subprocess.run(['codesign','--force','--sign','-',str(app)],check=True)
sim('install',uid,str(app))
def launch(url):
 for i in range(3):
  try:
   print('WKWebView',sim('launch','--terminate-running-process',uid,bundle,url))
   return
  except subprocess.CalledProcessError:
   if i==2:raise

probe=Path('review/ios/cloud.js').read_bytes()
class Handler(SimpleHTTPRequestHandler):
 def guess_type(self,path):
  if str(path).endswith(('.mjs','.js')):return 'text/javascript'
  return super().guess_type(path)
 def log_message(self,fmt,*a):
  if '404' in fmt%a:print('HTTP',fmt%a)
 def send_response(self,code,message=None):
  if hasattr(self,'path') and self.path.endswith('.mjs') and not hasattr(self.server,'mjs'):
   print('MODULE',self.path,self.guess_type(self.path));self.server.mjs=True
  super().send_response(code,message)
 def do_POST(self):
  if self.path=='/boot':
   print('PREFLIGHT',self.rfile.read(int(self.headers['Content-Length'])).decode())
   self.send_response(204);self.end_headers();self.server.results.put({});return
  if self.path!='/result':return self.send_error(404)
  data=json.loads(self.rfile.read(int(self.headers['Content-Length'])))
  self.send_response(204);self.end_headers()
  self.server.results.put(data)
 def do_GET(self):
  url=urlsplit(self.path)
  if self.path=='/boot':
   self.send_response(200);self.send_header('Content-Type','text/html');self.end_headers()
   self.wfile.write(b'''<!DOCTYPE html><title>Safari check</title><script>
   const gl=document.createElement('canvas').getContext('webgl2')
   fetch('/boot',{method:'POST',body:JSON.stringify({gl:!!gl,renderer:gl?.getParameter(gl.RENDERER),ua:navigator.userAgent})})
   </script>''');return
  # Safari requests ranges when it decodes a fast-start MP4.
  request=re.fullmatch(r'bytes=(\d+)-(\d*)',self.headers.get('Range',''))
  if request and url.path.endswith(('.mp4','.webm')):
   media=Path(self.translate_path(url.path))
   if not media.is_file():return self.send_error(404)
   size=media.stat().st_size
   first=int(request[1]);last=min(size-1,int(request[2] or size-1))
   if last<first:return self.send_error(416)
   self.send_response(206)
   self.send_header('Content-Type',self.guess_type(str(media)))
   self.send_header('Content-Range',f'bytes {first}-{last}/{size}')
   self.send_header('Accept-Ranges','bytes')
   self.send_header('Content-Length',str(last-first+1));self.end_headers()
   with media.open('rb') as f:
    f.seek(first);self.wfile.write(f.read(last-first+1))
   return
  if not url.path.endswith('.html'):return super().do_GET()
  probe=(globals()['probe'] if 'test=' in url.query else b'')
  page=Path(self.translate_path(url.path)).read_bytes().replace(b'<body',b'<script>'+probe+b'</script><body',1)
  self.send_response(200);self.send_header('Content-Type','text/html');self.send_header('Content-Length',str(len(page)));self.end_headers();self.wfile.write(page)
def trial(folder,world,theme):
 host='greco-roman'
 with ThreadingHTTPServer(('127.0.0.1',0),lambda *a:Handler(*a,directory=str(folder))) as server:
  server.results=queue.Queue()
  threading.Thread(target=server.serve_forever,daemon=True).start()
  url=f'http://127.0.0.1:{server.server_port}/{host}.html?room&{theme}&test={world}'
  launch(url)
  try:return server.results.get(timeout=80)
  except queue.Empty:return {'target':world,'error':'No Safari callback'}
  finally:
   server.shutdown()
   subprocess.run(['xcrun','simctl','terminate',uid,bundle],capture_output=True)
with ThreadingHTTPServer(('127.0.0.1',0),Handler) as boot:
 boot.results=queue.Queue()
 threading.Thread(target=boot.serve_forever,daemon=True).start()
 for retry in range(2):
  launch(f'http://127.0.0.1:{boot.server_port}/boot')
  try:boot.results.get(timeout=20);break
  except queue.Empty:print('retry preflight')
 boot.shutdown()

with tempfile.TemporaryDirectory() as tmp:
 dest=Path(tmp)/'sea'
 shutil.copytree(root/'public',dest,copy_function=os.link)
 for version in ('333','334','337','342','349','357'):
  layer=Path('review/ios')/version
  for f in layer.rglob('*'):
   if f.is_file():
    path=dest/f.relative_to(layer)
    path.parent.mkdir(parents=True,exist_ok=True)
    path.unlink(missing_ok=True)
    os.link(f,path)
 import hashlib
 for asset in ('greco/water.mjs','greco/bath.mjs','greco-roman.html','cast/world.mjs','greco/sky.mjs','greco/stone.mjs'):
  print('ASSET',asset,hashlib.sha256((dest/asset).read_bytes()).hexdigest())
 loc=dest/'cast/world.mjs'
 loc.unlink()
 failures=[]
 originals={name:(dest/'greco'/name).read_bytes() for name in ['bath.mjs','sky.mjs']}
 for name in originals:(dest/'greco'/name).unlink()
 for theme in ['day','night']:
  for v in (['before','cloud'] if theme=='day' else ['cloud','before']):
   for name in originals:
    (dest/'greco'/name).write_bytes(originals[name] if v=='before' else (Path('review/ios/cloud')/name).read_bytes())
   source=Path('review/ios/sea-'+v+'.mjs').read_text()
   source=source.replace('baths.sail(seconds)','baths.sail(seconds);window.seaSample?.()')
   if theme=='day':
    source=source.replace("if(tide){entryMaps=null;baths.releaseEntry()}", """if(tide){
     const cv=document.createElement('canvas')
     cv.width=166;cv.height=Math.round(166*H/W)
     window.views=[]
     for(const moment of [1.84,2.38,2.66]){
      time=moment;place();baths.travel(time,W,H,W/2,H/2,Math.min(W,H)*.71,cam,moment);draw()
      cv.getContext('2d').drawImage(canvas,0,0,cv.width,cv.height)
      window.views.push(cv.toDataURL('image/jpeg',.72).split(',')[1])
     }
     time=4.5;place();entryMaps=null;baths.releaseEntry()
    }""")
   loc.write_text(source)
   r=trial(dest,'greco-roman',theme)
   for img in r.pop('views',[]):print('IMAGE',v,img)
   print('SEA',v,theme,json.dumps(r),flush=True)
   if r.get('error') or r.get('errors') or not r.get('frames'):failures.append((v,theme))
 if failures:sys.exit(str(failures))
