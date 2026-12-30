#!/usr/bin/env python3
"""Package and verify multi-part balcony kits; never merge or deploy."""
from collections import Counter
from balcony_site import DESIGNS, HINGED
from balcony_palette import FINISH_SWATCHES, finish_recipes
from hashlib import sha256
from html import escape
import json
from pathlib import Path
import re
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "development/mediterranean-balconies"
SHARED = ROOT / "development/shared-backs"
DL = ROOT / "website/downloads"
FAMILY = "mediterranean-balconies"
MANIFEST = ROOT / "catalog/mediterranean-balconies.json"
NAMES = tuple(row[1] for row in DESIGNS)
IDENTITY = [[0, -1, 0, 0], [1, 0, 0, 0], [0, 0, 1, -6.4], [0, 0, 0, 1]]
LANDSCAPE = [[1, 0, 0, -7], [0, 1, 0, 0], [0, 0, 1, -6.4], [0, 0, 0, 1]]


def back_pose(i):
    return LANDSCAPE if i in (12, 13) else IDENTITY


def entry(i):
    return "left" if i in (12, 13) else "bottom"


SETTINGS = {
    "units": "mm", "nozzle_mm": 0.4, "first_layer_mm": 0.2, "filament": "PLA",
    "supports": False, "brim": False, "raft": False,
    "Wall": {"layer_height": 0.12, "walls": 3, "infill_percent": 100, "infill": "zigzag",
             "top_shells": 6, "bottom_shells": 4, "elephant_foot_mm": 0},
    "Back": {"layer_height": 0.20, "walls": 2, "infill_percent": 15, "infill": "gyroid",
             "top_shells": 9, "bottom_shells": 7, "elephant_foot_mm": 0.15},
    "Other parts": {"layer_height": 0.12, "walls": 3, "infill_percent": 15, "infill": "gyroid",
                    "top_shells": 5, "bottom_shells": 5, "elephant_foot_mm": 0.15},
    "color_change_layers": {"1.04": 8, "1.40": 11, "2.12": 17, "3.08": 25, "3.44": 28, "6.68": 55, "9.80": 81},
}

def digest(b):
    return sha256(b).hexdigest()

def encoded(o):
    return (json.dumps(o, indent=2, ensure_ascii=False) + "\n").encode()

def read(path):
    return json.loads(path.read_text())

def directory(i, name):
    slug, title, *_ = DESIGNS[i - 1]
    assert title == name and slug.startswith(f"{i:02}-")
    return SOURCE / slug

