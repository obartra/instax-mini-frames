"""Normalize recommended filament recipes and synchronize the print tables."""
from collections import Counter
from pathlib import Path
import json
import re

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "development/mediterranean-balconies"

FILAMENTS = {
    "sand": ("soft ochre", "#D9B978"),
    "white": ("warm white", "#F1EDE2"),
    "stone": ("stone gray", "#A4A29A"),
    "black": ("black", "#24282B"),
    "cobalt": ("cobalt blue", "#1743A5"),
    "yellow": ("warm yellow", "#E0B346"),
    "pine": ("honey wood", "#BE8846"),
    "terracotta": ("terracotta", "#B85F3C"),
    "walnut": ("dark brown", "#544036"),
}
SWATCHES = {name: color for name, color in FILAMENTS.values()}
FINISH_SWATCHES = {
    **SWATCHES,
    "porcelain white": "#F6F5EE", "delft blue": "#20488C",
    "deep blue": "#132F62", "cornflower blue": "#729BC3",
    "saffron yellow": "#EAB735", "bottle green": "#11513F",
}
FINISHES = ("Catalan", "Delft", "Spanish")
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
    "ivory": "warm white", "pale grey": "stone gray", "pale gray": "stone gray",
    "stone grey": "stone gray", "concrete": "stone gray",
    "yellow": "warm yellow", "honey pine": "honey wood", "ochre": "honey wood",
    "grey-green": "honey wood", "gray-green": "honey wood",
    "brick red": "terracotta", "brown": "terracotta",
})
LABEL_TOKENS = {name: token for token, name in LABELS.items()}
AWNING_LAYERS = (59, 119, 178, 238, 298, 357, 417, 477)
LAYERS = {"1.04": 8, "1.40": 11, "2.12": 17, "3.08": 25, "3.44": 28, "6.68": 55, "9.80": 81}
LAYERS.update({f"{0.20 + (n - 1) * 0.12:.2f}": n for n in AWNING_LAYERS})
HEIGHTS = {n: h for h, n in LAYERS.items()}
ASSEMBLY_SEGMENT = re.compile(r"^(\w+) to ([\d.]+) mm$")
TABLE_SEGMENT = re.compile(r"^(.+?) after layer (\d+)$")
TABLE_ROW = re.compile(r"^(\| \[([^\]]+)\]\([^)]+\) \| )(\d+) \| ([^|]+) \| ([^|]+) \| ([^|]+) \| ([^|]+) \|$", re.M)


def recipe_bands(value):
    """Return (canonical color token, upper print-Z bound or None)."""
    segments = value.split(", then ")
    result = []
    previous = 0
    for segment in segments[:-1]:
        match = ASSEMBLY_SEGMENT.fullmatch(segment)
        assert match, value
        token, raw_height = match.groups()
        height = f"{float(raw_height):.2f}"
        assert height in LAYERS and LAYERS[height] > previous, value
        previous = LAYERS[height]
        result.append((TOKEN_ALIASES[token], height))
    result.append((TOKEN_ALIASES[segments[-1]], None))
    return result


def serialize_bands(bands):
    merged = []
    for token, height in bands:
        if merged and merged[-1][0] == token:
            merged[-1] = (token, height)
        else:
            merged.append((token, height))
    assert merged and merged[-1][1] is None
    return ", then ".join(f"{token} to {height} mm" if height else token
                          for token, height in merged)


def canonical_recipe(value):
    return serialize_bands(recipe_bands(value))


def display_recipe(value):
    bands = recipe_bands(canonical_recipe(value))
    result = [LABELS[bands[0][0]]]
    for i in range(1, len(bands)):
        result.append(f"{LABELS[bands[i][0]]} after layer {LAYERS[bands[i-1][1]]}")
    return ", then ".join(result)


