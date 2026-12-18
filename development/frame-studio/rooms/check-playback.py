"""Exercise real-time continuous playback, transport controls and route changes."""
import os
import sys
from playwright.sync_api import sync_playwright

root = sys.argv[1].rstrip("/") + "/"
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.getenv("CHROMIUM"),
        args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader"])
    errors = []
    def open_guide(width,height,frame,step):
        mobile = width < 700
        page = browser.new_page(viewport=dict(width=width,height=height),
                                is_mobile=mobile,has_touch=mobile,reduced_motion="no-preference")
        page.on("pageerror",lambda e: errors.append(e.stack))
        page.on("console",lambda m: errors.append(m.text) if m.type=="error" else None)
        family = "rococo" if frame.startswith("rococo") else frame.rsplit("-",1)[0]
        page.goto(root+f"?collection={family}&frame={frame}&lesson={step}")
        page.wait_for_selector("#journey[data-loaded] #replay:enabled")
        assert page.locator("#lessonCard nav").evaluate("e=>e.scrollWidth<=e.clientWidth+1")
        return page

    def expect(page,step,label="Pause"):
        page.wait_for_selector(f'#journey[data-loaded="{step}"] #replay[aria-label="{label}"]',timeout=55000)
        assert page.url.endswith("lesson="+step)
        print(step,label,flush=True)

    phone = open_guide(390,844,"space-age-R08","start")
    expect(phone,"print")
    phone.tap("#replay")
    expect(phone,"print","Resume")
    position = phone.locator("#journey").evaluate("e=>e.scrollTop")
    phone.wait_for_timeout(420)
    assert phone.locator("#journey").evaluate("e=>e.scrollTop")==position
    phone.tap("#replay")
    phone.tap("#nextLesson")
    expect(phone,"bands","Resume")
    phone.tap("#priorLesson")
    expect(phone,"print","Resume")
    phone.tap("#materialsKey")
    expect(phone,"print","Resume")
    phone.tap("#replay")
    assert phone.locator("#extras").is_hidden()
    phone.tap("#replay")
    phone.locator("#journey").evaluate("e=>e.scrollTop=1.74*Math.round(e.clientHeight*.88)")
    phone.wait_for_function("()=>Number(journey.dataset.progress)===80")
    expect(phone,"print","Resume")
    phone.tap("#replay")
    for step in ["bands","rim","back","magnets","bond","photo","care"]:
        expect(phone,step)
    expect(phone,"care","Replay")
    phone.tap("#replay")
    expect(phone,"start")
    phone.tap("#noteKey")
    expect_label = phone.locator("#replay").get_attribute("aria-label")
    assert expect_label=="Resume"
    assert phone.locator("#note-print p").first.evaluate("e=>getComputedStyle(e).userSelect")=="text"
    phone.check("#note-print input")
    phone.tap("#noteOptions button:last-child")
    assert phone.locator("#note-print input").is_checked()
    assert not phone.locator("#note-back").count()
    phone.tap("#note-cavity button")
    expect(phone,"cavity","Resume")
    phone.wait_for_function("()=>Number(journey.dataset.progress)>=54 && Number(journey.dataset.progress)<=56")
    phone.close()

    desktop = open_guide(1200,780,"brutalist-B01","back")
    expect(desktop,"back")
    desktop.click("#branchLesson")
    expect(desktop,"tools","Resume")
    desktop.click("#replay")
    expect(desktop,"silicone")
    desktop.mouse.move(350,360)
    desktop.mouse.wheel(0,90)
    expect(desktop,"silicone","Resume")
    desktop.close()

    small = open_guide(320,568,"rococo-acanthus-gallery","mat")
    small.tap("#branchLesson")
    expect(small,"mask","Resume")
    small.tap("#materialsKey")
    expect(small,"mask","Resume")
    assert small.locator("#lessonCard nav").evaluate("e=>e.scrollWidth<=e.clientWidth+1")
    small.close()
    assert not errors,errors
    browser.close()
