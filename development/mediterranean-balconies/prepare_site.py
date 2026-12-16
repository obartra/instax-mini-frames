#!/usr/bin/env python3
"""Stage a sixth, image-backed website collection after the balcony CAD is approved.

Run with the CAD Python environment, Blender and Pillow. This does not deploy
or package downloadable kits. All image generation happens in a temporary
directory first; no website files change if rendering fails.
"""
from html import escape
from pathlib import Path
import argparse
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
SLUG = "mediterranean-balconies"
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
    items += '<a href="./" data-swatch="catalan" aria-current="page">Mediterranean Balconies</a>'
    return (f'<nav class="collection-switcher" aria-label="Site navigation"><a href="{prefix}">Instax Mini Frames</a>'
            '<details class="nav-picker"><summary data-active="true"><span>Mediterranean Balconies</span></summary>'
            f'<div class="nav-menu">{items}</div></details><a href="{prefix}guide/">Guide</a>'
            f'<a href="{prefix}downloads/">Downloads</a></nav>')


def page():
    sys.path.insert(0, str(ROOT / "tools"))
    from balcony_site import sync_page
    return sync_page((WEB / SLUG / "index.html").read_text())


def add_nav(text, path):
    if 'data-swatch="catalan"' in text:
        return text
    prefix = os.path.relpath(WEB, path.parent).replace(os.sep, "/")
    prefix = "" if prefix == "." else prefix + "/"
    pattern = r'(<div class="nav-menu">.*?)(</div>)'
    link = f'<a href="{prefix}{SLUG}/" data-swatch="catalan">Mediterranean Balconies</a>'
    return re.sub(pattern, lambda m: m[1] + link + m[2], text, count=1, flags=re.S)


def home(text):
    if 'class="showcase-frame showcase-catalan"' not in text:
        marker = '</a></div>\n</section>\n<section class="section" id="collections">'
        if marker not in text:
            raise ValueError("Homepage showcase structure changed")
        text = text.replace(marker, '</a><a class="showcase-frame showcase-catalan" '
            'href="mediterranean-balconies/" aria-label="Mediterranean Balconies collection">'
            '<img class="stuck" src="media/cover-mediterranean-balcony.webp" alt="Llibret negre frame"></a>'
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
                '<span class="pic"><img class="stuck" src="media/cover-mediterranean-balcony.webp" '
                'alt="Llibret negre frame" loading="lazy"><span class="pic-caption" aria-live="polite">'
                'Llibret negre</span></span><div class="peek-strip" role="group" aria-label="Preview Mediterranean Balconies frames">'
                + "".join(thumbs) + '<span class="peek-more" aria-label="8 designs total">+4</span></div>'
                '<span class="tile name">Mediterranean Balconies</span><p>Inspired by the balconies of Sitges.'
                '</p><a class="button panel-cta" '
                'href="mediterranean-balconies/">Explore</a></article>')
        marker = '</article>\n</div>\n</section>\n<section class="section">'
        if marker not in text:
            raise ValueError("Homepage collection card structure changed")
        text = text.replace(marker, '</article>\n' + card + '\n</div>\n</section>\n<section class="section">', 1)
    return (text.replace("Space Age, Brutalist and Greco-Roman.", "Space Age, Brutalist, Greco-Roman and Mediterranean Balconies.")
            .replace("Each frame is two printed pieces and three small magnets.",
                     "Most frames use two printed pieces and three small magnets; Mediterranean Balconies are multi-part kits.")
            .replace("Two printed pieces, three magnets", "Printed parts, three magnets")
            .replace("Each front has its own matching back.", "Each front has a matching back; the balcony kits use the standard back."))


def revise_two_meshes():
    """Keep the validated meshes for every unaffected part; regenerate only the
    continuous awning and the wall carrying the corrected concentric arch."""
    import json
    import shutil
    from build import build, directory

    with tempfile.TemporaryDirectory() as tmp:
        for number, changed, retired in ((3, "Awning", "Awning-stripe"), (5, "Wall", None)):
            target = directory(number)
            candidate = Path(tmp) / target.name
            candidate.mkdir()
            before = json.loads((target / "assembly.json").read_text())
            build(number, 1.20, output=candidate)
            after = json.loads((candidate / "assembly.json").read_text())

            def poses(record):
                return sorted(json.dumps({k: v for k, v in row.items() if k != "color"}, sort_keys=True)
                              for row in record["parts"] if row["part"] not in {changed, retired})

            assert poses(before) == poses(after), (number, "unaffected poses changed")
            def hardware(record):
                return [{k: v for k, v in row.items() if k != "color"} for row in record["stock"]]
            assert hardware(before) == hardware(after), (number, "hardware or back pose changed")
            for suffix in (".stl", ".3mf"):
                wanted = {q.name for q in candidate.glob("*" + suffix)}
                existing = {q.name for q in target.glob("*" + suffix)}
                assert wanted - {changed + suffix} == existing - {changed + suffix, str(retired) + suffix}, (number, suffix)
                shutil.copyfile(candidate / (changed + suffix), target / (changed + suffix))
                if retired:
                    (target / (retired + suffix)).unlink(missing_ok=True)
            shutil.copyfile(candidate / "assembly.json", target / "assembly.json")
    print("Revised only the awning and C05 wall mesh; unchanged parts retain their exact original bytes.")


