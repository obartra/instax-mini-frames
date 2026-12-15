"""Consolidate release colours without changing any CAD or mesh bytes."""
from collections import Counter
from pathlib import Path
import json
import re

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "development/catalan-balconies"

# Tokens are kept short for the Blender scene format. Labels are the
# actual filament recommendations used by the website and download BOM.
FILAMENTS = {
    "white": ("warm white", "#F1EDE2"),
    "stone": ("stone grey", "#A4A29A"),
    "black": ("black", "#24282B"),
    "cobalt": ("cobalt blue", "#24539B"),
    "yellow": ("warm yellow", "#E0B346"),
    "pine": ("honey wood", "#BE8846"),
    "terracotta": ("terracotta", "#B85F3C"),
    "walnut": ("dark brown", "#544036"),
}
SWATCHES = {name: color for name, color in FILAMENTS.values()}
LABELS = {key: name for key, (name, _) in FILAMENTS.items()}
TOKEN_ALIASES = {key: key for key in FILAMENTS}
TOKEN_ALIASES.update({
    "cream": "white", "limestone": "white", "ivory": "white",
    "render": "stone", "concrete": "stone", "grey": "stone", "gray": "stone",
    "ochre": "pine", "sage": "pine",
    "brick": "terracotta", "umber": "terracotta", "brown": "terracotta",
})
LABEL_ALIASES = {name: name for name in SWATCHES}
LABEL_ALIASES.update({
    "white": "warm white", "cream": "warm white", "cream limestone": "warm white",
    "ivory": "warm white", "pale grey": "stone grey", "concrete": "stone grey",
    "yellow": "warm yellow", "honey pine": "honey wood", "ochre": "honey wood",
    "grey-green": "honey wood", "brick red": "terracotta", "brown": "terracotta",
})
LAYERS = {"1.40": 11, "2.12": 17, "3.08": 25, "3.44": 28}
ASSEMBLY_RECIPE = re.compile(r"^(\w+) to ([\d.]+) mm, then (\w+)$")
TABLE_RECIPE = re.compile(r"^(.+?), then (.+?) after layer (\d+)$")

def canonical_recipe(value):
    match = ASSEMBLY_RECIPE.fullmatch(value)
    if match:
        first, height, second = match.groups()
        a, b = TOKEN_ALIASES[first], TOKEN_ALIASES[second]
        assert height in LAYERS, value
        return a if a == b else f"{a} to {height} mm, then {b}"
    return TOKEN_ALIASES[value]

def display_recipe(value):
    value = canonical_recipe(value)
    match = ASSEMBLY_RECIPE.fullmatch(value)
    if match:
        first, height, second = match.groups()
        return f"{LABELS[first]}, then {LABELS[second]} after layer {LAYERS[height]}"
    return LABELS[value]

def table_recipe(value):
    match = TABLE_RECIPE.fullmatch(value)
    if match:
        first, second, layer = match.groups()
        a, b = LABEL_ALIASES[first], LABEL_ALIASES[second]
        return a if a == b else f"{a}, then {b} after layer {layer}"
    return LABEL_ALIASES[value]

def apply(root=SOURCE):
    folders = sorted(root.glob("0[1-8]-*"))
    assert len(folders) == 8
    for folder in folders:
        assembly = folder / "assembly.json"
        readme = folder / "README.md"
        record = json.loads(assembly.read_text())
        back, = [p for p in record["stock"] if p["part"] == "standard"]
        for row in [*record["parts"], back]:
            row["color"] = canonical_recipe(row["color"])
        record["filament_palette"] = LABELS
        text = readme.read_text()
        text = re.sub(r"^(\| \[[^\]]+\]\([^)]+\) \| \d+ \| )([^|]+)( \| [^|]+ \| [^|]+ \| [^|]+ \|)$",
                      lambda m: m[1] + table_recipe(m[2]) + m[3], text, flags=re.M)
        # Validate the entire published table, including different copies of
        # identical meshes (for example the alternating awning stripes).
        table = Counter()
        for name, qty, color in re.findall(r"^\| \[([^\]]+)\]\([^)]+\) \| (\d+) \| ([^|]+) \|", text, re.M):
            table[name, color.strip()] += int(qty)
        expected = Counter((p["part"], display_recipe(p["color"])) for p in record["parts"])
        expected["Back", display_recipe(back["color"])] += 1
        assert table == expected, (folder.name, table - expected, expected - table)
        if folder.name.startswith("07-"):
            assert {p["color"] for p in record["parts"] if p["part"] in {"Blind", "Blind-scroll"}} == {"pine"}
        assembly.write_text(json.dumps(record, indent=2, ensure_ascii=False) + "\n")
        readme.write_text(text)
    readme = root / "README.md"
    text = readme.read_text()
    section = ("The collection uses eight shared PLA colours: warm white, stone grey, black, "
               "cobalt blue, warm yellow, honey wood, terracotta and dark brown. "
               "Warm white replaces cream, limestone and ivory; stone grey replaces the separate grey and concrete shades. "
               "Honey wood is shared by the pine and ochre shutters and the rolled blind on Persiana de corda. "
               "Terracotta also replaces brick red and the brown slab accent. Keep the yellow painted surfaces distinct from wood and ceramic.\n\n")
    text, n = re.subn(r"(?<=## Shared colours\n\n).*?(?=Arc i sanefa uses)", lambda _: section, text, flags=re.S)
    assert n == 1
    readme.write_text(text)
    print("PASS: eight shared colours; all eight assembly records and print tables agree; meshes untouched")

if __name__ == "__main__":
    apply()
