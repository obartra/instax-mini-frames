"""Run with Python Playwright and the URL of a studio build."""

import os, sys
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    b = p.chromium.launch(
        executable_path=os.getenv("CHROMIUM"),
        args=["--enable-unsafe-swiftshader", "--use-angle=swiftshader"],
    )
    url = sys.argv[1].rstrip("/") + "/"
    for kind in ["mobile", "desktop", "lite", "planner", "noGL"]:
        try:
            phone = kind in ("mobile", "lite", "noGL")
            t = b.new_page(
                viewport=(
                    dict(width=375, height=667)
                    if phone
                    else dict(width=1280, height=720)
                ),
                color_scheme="light",
                has_touch=phone,
                is_mobile=phone,
                reduced_motion="reduce",
            )
            t.set_default_timeout(14000)
            err = []
            req = []
            t.on("pageerror", lambda e: err.append(str(e)))
            t.on("request", lambda r: req.append(r.url.split("/")[-1]))
            if kind == "planner":
                t.goto(url + "planner.html?collection=space-age#space-age-R08")
                t.wait_for_selector("#spin canvas")
                canvas = t.query_selector("#spin canvas")
                for button in t.locator("#turnTools button").all():
                    button.click()
                    assert canvas.evaluate("c=>c===document.querySelector('#spin canvas')")
                assert not err, err
                print("planner 3D OK", err)
                t.close()
                continue
            if kind == "lite":
                t.add_init_script(
                    "localStorage.setItem('studio-detail',JSON.stringify('light'))"
                )
            if kind == "noGL":
                t.add_init_script(
                    "const ctx=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(name,...args){return name.includes('webgl')?null:ctx.call(this,name,...args)}"
                )
            t.goto(url)
            low = kind in ["lite", "noGL"]
            if not low:
                t.wait_for_selector("#livePiece[data-ready]")
            t.wait_for_timeout(400)
            assert not any(
                "night.webp" in n or "bench-" in n or n == "parts.webp" for n in req
            )
            print(
                kind,
                "initial KB",
                t.evaluate(
                    'Math.round(performance.getEntriesByType("resource").reduce((s,v)=>s+v.encodedBodySize,0)/1024)'
                ),
                flush=True,
            )
            hit = t.tap if phone else t.click
            hit("#playback .lightChoice")
            t.wait_for_selector("#studio[data-light=night]")
            t.wait_for_timeout(380)
            assert not t.locator('#settings,#saves,#heart,.autoLight').count()
            hit("#playback .lightChoice")
            t.wait_for_selector("#studio[data-light=day]")
            t.emulate_media(color_scheme='dark')
            assert t.locator('#studio').get_attribute('data-light') == 'day'
            t.reload()
            t.wait_for_selector("#studio[data-light=night]")
            t.emulate_media(color_scheme='light')
            t.wait_for_selector("#studio[data-light=day]")
            if not low:
                t.wait_for_selector("#livePiece[data-ready] canvas")
                original = t.query_selector("#livePiece canvas")
                hit("#playEdit")
                t.wait_for_selector("#quickEdit")
                hit("#quickViews button:nth-child(4)")
                assert t.input_value("#quickPart").startswith("back:")
                hit("#quickPaint button:nth-child(2)")
                hit("#quickUndo")
                hit("#quickDone")
                assert original.evaluate("c=>c===document.querySelector('#livePiece canvas')")
            if not low:
                # The already visible frame should keep its GPU buffers.
                t.evaluate("""() => {
                    const gl = document.querySelector('#livePiece canvas').getContext('webgl2');
                    const upload = gl.bufferData;
                    window.benchUploadBytes = 0;
                    gl.bufferData = function(target, data, ...args) {
                        window.benchUploadBytes += data?.byteLength || 0;
                        return upload.call(this, target, data, ...args);
                    };
                    window.stopCountingUploads = () => { gl.bufferData = upload };
                }""")
                t.emulate_media(reduced_motion="no-preference")
            hit("#makeEgg")
            if not low:
                t.wait_for_selector('#journey[data-step="start"] #progress3d:enabled')
                hit("#leaveLesson")
                t.wait_for_selector("#journey", state="hidden")
            if low:
                t.wait_for_selector("#bench[data-phase=still]")
                t.wait_for_function(
                    "document.querySelector('#benchStill').naturalWidth>0"
                )

            else:
                t.wait_for_selector("#bench[data-phase=ready]")
                t.wait_for_function("document.querySelector('#separate').value === '100' && document.querySelector('#separate').getAttribute('aria-valuetext') === 'Apart'")
                # Allow the magnets, photo and sheet. A full re-upload exceeds 1 MB.
                uploaded = t.evaluate("stopCountingUploads(); benchUploadBytes")
                assert 0 < uploaded < 128 * 1024, uploaded
                t.emulate_media(reduced_motion="reduce")
                assert t.evaluate("getComputedStyle(document.querySelector('#bench'),'::backdrop').backdropFilter") == "none"
                hit("#rearPose")
                hit("#pullFilm")
                hit("#careKey")
                hit("#demoSlide")
                assert t.inner_text("#pullFilm") == "Insert photo"
                hit("#frontPose")
                hit("#benchTop .lightChoice")
                t.evaluate(
                    "document.querySelector('#separate').value=80;document.querySelector('#separate').dispatchEvent(new Event('input'))"
                )
                t.wait_for_timeout(550)
            hit("#castOpen")
            for step in range(4):
                if step:
                    hit("#castNext")
                if low:
                    t.wait_for_function("document.querySelector('#castFallback').naturalWidth > 0")
                else:
                    t.wait_for_selector("#castFallback", state="hidden")
                assert f"0{step+1} OF 04" in t.inner_text("#benchTitle small")
            hit("#readCast")
            reader = t.frame_locator("#castReader")
            reader.get_by_role("heading", name="Bond and fit the magnets").wait_for()
            reader.locator("#jump").select_option(index=3)
            reader.get_by_role("button", name="Seats", exact=True).click()
            assert reader.locator("#overlay g:not([hidden]) circle").count() == 3
            reader.locator("#exit").click()
            t.wait_for_selector("#castBook", state="hidden")
            assert t.is_visible("#bench")
            hit("#castOpen")
            assert "04 OF 04" in t.inner_text("#benchTitle small")
            hit("#assembleKey")
            if not low:
                assert t.input_value("#separate") == "80"
            hit("#printKey")
            hit("#assembleKey")
            if not low:
                assert t.input_value("#separate") == "80"
            assert t.inner_text("#benchTitle h2") == "Apollo Egg"
            hit("#listOpen")
            assert "Charcoal" in t.inner_text("#printColors")
            t.keyboard.press("Escape")
            t.wait_for_selector("#benchList", state="hidden")
            t.go_back()
            t.wait_for_selector("#bench", state="hidden")
            if not low:
                t.wait_for_selector("#livePiece[data-ready]")
            hit("#nextItem")
            t.wait_for_function("document.querySelector('#champ').innerText !== 'Apollo Egg'")
            hit("#makeEgg")
            if not low:
                hit("#leaveLesson")
                t.wait_for_selector("#journey", state="hidden")
            t.wait_for_selector("#bench[data-phase=still]" if low else "#bench[data-phase=ready]")
            assert t.inner_text("#benchTitle h2") == t.inner_text("#champ")
            assert 'R08.zip' not in t.get_attribute("#benchFoot a", "href")
            assert not err, err
            if kind == "mobile":
                hit("#castOpen")
                hit("#castNext")
                t.eval_on_selector("#benchCanvas canvas", """canvas => {
                    const ext = canvas.getContext('webgl2').getExtension('WEBGL_lose_context');
                    if (ext) ext.loseContext();
                    else canvas.dispatchEvent(new Event('webglcontextlost', {cancelable:true}));
                }""")
                t.wait_for_selector("#bench[data-phase=still] #castFallback")
                t.wait_for_function("""() => {
                    const img = document.querySelector('#castFallback');
                    return img.src.endsWith('/formB.webp') && img.naturalWidth > 0;
                }""")
                assert not err, err
            print(kind, "PASS", flush=True)
        except Exception as e:
            print(kind, "FAIL", str(e)[:260], err, flush=True)

            raise
        t.close()
    b.close()