def files_for(i, name):
    folder = directory(i, name)
    assembly = read(folder / "assembly.json")
    back, = [p for p in assembly["stock"] if p["part"] == "standard"]
    assert (folder / back["source"]).resolve() == (SHARED / "standard/Back.3mf").resolve()
    assert back["print_to_frame"] == back_pose(i)
    parts = {p["part"] for p in assembly["parts"]}
    assert "Wall" in parts and "Back" not in parts
    payload = {}
    for suffix, subdir in (("3mf", "Universal"), ("stl", "STL")):
        assert parts == {p.stem for p in folder.glob("*." + suffix)}, folder
        for part in sorted(parts):
            payload[f"{subdir}/{part}.{suffix}"] = (folder / f"{part}.{suffix}").read_bytes()
        payload[f"{subdir}/Back.{suffix}"] = (SHARED / "standard" / f"Back.{suffix}").read_bytes()
    finishes = finish_recipes(i, assembly)
    for theme, colors in finishes.items():
        lines = [f"C{i:02} · {name} · {theme}", "",
                 "Switch filament after completing the stated layer.",
                 "Use a 0.20 mm first layer, then 0.12 mm. Keep the back at 0.20 mm.",
                 "The same models work for all three finishes. Set changes in your slicer.", ""]
        lines.extend(f"{part}  /  {recipe}" for part, recipe in colors.items())
        used = dict.fromkeys(c for recipe in colors.values()
                             for c in re.sub(r" after layer \d+", "", recipe).split(", then "))
        lines += ["", "PLA color targets", ""]
        lines.extend(f"{color}  {FINISH_SWATCHES[color]}" for color in used)
        if theme == "Delft" and i != 8:
            lines += ["", "Paint the upper 0.6 mm of the front handrail in antique gold #CBA045."]
        lines += ["", "See FINISHES.txt for finishing and masking instructions."]
        payload[theme + ".txt"] = ("\n".join(lines) + "\n").encode()
        if theme != "Catalan":
            source = ROOT / "website" / FAMILY / "media" / f"{folder.name}-{theme.lower()}-front.webp"
            payload[f"Views/{theme}.webp"] = source.read_bytes()
    guide = (SOURCE / "THEMES.md").read_text().split("## Parts by theme")[0]
    payload["FINISHES.txt"] = guide.replace("the corresponding column below or ", "").encode()
    counts = Counter((p["part"], finishes["Catalan"][p["part"]]) for p in assembly["parts"])
    counts[("Back", finishes["Catalan"]["Back"])] += 1
    pins = Counter((p["diameter"], p["length"]) for p in assembly["stock"] if p is not back)
    bom = {"printed": [{"part": p, "color": c, "copies": n}
                       for (p, c), n in sorted(counts.items())],
           "steel_pins_mm": [{"diameter": d, "length": l, "copies": n}
                             for (d, l), n in sorted(pins.items())],
           "magnets": {"diameter_mm": 6, "height_mm": 3, "copies": 3}}
    back["source"] = "Universal/Back.3mf"
    payload["assembly.json"] = encoded(assembly)
    payload["BOM.json"] = encoded(bom)
    settings = dict(SETTINGS)
    if assembly.get("awning_layer_changes"):
        settings["Awning"] = {**SETTINGS["Other parts"], "brim": True, "brim_width_mm": 5,
                              "print_orientation": "upright on the supplied end face",
                              "start_color": "warm yellow", "changes": assembly["awning_layer_changes"]}
    payload["PRINT-SETTINGS.json"] = encoded(settings)
    notes = (folder / "README.md").read_text().split("## Assembly\n", 1)[1].strip()
    text = [name, "Mediterranean Balconies collection, Instax Mini Frames", "",
            "Print the separate parts at original size and in their supplied print orientation.",
            "Universal/ contains the 3MF models; STL/ contains the same models in STL format.",
            "Choose Catalan.txt, Delft.txt or Spanish.txt for all filament changes.",
            "FINISHES.txt explains painted details and gloss. Views/ shows the three finishes.",
            "BOM.json and the colors in other files assume Catalan.",
            "Use BOM.json for quantities, PRINT-SETTINGS.json for process settings,",
            "and assembly.json for the installed positions. Use either format, not both.", "",
            "== Printed parts (copies x part / Catalan color)", ""]
    text += [f"{p['copies']} x {p['part']} / {p['color']}" for p in bom["printed"]]
    if assembly.get("awning_layer_changes"):
        text += ["", "== Striped awning (Catalan colors)", "",
                 "Print upright with a 5 mm outer brim, 0.20 mm first layer and 0.12 mm subsequent layers.",
                 "Start with warm yellow. Change filament after the listed layers:",
                 ", ".join(str(c["after_layer"]) for c in assembly["awning_layer_changes"]) + ".",
                 "Alternate warm white and warm yellow; both ends are yellow."]
    text += ["", "== Hardware", "", "3 x disc magnets, 6 x 3 mm"]
    text += [f"{p['copies']} x smooth steel pin, {p['diameter']} x {p['length']} mm"
             for p in bom["steel_pins_mm"]]
    text += ["", "== Assembly", "", notes, "",
             "Collection: https://obartra.github.io/instax-mini-frames/mediterranean-balconies/",
             "Designs CC0 1.0. Code and tools MIT."]
    payload["README.txt"] = ("\n".join(text) + "\n").encode()
    for name in ("Front.jpg", "Exploded.jpg"):
        payload["Views/" + name] = (folder / name).read_bytes()
    return folder, payload, assembly

def zip_payload(path, payload):
    path.parent.mkdir(parents=True, exist_ok=True)
    with ZipFile(path, "w", ZIP_DEFLATED, compresslevel=6) as z:
        for name, data in sorted(payload.items()):
            item = ZipInfo(name, (2026, 1, 1, 0, 0, 0))
            item.external_attr = 0o644 << 16
            z.writestr(item, data, ZIP_DEFLATED, 6)

def verify_archive(design, row):
    """Require every component and its exact bytes, not just the wall/back pair."""
    i = int(design["id"][1:])
    assert 1 <= i <= len(NAMES)
    folder, payload, assembly = files_for(i, NAMES[i - 1])
    manifest = read(MANIFEST)
    record, = [r for r in manifest["designs"] if r["id"] == design["id"]]
    expected = {n: digest(p) for n, p in payload.items()}
    assert record["parts"] == expected and row["kit_members"] == expected, (design["key"], "member manifest differs from source")
    assert record["archive"] == design["portable"]
    path = DL / design["portable"]
    assert digest(path.read_bytes()) == record["archive_sha256"], (design["key"], "archive hash")
    with ZipFile(path) as z:
        assert len(z.namelist()) == len(set(z.namelist())) == len(payload)
        assert set(z.namelist()) == set(payload) and z.testzip() is None
        for name, data in payload.items():
            assert z.read(name) == data, (design["key"], name)
    assert row["members"] == [expected["Universal/Wall.3mf"], expected["Universal/Back.3mf"]]
    assert row["pose"] == {"Wall": assembly["parts"][0]["print_to_frame"], "Back": back_pose(i)}
    assert row["back"] == "standard" and row["entry"] == entry(i)
    assert row["registration"] == str(folder.relative_to(ROOT) / "assembly.json")
    assert design["complete"] and design["back_type"] == "standard" and not design["bambu"]

