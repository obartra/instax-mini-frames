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
            page.wait_for_function("()=>document.querySelector('#selector').inert")
            if not i:
                page.wait_for_function("()=>document.documentElement.hasAttribute('data-bench')")
                page.wait_for_function("()=>!document.documentElement.hasAttribute('data-moving')")
            else:
                page.mouse.wheel(0, 40)
                page.wait_for_function("()=>!document.documentElement.hasAttribute('data-moving')")
            for progress in (.25, .5, .76, 1, [1, .76, .28, 0][i % 4]):
                page.evaluate("p=>scrollTo(0,p*(document.documentElement.scrollHeight-innerHeight))",
                              progress)
                page.wait_for_function("p=>document.getElementById('make').hidden===(p<.94)",
                                       arg=progress)
                page.wait_for_timeout(80)
            if not i:
                page.click("#manual")
                assert page.locator("#proofs button").count() == len(frames)
                page.keyboard.press("Escape")
                page.wait_for_selector("#guide", state="hidden")
                assert page.is_visible("#back")
            if i % 3 == 0:
                page.go_back()
            elif i % 3 == 1:
                page.keyboard.press("Escape")
            else:
                page.click("#back")
            if progress > 0:
                page.wait_for_selector("html.returning")
                page.wait_for_function("p=>scrollY<(p*.95)*(document.documentElement.scrollHeight-innerHeight)", arg=progress)
            page.wait_for_selector("html:not(.detail) #inspect:visible")
            page.wait_for_timeout(120)
            assert page.inner_text("#modelName") == frame["title"]
            assert abs(page.evaluate("scrollY") - origin) <= 1
        assert not page.locator("#play").count()
        page.click("#manual")
        keys = page.locator("#keys button")
        keys.nth(1).click()
        page.wait_for_selector("#proofs", state="hidden")
        for _ in frames:
            page.click("#dial")
            assert page.locator("#slots button").count() >= 3
        page.locator("#slots button").first.click()
        page.locator("#colors button").nth(7).click()
        assert "Cobalt" in page.inner_text("#supply")
        keys.nth(2).click()
        page.wait_for_selector("#materials", state="hidden")
        assert "Cobalt" in page.inner_text("#recipe")
        keys.first.click()
        page.wait_for_selector("#assembly", state="hidden")
        page.locator("#proofs button").nth(1).click()
        page.wait_for_function("()=>document.querySelector('#serial').textContent.startsWith('02')")
        page.wait_for_function("()=>scrollY>25 && document.documentElement.classList.contains('detail')")
        page.click("#piece")
        held = page.evaluate("scrollY")
        page.wait_for_timeout(250)
        assert page.evaluate("scrollY") == held
        page.click("#piece")
        page.wait_for_function("held=>scrollY>held+10",arg=held)
        page.mouse.wheel(0, 50)
        page.wait_for_function("()=>!document.documentElement.hasAttribute('data-moving')")
        page.click("#back")
        page.wait_for_selector("html:not(.detail) #inspect:visible")
        page.click("#light")
        page.wait_for_timeout(500)
        page.click("#light")
        page.emulate_media(reduced_motion="reduce")
        page.click("#inspect")
        page.wait_for_selector("#make:visible")
        page.click("#back")
        page.wait_for_selector("html:not(.detail) #inspect:visible")
        assert not errors, errors
        page.close()
        print(f"{width}x{height}: {len(frames)} Space Age designs passed")
    browser.close()
