"""Read extrusion centers and estimate visible topmost filament on a 0.10 mm grid."""

import numpy as np, sys, json, re, math, os
from PIL import Image, ImageDraw


def analyze(p):
    k = p[:3]
    opt = p.endswith("-opt")
    cfg = (
        json.load(open(k + "-plan.json"))
        if opt
        else json.load(open("../colors.json"))[k]
    )
    cuts = [s["completed_layer_top_mm"] for s in cfg["changes"]]
    colors = [cfg["initial_color"]] + [c["color"] for c in cfg["changes"]]
    img = Image.new("L", (1600, 1600))
    draw = ImageDraw.Draw(img)
    x = y = e = 0
    z = -1
    width = 0.42
    role = ""
    model = set()
    support = set()
    mm = {}
    plines = {}
    for line in open(p + ".gcode"):
        if line.startswith(";Z:"):
            z = float(line[3:])
            continue
        if line.startswith(";TYPE:"):
            role = line[6:].strip()
            continue
        if line.startswith(";WIDTH:"):
            width = float(line[7:])
            continue
        if line.startswith("G92 E"):
            e = float(line.split()[1][1:])
            continue
        if not line.startswith("G1 "):
            continue
        d = {
            s[0]: float(s[1:]) for s in line.split(";")[0].split()[1:] if s[0] in "XYE"
        }
        X, Y, E = d.get("X", x), d.get("Y", y), d.get("E", e)
        if E > e and (X != x or Y != y):
            assert 0 <= X <= 256 and 0 <= Y <= 256
            mm[role] = mm.get(role, 0) + E - e
            if role.startswith("Support"):
                support.add(z)
            elif role != "Skirt/Brim":
                model.add(z)
                col = 1 + sum(z > h + 0.00001 for h in cuts)
                draw.line(
                    ((x - 48) * 10, (208 - y) * 10, (X - 48) * 10, (208 - Y) * 10),
                    fill=col,
                    width=round(width * 10),
                )
        x, y, e = X, Y, E
    arr = np.array(img)
    np.save(p + "-paths.npy", arr)
    palette = np.array(
        [[231, 235, 231]] + [list(bytes.fromhex(c[1:])) for c in colors], dtype="uint8"
    )
    Image.fromarray(palette[arr]).save(p + "-paths.png")
    footer = open(p + ".gcode", "rb")
    footer.seek(-30000, 2)
    s = footer.read().decode(errors="ignore")
    grams = float(re.search(r"filament used \[g\] = (\d+\.\d+)", s)[1])
    time = re.search("estimated printing time .normal mode. = (.*)", s)[1]
    sec = sum(
        int(n) * {"h": 3600, "m": 60, "s": 1}[u]
        for n, u in re.findall(r"(\d+)([hms])", time)
    )
    result = dict(
        name=p,
        time=time,
        sec=sec,
        g=grams,
        model=len(model),
        supports=len(support),
        maxZ=max(model),
        swaps=cuts,
        mass_by_role={
            r: round(t * math.pi * 0.875**2 * 1.24 / 1000, 4) for r, t in mm.items()
        },
        projected_area=(np.bincount(arr.ravel())[1:] / 100).tolist(),
    )
    assert all(abs(h - (0.18 + 0.08 * i)) < 0.0001 for i, h in enumerate(sorted(model)))
    assert set(cuts) <= model
    print(result, flush=True)
    json.dump(result, open(p + "-stats.json", "w"), indent=2)


for p in sys.argv[1:]:
    analyze(p)
