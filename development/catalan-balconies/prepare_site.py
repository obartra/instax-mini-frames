#!/usr/bin/env python3
"""Stage a sixth, image-backed website collection after the balcony CAD is approved.

Run with the CAD Python environment, Blender and Pillow. This does not deploy
or package downloadable kits. All image generation happens in a temporary
directory first; no website files change if rendering fails.
"""
from html import escape
from pathlib import Path
import hashlib
import os
import re
import subprocess
import sys
import tempfile

from PIL import Image

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
WEB = ROOT / "website"
BASE = "https://obartra.github.io/instax-mini-frames/"
SLUG = "catalan-balconies"
DESIGNS = (
    ("01-persianes-marrons", "Persianes marrons", "Brown louvred shutters and projecting balcony."),
    ("02-llibret-negre", "Llibret negre", "Black folding shutters and carved corbels."),
    ("03-tendal-groc", "Tendal groc", "Striped yellow awning and black ironwork."),
    ("04-balustres-i-rajola", "Balustres i rajola", "Turned black balusters and a cobalt ceramic plaque."),
    ("05-blau-i-fusta", "Blau i fusta", "Cobalt arch and folding wooden shutters."),
    ("06-modernista", "Modernista", "Carved shell lintel and ornamental ironwork."),
    ("07-persiana-de-corda", "Persiana de corda", "Rolled blind and brick cornice."),
    ("08-arc-i-sanefa", "Arc i sanefa", "Arched doorway and blue-on-white ceramic frieze."),
)
VIEWS = ("Front", "Three-quarter", "Side", "Exploded")
HINGED = {1, 2, 4, 5, 8}
COVER = "02-llibret-negre"
OLD = ("balcony-llibret-converted.webp", "balcony-persiana.webp",
       "balcony-ochre.webp", "balcony-azulejo.webp")
PEEKS = (1, 3, 4, 7)  # zero-based indices; cover is first


def run(*args):
    subprocess.run([sys.executable, *map(str, args)], cwd=HERE, check=True)


def save_webp(src, dest, *, alpha=False):
    with Image.open(src) as im:
        im = im.convert("RGBA" if alpha else "RGB")
        if alpha:
            bounds = im.getchannel("A").getbbox()
            if not bounds:
                raise ValueError(f"Empty cutout: {src}")
            im = im.crop(bounds)
        im.save(dest, "WEBP", quality=90, method=6)


def media(slug, view="Front"):
    return f"media/{slug}-{view.lower()}.webp"


def nav(prefix="../", active=False):
    links = (("rococo", "Rococo", "rococo"), ("greco-roman", "Greco-Roman", "greco"),
             ("space-age", "Space Age", "space"), ("brutalist", "Brutalist", "brutalist"),
             ("kumiko", "Kumiko", "kumiko"))
    items = "".join(f'<a href="{prefix}{slug}/" data-swatch="{swatch}">{name}</a>'
                    for slug, name, swatch in links)
    items += '<a href="./" data-swatch="catalan" aria-current="page">Catalan Balconies</a>'
    return (f'<nav class="collection-switcher" aria-label="Site navigation"><a href="{prefix}">Instax Mini Frames</a>'
            '<details class="nav-picker"><summary data-active="true"><span>Catalan Balconies</span></summary>'
            f'<div class="nav-menu">{items}</div></details><a href="{prefix}guide/">Guide</a>'
            f'<a href="{prefix}downloads/">Downloads</a></nav>')


def page():
    cards = []
    for i, (slug, name, detail) in enumerate(DESIGNS, 1):
        views = VIEWS + (("Closed",) if i in HINGED else ())
        images = "".join(
            f'<figure><a href="{media(slug, view)}"><img src="{media(slug, view)}" '
            f'width="880" height="880" loading="lazy" alt="{escape(name)}: {view.lower()} view"></a>'
            f'<figcaption>{view.replace("-", " ")}</figcaption></figure>' for view in views
        )
        cards.append(f'<article id="{slug}" class="balcony-card"><h2>{escape(name)}</h2>'
                     f'<p>{escape(detail)}</p><div class="balcony-views">{images}</div></article>')
    cover = BASE + SLUG + "/" + media(COVER)
    return f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Catalan Balconies · Instax Mini Frames</title>
