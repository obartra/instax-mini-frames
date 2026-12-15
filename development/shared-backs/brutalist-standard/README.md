# Brutalist fronts for the standard back

The ten Brutalist fronts, each with sockets, a triangle guide pocket and a hidden matching mark for the shared [standard back](../standard/Back.3mf). These are the fronts in the Brutalist downloads. The visible faces are the same as the original designs.

Three fronts needed more than sockets:

- **B05 and B09** keep exact patches of their original surface where a general mesh operation would have changed it. B09 also has up to 0.04 mm of extra hidden material under its sockets, guide and mark.
- **B06** closes gaps that would have shown the film border, and tidies paired cracks in the original mesh in two bounded regions.

## Previews

Every row uses the same standard back. The exploded views separate the parts for display only. [views.json](views.json) records the cameras and image checksums.

| Front model | Assembled | Parts and rear |
| --- | --- | --- |
| [B01, Receding Steps](B01-Front.3mf) | ![B01 assembled](views/B01-Oblique.webp) | [Exploded parts](views/B01-Exploded.webp), [Rear](views/B01-Rear.webp) |
| [B02, Rough Flutes](B02-Front.3mf) | ![B02 assembled](views/B02-Oblique.webp) | [Exploded parts](views/B02-Exploded.webp), [Rear](views/B02-Rear.webp) |
| [B03, Coffered Lintel](B03-Front.3mf) | ![B03 assembled](views/B03-Oblique.webp) | [Exploded parts](views/B03-Exploded.webp), [Rear](views/B03-Rear.webp) |
| [B04, Fin Screen](B04-Front.3mf) | ![B04 assembled](views/B04-Oblique.webp) | [Exploded parts](views/B04-Exploded.webp), [Rear](views/B04-Rear.webp) |
| [B05, Triangular Relief](B05-Front.3mf) | ![B05 assembled](views/B05-Oblique.webp) | [Exploded parts](views/B05-Exploded.webp), [Rear](views/B05-Rear.webp) |
| [B06, Perforated Panel](B06-Front.3mf) | ![B06 assembled](views/B06-Oblique.webp) | [Exploded parts](views/B06-Exploded.webp), [Rear](views/B06-Rear.webp) |
| [B07, Architectural Ledge](B07-Front.3mf) | ![B07 assembled](views/B07-Oblique.webp) | [Exploded parts](views/B07-Exploded.webp), [Rear](views/B07-Rear.webp) |
| [B08, Offset Blocks](B08-Front.3mf) | ![B08 assembled](views/B08-Oblique.webp) | [Exploded parts](views/B08-Exploded.webp), [Rear](views/B08-Rear.webp) |
| [B09, Concrete Vista](B09-Front.3mf) | ![B09 assembled](views/B09-Oblique.webp) | [Exploded parts](views/B09-Exploded.webp), [Rear](views/B09-Rear.webp) |
| [B10, Folded Monolith](B10-Front.3mf) | ![B10 assembled](views/B10-Oblique.webp) | [Exploded parts](views/B10-Exploded.webp), [Rear](views/B10-Rear.webp) |

## Export a matched pair

```sh
python tools/export_shared_fronts.py --export /absolute/path/to/new-folder
```

Each design folder gets `Front.3mf`, `Front.stl`, `Back.3mf`, `Back.stl` and `Assembly.json`. The back sits 6.4 mm below the front with the same orientation. Do not scale either part. The files hold geometry only, with no printer settings.

## Checks

```sh
python tools/export_shared_fronts.py
python tools/verify_shared_front_regeneration.py --source-repo .ci-source-baseline
```

The first command checks file and geometry checksums, closed and consistently wound surfaces, the preview images, and that each download contains this front and the standard back. The second rebuilds every front from its original using the [patch recipes](source-patches/README.md) and compares the geometry. It needs a checkout of the baseline commit, which CI creates:

```sh
git worktree add --detach .ci-source-baseline 2dfca722c68a66523d988fba199ef60931fac830
```

Neither check reruns CAD clearance, border coverage or slicing.

## Print settings used

P2S, 0.4 mm nozzle, PLA, 0.20 mm first layer then 0.16 mm layers, three walls, 100% zig-zag infill, no elephant-foot compensation, and no supports, tower, raft or brim. Sparse infill and 0.15 mm elephant-foot compensation both caused problems at the sockets and retaining lips, so keep these values.

[fronts.json](fronts.json) lists the models, their checksums and poses. Geometry and interface data are CC0. Code and tests are MIT. See the [license scope](../../../LICENSING.md).