def table_recipe(value):
    segments = value.split(", then ")
    tokens = [LABEL_TOKENS[LABEL_ALIASES[segments[0]]]]
    heights = []
    for segment in segments[1:]:
        match = TABLE_SEGMENT.fullmatch(segment)
        assert match, value
        label, layer = match.groups()
        heights.append(HEIGHTS[int(layer)])
        tokens.append(LABEL_TOKENS[LABEL_ALIASES[label]])
    return display_recipe(serialize_bands(zip(tokens, [*heights, None])))


def finish_recipes(number, assembly):
    """Use the approved theme table for both the site and offline print kits."""
    expected = {p["part"]: display_recipe(p["color"]) for p in assembly["parts"]}
    back, = [p for p in assembly["stock"] if p["part"] == "standard"]
    expected["Back"] = display_recipe(back["color"])
    recipes = {name: {} for name in FINISHES}
    prefix = f"| C{number:02} | "
    for line in (SOURCE / "THEMES.md").read_text().splitlines():
        if not line.startswith(prefix):
            continue
        part, *values = line[len(prefix):-2].split(" | ")
        for name, recipe in zip(FINISHES, values, strict=True):
            assert part not in recipes[name], (number, part)
            pieces = recipe.split(", then ")
            assert pieces[0] in FINISH_SWATCHES, recipe
            previous = 0
            for change in pieces[1:]:
                match = TABLE_SEGMENT.fullmatch(change)
                assert match and match[1] in FINISH_SWATCHES, recipe
                layer = int(match[2])
                assert layer in HEIGHTS and layer > previous, recipe
                previous = layer
            recipes[name][part] = recipe
    assert recipes["Catalan"] == expected, (number, "THEMES.md differs from assembly")
    return recipes


def design_recipe(number, part, value):
    """Preserve the visible facade and give the tile body its clay color."""
    if part == "Back":
        return "terracotta"
    bands = recipe_bands(value)
    if part == "Wall" and bands[0] == ("terracotta", "2.12"):
        bands.pop(0)
    aliases = {}
    if number in (2, 6, 8) and part == "Wall":
        bands[0] = ("sand", bands[0][1])
    elif number == 4 and part == "Wall":
        aliases = {"yellow": "white"}
    elif number == 7 and part in {"Wall", "Slab"}:
        aliases = {"white": "stone"}
    if part == "Wall":
        bands.insert(0, ("terracotta", "2.12"))
    return serialize_bands((aliases.get(t, t), h) for t, h in bands)


def awning_changes(value):
    bands = recipe_bands(value)
    assert [t for t, _ in bands] == ["yellow", "white"] * 4 + ["yellow"]
    assert tuple(LAYERS[h] for _, h in bands[:-1]) == AWNING_LAYERS
    return [{"after_layer": LAYERS[h], "height_mm": float(h),
             "next_color": LABELS[bands[i+1][0]]}
            for i, (_, h) in enumerate(bands[:-1])]


