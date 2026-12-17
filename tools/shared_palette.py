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
    "Tomato red": ("#D63825", "Basic Red", "Slightly deeper"),
}
BALCONY = dict(zip(("warm white", "black", "stone gray", "honey wood", "warm yellow",
                    "cobalt blue", "terracotta", "dark brown"),
                   ("Warm ivory", "Charcoal", "Stone gray", "Honey wood", "Harvest gold",
                    "Cobalt", "Terracotta", "Dark brown"), strict=True))
FAMILY = "mediterranean-balconies"


def mapped(text):
    return re.sub(r'\b(' + '|'.join(BALCONY) + r')\b', lambda m: BALCONY[m[0]], text)


def assignments(row, archive, plans):
    family = row["family"]
    if family == FAMILY:
        return {p["part"]: mapped(p["color"]) for p in json.loads(archive.read("BOM.json"))["printed"]}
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
        return dict(Front="Antique gold", Mat="Warm ivory", Back="Charcoal")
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


def update_kit(path, recipes, family, write):
    with ZipFile(path) as z:
        files = {n: z.read(n) for n in z.namelist()}
    used = set()
    for n, raw in files.items():
        if n.endswith(".3mf"):
            part = Path(n).stem
            files[n] = paint(raw, recipes[part])
            used.add(part)
        elif family == FAMILY and n in ("README.txt", "BOM.json"):
            files[n] = mapped(raw.decode()).encode()
        elif n == "assembly.json" and family == FAMILY:
            assembly = json.loads(raw)
            assembly["filament_palette"] = {k: BALCONY[v] for k, v in assembly["filament_palette"].items()}
            files[n] = json.dumps(assembly, indent=2).encode()
    assert used == set(recipes), (path, used, recipes)
    if "MODEL-SHA256.txt" in files:
        files["MODEL-SHA256.txt"] = "".join(sha256(b).hexdigest()+"  "+n+"\n"
                                            for n,b in files.items() if n.endswith(".3mf")).encode()
    names = list(dict.fromkeys(c for r in recipes.values() for c in spools(r)))
    text = ["Recommended PLA", ""] + [f"{p}  /  {v}" for p,v in recipes.items()]
    if family in (FAMILY, 'space-age'):
        text += ["", "For layer changes the 3MF shows the starting color.",
                 "Set swaps after the completed layers above. No automatic pauses are added."]
    if family == 'kumiko':
        text += ["", "Assign Warm ivory to the base and Honey wood to the raised lattice."]
    text += ["", "Bambu PLA alternatives are approximate. Check a printed swatch.", ""]
    text += [f"{n}  {COLORS[n][0]}  /  {COLORS[n][1]}  /  {COLORS[n][2]}" for n in names]
    files["FILAMENTS.txt"] = ("\n".join(text)+"\n").encode()
    files["README.txt"] += b"\nSee FILAMENTS.txt for the shared spool guide and part colors.\n"
    write(path, files.items())
    return names


def best(rows, count):
    needs = [set(row["spools"]) for row in rows]
    def score(combo):
        return sum(s.issubset(combo) for s in needs)
    result = max(combinations(COLORS, count), key=score)
    return result, score(result)


def publish_palette(site, write):
    dl = site / 'downloads'
    catalog = json.loads((dl / 'catalog.json').read_text())
    plans = {f['id']: f['colorPlan'] for f in json.loads((site / 'space-age/frames.json').read_text())}
    rows = catalog['designs']
    rev = "pla-v1"
    for row in rows:
        with ZipFile(dl / row['portable']) as archive:
            recipes = assignments(row, archive, plans)
        for kind in ('portable', 'bambu'):
            if row.get(kind):
                names = update_kit(dl / row[kind], recipes, row['family'], write)
        row.update(spools=names, recipe=recipes, revision=rev)
        row['contents'] = (row.get('contents') or ('Multi-part kit + standard back' if row['family'] == FAMILY
                            else 'Front + matching back')) + ' · ' + ' / '.join(names)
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
    assert [p[1] for p in presets] == [38, 41]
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
    (page / 'index.html').write_text(template.replace('/*DATA*/null', json.dumps(payload, ensure_ascii=False).replace('</','<\\/')))
    edits = {
        'guide': {
            'shared black, cobalt and warm yellow palette': 'shared Charcoal, Cobalt and Harvest gold spools',
            'Matte white, marble or pale stone PLA highlights': 'Warm ivory PLA highlights',
            'Matte gray suggests concrete': 'Stone gray suggests concrete',
            'Print the decorative mat separately.': 'Use Antique gold for the carving, Warm ivory for the mat and Charcoal for the back. Print the mat separately.',
            'Use one PLA color or two.': 'Use Warm ivory for the base, Honey wood for the lattice and Charcoal for the back.',
        },
        'kumiko': {
            'warm ivory with a natural wood tone': 'Warm ivory with Honey wood',
            'warm ivory PLA beneath a natural wood tone': 'Warm ivory PLA beneath Honey wood and use Charcoal for the separate back',
            'PLA, one color or two': 'PLA · two front colors and a Charcoal back',
        },
        'rococo': {
            'Use a single PLA color or contrast the mat and carving.': 'Pair an Antique gold carving with a Warm ivory mat and a Charcoal back. A single PLA color also works.',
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
            for name, color in old['colors'].items():
                html = html.replace(color, COLORS[BALCONY[name]][0])
            html = mapped(html)
            html = html.replace('warm-yellow facades','golden facades')
        if family == 'guide':
            html = html.replace('<section class="guide-section" id="printing">', '<p><a href="../filaments/">Plan your PLA colors</a> · Six spools cover 38 designs. Add Harvest gold to reach 41. Each kit lists its part colors in FILAMENTS.txt.</p><section class="guide-section" id="printing">')
        link = '<a href="../filaments/">Filaments</a>'
        assert '</nav>' in html, family
        path.write_text(html.replace('</nav>', link+'</nav>', 1))
    total = sum(path.stat().st_size for path in site.rglob('*') if path.is_file())
    assert total < 1_000_000_000, "Final Pages size"
    print("Final staged bytes", total)
    print("PLA palette verified", presets, flush=True)
