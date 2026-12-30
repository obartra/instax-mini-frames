"""Keep the balcony gallery, its images and kit instructions synchronized."""
from hashlib import sha256
from html import escape
from pathlib import Path
import json
import re

from balcony_palette import SWATCHES, FINISH_SWATCHES, finish_recipes

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "development/mediterranean-balconies"
WEB = ROOT / "website/mediterranean-balconies"
DESIGNS = [
    ["01-persianes-marrons", "Persianes marrons", "Louvered shutters beneath a tiled roof with a stepped cornice.", "Single shutters"],
    ["02-llibret-negre", "Llibret negre", "Folding shutters with a recessed rosette between carved corbels.", "Folding shutters"],
    ["03-tendal-groc", "Tendal groc", "A nine-stripe awning shades the doorway and ironwork.", "Fixed awning"],
    ["04-balustres-i-rajola", "Balustres i rajola", "Turned balusters and a floral plaque in relief.", "Single shutters"],
    ["05-blau-i-fusta", "Blau i fusta", "An arched surround and folding shutters.", "Folding shutters"],
    ["06-modernista", "Modernista", "Carved shell lintel and ornamental ironwork.", "Fixed façade"],
    ["07-persiana-de-corda", "Persiana de corda", "Rolled blind and brick cornice.", "Fixed blind"],
    ["08-arc-i-sanefa", "Arc i sanefa", "An arched doorway above a seven-tile frieze.", "Single shutters"],
    ["09-balustrada-de-pedra", "Balustrada de pedra", "Seven stone balusters above a recessed drain.", "Fixed relief"],
    ["10-rafec-de-teula", "Ràfec de teula", "Curved tiles on exposed rafters above louvered shutters.", "Single shutters"],
    ["11-balco-semicircular", "Balcó semicircular", "A rounded iron balcony with a central medallion and a carved swag.", "Single shutters"],
    ["12-balco-corregut", "Balcó corregut", "Twin bays beneath a diamond frieze frame one landscape photo.", "Folding shutters"],
    ["13-coronament-doble", "Coronament doble", "Paired floral panels crown a single landscape photo.", "Folding shutters"],
]
LEGACY_COLORS = {"black":"#24282b","cobalt blue":"#24539b","yellow":"#e0b346","white":"#faf9f5","cream":"#e9dcc0","cream limestone":"#d9c9a8","ivory":"#e6d1a7","terracotta":"#b85f3c","brick red":"#9b4b3e","pale grey":"#d4d5d1","stone grey":"#a1a09a","concrete":"#b4b4aa","dark brown":"#544036","brown":"#816044","honey pine":"#c8944f","ochre":"#b88139","grey-green":"#87968a"}
HINGED = {1, 2, 4, 5, 8, 10, 11, 12, 13}

def image_url(slug, view):
    path = f"media/{slug}-{view.lower()}.webp"
    return path + "?v=" + sha256((WEB / path).read_bytes()).hexdigest()[:12]

def palette_for(recipes):
    shades = (color for recipe in recipes for color in
              re.sub(r" after layer \d+", "", recipe).split(", then "))
    return list(dict.fromkeys(shades))


def model_data():
    models = []
    normalized = []
    for i, (slug, name, description, kind) in enumerate(DESIGNS, 1):
        readme = (SOURCE / slug / "README.md").read_text()
        assembly = json.loads((SOURCE / slug / "assembly.json").read_text())
        consolidated = bool(assembly.get("filament_palette"))
        normalized.append(consolidated)
        colors = SWATCHES if consolidated else LEGACY_COLORS
        parts = [[m[0], int(m[1]), *[x.strip() for x in m[2:]]]
                 for m in re.findall(r"^\| \[([^\]]+)\]\([^)]+\) \| (\d+) \| ([^|]+) \| ([^|]+) \| ([^|]+) \| ([^|]+) \|$", readme, re.M)]
        assert parts, slug
        palette = palette_for(row[2] for row in parts)
        assert set(palette) <= colors.keys(), (slug, palette)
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
        if "awning_layer_changes" in assembly:
            models[-1]["awningChanges"] = assembly["awning_layer_changes"]
        if consolidated:
            browse = {}
            for v in ("Front", "Three-quarter", "Side"):
                suffix = "-cut.webp" if v == "Front" else "-" + v.lower() + "-cut.webp"
                path = f"media/{slug}{suffix}"
                browse[v] = path + "?v=" + sha256((WEB / path).read_bytes()).hexdigest()[:12]
            models[-1]["browse"] = browse
            finishes = finish_recipes(i, assembly)
            assert finishes.pop("Catalan") == {row[0]: row[2] for row in parts}, slug
            models[-1]["finishes"] = {
                theme: dict(views={v: image_url(slug, f"{theme}-{v}") for v in views},
                            palette=palette_for(recipes.values()), recipes=recipes)
                for theme, recipes in finishes.items()
            }
    assert all(normalized) or not any(normalized), "Mixed palette snapshots"
    return dict(colors=FINISH_SWATCHES if all(normalized) else LEGACY_COLORS, models=models)

