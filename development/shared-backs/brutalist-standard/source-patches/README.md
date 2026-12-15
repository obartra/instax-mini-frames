# Rebuilding the Brutalist standard fronts

This folder rebuilds the ten standard fronts from the original Brutalist fronts. Each recipe is a recorded patch for one front. It replays the exact result and is not a general tool for fitting other models.

It needs only Python's standard library.

## Rebuild a front

Point `--repo` at a checkout that holds the original download archives listed in `manifest.json`:

```sh
python3 regenerate.py --repo /path/to/instax-mini-frames --id B01 --out /path/to/new-output --stl
```

The originals are at commit `2dfca722c68a66523d988fba199ef60931fac830`. The current downloads have replaced them, so use a separate checkout of that commit as the source. CI does this and runs `tools/verify_shared_front_regeneration.py --source-repo .ci-source-baseline`.

The output is a single-mesh 3MF in millimeters and, with `--stl`, an ASCII STL. Every vertex and face matches the front in the parent folder, though the ZIP layout of the 3MF differs. If an archive, model, unit, pose or recipe has changed, the script stops.

## What the files are

- `manifest.json` names each source archive and front with its SHA-256.
- `recipes/` holds one compressed recipe per front. Each output vertex either reuses a source vertex or carries a new coordinate stored exactly.
- `engineering/` holds the socket and peg models, the standard guide pocket, the mirrored mark, the interface record, B09's extra material and B06's repair record. They document how the patches were built. The script does not recompute them.

Geometry and interface data are CC0. Code is MIT. See the [license scope](../../../../LICENSING.md).
