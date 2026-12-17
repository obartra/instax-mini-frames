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
    page.click("#modes button:text-is('ELEGOO')")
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
    page.click("#modes button:text-is('Recommended')")
    page.click("#stock")
    page.click("text=Clear shelf")
    page.click("text=+ 6 · 38 originals")
    page.click("#picker button:text-is('Close')")
    page.click("#modes button:text-is('Recommended')")
    page.check("#ready")
    assert page.locator(".card").count() == 38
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
    page.click("#modes button:text-is('By count')")
    page.select_option("#limit", "1")
    assert "1 of 1" in page.inner_text(".hero")
    page.select_option("#limit", "2")
    assert "Front · Antique gold" in page.inner_text("#recipe")
    assert "Mat · Warm ivory" in page.inner_text("#recipe")
    page.click("#modes button:text-is('My spools')")
    assert "#A4A29A" in page.inner_text("#recipe") and "#202323" in page.inner_text("#recipe")
    assert not errors, errors
    page.close()


if __name__ == "__main__":
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=os.getenv("CHROMIUM"))
        for width in (320, 390, 1280):
            check(browser, sys.argv[1], width)
        browser.close()
