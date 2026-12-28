"""Run the registered gallery, inspection, picker and workshop cases without a server."""
from pathlib import Path
from urllib.parse import urlparse
import os,json
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parent
assets = root / 'dist'
def route(request):
    name = urlparse(request.request.url).path.lstrip('/')
    path = (assets / name).resolve()
    if name == 'room-matrix.html':
        request.fulfill(path=root / name)
    elif path.is_relative_to(assets) and path.is_file():
        request.fulfill(path=path)
    else:
        request.abort()

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),
        args=['--enable-unsafe-swiftshader', '--use-angle=swiftshader'])
    failures = []
    for mode in ['phone','desktop']:
        phone = mode == 'phone'
        for entry in json.loads((assets/'worlds.json').read_text()):
            world=entry['id']
            errors = []
            page = browser.new_page(viewport=dict(width=402 if phone else 1366,
                height=662 if phone else 768), is_mobile=phone, has_touch=phone,
                reduced_motion='reduce')
            page.on('pageerror',lambda error: errors.append(str(error)))
            page.route('https://fixture.test/**',route)
            page.goto('https://fixture.test/room-matrix.html?'+mode)
            control = page.get_by_role('button',name=world,exact=True)
            control.tap() if phone else control.click()
            page.locator('pre').filter(has_text='DONE').wait_for(timeout=240000)
            summary = page.locator('pre').inner_text()
            print(summary,flush=True)
            if errors or 'FAIL' in summary or summary.count('bench OK') != 2:
                failures.append((mode,world,errors,summary))
            page.close()
    browser.close()
    if failures:
        raise SystemExit(failures)
