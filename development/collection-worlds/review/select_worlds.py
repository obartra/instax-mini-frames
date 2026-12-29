"""Select gallery checks from a complete tree diff, including both sides of moves."""
import json
import os
import re
import subprocess
import sys

ROOT = "development/collection-worlds/"
WORKFLOW = ".github/workflows/world-review.yml"
# Long captures first. Keep the two established groups for a full comparison.
WORLDS = ("brutalist", "greco-roman", "study", "island", "rococo")

# Only positively identified private inputs belong here. Folder names alone
# are misleading: study hosts navigation, cast serves two rooms, and garden
# supplies printer parts to the casting rooms.
OWNERS = {
    **{f"public/{world}.html": world for world in WORLDS},
    "public/index.html": "study",
    "public/island.js": "island",
    "public/kumiko.js": "island",
    "public/kumiko-packed.bin": "island",
    "public/kohaku.bin": "island",
    "public/garden/cast-printer.bin": "brutalist",
    "public/garden/tide-printer.bin": "greco-roman",
    "public/greco/bath.mjs": "greco-roman",
    "public/greco/sky.mjs": "greco-roman",
    "public/study/projection.css": "study",
    "public/study/inertia.js": "study",
    "public/study/atelier.js": "rococo",
    "public/study/louvre-arrival.js": "rococo",
    "public/study/frame-worker.js": "rococo",
    "public/study/inscription.js": "rococo",
    "louvre/arrival.js": "rococo",
    "louvre/gilding.js": "rococo",
    "louvre/press.js": "rococo",
    "louvre/world.js": "rococo",
    "island/bake-flight.py": "island",
    "island/pack-landscape.py": "island",
    "brutalist/bake-room.mjs": "brutalist",
    "brutalist/pack.py": "brutalist",
    "greco/pack.py": "greco-roman",
}


def owner(path):
    if re.fullmatch(r"public/study/(counter|view)(-[0-9a-f]{16})?\.js", path):
        return "study"
    if re.fullmatch(r"public/garden/((tree|buds|isle|lantern|peak|printer|rock|roof)\.bin|(linen|meadow|ranges)\.webp)", path):
        return "island"
    if re.fullmatch(r"public/greco/([0-7]\.webp|catalogue\.json|frames\.bin|(stone|doors|portico|mosaic|sea-day|sea-night)\.webp)", path):
        return "greco-roman"
    if re.fullmatch(r"public/cast/((detail-)?[0-9]\.webp|catalogue\.json|frames\.bin|formwork\.webp)", path):
        return "brutalist"
    if re.fullmatch(r"public/study/(salon/[0-9a-f]{16}|courtyard-(day|night))\.webp", path):
        return "rococo"
    return OWNERS.get(path)


def select(paths):
    selected = set()
    for path in paths:
        if path == WORKFLOW:
            return set(WORLDS)
        if not path.startswith(ROOT):
            continue
        local = path[len(ROOT):]
        if local.endswith(".md") and not local.startswith("public/"):
            continue
        world = owner(local)
        if world is None:
            return set(WORLDS)
        selected.add(world)
    return selected


def groups(selected):
    ordered = [w for w in WORLDS if w in selected]
    if not ordered:
        return []
    if len(ordered) <= 2:
        return [" ".join(ordered)]
    if len(ordered) == 5:
        return ["brutalist island", "greco-roman study rococo"]
    return [" ".join(ordered[::2]), " ".join(ordered[1::2])]


def previous_passed(runs, before, title):
    # The run title binds the result to both this PR and the exact base tree.
    return any(run["path"] == WORKFLOW and run["event"] == "pull_request"
               and run["head_sha"] == before and run["display_title"] == title
               and run["conclusion"] == "success" for run in runs)


def comparison():
    before = os.environ.get("BEFORE", "")
    if os.environ.get("ACTION") == "synchronize" and re.fullmatch("[0-9a-f]{40}", before):
        try:
            data = subprocess.check_output([
                "gh", "api", f"repos/{os.environ['GITHUB_REPOSITORY']}/actions/runs?head_sha={before}&event=pull_request"
            ], timeout=15)
            if previous_passed(json.loads(data)["workflow_runs"], before, os.environ["RUN_TITLE"]):
                subprocess.run(["git", "fetch", "--no-tags", "--depth=1", "--filter=blob:none",
                                "origin", before], check=True, timeout=30)
                return before, "HEAD^2"
        except (OSError, subprocess.SubprocessError, ValueError, KeyError, TypeError) as error:
            print(f"Previous run unavailable ({error}). Checking full PR.")
    return "HEAD^1", "HEAD"


def main():
    base, head = comparison()
    try:
        changes = subprocess.check_output(
            ["git", "diff", "--name-only", "-z", "--no-renames", base, head, "--", ROOT, WORKFLOW])
        selected = select(os.fsdecode(changes).split("\0"))
    except subprocess.CalledProcessError:
        print("Cannot establish changed files. Rendering every gallery.", file=sys.stderr)
        selected = set(WORLDS)
    matrix = json.dumps(groups(selected))
    print(f"{base} to {head}: {matrix}")
    with open(os.environ["GITHUB_OUTPUT"], "a") as out:
        print(f"groups={matrix}", file=out)


if __name__ == "__main__":
    main()