def apply(root=SOURCE):
    folders = sorted(root.glob("0[1-8]-*"))
    assert len(folders) == 8
    wall_groups = Counter()
    for folder in folders:
        number = int(folder.name[:2])
        assembly = folder / "assembly.json"
        readme = folder / "README.md"
        record = json.loads(assembly.read_text())
        back, = [p for p in record["stock"] if p["part"] == "standard"]
        for row in record["parts"]:
            row["color"] = design_recipe(number, row["part"], row["color"])
        back["color"] = design_recipe(number, "Back", back["color"])
        wall, = [p for p in record["parts"] if p["part"] == "Wall"]
        wall_groups[recipe_bands(wall["color"])[1][0]] += 1
        record["filament_palette"] = LABELS
        expected = Counter((p["part"], display_recipe(p["color"])) for p in record["parts"])
        expected["Back", display_recipe(back["color"])] += 1
        text = readme.read_text().replace("Change colour", "Change color")
        if number == 3 and any(p["part"] == "Awning" for p in record["parts"]):
            canopy, = [p for p in record["parts"] if p["part"] == "Awning"]
            changes = awning_changes(canopy["color"])
            record["awning_layer_changes"] = changes
            old = re.findall(r"^\| \[Awning-stripe\].*\n", text, re.M)
            if old:
                assert len(old) == 2
                row = f'| [Awning](Awning.3mf) | 1 | {display_recipe(canopy["color"])} | 0.12 mm | See slicer | See slicer |\n'
                text = text.replace(old[0], row).replace(old[1], "")
            text = re.sub(r"^2\. Slide one arm.*$", 
                          "2. Dry-fit the short arm pegs into opposite ends of the awning sleeve. With the feet pointing down, lower the assembly onto the face-up wall. Seat the rear tongue above the integral strip and both feet in their pockets. Glue the pegs, tongue and feet after checking the fit.", text, flags=re.M)
            if "## Striped awning" not in text:
                layers = ", ".join(str(c["after_layer"]) for c in changes)
                text = text.replace("## Assembly\n", "## Striped awning\n\n"
                    "Print Awning.3mf upright on its supplied end face. Use a 0.20 mm first layer, "
                    "0.12 mm subsequent layers, no supports, and a 5 mm outer brim. "
                    "Start with warm yellow and alternate with warm white. Change filament after layers "
                    + layers + ". Both end stripes are yellow. Remove the brim and clear the keyed sleeve before assembly.\n\n## Assembly\n", 1)
        # Retain previously measured estimates only for unchanged meshes. New
        # Awning and revised Wall receive actual estimates from the slice step.
        def update_row(m):
            prefix, part, qty, recipe, layer, duration, grams = m.groups()
            qty = int(qty)
            normalized = table_recipe(recipe.strip())
            options = [(c, n) for (p, c), n in expected.items() if p == part]
            assert options, (folder.name, part)
            if len(options) == 1:
                color, count = options[0]
                assert count == qty, (folder.name, part, count, qty)
            else:
                color = normalized
                assert expected[part, color] == qty, (folder.name, part, color, qty)
            if number == 5 and part == "Wall" and record.get("geometry_revision") == "concentric-arch-v1" and not record.get("slice_estimates"):
                duration = grams = "See slicer"
            return f"{prefix}{qty} | {color} | {layer.strip()} | {duration.strip()} | {grams.strip()} |"
        text = TABLE_ROW.sub(update_row, text)
        table = Counter()
        for _, name, qty, color, *_ in TABLE_ROW.findall(text):
            table[name, color.strip()] += int(qty)
        assert table == expected, (folder.name, table - expected, expected - table)
        if number == 7:
            assert {p["color"] for p in record["parts"] if p["part"] in {"Blind", "Blind-scroll"}} == {"pine"}
        assembly.write_text(json.dumps(record, indent=2, ensure_ascii=False) + "\n")
        readme.write_text(text)
    assert wall_groups == Counter({"white": 3, "stone": 2, "sand": 3}), wall_groups
    readme = root / "README.md"
    text = readme.read_text()
    section = ("## Shared colors\n\n"
               "The collection uses nine shared PLA colors: soft ochre, warm white, stone gray, black, "
               "cobalt blue, warm yellow, honey wood, terracotta, and dark brown. "
               "Warm-white facades: Persianes marrons, Balustres i rajola, and Blau i fusta. "
               "Llibret negre, Modernista and Arc i sanefa use soft ochre. Only the striped awning uses yellow. "
               "Stone-gray facades: Tendal groc and Persiana de corda. "
               "The shared deeper cobalt is used for the painted arch and ceramic relief. "
               "Honey wood is shared by the shutters and the rolled blind on Persiana de corda.\n\n")
    text, n = re.subn(r"## Shared colou?rs\n\n.*?(?=Arc i sanefa uses)", lambda _: section, text, flags=re.S)
    assert n == 1
    text = text.replace("no support, brim or raft.", "no supports or raft. Use a 5 mm outer brim for the upright Tendal groc awning; other parts need no brim.")
    text = text.replace("colour changes", "color changes").replace("colour notes", "color notes")
    readme.write_text(text)
    print("PASS: nine shared colors; 3 white, 2 gray, 3 soft ochre facades; assembly records match print tables")

if __name__ == "__main__":
    apply()
