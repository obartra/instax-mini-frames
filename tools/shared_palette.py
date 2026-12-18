# SPDX-License-Identifier: MIT
"""Spool recommendations for staged kits. Keep the archived CAD immutable."""
import json
import re
from hashlib import sha256
from io import BytesIO
from itertools import combinations
from pathlib import Path
from zipfile import ZipFile, ZipInfo

# Design targets, not measured filament colors.
COLORS = {
    "Warm ivory": ("#F0EADB", "Matte Ivory White", "Whiter and cooler"),
    "Charcoal": ("#202323", "Matte Charcoal", "Use for black ironwork too"),
    "Stone gray": ("#A4A29A", "Matte Ash Gray", "Slightly cooler"),
    "Honey wood": ("#BE8846", "Matte Caramel", "A muted wood tone"),
    "Antique gold": ("#D39D53", "Basic Gold", "Lighter than the carving target"),
    "Tangerine": ("#ED701C", "Basic Orange", "Slightly brighter"),
    "Harvest gold": ("#D8AA32", "Basic Sunflower Yellow", "Brighter yellow. For ochre, match the target instead"),
    "Cobalt": ("#24468F", "Basic Cobalt Blue", "Brighter blue"),
    "Terracotta": ("#B85F3C", "Matte Terracotta", "For clay and cornices"),
    "Dark brown": ("#544036", "Matte Dark Chocolate", "Deep walnut"),
    "Pool aqua": ("#41A7AB", "Basic Turquoise", "More saturated"),
    "Bubblegum pink": ("#E43C83", "Basic Hot Pink", "Warmer pink"),
    "Lilac": ("#B89CC5", "Matte Lilac Purple", "A little bluer"),
    "Lime": ("#A8BD37", "Basic Bright Green", "More vivid yellow-green"),
    "Brick red": ("#AF5341", "Matte Red", "Choose a muted fired brick red"),
    "Pale yellow": ("#F4DC93", "Matte Yellow", "Aim for a pale straw stripe beside ivory"),
    "Tomato red": ("#D63825", "Basic Red", "Slightly deeper"),
    "White": ("#FFFFFF", "Matte White", "Neutral white for mats and limewashed plaster"),
}
BALCONY = dict(zip(("warm white", "black", "stone gray", "honey wood", "warm yellow",
                    "cobalt blue", "terracotta", "dark brown"),
                   ("Warm ivory", "Charcoal", "Stone gray", "Honey wood", "Harvest gold",
                    "Cobalt", "Terracotta", "Dark brown"), strict=True))
FAMILY = "mediterranean-balconies"
# The original kits share the same yellow material slot. Keep slot indices
# stable for the masks and GLBs, but assign the finish per design.
TILE_FINISH = {"C02": "Stone gray", "C03": "Pale yellow", "C06": "Brick red", "C08": "White"}


def mapped(text):
    return re.sub(r'\b(' + '|'.join(BALCONY) + r')\b', lambda m: BALCONY[m[0]], text)


def assignments(row, archive, plans):
    family = row["family"]
    if family == FAMILY:
        finish = TILE_FINISH.get(row["id"], "Harvest gold")
        recipe = {p["part"]: mapped(p["color"]).replace("Harvest gold", finish) for p in json.loads(archive.read("BOM.json"))["printed"]}
        assert recipe["Back"] == "Terracotta"
        return recipe
    if family == "space-age":
        plan = plans[row["id"]]
        names = plan["filaments"]
        for color, name in names.items():
            assert color.upper() == COLORS[name][0]
        front = names[plan["initial_color"]]
        for c in plan["changes"]:
            front += f', then {names[c["color"]]} after layer {c["after_completed_layer"]}'
        return dict(Front=front, Back="Charcoal")
    if family == "rococo":
        return dict(Front="Antique gold", Mat="White", Back="White")
    if family == "kumiko":
        return dict(Front="Warm ivory + Honey wood", Back="Charcoal")
    tone = {"brutalist": "Stone gray", "greco-roman": "Warm ivory"}[family]
    return dict(Front=tone, Back=tone)


def spools(recipe):
    return list(dict.fromkeys(re.split(r', then | \+ ', re.sub(r' after layer \d+', '', recipe))))


