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
        for i in range(len(frames)):
            frame = frames[(i + 7) % len(frames)]
            if i:
                page.click("#next")
            page.wait_for_function("s=>document.querySelector('#modelName').textContent===s",
                                   arg=frame["title"])
            page.wait_for_timeout(565)
            assert frame["key"] in page.get_attribute("#make", "href")
            for progress in (.25, .5, .76, 1, 0):
                page.evaluate("p=>scrollTo(0,p*(document.documentElement.scrollHeight-innerHeight))",
                              progress)
                page.wait_for_function("p=>document.getElementById('make').hidden===(p<.94)",
                                       arg=progress)
                page.wait_for_timeout(80)
        page.click("#light")
        page.wait_for_timeout(500)
        page.click("#light")
        page.emulate_media(reduced_motion="reduce")
        page.wait_for_selector("#make:visible")
        assert not errors, errors
        page.close()
        print(f"{width}x{height}: {len(frames)} Space Age designs passed")
    browser.close()