def versioned_image(base, relative):
    """Bind a static image URL to the bytes actually served."""
    return f"{relative}?v={digest((base / relative).read_bytes())[:12]}"


def gallery_links(text):
    """Regenerate the canonical cards and instructions; safe to repeat."""
    from balcony_site import sync_page
    return sync_page(text)


def verify_view(source, target):
    """Require the displayed image to be the pinned conversion of its CAD view."""
    from io import BytesIO
    from PIL import Image

    buffer = BytesIO()
    with Image.open(source) as im:
        im.convert("RGB").save(buffer, "WEBP", quality=90, method=6)
    if target.read_bytes() != buffer.getvalue():
        # Ignore metadata/container differences, never pixel differences.
        buffer.seek(0)
        with Image.open(buffer) as expected, Image.open(target) as actual:
            assert expected.size == actual.size, (source, target, "size")
            assert expected.convert("RGB").tobytes() == actual.convert("RGB").tobytes(), (
                source, target, "gallery pixels differ from CAD source")


def verify_gallery():
    """Check every pose, URL, cache key and download thumbnail against CAD."""
    gallery_dir = ROOT / "website" / FAMILY
    gallery = (gallery_dir / "index.html").read_text()
    downloads = (DL / "index.html").read_text()
    assert gallery_links(gallery) == gallery, "Gallery download links are not canonical"
    rows = [d for d in read(ROOT / "catalog/collections.json")["designs"]
            if d["family"] == FAMILY]
    assert [d["id"] for d in rows] == [f"C{i:02}" for i in range(1, len(NAMES) + 1)]
    count = 0
    for i, (name, row) in enumerate(zip(NAMES, rows), 1):
        folder = directory(i, name)
        slug = folder.name
        views = ("Front", "Three-quarter", "Side", "Exploded")
        if i in HINGED:
            views += ("Closed",)
        for view in views:
            relative = f"media/{slug}-{view.lower()}.webp"
            verify_view(folder / f"{view}.jpg", gallery_dir / relative)
        assert gallery.count(f'href="../downloads/#{row["key"]}"') == 1, slug
        assembly = read(folder / "assembly.json")
        suffix = "-cut.webp" if assembly.get("filament_palette") else "-front.webp"
        if assembly.get("filament_palette"):
            from PIL import Image
            for cut in ("-cut.webp", "-three-quarter-cut.webp", "-side-cut.webp"):
                with Image.open(gallery_dir / "media" / (slug + cut)) as im:
                    assert im.mode == "RGBA" and im.getchannel("A").getextrema() == (0, 255), (slug, cut)
        thumbnail = f"../{FAMILY}/media/{slug}{suffix}"
        assert row["image"] == thumbnail, slug
        download_card, = re.findall(
            rf'<article class="download-card" id="{re.escape(row["key"])}"[^>]*>(.*?)</article>',
            downloads, flags=re.S)
        assert re.findall(r'<img src="([^"]+)"', download_card) == [
            versioned_image(DL, thumbnail)], slug
        count += len(views)
    assert count == 4 * len(NAMES) + len(HINGED)


def sync_home():
    """Keep the cover and quick previews on the same CAD revision as the gallery."""
    site = ROOT / "website"
    cover = site / "media/cover-mediterranean-balcony.webp"
    cover.write_bytes((site / FAMILY / "media/02-llibret-negre-cut.webp").read_bytes())
    home = site / "index.html"
    text = re.sub(r'(media/cover-mediterranean-balcony\.webp|mediterranean-balconies/media/[\w-]+\.webp)(?:\?v=[0-9a-f]+)?',
                  lambda m: versioned_image(site, m[1]), home.read_text())
    home.write_text(text.replace('From Sitges to Barcelona.', '13 designs in Catalan, Delft and Spanish finishes.'))


