"""Offline-only recording. Run python record-collection.py PATH_TO_BUILT_SITE from rooms."""
import os,base64,json,subprocess,sys,threading,shutil
from pathlib import Path
from tempfile import TemporaryDirectory
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from functools import partial
from playwright.sync_api import sync_playwright

out=Path('reel/collection')
out.mkdir(parents=True,exist_ok=True)
with TemporaryDirectory() as tmp:
 stage=Path(tmp)
 subprocess.run(['node','collection-capture.mjs',sys.argv[1],tmp],check=True)
 subprocess.run(['../node_modules/.bin/esbuild','collection-record.mjs','--bundle',f'--outfile={tmp}/record.js'],check=True)
 (stage/'index.html').write_text('<script src="record.js"></script>')
 with ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=tmp)) as server,sync_playwright() as p:
  threading.Thread(target=server.serve_forever,daemon=True).start()
  browser=p.chromium.launch(executable_path=os.getenv("CHROMIUM") or shutil.which('chromium'),args=['--enable-unsafe-swiftshader','--use-angle=swiftshader'])
  tab=browser.new_page()
  tab.on('pageerror',lambda e:print(e,flush=True))
  tab.goto(f'http://127.0.0.1:{server.server_port}/')
  rows=[]
  for i,item in enumerate(json.loads((stage/'list.json').read_text())):
   rows.append(tab.evaluate('f=>capture(f)',item))
   if i==7:continue
   for n,(back,yaw) in enumerate([(0,0),(1,0)]+[(0,step*.085) for step in (-4,-3,-2,-1,1,2,3,4)]):
    (stage/f'{n}.png').write_bytes(base64.b64decode(tab.evaluate('a=>snap(...a)',[back,yaw])))
   subprocess.run(['node','collection-pack.mjs',tmp,str(out/f'{i}.webp')],check=True)
  browser.close()
  server.shutdown()
 (out/'frames.json').write_text(json.dumps(rows,indent=1)+'\n')
