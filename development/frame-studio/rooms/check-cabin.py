"""Check the Space Age gallery against a built site served over HTTP."""
import json
import os
from pathlib import Path
import sys

from playwright.sync_api import sync_playwright

url = sys.argv[1].rstrip("/") + "/cabin.html"
frames = json.loads((Path(__file__).parent / "reel/collection/frames.json").read_text())
with sync_playwright() as playwright:
    browser = playwright.chromium.launch(
        executable_path=os.environ.get("CHROMIUM"), args=["--disable-webgl"])
    for width, height in [(390, 844), (1280, 760)]:
        page = browser.new_page(viewport=dict(width=width, height=height),
                                has_touch=width < 600, is_mobile=width < 600)
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("response", lambda r: errors.append(r.url) if r.status >= 400 else None)
        page.goto(url, wait_until="networkidle")
        page.mouse.wheel(0, height * .36)
        page.wait_for_function("()=>document.querySelector('#serial').textContent.startsWith('09')")
        page.wait_for_timeout(550)
        assert page.is_visible("#inspect")
        page.click("#prev")
        page.wait_for_timeout(620)
        for i in range(len(frames)):
            frame = frames[(i + 7) % len(frames)]
            if i:
                page.click("#next")
            page.wait_for_function("s=>document.querySelector('#modelName').textContent===s",
                                   arg=frame["title"])
            page.wait_for_timeout(565)
            assert frame["key"] in page.get_attribute("#make", "href")
            origin = page.evaluate("scrollY")
            if width < 600:
                page.touchscreen.tap(width // 2, height // 2)
            else:
                page.mouse.click(width // 2, height // 2)
            page.wait_for_selector("#back:visible")
            assert not page.is_visible("#selector")
            if not i:
                page.wait_for_function("()=>document.documentElement.hasAttribute('data-bench')")
                page.wait_for_function("()=>document.querySelector('#play').ariaPressed==='false'")
            else:
                page.mouse.wheel(0, 40)
                page.wait_for_function("()=>document.querySelector('#play').ariaPressed==='false'")
            for progress in (.25, .5, .76, 1, 0):
                page.evaluate("p=>scrollTo(0,p*(document.documentElement.scrollHeight-innerHeight))",
                              progress)
                page.wait_for_function("p=>document.getElementById('make').hidden===(p<.94)",
                                       arg=progress)
                page.wait_for_timeout(80)
            if i % 3 == 0:
                page.go_back()
            elif i % 3 == 1:
                page.keyboard.press("Escape")
            else:
                page.click("#back")
            page.wait_for_selector("#inspect:visible")
            page.wait_for_timeout(120)
            assert page.inner_text("#modelName") == frame["title"]
            assert abs(page.evaluate("scrollY") - origin) <= 1
        page.click("#play")
        page.wait_for_function("()=>scrollY>25 && document.documentElement.classList.contains('detail')")
        page.mouse.wheel(0, 50)
        page.wait_for_function("()=>document.querySelector('#play').ariaPressed==='false'")
        page.click("#back")
        page.wait_for_selector("#inspect:visible")
        page.click("#light")
        page.wait_for_timeout(500)
        page.click("#light")
        page.emulate_media(reduced_motion="reduce")
        page.click("#inspect")
        page.wait_for_selector("#make:visible")
        page.click("#back")
        page.wait_for_selector("#inspect:visible")
        assert not errors, errors
        page.close()
        print(f"{width}x{height}: {len(frames)} Space Age designs passed")
    browser.close()