def paint(raw, recipe):
    # Material metadata only. Never split a mesh at a layer boundary.
    tones = spools(recipe.split(", then ")[0])
    out = BytesIO()
    with ZipFile(BytesIO(raw)) as z, ZipFile(out, 'w') as dest:
        for info in z.infolist():
            data = z.read(info)
            if info.filename == '3D/3dmodel.model':
                old = re.findall(rb'<mesh\b.*?</mesh>', data, re.S)
                assert old
                bases = re.findall(rb'<base\s[^>]*/>', data)
                if bases:
                    assert len(tones) == 1 or len(bases) == len(tones)
                    for i, base in enumerate(bases):
                        color = COLORS[tones[i % len(tones)]][0]
                        tag, n = re.subn(rb'displaycolor="[^"]+"', f'displaycolor="{color}FF"'.encode(), base)
                        assert n == 1
                        data = data.replace(base, tag, 1)
                else:
                    # Plain single-material core 3MF. Add an unused resource ID.
                    assert len(tones) == 1 and b'pid="' not in data
                    pid = 1 + max(map(int, re.findall(rb'\bid="(\d+)"', data)))
                    color = COLORS[tones[0]][0]
                    base = f'<basematerials id="{pid}"><base name="{tones[0]}" displaycolor="{color}FF"/></basematerials>'
                    data = data.replace(b'<resources>', b'<resources>'+base.encode(), 1)
                    data = data.replace(b'<object ', f'<object pid="{pid}" pindex="0" '.encode())
                    assert base.encode() in data
                assert old == re.findall(rb'<mesh\b.*?</mesh>', data, re.S)
            elif info.filename == 'Metadata/project_settings.config':
                cfg = json.loads(data)
                assert len(cfg['filament_colour']) == len(tones) == 1
                cfg['filament_colour'] = [COLORS[tones[0]][0]]
                data = json.dumps(cfg, ensure_ascii=False).encode()
            dest.writestr(ZipInfo(info.filename, (2026, 1, 1, 0, 0, 0)), data, compress_type=8, compresslevel=6)
    return out.getvalue()


def update_kit(path, recipes, family, write, facade=None):
    with ZipFile(path) as z:
        files = {n: z.read(n) for n in z.namelist()}
    used = set()
    for n, raw in files.items():
        if n.endswith(".3mf"):
            part = Path(n).stem
            # Rococo meshes have different component boundaries. Use a single
            # starting material for the whole front and one slicer height change.
            start = recipes["Mat"] if family == "rococo" and part == "Front" else recipes[part]
            files[n] = paint(raw, start)
            used.add(part)
        elif family == FAMILY and n == "README.txt":
            note = mapped(raw.decode()).replace("1 x Back / Harvest gold", "1 x Back / " + recipes["Back"])
            if facade:
                note = note.replace("Harvest gold", facade)
            assert "1 x Back / " + recipes["Back"] in note
            files[n] = note.encode()
        elif family == FAMILY and n == "BOM.json":
            bom = json.loads(raw)
            for part in bom["printed"]:
                part["color"] = recipes[part["part"]]
            files[n] = json.dumps(bom, indent=2).encode()
        elif n == "PRINT-SETTINGS.json" and family == FAMILY and facade:
            settings = json.loads(raw)
            if "Awning" in settings:
                awning = settings["Awning"]
                awning["start_color"] = facade
                for change in awning["changes"]:
                    change["next_color"] = mapped(change["next_color"]).replace("Harvest gold", facade)
                files[n] = json.dumps(settings, indent=2).encode()
        elif n == "assembly.json" and family == FAMILY:
            assembly = json.loads(raw)
            assembly["filament_palette"] = {k: BALCONY[v] for k, v in assembly["filament_palette"].items()}
            if facade:
                assembly["filament_palette"]["yellow"] = facade
                for change in assembly.get("awning_layer_changes", []):
                    change["next_color"] = mapped(change["next_color"]).replace("Harvest gold", facade)
            back = next(p for p in assembly["stock"] if p.get("source") == "Universal/Back.3mf")
            back["color"] = next(k for k, v in assembly["filament_palette"].items() if v == recipes["Back"])
            files[n] = json.dumps(assembly, indent=2).encode()
    assert used == set(recipes) - ({"Mat"} if family == "rococo" else set()), (path, used, recipes)
    if "MODEL-SHA256.txt" in files:
        files["MODEL-SHA256.txt"] = "".join(sha256(b).hexdigest()+"  "+n+"\n"
                                            for n,b in files.items() if n.endswith(".3mf")).encode()
    names = list(dict.fromkeys(c for r in recipes.values() for c in spools(r)))
    instructions = recipes.copy()
    if family == 'rococo':
        instructions.pop('Mat')
        instructions['Front'] = f"{recipes['Mat']}, then {recipes['Front']} after layer 32"
    text = ["Recommended PLA", ""] + [f"{p}  /  {v}" for p,v in instructions.items()]
    if family in (FAMILY, 'space-age'):
        text += ["", "For layer changes the 3MF shows the starting color.",
                 "Set swaps after the completed layers above. No automatic pauses are added."]
    if family == 'rococo':
        notes = ["Print the back in White. Keep White loaded for the front.",
                 "The mat prints as the base of the front.",
                 "Use a 0.20 mm first layer, then 0.08 mm layers. In the slicer,",
                 "switch to Antique gold after layer 32 (2.68 mm), before layer 33.",
                 "No automatic pause is included."]
        text += ["", *notes]
        files["README.txt"] += ("\n" + "\n".join(notes) + "\n").encode()
    if family == 'kumiko':
        text += ["", "Assign Warm ivory to the base and Honey wood to the raised lattice."]
    text += ["", "Bambu PLA alternatives are approximate. Check a printed swatch.", ""]
    text += [f"{n}  {COLORS[n][0]}  /  {COLORS[n][1]}  /  {COLORS[n][2]}" for n in names]
    files["FILAMENTS.txt"] = ("\n".join(text)+"\n").encode()
    files["README.txt"] = back_copy(files["README.txt"].decode()).encode()
    files["README.txt"] += b"\nSee FILAMENTS.txt for the shared spool guide and part colors.\n"
    write(path, files.items())
    return names


