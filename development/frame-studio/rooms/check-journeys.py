"""Check the scroll walkthrough from the studio root on mobile or DESKTOP=1."""
import os
import sys
from playwright.sync_api import sync_playwright

desktop = os.getenv("DESKTOP") == "1"
root = sys.argv[1].rstrip("/") + "/"
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get("CHROMIUM"),
        args=["--no-sandbox", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"])
    page = browser.new_page(is_mobile=not desktop, has_touch=not desktop, reduced_motion="reduce")
    page.set_default_timeout(25000)
    errors = []
    page.on("pageerror", lambda e: errors.append(e.stack))
    page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
    page.on("response", lambda r: errors.append(str(r.status)+r.url) if r.status >= 400 else None)
    page.goto(root+"journeys.html")
    assert page.locator("article").count() == 6
    groups = page.evaluate("""() => {
      const result=[];
      for(const article of document.querySelectorAll('article')){
        const tiles=article.id==='tiles';
        for(let i=0;i<(tiles?8:1);i++){
          const links=Object.fromEntries(Array.from(article.querySelectorAll('section a'),a=>[a.dataset.step,a.href]));
          const frame=new URL(links.start).searchParams.get('frame');
          if(tiles && !frame.endsWith('C0'+(i+1)))throw Error(frame);
          const room=tiles?frame.slice(-3):article.dataset.key;
          if(!article.querySelector('.inside').href.endsWith('interiors.html?design='+frame+'#'+room))throw Error(room);
          if(Object.values(links).some(href=>new URL(href).searchParams.get('frame')!==frame))throw Error('stale step');
          result.push(links);
          if(tiles)article.querySelector('.choose button:last-child').click();
        }
      }
      return result;
    }""")
    assert len(groups) == 13
    assert not page.locator("select").count()
    page.click("article:first-child .choose button:last-child")
    assert page.locator("article:first-child .begin").get_attribute("href") not in groups[0]["start"]
    page.click("#turn")
    seen = set()
    for i, links in enumerate(groups):
        width, height = (1366,830) if desktop else [(390,844),(320,568),(844,390)][i%3]
        page.set_viewport_size(dict(width=width,height=height))
        page.goto(links["start"])
        page.wait_for_selector("#bench[data-phase=ready] #journey[data-loaded] #replay:enabled")
        key = page.evaluate("new URL(location.href).searchParams.get('frame')")
        assert key == page.locator("#benchCanvas").get_attribute("data-ready")
        stage = page.locator("#journey")
        visited = set()
        def verify():
            page.wait_for_selector("#journey[data-loaded] #replay:enabled")
            name = stage.get_attribute("data-step")
            assert page.url == links[name], (page.url, name)
            assert page.locator("#benchCanvas canvas").is_visible()
            assert page.locator("#lessonScroll").evaluate("e=>e.scrollWidth<=e.clientWidth+1")
            assert page.locator("#lessonCard nav").evaluate("e=>e.scrollWidth<=e.clientWidth+1")
            assert page.locator("#storyPin").evaluate("e=>Math.abs(e.getBoundingClientRect().top)<2")
            seen.add(name)
            visited.add(name)
            return name
        def advance():
            previous = stage.get_attribute("data-step")
            page.click("#nextLesson")
            page.wait_for_function("id=>document.querySelector('#journey').dataset.step!==id", arg=previous)
        assert verify() == "start"
        stage.evaluate("e=>e.scrollTop=e.clientHeight*.4")
        page.wait_for_function("()=>Number(journey.dataset.progress)>35&&Number(journey.dataset.progress)<75")
        stage.evaluate("e=>e.scrollTop=Math.max(435,e.clientHeight*.94)")
        page.wait_for_selector('#journey[data-step="print"]')
        assert verify() == "print"
        stage.evaluate("e=>e.scrollTop=0")
        page.wait_for_selector('#journey[data-step="start"]')
        path = []
        for _ in range(16):
            name = verify()
            path.append(name)
            if name == "care": break
            if name == "print":
                page.click("#materialsKey")
                assert page.locator("#lessonLinks a").count()>=2
                page.click("#materialsKey")
            advance()
        assert path[-5:]==["back","magnets","bond","photo","care"],path
        assert set(path).isdisjoint({"linen","cut","joinMat","mask","master","tools","patina","jig"}),path
        if key.endswith("C05"): assert "trim" not in path
        if key.endswith("C08"): assert "rail" not in path
        if key.startswith("rococo"): assert path[2:4]==["mat","back"]
        for start,end in [("mat","back"),("stone","back"),("print","back"),("back","photo")]:
            if start not in links or (start=="print" and "master" not in links): continue
            stage.evaluate("(e,i)=>e.scrollTop=i*Math.max(410,Math.round(.88*e.clientHeight))",path.index(start))
            page.wait_for_selector(f'#journey[data-step="{start}"]')
            if start=="back":
                page.click("#materialsKey")
                target = page.get_by_text("Materials & quantities").get_attribute("href")
                assert "frame="+key in target
                if i==0:
                    guide = browser.new_page()
                    guide.goto(root+target)
                    assert "frame="+key in guide.get_attribute("#step3d","href")
                    guide.close()
                page.click("#materialsKey")
            page.click("#branchLesson")
            for _ in range(12):
                name = verify()
                if name==end: break
                stage.evaluate("e=>e.scrollTop=(Math.floor(e.scrollTop/Math.max(410,Math.round(.88*e.clientHeight)))+.62)*Math.max(410,Math.round(.88*e.clientHeight))")
                page.wait_for_timeout(90)
                advance()
            assert name==end
            # Reopen the printed path without a fresh page load.
            stage.evaluate("(e,i)=>e.scrollTop=i*Math.max(410,Math.round(.88*e.clientHeight))",path.index(start))
            page.wait_for_selector(f'#journey[data-step="{start}"]')
            page.click("#branchLesson")
            assert verify()==path[path.index(start)+1]
        assert set(links)==visited, set(links)-visited
        page.click("#leaveLesson")
        page.wait_for_selector("#journey",state="hidden")
        page.click("#castOpen")
        page.click("#castJourney")
        page.wait_for_selector("#journey[data-loaded] #replay:enabled")
        page.go_back()
        page.wait_for_selector("#journey",state="hidden")
        print(key,width,errors,flush=True)
        assert not errors,errors
    print(len(seen),"distinct steps",sum(map(len,groups)),"step links")
    browser.close()