<meta name="description" content="Eight miniature Catalan façades for Instax Mini photos, with shutters, ironwork and ceramic tiles.">
<link rel="canonical" href="{BASE}{SLUG}/"><meta property="og:url" content="{BASE}{SLUG}/">
<meta property="og:image" content="{cover}"><meta name="twitter:image" content="{cover}">
<link rel="stylesheet" href="../shared.css"><link rel="stylesheet" href="../fridge.css">
<style>
.balcony-main{{max-width:1160px;margin:auto;padding:clamp(16px,4vw,48px)}}
.balcony-intro,.balcony-card{{background:#faf7ef;color:#17231d;border-radius:8px;padding:clamp(16px,3vw,28px);margin:0 0 24px}}
.balcony-views{{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:12px}}
.balcony-views figure{{margin:0;min-width:0}}
.balcony-views img{{display:block;width:100%;height:auto;aspect-ratio:1;object-fit:contain;border-radius:4px}}
.balcony-views figcaption{{padding:4px 0;text-transform:capitalize}}
.balcony-views a:focus-visible{{outline:3px solid #1b4f9c;outline-offset:3px}}
</style></head><body class="door door-catalan">{nav()}
<a class="skip" href="#collection">Skip to collection</a>
<main class="balcony-main"><section class="balcony-intro"><h1>Catalan Balconies</h1>
<p>Eight miniature façades. Your photograph becomes the view through the doorway.</p>
<p>Each design is a multi-part PLA kit with a shared standard magnetic back. Five designs have working shutters. The ironwork, cobalt and warm yellow filament colors are shared across the collection.</p>
<p><strong>Downloads in preparation.</strong> Physical hinge fit and magnet grip still need testing.</p>
<a href="#collection">Explore all eight designs</a></section><section id="collection" aria-label="Collection">
{"".join(cards)}</section><section class="balcony-intro" id="print-setup"><h2>Printing and assembly</h2>
<p>Use a 0.4 mm nozzle. Start with the hinge-fit test before printing moving shutters. Assemble the separate façade parts, attach the standard back and keep the film channel clear. Use three 6 × 3 mm magnets.</p>
<a href="../guide/">General assembly guide</a></section></main>
<footer class="shared-footer"><a href="../">All collections</a><a href="../license/">License &amp; credits</a></footer></body></html>
"""


def add_nav(text, path):
    if 'data-swatch="catalan"' in text:
        return text
    prefix = os.path.relpath(WEB, path.parent).replace(os.sep, "/")
    prefix = "" if prefix == "." else prefix + "/"
    pattern = r'(<div class="nav-menu">.*?)(</div>)'
    link = f'<a href="{prefix}{SLUG}/" data-swatch="catalan">Catalan Balconies</a>'
    return re.sub(pattern, lambda m: m[1] + link + m[2], text, count=1, flags=re.S)


def home(text):
    if 'class="showcase-frame showcase-catalan"' not in text:
        marker = '</a></div>\n</section>\n<section class="section" id="collections">'
        if marker not in text:
            raise ValueError("Homepage showcase structure changed")
        text = text.replace(marker, '</a><a class="showcase-frame showcase-catalan" '
            'href="catalan-balconies/" aria-label="Catalan Balconies collection">'
            '<img class="stuck" src="media/cover-catalan-balcony.webp" alt="Llibret negre frame"></a>'
            '</div>\n</section>\n<section class="section" id="collections">', 1)
    if 'class="panel panel-catalan"' not in text:
        thumbs = []
        for j, idx in enumerate(PEEKS):
            slug, name, _ = DESIGNS[idx]
            src = f"{SLUG}/media/{slug}-cut.webp"
            thumbs.append(f'<button type="button" class="peek-thumb" aria-pressed="{str(j == 0).lower()}" '
                          f'aria-label="Preview {name}" data-src="{src}" data-label="{name}" '
                          f'data-alt="{name} frame"><img src="{src}" alt="" loading="lazy"></button>')
        card = ('<article class="panel panel-catalan" data-preview="catalan">'
                '<span class="pic"><img class="stuck" src="media/cover-catalan-balcony.webp" '
                'alt="Llibret negre frame" loading="lazy"><span class="pic-caption" aria-live="polite">'
                'Llibret negre</span></span><div class="peek-strip" role="group" aria-label="Preview Catalan Balconies frames">'
                + "".join(thumbs) + '<span class="peek-more" aria-label="8 designs total">+4</span></div>'
                '<span class="tile name">Catalan Balconies</span><p>Wrought iron, shutters and ceramic tiles. '
                'Your photo becomes the view through the doorway.</p><a class="button panel-cta" '
                'href="catalan-balconies/">Explore</a></article>')
        marker = '</article>\n</div>\n</section>\n<section class="section">'
        if marker not in text:
            raise ValueError("Homepage collection card structure changed")
        text = text.replace(marker, '</article>\n' + card + '\n</div>\n</section>\n<section class="section">', 1)
    return (text.replace("Space Age, Brutalist and Greco-Roman.", "Space Age, Brutalist, Greco-Roman and Catalan Balconies.")
            .replace("Each frame is two printed pieces and three small magnets.",
                     "Most frames use two printed pieces and three small magnets; Catalan Balconies are multi-part kits.")
            .replace("Two printed pieces, three magnets", "Printed parts, three magnets")
            .replace("Each front has its own matching back.", "Each front has a matching back; the balcony kits use the standard back."))


def stage():
    # Rebuild and validate before rendering; otherwise a newer SVG can be\n    # silently paired with the old checked-in STL.\n    run("check_tile_art.py")
    run("shutters.py")\n    run("build.py", "--bore", "1.20")\n    run("check.py", "--play")\n    # Render all poses into a fresh directory, never copy a pre-palette JPG.
    with tempfile.TemporaryDirectory() as tmp:
        temp = Path(tmp)
        for i, (slug, _, _) in enumerate(DESIGNS, 1):
            source = temp / slug
            run("render.py", i, "--output", source, "--res", 880, "--samples", 32)
            if i - 1 in PEEKS:
                run("render.py", i, "--output", source, "--res", 880, "--samples", 32, "--views", "Front", "--cutout")
        gallery = temp / "gallery"
        gallery.mkdir()
        for i, (slug, _, _) in enumerate(DESIGNS, 1):
            views = VIEWS + (("Closed",) if i in HINGED else ())
            for view in views:
                save_webp(temp / slug / (view + ".jpg"), gallery / (slug + "-" + view.lower() + ".webp"))
            if i - 1 in PEEKS:
                save_webp(temp / slug / "Front-cut.png", gallery / (slug + "-cut.webp"), alpha=True)
        # Only begin altering the website once all views have rendered and converted.
        import shutil
        dest = WEB / SLUG / "media"
        dest.mkdir(parents=True, exist_ok=True)
        for path in gallery.iterdir():
            shutil.copyfile(path, dest / path.name)
        shutil.copyfile(gallery / (COVER + "-cut.webp"), WEB / "media/cover-catalan-balcony.webp")
        # Keep the development renders aligned with the published gallery.
        for i, (slug, _, _) in enumerate(DESIGNS, 1):
            for view in VIEWS + (("Closed",) if i in HINGED else ()):
                shutil.copyfile(temp / slug / (view + ".jpg"), HERE / slug / (view + ".jpg"))
    (WEB / SLUG / "index.html").write_text(page())
    for path in WEB.rglob("*.html"):
        if path == WEB / SLUG / "index.html":
            continue
        old = path.read_text()
        text = add_nav(old, path)
        if path == WEB / "index.html":
            text = home(text)
        if path == WEB / "guide/index.html":
            text = text.replace("Print the two pieces separately.", "Print the pieces separately; Catalan Balconies have additional parts.")
            if 'data-collection="catalan"' not in text:
                text = text.replace('</article></div><p>Colors in the renders', '</article>'
                    '<article data-collection="catalan"><h3>Catalan Balconies</h3><p>Multi-part kits with shared black, cobalt and warm yellow filaments.</p>'
                    '<a href="../catalan-balconies/#print-setup">Balcony print guide</a></article></div><p>Colors in the renders', 1)
        if path == WEB / "downloads/index.html" and 'id="balcony-download-status"' not in text:
            text = text.replace('<div class="format-guide">', '<p id="balcony-download-status"><strong><a href="../catalan-balconies/">Catalan Balconies</a></strong>: multi-part kits, downloads in preparation.</p><div class="format-guide">', 1)
        if text != old:
            path.write_text(text)
    # The old query parameter is no longer needed: the category is visible normally.
    js = WEB / "home-preview.js"
    text = js.read_text()
    start = text.find("  const params = new URLSearchParams")
    end = text.find("  const panels = document.querySelectorAll", start)
    if start >= 0 and end > start:
        text = text[:start] + text[end:]
        text = text.replace(" + optional ?preview=balconies mode", "")
        text = re.sub(r"^// - Appending \?preview=balconies.*\n", "", text, flags=re.M)
        js.write_text(text)
    # Retire the obsolete concept thumbnails if nothing on the site still uses them.
    for name in OLD:
        if not any(name in p.read_text(errors="replace") for p in WEB.rglob("*")
                   if p.is_file() and p.suffix in {".html", ".js", ".css", ".json"}):
            (WEB / "media" / name).unlink(missing_ok=True)
    sitemap = WEB / "sitemap.xml"
    text = sitemap.read_text()
    url = BASE + SLUG + "/"
    if url not in text:
        sitemap.write_text(text.replace("</urlset>", f"<url><loc>{url}</loc></url></urlset>"))
    # Keep the repository overview consistent with the sixth gallery.
    readme = ROOT / "README.md"
    text = readme.read_text()
    text = text.replace("in five collections", "in six collections")
    text = text.replace("and a Kumiko lattice frame stuck", "a Kumiko lattice frame and a miniature Catalan balcony stuck")
    if 'assets/readme/catalan-balconies.png' not in text:
        text = text.replace('</p>\n\n- **[Rococo]', f'  <a href="{BASE}{SLUG}/"><img src="assets/readme/catalan-balconies.png" width="150" height="150" alt="Catalan balcony on a sage-green fridge door"></a>\n</p>\n\n- **[Rococo]', 1)
        text = text.replace("The galleries show front", f"- **[Catalan Balconies]({BASE}{SLUG}/)**: Eight miniature façades with shutters, wrought iron and ceramic relief. Downloads in preparation.\n\nThe galleries show front", 1)
    readme.write_text(text)
    # Regenerate home sharing art and README banner from the same new cover.
    run(ROOT / "tools/make_brand_images.py")
    # Bust the cache for every changed asset reference, including existing
    # social art and the home-preview script. Resolve links relative to page.
    assets = set((WEB / SLUG / "media").glob("*.webp"))
    assets.update((WEB / "media/cover-catalan-balcony.webp",
                   WEB / "media/collections-social.webp", js))
    hashes = {p.resolve(): hashlib.sha256(p.read_bytes()).hexdigest()[:12] for p in assets}
    for path in WEB.rglob("*.html"):
        def version(match):
            url = match[1]
            clean = url.split("?", 1)[0]
            if clean.startswith(BASE):
                target = WEB / clean.removeprefix(BASE)
            elif "://" not in clean and not clean.startswith("/"):
                target = path.parent / clean
            else:
                return match[0]
            digest = hashes.get(target.resolve())
            return '"' + clean + "?v=" + digest + '"' if digest else match[0]
        text = path.read_text()
        path.write_text(re.sub(r'"([^"\s]+\.(?:webp|js)(?:\?v=[^"]+)?)"', version, text))
    print("Staged all eight CAD galleries, the collection page, home and navigation.")
    print("Review every pose, run site checks and keep downloads pending until packaged.")


if __name__ == "__main__":
    stage()
