"""Record measured slicer estimates only when the exact revised mesh was sliced."""
import argparse
import hashlib
import json
from pathlib import Path

from balcony_palette import AWNING_LAYERS, SOURCE, TABLE_ROW

def apply(evidence):
    for slug, part in (("03-tendal-groc", "Awning"), ("05-blau-i-fusta", "Wall")):
        folder = SOURCE / slug
        estimate = json.loads((evidence / slug / part / "estimate.json").read_text())
        assert estimate["sha256"] == hashlib.sha256((folder / (part + ".3mf")).read_bytes()).hexdigest()
        assert estimate["grams"] > 0 and estimate["mm"] > 0
        if part == "Awning":
            assert tuple(estimate["layer_changes_verified"]) == AWNING_LAYERS
            assert estimate["brim_width_mm"] == 5
        path = folder / "assembly.json"
        record = json.loads(path.read_text())
        record.setdefault("slice_estimates", {})[part] = estimate
        path.write_text(json.dumps(record, indent=2, ensure_ascii=False) + "\n")
        readme = folder / "README.md"
        count = 0
        def update(m):
            nonlocal count
            prefix, name, qty, color, layer, duration, grams = m.groups()
            if name != part:
                return m[0]
            count += 1
            return f"{prefix}{qty} | {color.strip()} | {layer.strip()} | {estimate['total'].strip()} | {estimate['grams']:.2f} g |"
        text = TABLE_ROW.sub(update, readme.read_text())
        assert count == 1, (slug, part, count)
        readme.write_text(text)
    print("PASS: actual estimates and matching hashes recorded for revised awning and wall")

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("evidence", type=Path)
    apply(parser.parse_args().evidence)