def render_outputs(number, source, gallery):
    slug = DESIGNS[number - 1][0]
    views = VIEWS + (("Closed",) if number in HINGED else ())
    result = {view + ".jpg": source / (view + ".jpg") for view in views}
    for view in views:
        name = slug + "-" + view.lower() + ".webp"
        result[name] = gallery / name
    for view in ("Front", "Three-quarter", "Side"):
        suffix = "-cut.webp" if view == "Front" else "-" + view.lower() + "-cut.webp"
        result[slug + suffix] = gallery / (slug + suffix)
    return result


def cache_context():
    import inspect
    import platform
    import shutil
    from PIL import features, __version__
    directory = os.environ.get("BALCONY_RENDER_CACHE")
    if not directory:
        return None, None
    sys.path.insert(0, str(ROOT / "tools"))
    from balcony_render_cache import RenderCache, digest, key_for
    from render import configuration
    cache = RenderCache(directory)
    runtime = [platform.system(), platform.machine(),
               subprocess.check_output(["blender", "--version"], text=True).strip(),
               digest(shutil.which("blender")),
               __version__, features.version("webp"), features.version("jpg")]
    conversion = [inspect.getsource(f) for f in (save_webp, render_outputs, render_model)]

    def key(number):
        kit = HERE / DESIGNS[number - 1][0]
        configs = [
            configuration(number, kit, 880, 32),
            configuration(number, kit, 880, 32, ("Front", "Three-quarter", "Side"), True),
        ]
        return key_for(kit, configs, HERE.parent / "shared-backs/standard/Back.stl",
                       ROOT / "assets/brand/simulated-coastal-photo.png",
                       [HERE / "render.py", ROOT / "tools/balcony_render_cache.py"],
                       runtime, conversion)

    return cache, key


def render_model(number, source, gallery, cache=None, key=None):
    slug = DESIGNS[number - 1][0]
    outputs = render_outputs(number, source, gallery)
    fingerprint = key(number) if cache else None
    if cache and cache.restore(fingerprint, outputs):
        print(f"Verified cached views: {slug}")
        return
    run("render.py", number, "--output", source, "--res", 880, "--samples", 32)
    run("render.py", number, "--output", source, "--res", 880, "--samples", 32,
        "--views", "Front", "Three-quarter", "Side", "--cutout")
    views = VIEWS + (("Closed",) if number in HINGED else ())
    for view in views:
        save_webp(source / (view + ".jpg"), gallery / (slug + "-" + view.lower() + ".webp"))
    for view in ("Front", "Three-quarter", "Side"):
        suffix = "-cut.webp" if view == "Front" else "-" + view.lower() + "-cut.webp"
        save_webp(source / (view + "-cut.png"), gallery / (slug + suffix), alpha=True)
    if cache:
        cache.save(fingerprint, outputs)


def seed_render_cache():
    """Only CI may call this after restoring a digest-verified reviewed snapshot."""
    cache, key = cache_context()
    if not cache:
        raise ValueError("BALCONY_RENDER_CACHE is required for seeding")
    with tempfile.TemporaryDirectory() as tmp:
        for number, (slug, _, _) in enumerate(DESIGNS, 1):
            fingerprint = key(number)
            original = render_outputs(number, HERE / slug, WEB / SLUG / "media")
            cache.save(fingerprint, original)
            target = Path(tmp) / slug
            restored = render_outputs(number, target / "jpg", target / "webp")
            if not cache.restore(fingerprint, restored):
                raise ValueError(f"Unable to restore seeded views: {slug}")
            for name in original:
                if original[name].read_bytes() != restored[name].read_bytes():
                    raise ValueError(f"Seeded output drift: {slug}/{name}")
    cache.finish()
    print("Seeded eight kit entries from the verified review snapshot; all bytes round-tripped.")