def build():
    sync_home()
    catalog_path = ROOT / "catalog/collections.json"
    cat = read(catalog_path)
    ledger_path = ROOT / "catalog/back-registry.json"
    ledger = read(ledger_path)
    cat["designs"] = [r for r in cat["designs"] if r["family"] != FAMILY]
    ledger["pairs"] = {k: v for k, v in ledger["pairs"].items() if not k.startswith(FAMILY + "-")}
    cat["collections"][FAMILY] = {
        "family": FAMILY, "title": "Mediterranean Balconies", "count": len(NAMES), "complete_pairs": len(NAMES),
        "back_type": "standard", "bambu": None,
        "portable": {"url": "collections/mediterranean-balconies-Universal-3MF-STL.zip"}}
    manifest = {"family": FAMILY, "designs": []}
    cards = []
    matrix_path = SHARED / "Matrix.md"
    matrix = "\n".join(l for l in matrix_path.read_text().splitlines()
                       if not l.startswith("| " + FAMILY + "-")).rstrip() + "\n"
    for i, name in enumerate(NAMES, 1):
        ident = f"C{i:02}"
        key = FAMILY + "-" + ident
        folder, payload, assembly = files_for(i, name)
        slug = folder.name
        portable = f"files/{FAMILY}-{slug[3:]}-Universal-3MF-STL.zip"
        archive = DL / portable
        zip_payload(archive, payload)
        archive_hash = digest(archive.read_bytes())
        members = {n: digest(p) for n, p in payload.items()}
        assert members["Universal/Back.3mf"] == ledger["backs"]["standard"]["source"]
        row = {"family": FAMILY, "id": ident, "key": key, "title": name, "complete": True,
               "back_type": "standard", "image": f"../{FAMILY}/media/{slug}" + ("-cut.webp" if assembly.get("filament_palette") else "-front.webp"),
               "bambu": None, "portable": portable, "settings": None, "revision": archive_hash[:12],
               "format_note": "Multi-part kit with the standard back, Catalan, Delft and Spanish color guides, and assembly instructions."}
        cat["designs"].append(row)
        ledger["pairs"][key] = {"back": "standard", "entry": entry(i),
            "downloads": [portable, None],
            "members": [members["Universal/Wall.3mf"], members["Universal/Back.3mf"]],
            "kit_members": members, "pose": {"Wall": assembly["parts"][0]["print_to_frame"], "Back": back_pose(i)},
            "registration": str(folder.relative_to(ROOT) / "assembly.json")}
        manifest["designs"].append({"id": ident, "name": name, "source": str(folder.relative_to(ROOT)),
                                   "archive": portable, "archive_sha256": archive_hash, "parts": members})
        matrix += f"| {key} · {name} | standard | standard | kit | {entry(i).capitalize()} loading; [assembly](../mediterranean-balconies/{slug}/README.md). |\n"
        cards.append(f'<article class="download-card" id="{key}" data-family="{FAMILY}">'
                     f'<img src="{versioned_image(DL, row["image"])}" width="140" height="140" loading="lazy" alt="{escape(name)}">'
                     f'<div><p class="eyebrow">Mediterranean Balconies</p><h2>{escape(name)}</h2>'
                     f'<div data-download-family="{FAMILY}" data-download-id="{ident}"></div></div></article>')
    cat["collections"][FAMILY]["revision"] = digest(encoded(manifest))[:12]
    for path, data in ((catalog_path, cat), (DL / "catalog.json", cat),
                       (ledger_path, ledger), (MANIFEST, manifest)):
        path.write_bytes(encoded(data))
    matrix_path.write_text(matrix)
    from back_overview import overview
    (SHARED / "Variants.md").write_text(overview(ledger))
    page = DL / "index.html"
    text = page.read_text()
    text = re.sub(r'<p id="balcony-download-status">.*?</p>', "", text, flags=re.S)
    text = re.sub(r'<article class="download-card" id="mediterranean-balconies-C\d\d".*?</article>', "", text, flags=re.S)
    if f'<option value="{FAMILY}">' not in text:
        text = text.replace('</option></select></label>', f'</option><option value="{FAMILY}">Mediterranean Balconies</option></select></label>', 1)
    assert '<div class="download-list">' in text
    text = text.replace('<div class="download-list">', '<div class="download-list">' + "".join(cards), 1)
    page.write_text(text)
    gallery = ROOT / "website" / FAMILY / "index.html"
    gallery.write_text(gallery_links(gallery.read_text()))
    readme = ROOT / "README.md"
    readme.write_text(readme.read_text().replace(
        "Eight miniature façades with shutters, wrought iron and ceramic relief. Downloads in preparation.",
        "Eight miniature façades with shutters, wrought iron and ceramic relief. Multi-part STL and universal 3MF kits."))
    # Refresh the shared script URL so every page fetches the new catalog.
    rev = digest((DL / "downloads.js").read_bytes() + encoded(cat))[:12]
    for page in (ROOT / "website").rglob("*.html"):
        text = page.read_text()
        text = re.sub(r'(downloads\.js)(?:\?v=[^"]+)?(?=")', rf'\g<1>?v={rev}', text)
        page.write_text(text)
    for design in cat["designs"]:
        if design["family"] == FAMILY:
            verify_archive(design, ledger["pairs"][design["key"]])
    print(f"PASS: {len(NAMES)} complete balcony kits, component-by-component archive verification")

if __name__ == "__main__":
    build()
