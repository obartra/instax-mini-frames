"""Keep the balcony gallery, its images and kit instructions synchronized."""
from hashlib import sha256
from html import escape
from pathlib import Path
import json
import re

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "development/catalan-balconies"
WEB = ROOT / "website/catalan-balconies"
DESIGNS = [
    ["01-persianes-marrons", "Persianes marrons", "Brown louvred shutters and projecting balcony.", "Single shutters"],
    ["02-llibret-negre", "Llibret negre", "Black folding shutters and carved corbels.", "Folding shutters"],
    ["03-tendal-groc", "Tendal groc", "Striped yellow awning and black ironwork.", "Fixed awning"],
    ["04-balustres-i-rajola", "Balustres i rajola", "Turned black balusters and a cobalt ceramic plaque.", "Single shutters"],
    ["05-blau-i-fusta", "Blau i fusta", "Cobalt arch and folding wooden shutters.", "Folding shutters"],
    ["06-modernista", "Modernista", "Carved shell lintel and ornamental ironwork.", "Fixed façade"],
    ["07-persiana-de-corda", "Persiana de corda", "Rolled blind and brick cornice.", "Fixed blind"],
    ["08-arc-i-sanefa", "Arc i sanefa", "Arched doorway and blue-on-white ceramic frieze.", "Single shutters"],
]
COLORS = {"black":"#24282b","cobalt blue":"#24539b","yellow":"#e0b346","white":"#faf9f5","cream":"#e9dcc0","cream limestone":"#d9c9a8","ivory":"#e6d1a7","terracotta":"#b85f3c","brick red":"#9b4b3e","pale grey":"#d4d5d1","stone grey":"#a1a09a","concrete":"#b4b4aa","dark brown":"#544036","brown":"#816044","honey pine":"#c8944f","ochre":"#b88139","grey-green":"#87968a"}
HINGED = {1, 2, 4, 5, 8}

def image_url(slug, view):
    path = f"media/{slug}-{view.lower()}.webp"
    return path + "?v=" + sha256((WEB / path).read_bytes()).hexdigest()[:12]

def model_data():
    models = []
    for i, (slug, name, description, kind) in enumerate(DESIGNS, 1):
        readme = (SOURCE / slug / "README.md").read_text()
        assembly = json.loads((SOURCE / slug / "assembly.json").read_text())
        parts = [[m[0], int(m[1]), *[x.strip() for x in m[2:]]]
                 for m in re.findall(r"^\| \[([^\]]+)\]\([^)]+\) \| (\d+) \| ([^|]+) \| ([^|]+) \| ([^|]+) \| ([^|]+) \|$", readme, re.M)]
        assert parts, slug
        palette = list(dict.fromkeys(color for row in parts for color in
                       re.sub(r" after layer \d+$", "", row[2]).split(", then ")))
        assert set(palette) <= COLORS.keys(), (slug, palette)
        steps = re.findall(r"^\d+\. (.+)$", readme.split("## Assembly\n", 1)[1], re.M)
        depth = re.search(r"The frame is ([\d.]+) mm deep", readme)[1]
        pins = {}
        for p in assembly["stock"]:
            if p["part"] != "standard":
                key = f'{p["diameter"]:g} × {p["length"]:g} mm'
                pins[key] = pins.get(key, 0) + 1
        views = ("Front", "Three-quarter", "Side", "Exploded") + (("Closed",) if i in HINGED else ())
        models.append(dict(id=f"C{i:02}", slug=slug, name=name, description=description,
                           kind=kind, depth=depth, views={v: image_url(slug, v) for v in views},
                           palette=palette, parts=parts, steps=steps, pins=dict(sorted(pins.items()))))
    return dict(colors=COLORS, models=models)

def render_card(m):
    slug, ident, name = m["slug"], m["id"], escape(m["name"])
    front = m["views"]["Front"]
    swatches = "".join(f'<span class="swatch" style="--swatch:{COLORS[c]}" title="{escape(c)}" aria-label="{escape(c)}"></span>' for c in m["palette"])
    return (f'<article class="frame balcony-frame" id="{slug}" data-id="{ident}"><a class="preview" data-open="{ident}" href="{front}" aria-label="Explore {name}">'
            f'<img src="{front}" width="880" height="880" loading="lazy" alt="{name}, front view"><span class="image-label">View details</span></a>'
            f'<div class="frame-copy"><p class="frame-id">{escape(m["kind"])}</p><h3><a class="frame-title tile" href="{front}" data-open="{ident}">{name}</a></h3>'
            f'<p class="balcony-description">{escape(m["description"])}</p><div class="palette-strip" aria-label="Suggested filament colours">{swatches}</div>'
            f'<a class="download" href="../downloads/#catalan-balconies-{ident}">Download kit</a></div></article>')

def sync_page(text):
    data = model_data()
    blocks = {"cards": "\n".join(render_card(m) for m in data["models"]),
              "data": '<script id="balcony-data" type="application/json">' +
              json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace("<", r"\u003c") + "</script>"}
    for key, content in blocks.items():
        a, b = f"<!-- balcony-{key}:start -->", f"<!-- balcony-{key}:end -->"
        assert text.count(a) == text.count(b) == 1
        start, tail = text.split(a, 1)
        _, end = tail.split(b, 1)
        text = start + a + "\n" + content + "\n" + b + end
    def refresh(match):
        path = match[1]
        return path + "?v=" + sha256((WEB / path).read_bytes()).hexdigest()[:12]
    return re.sub(r'(media/0[1-8]-[a-z0-9-]+\.webp)(?:\?v=[a-f0-9]+)?', refresh, text)

if __name__ == "__main__":
    page = WEB / "index.html"
    page.write_text(sync_page(page.read_text()))
