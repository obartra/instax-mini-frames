"""Bake the first transparent WebGL frame to cover cold network starts."""
import base64, mimetypes, os
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

def serve(route):
    path = urlsplit(route.request.url).path
    if path == '/':
        return route.fulfill(content_type='text/html', body='<style>iframe{border:0;width:100vw;height:100vh}</style><iframe></iframe>')
    file = Path('dist') / path.lstrip('/')
    if not file.is_file():
        return route.abort()
    data = file.read_bytes()
    if path == '/cast/world.mjs':
        data = data.replace(b'budgets.previewPixels', b'640000').replace(
            b'frameElement.ready?.()', b"frameElement.ready(canvas.toDataURL('image/webp', .94))")
    route.fulfill(body=data, content_type=mimetypes.guess_type(path)[0] or 'application/octet-stream')

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'), args=['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage','--no-sandbox'])
    page = browser.new_page(viewport={'width':960,'height':960}, device_scale_factor=2.5)
    page.route('**/*',serve)
    page.goto('https://fixture.test/')
    for host in ['study','rococo','island']:
        for theme in ['day','night']:
            result = page.evaluate("""src=>new Promise(resolve=>{
              const layer=document.querySelector('iframe')
              layer.ready=resolve
              layer.src=src
            })""", f'brutalist.html?host={host}&sky={theme}')
            assert result.startswith('data:image/webp;')
            Path(f'dist/cast/entry-{host}-{theme}.webp').write_bytes(base64.b64decode(result.split(',')[1]))
    browser.close()
