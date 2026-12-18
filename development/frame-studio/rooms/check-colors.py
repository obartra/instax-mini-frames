"""Exercise the 3D editor's session state, palette trials and collection handoff."""
import os
import sys
from playwright.sync_api import sync_playwright

url = sys.argv[1].rstrip('/') + '/'
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.getenv('CHROMIUM'),
        args=['--enable-unsafe-swiftshader', '--use-angle=swiftshader'])
    for width, height in [(390, 844), (1280, 800)]:
        mobile = width < 600
        page = browser.new_page(viewport={'width': width, 'height': height},
            has_touch=mobile, is_mobile=mobile, reduced_motion='reduce')
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.goto(url)
        page.wait_for_selector('#livePiece[data-ready]')
        page.click('#playEdit')
        page.click('#quickPaint button[aria-pressed=true]')
        assert page.is_disabled('#quickUndo')
        page.fill('#quickWheel', '#4fe2bc')
        assert page.locator('#quickPaint [aria-pressed=true]').count() == 1
        page.click('#quickViews button:nth-child(4)')
        page.fill('#quickWheel', '#b9196e')
        page.click('#quickViews button:first-child')
        page.click('#quickUndo')
        assert page.input_value('#quickPart').startswith('back:')
        page.click('#colorMix')
        page.click('#colorMix')
        assert page.inner_text('#quickViews [aria-pressed=true]') == 'Back'
        page.click('#quickUndo')
        page.click('#colorMix')
        page.click('#mixPanel>button:last-child')
        page.click('#quickUndo')
        assert page.evaluate("JSON.parse(localStorage['studio-mode'])") == 'design'
        assert page.evaluate("Object.keys(JSON.parse(sessionStorage['room-trials']).trials)") == []
        page.click('#quickDone')
        page.click('#serial')
        page.click('#glassNext')
        page.click('#glassPalette button:nth-child(2)')
        page.wait_for_selector('#studio.mixing[data-scene="1"]')
        assert not errors, errors
        print(width, 'PASS', flush=True)
        page.close()
