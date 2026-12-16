"""Record and verify an exact, previously reviewed balcony CAD/media snapshot.

A matching manifest allows review CI to validate the committed site without
regenerating already reviewed meshes or images. Any missing, changed, or added
input invalidates the snapshot. Website, package and browser checks still run.
"""
import argparse
import hashlib
import json
from pathlib import Path
import subprocess

ROOT = Path(__file__).resolve().parents[1]
FAMILY = "mediterranean-balconies"
MANIFEST = ROOT / "development" / FAMILY / "reviewed-inputs.json"
PREFIXES = (f"development/{FAMILY}/", "development/shared-backs/",
            "development/bambu/", f"website/{FAMILY}/media/",
            f"website/downloads/files/{FAMILY}-")
EXACT = {"assets/brand/simulated-coastal-photo.png",
         "website/media/cover-mediterranean-balcony.webp",
         "tools/balcony_palette.py", "tools/balcony_render_cache.py",
         "tools/update_balcony_slice_estimates.py", "tools/balcony_reviewed_inputs.py",
         "tools/package_brutalist_bambu.py", "tools/pack_notes.py"}


def snapshot():
    paths = subprocess.check_output(["git", "ls-files", "-z"], cwd=ROOT).decode().split("\0")
    result = {}
    for path in sorted(set(paths)):
        if path not in EXACT and not path.startswith(PREFIXES):
            continue
        file = ROOT / path
        if file == MANIFEST:
            continue
        with file.open("rb") as stream:
            result[path] = hashlib.file_digest(stream, "sha256").hexdigest()
    if not result or not EXACT <= set(result):
        raise ValueError("Incomplete reviewed input inventory")
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--record", action="store_true")
    args = parser.parse_args()
    current = snapshot()
    if args.record:
        MANIFEST.write_text(json.dumps({"schema": 1, "review_run": 49742711785,
                                        "files": current}, indent=2) + "\n")
    else:
        expected = json.loads(MANIFEST.read_text())
        if expected["schema"] != 1 or expected["files"] != current:
            raise SystemExit("Reviewed snapshot differs; regenerate and validate.")
    print(f"PASS: {len(current)} exact reviewed input/output hashes")


if __name__ == "__main__":
    main()
