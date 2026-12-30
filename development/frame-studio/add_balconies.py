"""Build the photo-based extension from the registered meshes during publication."""
from hashlib import sha256
import json
import os
from pathlib import Path
import re
import sys

import numpy as np

from assemble import build, root

sys.path.insert(0, str(root / "tools"))
from mesh_io import arrays

family = "mediterranean-balconies"
site = Path(os.environ["DEST"]).parent
planner = (site / "filaments/index.html").read_text()
production = json.JSONDecoder().raw_decode(planner.split("const data=", 1)[1])[0]
data = json.loads(Path("data.json").read_text())
data["designs"] = [d for d in data["designs"] if d["family"] != family]
new = [d for d in production["designs"] if d["family"] == family]
assert len(new) == 13
assets = {}
for d in new:
    key = d["key"]
    pair = json.loads((root / "catalog/back-registry.json").read_text())["pairs"][key]
    source = (root / pair["registration"]).parent
    records = []
    for role, recipe in d["recipe"].items():
        folder = root / "development/shared-backs/standard" if role == "Back" else source
        v, f = arrays(folder / (role + ".3mf"))
        file = Path("cache") / (key + "-" + role + ".npz")
        np.savez(file, v=v, f=f.astype("int32"))
        changes = re.findall(r"after layer (\d+)", recipe)
        levels = [0.20 + (int(layer) - 1) * 0.12 for layer in changes]
        colors = [v.split(" after layer ")[0] for v in recipe.split(", then ")]
        assert len(colors) == len(levels) + 1
        records.append(dict(file3d=str(file), role=role, colors=colors, levels=levels))
    Path("cache", key + ".qa").write_text(json.dumps(records))
    build(d)
    scene = json.loads(Path("cache", key + ".scene").read_text())
    asset = {name: scene[name] for name in ("key", "title", "groups", "sheet", "photo")}
    archive = pair["downloads"][0]
    revision = sha256((site / "downloads" / archive).read_bytes()).hexdigest()[:12]
    asset["download"] = f"../downloads/{archive}?v={revision}"
    asset["axes"] = [np.array(part["pose"])[:3, 2].tolist() for part in scene["parts"]]
    assets[key] = asset

data["designs"].extend(new)
# The mesh packer resolves every material before rooms/build.py runs.
for frame in new:
    for color in frame["spools"]:
        data["colors"][color] = production["colors"][color]
Path("data.json").write_text(json.dumps(data))
Path("extension.json").write_text(json.dumps(dict(designs=new, assets=assets)))
Path("keys.txt").write_text("\n".join(assets) + "\n")