def render_card(m, colors):
    slug, ident, name = m["slug"], m["id"], escape(m["name"])
    front = m.get("browse", m["views"])["Front"]
    cutout = ' data-cutout="true"' if "browse" in m else ""
    swatches = "".join(f'<span class="swatch" style="--swatch:{colors[c]}" title="{escape(c)}" aria-label="{escape(c)}"></span>' for c in m["palette"])
    return (f'<article class="frame balcony-frame" id="{slug}" data-id="{ident}"><a class="preview" data-open="{ident}" href="{front}" aria-label="Explore {name}"{cutout}>'
            f'<img src="{front}" width="880" height="880" loading="lazy" alt="{name}, front view"><span class="image-label">View details</span></a>'
            f'<div class="frame-copy"><p class="frame-id">{escape(m["kind"])}</p><h3><a class="frame-title tile" href="{front}" data-open="{ident}">{name}</a></h3>'
            f'<p class="balcony-description">{escape(m["description"])}</p><div class="palette-strip" aria-label="Suggested filament colours">{swatches}</div>'
            f'<a class="download" href="../downloads/#mediterranean-balconies-{ident}">Download kit</a></div></article>')

def sync_page(text):
    data = model_data()
    blocks = {"cards": "\n".join(render_card(m, data["colors"]) for m in data["models"]),
              "data": '<script id="balcony-data" type="application/json">' +
              json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace("<", r"\u003c") + "</script>"}
    for key, content in blocks.items():
        a, b = f"<!-- balcony-{key}:start -->", f"<!-- balcony-{key}:end -->"
        assert text.count(a) == text.count(b) == 1
        start, tail = text.split(a, 1)
        _, end = tail.split(b, 1)
        text = start + a + "\n" + content + "\n" + b + end
    if all("browse" in m for m in data["models"]):
        palette = "".join(f'<div><span class="swatch" style="--swatch:{color}"></span><span>{escape(name)}</span></div>'
                          for name, color in SWATCHES.items())
        text, n = re.subn(r'(<h3>Shared palette</h3><div class="colour-key">).*?(</div><p class="small">Swatches are approximate\.)',
                          lambda m: m[1] + palette + m[2], text, flags=re.S)
        assert n == 1
        text = text.replace("Each frame's details list every shade and copy count.",
                            "Nine shared filaments cover the Catalan theme. Each frame lists its own quantities.")
        text = text.replace("such as the white-and-cobalt tiles", "such as the warm-white-and-cobalt tiles")
        text = text.replace("change from white to cobalt after layer 17", "change from warm white to cobalt blue after layer 17")
        text = text.replace("honey-pine shutters", "honey-wood shutters")
        text = text.replace("Balustres i rajola with a yellow façade", "Balustres i rajola with a warm-white facade")
        text = text.replace("Balustres i rajola · yellow, black, pine and cobalt", "Balustres i rajola · warm white, black, honey wood and cobalt")
        text = text.replace("alternating warm yellow and cream awning stripes", "alternating warm-yellow and warm-white awning stripes")
        text = text.replace("the awning and yellow façade", "the awning stripes only")
        text = text.replace("inspired by the balconies of Sitges.", "inspired by the balconies of Sitges.")
        if any("awningChanges" in m for m in data["models"]):
            text = re.sub(r"Thread the nine stripes[^<.]*\.", "Print the striped awning upright as one piece, alternating filament at the listed layers.", text)
            text = text.replace("nine separate stripes", "one striped awning").replace("nine individual stripes", "one striped awning")
            text = text.replace("Off in supplied settings", "Off, except 5 mm outer brim for awning")
            if 'id="awning-print-note"' not in text:
                note = ('<div class="paper" id="awning-print-note"><h3>Tendal groc: a one-piece striped awning</h3>'
                        '<p>Print the awning upright on its supplied end face with a 5 mm outer brim, '
                        '0.20 mm first layer and 0.12 mm subsequent layers. Start with the first color in the selected kit recipe. '
                        'Alternate colors after layers 59, 119, 178, 238, 298, 357, 417 and 477. '
                        'Both end stripes use the same color. Fit the arm pegs into the sleeve ends, then seat the canopy and both feet on the wall.</p></div>')
                text = text.replace('<p class="guide-print-link">', note + '<p class="guide-print-link">', 1)
        # Do not change class names, URLs or other identifiers when correcting copy.
        def american_copy(m):
            word = m[0]
            mapping = {"colour":"color", "colours":"colors", "grey":"gray",
                       "centre":"center", "favourite":"favorite", "façade":"facade",
                       "façades":"facades", "louvred":"louvered"}
            value = mapping[word.lower()]
            return value.capitalize() if word[0].isupper() else value
        chunks = re.split(r"(<script\b.*?</script>|<style\b.*?</style>|<[^>]+>)", text, flags=re.I | re.S)
        text = "".join(chunk if i % 2 else re.sub(r"\b(?:colours?|grey|centre|favourite|façades?|louvred)\b", american_copy, chunk, flags=re.I)
                       for i, chunk in enumerate(chunks))
    def refresh(match):
        path = match[1]
        return path + "?v=" + sha256((WEB / path).read_bytes()).hexdigest()[:12]
    text = re.sub(r'(?<=["])(gallery\.js|style\.css|media/landscape-fold\.mp4)(?:\?v=[a-f0-9]+)?(?=")', refresh, text)
    return re.sub(r'(media/[0-9]{2}-[a-z0-9-]+\.webp)(?:\?v=[a-f0-9]+)?', refresh, text)

if __name__ == "__main__":
    page = WEB / "index.html"
    page.write_text(sync_page(page.read_text()))