def best(rows, count):
    needs = [set(row["spools"]) for row in rows]
    def score(combo):
        return sum(s.issubset(combo) for s in needs)
    result = max(combinations(COLORS, count), key=score)
    return result, score(result)



def back_copy(text):
    edits = {
        "Use each front’s matching back. A similar-looking back may have different locating points, outer edges or photo registration.":
            "Yes. Any back from a current kit fits all 57 current designs. Choose it before gluing. Once assembled, leave the back in place and slide the photo out to change it. Keep older fronts with their original backs.",
        "Use the front and back supplied for the same design. Their shape, attachment points and photo entry belong together. ": "",
        "Each front has a matching back; the balcony kits use the standard back.": "The same back fits all 57 designs.",
        "Use the parts together from one kit.": "Every current kit includes the same back.",
        "Prepare the matching pair": "Prepare the front and back",
        "Matching back included: standard": "Back included",
        "Matching back": "Back",
        "standard magnetic back": "magnetic back",
        "This download has the front and its matching back. Keep the pair together.": "The back fits all current designs.",
        "Use Arachne for the narrow rails on the Greco-Roman back. Corinthian Arch, Rosette Cornice, Theatre Plan and Doric Entablature use the same back.": "Use Arachne for the narrow rails on the back.",
        "Use these matching pieces together.": "The back fits all current designs.",
        "its assigned standard back": "the back",
        "a matching back": "a back",
        "The standard magnetic back": "The magnetic back",
        "matching one-piece back": "one-piece back",
        "matching back": "back",
        "▲ standard back": "back",
        "▲ standard": "One piece",
        "standard back": "back",
        "Standard back": "back",
        "Standard Instax Mini back": "Instax Mini back",
        " before switching to Standard.": " to use the current back.",
        "open Standard silicone mold": "open silicone mold",
        "Print <strong>Standard</strong> parts 01 through 04": "In the <strong>Standard</strong> folder, print parts 01 through 04",
        "spec('Back', back + ', one piece')": "spec('Back', 'One piece')",
        "All fronts + the shared ▲ ${pack.back_type} back": "All fronts + back",
        "Eight complete kits + the shared back": "Eight complete kits with backs",
        "Matching fronts and backs": "Fronts and backs",
    }
    for old, new in edits.items():
        text = text.replace(old, new)
    return text