def stage(presentation_only=False, design_revision=False):
    # A presentation-only review is permitted only when CI has verified the
    # CAD inputs and frozen meshes against the already sliced baseline.
    run("check_tile_art.py")
    if design_revision:
        revise_two_meshes()
    elif not presentation_only:
        run("shutters.py")
        run("build.py", "--bore", "1.20")
    run("check.py", "--play")
    run(ROOT / "tools/balcony_palette.py")
    # Render all poses into a fresh directory, never copy a pre-palette JPG.
    with tempfile.TemporaryDirectory() as tmp:
        temp = Path(tmp)
        gallery = temp / "gallery"
        gallery.mkdir()
        cache, key = cache_context()
        for i, (slug, _, _) in enumerate(DESIGNS, 1):
            render_model(i, temp / slug, gallery, cache, key)
        if cache:
            cache.finish()
        # Only begin altering the website once all views have rendered and converted.
        import shutil
        dest = WEB / SLUG / "media"
        dest.mkdir(parents=True, exist_ok=True)
        for path in gallery.iterdir():
            shutil.copyfile(path, dest / path.name)
        shutil.copyfile(gallery / (COVER + "-cut.webp"), WEB / "media/cover-mediterranean-balcony.webp")
        # Keep the development renders aligned with the published gallery.
        for i, (slug, _, _) in enumerate(DESIGNS, 1):
            for view in VIEWS + (("Closed",) if i in HINGED else ()):
                shutil.copyfile(temp / slug / (view + ".jpg"), HERE / slug / (view + ".jpg"))
    stage_website()


def stage_website():
    """Compose the current website using an already validated presentation."""
    (WEB / SLUG / "index.html").write_text(page())
    for path in WEB.rglob("*.html"):
        if path == WEB / SLUG / "index.html":
            continue
        old = path.read_text()
        text = add_nav(old, path)
        if path == WEB / "index.html":
            text = home(text)
        if path == WEB / "guide/index.html":
            text = text.replace("Print the two pieces separately.", "Print the pieces separately; Mediterranean Balconies have additional parts.")
            if 'data-collection="catalan"' not in text:
                text = text.replace('</article></div><p>Colors in the renders', '</article>'
                    '<article data-collection="catalan"><h3>Mediterranean Balconies</h3><p>Multi-part kits with shared black, cobalt and warm yellow filaments.</p>'
                    '<a href="../mediterranean-balconies/#print-setup">Balcony print guide</a></article></div><p>Colors in the renders', 1)
        if path == WEB / "downloads/index.html" and 'id="balcony-download-status"' not in text:
            text = text.replace('<div class="format-guide">', '<p id="balcony-download-status"><strong><a href="../mediterranean-balconies/">Mediterranean Balconies</a></strong>: multi-part kits, downloads in preparation.</p><div class="format-guide">', 1)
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
    text = text.replace("and a Kumiko lattice frame stuck", "a Kumiko lattice frame and a miniature Mediterranean balcony stuck")
    if 'assets/readme/mediterranean-balconies.png' not in text:
        text = text.replace('</p>\n\n- **[Rococo]', f'  <a href="{BASE}{SLUG}/"><img src="assets/readme/mediterranean-balconies.png" width="150" height="150" alt="Mediterranean balcony on a sage-green fridge door"></a>\n</p>\n\n- **[Rococo]', 1)
        text = text.replace("The galleries show front", f"- **[Mediterranean Balconies]({BASE}{SLUG}/)**: Eight miniature façades with shutters, wrought iron and ceramic relief. Downloads in preparation.\n\nThe galleries show front", 1)
    readme.write_text(text)
    # Regenerate home sharing art and README banner from the same new cover.
    run(ROOT / "tools/make_brand_images.py")
    # Bust the cache for every changed asset reference, including existing
    # social art and the home-preview script. Resolve links relative to page.
    assets = set((WEB / SLUG / "media").glob("*.webp"))
    assets.update((WEB / "media/cover-mediterranean-balcony.webp",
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


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--presentation-only", action="store_true",
                        help="Keep the already validated mesh files byte-for-byte")
    parser.add_argument("--design-revision", action="store_true",
                        help="Rebuild only the approved awning and concentric arch meshes")
    parser.add_argument("--stage-only", action="store_true",
                        help="Stage the website from previously validated CAD, renders, and slice evidence")
    parser.add_argument("--seed-render-cache", action="store_true",
                        help="Seed only from a digest-verified review snapshot")
    args = parser.parse_args(argv)
    if sum((args.presentation_only, args.design_revision, args.stage_only, args.seed_render_cache)) > 1:
        parser.error("Select only one revision mode")
    if args.seed_render_cache:
        seed_render_cache()
    elif args.stage_only:
        stage_website()
    else:
        stage(args.presentation_only, args.design_revision)


if __name__ == "__main__":
    main()
