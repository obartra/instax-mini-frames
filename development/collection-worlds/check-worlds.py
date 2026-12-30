"""Run the collection checks against the generated site from any directory."""
from pathlib import Path
from itertools import permutations
import os
import argparse
import json
import re
import subprocess
import sys

ROOT = Path(__file__).resolve().parent


def route_matrix():
    # The Space Age index and study URLs belong to one destination.
    worlds = {}
    for entry in json.loads((ROOT / "dist/worlds.json").read_text()):
        pages = [entry["id"], *entry.get("aliases", [])]
        for page in pages:
            html = (ROOT / "dist" / (page+".html")).read_text()
            if "<title>"+entry["name"] not in html or "Begin shared theme" not in html:
                raise SystemExit("Check "+page)
        worlds[entry["name"]] = [p+".html" for p in pages]
    if len(worlds) < 2:
        raise SystemExit("Expected at least two registered worlds")
    for name, pages in worlds.items():
        print(f"{name} ({', '.join(pages)})")
    pairs = list(permutations(worlds, 2))
    print(f"Expected {len(pairs)} routes, {2*len(pairs)} themed cases. Manual verification pending.")
    for origin, target in pairs:
        print(f"- [ ] {origin} → {target}    [ ] day    [ ] night")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--matrix", action="store_true", help="Print expected trips instead of running tests")
    if parser.parse_args().matrix:
        route_matrix()
        return
    suites = ["check-rooms.mjs", "verify-study.mjs", "verify-rococo-touch.mjs"]
    suites.extend(str(p.relative_to(ROOT)) for p in sorted((ROOT / "review").glob("*-test.mjs")))
    for folder in ("island", "louvre"):
        suites.extend(sorted(str(p.relative_to(ROOT)) for p in (ROOT / folder).glob("check*.mjs")))
    suites.append("island/check-coverage.py")
    suites.extend(["island/check-printer.py","greco/verify.py"])
    if os.environ.get("CHROMIUM"):
        suites.extend(["island/check-brutalist-entry.py","island/check-workshop-ui.py","greco/check-twilight.py"])
    failures = []
    for path in suites:
        print(f"Checking {path}", flush=True)
        executable = sys.executable if path.endswith(".py") else "node"
        result = subprocess.run([executable, path], cwd=ROOT, capture_output=True, text=True)
        if result.returncode:
            failures.append(path)
            print(result.stdout, result.stderr, file=sys.stderr)
    print(f"{len(suites)-len(failures)}/{len(suites)} automated suites passed")
    if failures:
        raise SystemExit("Failed checks: " + ", ".join(failures))


if __name__ == "__main__":
    main()