def planner_layout(site, template):
    downloads = (site / "downloads/index.html").read_text()
    nav = re.search(r"<nav\b.*?</nav>", downloads, re.S)[0].replace(' aria-current="page"', '')
    nav = nav.replace('</nav>', '<a href="../filaments/" aria-current="page">Filaments</a></nav>')
    footer = re.search(r'<footer\b.*?</footer>', downloads, re.S)[0]
    styles = '\n'.join(re.findall(r'<link [^>]*href="\.\./(?:shared|fridge)\.css[^"]*"[^>]*>', downloads))
    assert "fridge.css" in styles and "shared.css" in styles
    return (template.replace('<!--SITE_NAV-->', nav).replace('<!--SITE_FOOTER-->', footer)
            .replace('<!--SITE_STYLES-->', styles))

def install_companion(site):
    """Give generated pages a shared, progressively enhanced studio navigation."""
    assets = Path(__file__).resolve().parents[1] / 'website'
    version = {}
    for name in ('companion.css', 'companion.js'):
        data = (assets / name).read_bytes()
        (site / name).write_bytes(data)
        version[name] = sha256(data).hexdigest()[:12]
    worlds = ('space-age', 'rococo', 'greco-roman', 'mediterranean-balconies', 'kumiko', 'brutalist')
    pages = {'guide': 'Assembly', 'casting': 'Casting', 'downloads': 'Downloads',
             'filaments': 'Filaments', 'license': 'Credits'}
    for key in ('', *worlds, *pages):
        path = site / key / 'index.html'
        if not path.exists():
            continue
        text = path.read_text()
        root = '../' if key else './'
        nav = re.search(r'<nav (?:class="collection-switcher"|id="companion")[^>]*>.*?</nav>', text, re.S)[0]
        picker = re.search(r'<details class="nav-picker".*?</details>', nav, re.S)[0]
        query = '?collection=' + key if key in worlds else ''
        links = []
        for slug, label in pages.items():
            url = root + slug + '/' + (query if slug in ('filaments', 'downloads') else '')
            current = ' aria-current="page"' if slug == key else ''
            links.append(f'<a href="{url}"{current}>{label}</a>')
        menu = f'''<nav id="companion" aria-label="Site navigation">
<a class="im-brand" href="{root}" aria-label="Instax Mini Frames home"><span aria-hidden="true"></span>Instax Mini</a>
{picker}
<details class="im-more"><summary>Menu</summary><div class="nav-menu">{''.join(links)}</div></details>
<a class="im-room" href="{root}studio/{query}">3D Studio</a>
<button class="im-light" aria-label="Change lighting" hidden><span></span></button>
</nav>'''
        text = text.replace(nav, menu, 1)
        # Older locally staged copies can contain repeated navigation inserts.
        text = re.sub(r'(<p><a [^<]+(?:Preview in 3D|Explore all six collections in 3D|Plan your PLA colors).*?</p>)\1+', r'\1', text)
        if key == 'guide':
            text = re.sub(r'(<p><a href="../filaments/">Plan your PLA colors</a>[^<]*</p>)(?=<p><a href="../filaments/">Plan your PLA colors</a>)', '', text)
        text = re.sub(r'<link rel="stylesheet" href="[^"]*companion.css[^"]*"><script defer src="[^"]*companion.js[^"]*"></script>', '', text)
        tags = (f'<link rel="stylesheet" href="{root}companion.css?v={version["companion.css"]}">'
                f'<script defer src="{root}companion.js?v={version["companion.js"]}"></script>')
        text = text.replace('</head>', tags + '</head>', 1)
        if '<body data-page=' not in text:
            text = text.replace('<body ', f'<body data-page="{key or "home"}" ', 1)
        path.write_text(text)


