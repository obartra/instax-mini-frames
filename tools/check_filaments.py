# SPDX-License-Identifier: MIT
"""Run against a staged site with Playwright Chromium and a local HTTP server."""
import os
import sys
from playwright.sync_api import sync_playwright


def check(browser, url, width):
    page = browser.new_page(viewport={"width": width, "height": 840})
    errors = []
    page.set_default_timeout(3500)
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(url.rstrip("/") + "/filaments/?collection=mediterranean-balconies")
    assert page.locator(".card").count() == 8
    if not page.locator("#others").evaluate("d=>d.open"):
        page.click("#others summary")
    page.click("#more button:text-is('ELEGOO')")
    page.locator(".card").last.click()
    assert "after layer 17" in page.inner_text("#recipe")
    page.locator("#parts button").filter(has_text="Cobalt").click()
    page.fill('[aria-label="Spool name"]', "Lagoon")
    page.fill('[aria-label="Custom hex"]', "#167C78")
    page.click("text=Add spool")
    page.reload()
    assert "Lagoon (#167C78) after layer 17" in page.inner_text("#recipe")
    assert "Lagoon" not in page.locator(".recipe").filter(has_text="Back").inner_text()
    page.click("#reset")
    assert "Lagoon" not in page.inner_text("#recipe")
    page.click("#undo")
    assert "Lagoon" in page.inner_text("#recipe")
    page.select_option("#family", "all")
    page.wait_for_function("document.querySelectorAll('canvas[width]').length === 57")
    assert page.evaluate("document.body.scrollWidth <= innerWidth")
    if not page.locator("#others").evaluate("d=>d.open"):
        page.click("#others summary")
    page.click("#more button:text-is('Recommended')")
    page.click("#stock")
    page.click("text=Clear shelf")
    page.click("text=+ 6 · 34 originals")
    page.click("#picker button:text-is('Close')")
    if not page.locator("#others").evaluate("d=>d.open"):
        page.click("#others summary")
    page.click("#more button:text-is('Recommended')")
    page.check("#ready")
    assert page.locator(".card").count() == 34
    page.click("#stock")
    page.click("text=Clear shelf")
    for color in ("Stone gray", "Charcoal"):
        page.locator("#picker .row").filter(has_text=color).click()
    page.click("#picker button:text-is('Close')")
    assert page.locator(".card .fit").count() == 57
    page.select_option("#family", "mediterranean-balconies")
    assert page.locator(".fit0").count() == 8
    page.locator(".card").last.click()
    assert "All owned" not in page.inner_text("#summary")
    assert "#A4A29A" in page.inner_text("#recipe") and "#202323" in page.inner_text("#recipe")
    page.click(".variants button:text-is('Option 2')")
    assert page.locator(".variants button").nth(1).get_attribute("aria-pressed") == "true"
    page.select_option("#family", "space-age")
    # These pixels are inside the old photo rectangle but outside the actual opening.
    for title, x, y in [("Offset Oval", 0.25, 0.36), ("Round Signal", 0.24, 0.32)]:
        canvas = page.locator(".card").filter(has_text=title).locator("canvas")
        page.wait_for_function("document.querySelectorAll('.card canvas[width]').length === 15")
        rgb = canvas.evaluate("""(c, xy) => Array.from(c.getContext('2d')
            .getImageData(c.width*xy[0], c.height*xy[1], 1, 1).data).slice(0,3)""", [x, y])
        assert max(rgb) - min(rgb) < 20, (title, rgb)
    page.select_option("#family", "rococo")
    page.locator(".card").first.click()
    if not page.locator("#others").evaluate("d=>d.open"):
        page.click("#others summary")
    page.click("#more button:text-is('By count')")
    page.select_option("#limit", "1")
    assert "1 of 1" in page.inner_text(".hero")
    page.select_option("#limit", "2")
    assert "Front · Start with White (#FFFFFF). Change to Antique gold" in page.inner_text("#recipe")
    assert "Integrated mat · White" in page.inner_text("#recipe")
    page.click("#modes button:text-is('My spools')")
    assert "#A4A29A" in page.inner_text("#recipe") and "#202323" in page.inner_text("#recipe")
    page.select_option("#family", "all")
    if not page.locator("#others").evaluate("d=>d.open"):
        page.click("#others summary")
    page.click("#more button:text-is('By count')")
    page.select_option("#limit", "3")
    acanthus = page.locator(".card").filter(has_text="Acanthus Gallery")
    assert acanthus.locator(".mat path").get_attribute("fill") == "#F0EADB"
    page.wait_for_function("document.querySelectorAll('.card canvas[width]').length === 57")
    # The shaded mat bevel must not become a charcoal stripe.
    assert acanthus.locator("canvas").evaluate("""c => {
        const p = c.getContext('2d').getImageData(66,120,5,1).data;
        return [0,4,8,12,16].every(i => p[i] > 180);
    }""")
    page.select_option("#family", "space-age")
    if not page.locator("#others").evaluate("d=>d.open"):
        page.click("#others summary")
    page.click("#more button:text-is('Recommended')")
    card = page.locator(".card").filter(has_text="Apollo Egg")
    assert card.locator(".chips i").count() == 2
    card.click()
    assert "Back reuses Warm ivory" in page.inner_text(".hero")
    with page.expect_download() as download:
        page.click("text=Save recipe")
    exported = download.value.path().read_text()
    assert "Charcoal" not in exported
    assert "Back · Warm ivory (#F0EADB)" in exported
    assert "Tangerine (#ED701C) after layer 150" in exported
    page.click("#return")
    page.click("#stock")
    page.click("text=Clear shelf")
    page.click('[aria-label="Add Warm ivory"]')
    page.click('#picker button:text-is("Close")')
    page.click('#modes button:text-is("+2 spools")')
    page.click('text=Shopping list')
    assert "Warm ivory #" not in page.input_value("textarea")
    page.click('#picker button:text-is("Close")')
    page.locator('#shop button:text-is("Skip")').first.click()
    assert page.inner_text("#stock") == "Shelf (1)"
    page.click('text=Wall')
    page.click('button:text-is("Angle")')
    page.locator(".card").first.click()
    page.wait_for_function("document.querySelector('#stage img')?.naturalWidth>0")
    page.click('#stage')
    page.click('#zoomViews button:text-is("Profile")')
    page.wait_for_function("document.querySelector('#zoom img')?.naturalWidth>0")
    page.click('#picker button:text-is("Close")')
    page.click('text=Just this frame')
    page.click('#return')
    assert page.locator(".card").count() == 1
    assert page.evaluate("document.body.scrollWidth <= innerWidth")
    assert not errors, errors
    page.close()


if __name__ == "__main__":
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=os.getenv("CHROMIUM"))
        for width in (320, 390, 1280):
            check(browser, sys.argv[1], width)
        browser.close()
