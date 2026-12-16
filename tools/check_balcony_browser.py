"""Review the actual static site and capture screenshots without publishing."""
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
import threading
import sys
from playwright.sync_api import sync_playwright

root = Path(sys.argv[1]).resolve()
output = Path(sys.argv[2]).resolve()
output.mkdir(parents=True, exist_ok=True)
server = ThreadingHTTPServer(("127.0.0.1", 0), partial(SimpleHTTPRequestHandler, directory=str(root)))
threading.Thread(target=server.serve_forever, daemon=True).start()
base = f"http://127.0.0.1:{server.server_port}/"
try:
    with sync_playwright() as p:
        browser = p.chromium.launch()
        for width, height in [(390, 844), (768, 1024), (1440, 1000)]:
            page = browser.new_page(viewport={"width": width, "height": height}, reduced_motion="reduce")
            errors = []
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.goto(base + "mediterranean-balconies/", wait_until="networkidle")
            assert page.locator(".balcony-frame").count() == 8
            assert " ".join(page.locator("h1").inner_text().split()) == "Mediterranean Balconies"
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), width
            page.screenshot(path=str(output / f"hero-{width}.png"))
            page.locator("#collection").evaluate("(e) => e.scrollIntoView()")
            page.locator(".balcony-frame img").evaluate_all("(images) => Promise.all(images.map(i => {i.loading='eager';return i.decode()}))")
            page.screenshot(path=str(output / f"collection-{width}.png"))
            for view in ["Three-quarter", "Side", "Front"]:
                page.locator(f'input[name="view"][value="{view}"]').check()
                page.locator(".balcony-frame img").evaluate_all("(images) => Promise.all(images.map(i => i.decode()))")
                images = page.locator(".balcony-frame img").evaluate_all("(images) => images.map(i => i.getAttribute('src'))")
                cut_suffix = "-cut.webp" if view == "Front" else f"-{view.lower()}-cut.webp"
                assert all(cut_suffix in x for x in images), images
            for i in range(8):
                page.locator(".balcony-frame").nth(i).locator(".preview").click()
                modal = page.locator("#frame-dialog")
                assert modal.is_visible()
                for button in modal.locator("#detail-choices button").all():
                    button.click()
                    modal.locator("#detail-image").evaluate("(img) => img.decode()")
                modal.locator("#detail-parts summary").click()
                assert modal.locator("#detail-part-rows tr").count() > 0
                modal.locator("#detail-assembly summary").click()
                assert modal.locator("#detail-steps li").count() > 0
                assert modal.locator("#detail-download").get_attribute("href").endswith(f"C{i+1:02}")
                if i == 7:
                    modal.locator("#detail-choices button").filter(has_text="Exploded").click()
                    modal.locator("#detail-image").evaluate("(img) => img.decode()")
                    modal.evaluate("(e) => e.scrollTop = 0")
                    modal.screenshot(path=str(output / f"details-{width}.png"))
                page.keyboard.press("Escape")
                assert not modal.is_visible()
            note = page.locator(".print-grid .specs")
            note.scroll_into_view_if_needed()
            assert note.evaluate("""e => {
                const style=getComputedStyle(e),step=parseFloat(style.lineHeight);
                const top=e.getBoundingClientRect().top+parseFloat(style.paddingTop);
                const integral=n=>Math.abs(n-Math.round(n))<.02;
                return Array.from(e.children).every(row=>{
                    const r=row.getBoundingClientRect();
                    return integral((r.top-top)/step)&&integral(r.height/step)&&
                        Array.from(row.children).every(c=>getComputedStyle(c).lineHeight===style.lineHeight&&
                            integral((c.getBoundingClientRect().top-top)/step)&&integral(c.getBoundingClientRect().height/step));
                });
            }"""), ("ruled note baseline",width)
            note.screenshot(path=str(output / f"specs-{width}.png"))
            for section, name in [("#print-setup","print-guide"),("#colors","colours")]:
                page.locator(section).evaluate("(e) => e.scrollIntoView()")
                page.screenshot(path=str(output / f"{name}-{width}.png"))
            page.goto(base, wait_until="networkidle")
            panel = page.locator(".panel-catalan")
            panel.scroll_into_view_if_needed()
            panel.hover()
            panel.locator(".peek-thumb").last.click()
            page.wait_for_function("document.querySelector('.panel-catalan .pic img').src.includes('08-arc-i-sanefa-cut.webp')")
            assert panel.evaluate("""e => {
                const strip = e.querySelector('.peek-strip').getBoundingClientRect();
                const title = e.querySelector('.tile.name').getBoundingClientRect();
                return title.top - strip.bottom >= 2;
            }"""), ("homepage preview strip overlaps title", width)
            panel.screenshot(path=str(output / f"homepage-preview-{width}.png"))
            page.goto(base + "downloads/?collection=mediterranean-balconies", wait_until="networkidle")
            cards = page.locator('.download-card[data-family="mediterranean-balconies"]')
            assert cards.count() == 8
            cards.first.scroll_into_view_if_needed()
            cards.first.locator(".model-download-actions a.primary").wait_for(state="visible")
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), width
            for card in cards.all():
                assert card.locator(".model-download-actions a.primary").evaluate(
                    "(a) => getComputedStyle(a).alignItems === 'center' && getComputedStyle(a).justifyContent === 'center'")
            page.screenshot(path=str(output / f"downloads-{width}.png"))
            assert not errors, errors
            page.close()
        browser.close()
finally:
    server.shutdown()
print("PASS: 3 viewport widths, 8 kit detail dialogs, all 37 views, colour and assembly data, homepage preview")