def publish_palette(site, write):
    dl = site / 'downloads'
    catalog = json.loads((dl / 'catalog.json').read_text())
    plans = {f['id']: f['colorPlan'] for f in json.loads((site / 'space-age/frames.json').read_text())}
    rows = catalog['designs']
    rev = "pla-v7"
    for row in rows:
        with ZipFile(dl / row['portable']) as archive:
            recipes = assignments(row, archive, plans)
        for kind in ('portable', 'bambu'):
            if row.get(kind):
                finish = TILE_FINISH.get(row['id']) if row['family'] == FAMILY else None
                names = update_kit(dl / row[kind], recipes, row['family'], write, finish)
        row.update(spools=names, recipe=recipes, revision=rev)
        parts = {"rococo": "Front with integrated mat + back", FAMILY: "Multi-part kit + back"}
        row['contents'] = parts.get(row['family'], 'Front + back') + ' · ' + ' / '.join(names)
    for family, group in catalog['collections'].items():
        group['revision'] = rev
        for kind in ('portable', 'bambu'):
            if not group.get(kind):
                continue
            path = dl / group[kind]['url']
            def contents():
                for r in rows:
                    if r['family'] == family and r.get(kind):
                        folder = r['id'] if family == 'kumiko' else re.sub('[^a-z0-9]+','-',r['title'].lower()).strip('-')
                        with ZipFile(dl / r[kind]) as z:
                            for n in z.namelist():
                                yield folder+'/'+n, z.read(n)
            write(path, contents())
            group[kind]['bytes'] = path.stat().st_size
    (dl / 'catalog.json').write_text(json.dumps(catalog, ensure_ascii=False, indent=2)+'\n')
    assert len(rows) == 57 and set().union(*(set(r['spools']) for r in rows)) == set(COLORS)
    presets = [best(rows, n) for n in (6, 7)]
    assert [p[1] for p in presets] == [34, 38]
    payload = dict(colors=COLORS, presets=presets,
                   designs=[{k: r[k] for k in ('family','title','key','recipe','spools','image')} for r in rows])
    page = site / 'filaments'
    page.mkdir(exist_ok=True)
    keys = json.loads(Path(__file__).with_name('filament-fronts.json').read_text())
    assert len(keys) == 42 and set(keys) == {r['key'] for r in rows if r['family'] != 'space-age'}
    # Keep sprite positions stable. Greco-Roman cards use the current CAD
    # gallery so future silhouette changes reach the planner automatically.
    payload['plates'] = [None if k.startswith('greco-roman-') else k for k in keys]
    (page / 'fronts.webp').write_bytes(Path(__file__).with_name('filament-fronts.webp').read_bytes())
    template = Path(__file__).with_name('filaments.html').read_text()
    apertures = json.loads(template.split('const apertures=', 1)[1].split(';', 1)[0])
    assert set(apertures) == {r['key'] for r in rows if r['family'] in ('space-age', 'greco-roman')}
    template = planner_layout(site, template)
    (page / 'index.html').write_text(template.replace('/*DATA*/null', json.dumps(payload, ensure_ascii=False).replace('</','<\\/')))
    edits = {
        'guide': {
            'shared black, cobalt and warm yellow palette': 'shared Charcoal, Cobalt and Terracotta spools',
            'Matte white, marble or pale stone PLA highlights': 'Warm ivory PLA highlights',
            'Matte gray suggests concrete': 'Stone gray suggests concrete',
            'Print the decorative mat separately.': 'Print the mat and carving together. Use White for the mat and Antique gold for the carving.',
            'Use one PLA color or two.': 'Use Warm ivory for the base, Honey wood for the lattice and Charcoal for the back.',
        },
        'kumiko': {
            'warm ivory with a natural wood tone': 'Warm ivory with Honey wood',
            'warm ivory PLA beneath a natural wood tone': 'Warm ivory PLA beneath Honey wood and use Charcoal for the separate back',
            'PLA, one color or two': 'PLA · two front colors and a Charcoal back',
        },
        'rococo': {
            'Use a single PLA color or contrast the mat and carving.': 'Pair an Antique gold carving with a White mat and White back. A single PLA color also works.',
            'PLA, one color or two': 'PLA · carving, mat and back',
        },
        'greco-roman': {'Try a matte pale stone or marble white': 'Try matte Warm ivory'},
    }
    for family in [*catalog['collections'], 'downloads', 'guide', 'casting']:
        path = site / family / 'index.html'
        html = path.read_text().replace('one-v1', rev).replace('two-v1', rev)
        for before, after in edits.get(family, {}).items():
            html = html.replace(before, after)
        if family == FAMILY:
            old = json.loads(re.search(r'<script[^>]+application/json[^>]*>(.*?)</script>',html,re.S)[1])
            recipes = {r["id"]: r["recipe"] for r in rows if r["family"] == FAMILY}
            for name in ("Pale yellow", "Brick red", "White"):
                old["colors"][name] = COLORS[name][0]
            for model in old["models"]:
                for part in model["parts"]:
                    part[2] = recipes[model["id"]][part[0]]
            html = re.sub(r'(<script[^>]+application/json[^>]*>).*?(</script>)',
                          lambda m: m[1] + json.dumps(old, ensure_ascii=False, separators=(',', ':')) + m[2],
                          html, count=1, flags=re.S)
            for name, color in old['colors'].items():
                html = html.replace(color, COLORS[BALCONY.get(name, name)][0])
            def finish_card(m):
                finish = TILE_FINISH.get(m[1])
                if not finish:
                    return m[0]
                return m[0].replace("warm yellow", finish).replace(COLORS["Harvest gold"][0], COLORS[finish][0])
            html = re.sub(r'<article [^>]*data-id="(C0[1-8])".*?</article>', finish_card, html, flags=re.S)
            html = mapped(html).replace("Harvest gold", "Pale yellow").replace(COLORS["Harvest gold"][0], COLORS["Pale yellow"][0])
            html = html.replace('and warm-yellow facades','stripes')
        if family == 'casting':
            html=html.replace('href="guide.html">Open visual guide','href="../studio/?collection=brutalist&amp;frame=brutalist-B01&amp;lesson=tools">Cast in 3D</a><a class="button" href="guide.html">Supplies and illustrations')
        if family == 'guide':
            examples={'space-age':'R08','rococo':'acanthus-gallery','brutalist':'B01',
                      'greco-roman':'G04','kumiko':'K1',FAMILY:'C03'}
            def demo(family, lesson):
                return f'<a class="text-link" href="../studio/?collection={family}&amp;frame={family}-{examples[family]}&amp;lesson={lesson}">See in 3D →</a>'
            for name in examples:
                slug={'greco-roman':'greco','space-age':'space',FAMILY:'catalan'}.get(name,name)
                html=re.sub(r'(<article data-collection="'+slug+r'">.*?)(</article>)',
                            lambda m:m[1]+demo(name,'print')+m[2],html,flags=re.S)
            for title,lesson in [('Prepare the matching pair','print'),('Glue in the three magnets','magnets'),
                                 ('Check the empty fit','back'),('Bond the front and back','bond'),
                                 ('Slide in the photo','photo'),('Keep the back attached','care')]:
                html=html.replace(title+'</h3>',title+'</h3>'+demo('space-age',lesson),1)
            html=html.replace('</h1>', '</h1><p><a href="../studio/journeys.html">Choose a step in the 3D workshops →</a></p>',1)
            html = html.replace('<section class="guide-section" id="printing">', '<p><a href="../filaments/">Plan your PLA colors</a> · Six spools cover 34 designs. Add Tangerine to reach 38. Each kit lists its part colors in FILAMENTS.txt.</p><section class="guide-section" id="printing">')
        link = '<a href="../filaments/">Filaments</a>'
        if family in catalog['collections']:
            link = f'<a href="../filaments/?collection={family}">Filaments</a>'
            html = html.replace('</h1>', f'</h1><p><a class="text-link" href="../studio/?collection={family}">Preview in 3D</a></p>', 1)
        assert '</nav>' in html, family
        path.write_text(html.replace('</nav>', link+'</nav>', 1))
    for path in [*site.rglob('*.html'), *site.rglob('gallery.js'), dl / 'downloads.js']:
        if path.parent == page:
            continue
        src = path.read_text()
        clean = back_copy(src)
        if path == site / 'index.html':
            clean = clean.replace('</nav>', '<a href="studio/">3D Studio</a><a href="filaments/">Filaments</a></nav>', 1)
            clean = clean.replace('</h1>', '</h1><p><a class="text-link" href="studio/">Explore all six collections in 3D →</a></p>', 1)
        if clean != src:
            path.write_text(clean)
    install_companion(site)
    total = sum(path.stat().st_size for path in site.rglob('*') if path.is_file())
    assert total < 1_000_000_000, "Final Pages size"
    print("Final staged bytes", total)
    print("PLA palette verified", presets, flush=True)
