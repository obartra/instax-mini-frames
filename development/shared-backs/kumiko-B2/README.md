# Kumiko K1 with the shared B2 back

This development pair fits **K1 · Asanoha Faceted Wings** to the same unchanged
[▲ B2 back](../B2/Back.3mf) used by all ten Brutalist frames. It adds no new back
type. The matching sockets, triangle locator and B2 mark are part of the front.

The public Kumiko collection downloads still contain their original matched
backs. Keep those pairs together; an original K1 front is not a B2 front.
This directory is a separate, reproducible integration.

| Actual assembled mesh | Rear and matching back |
| :---: | :---: |
| ![K1 assembled with B2](views/K1-Oblique.webp) | ![K1 rear showing B2](views/K1-Rear.webp) |

[Front view](views/K1-Front.webp) · [K1 front model](K1-Front.3mf) ·
[Shared B2 model](../B2/Back.3mf)

The renders use the actual supplied triangles. The photograph and three magnets
are display props; colors illustrate the washi-and-cedar palette rather than
restricting filament choices. [views.json](views.json) records the cameras and
image checksums.

## What changed

- The cedar lattice and outer outline retain their existing form. The cream
  foundation increases from 1.2 to 2.3 mm, and the complete cedar structure moves
  up by 1.1 mm to leave room for the original full split-snap profile.
- The inner cream opening is 59.25 × 43.25 mm instead of 60 × 44 mm. Its even
  1.375 mm overlap hides the film border when the photograph moves within the
  channel, including the reviewed low-angle views. The opening loses 2.93% of
  its former area; no cedar pattern or outside edge is cropped.
- The whole 86 × 54 mm sheet still slides through the 86.3 × 54.3 × 1.2 mm room
  after the front and back are bonded. B2 retains its full pegs, open fork slots,
  springs and three magnet pockets.

The front remains 104 × 68 mm overall, with 6.7 mm source depth. The assembled
source depth is 13.1 mm including the installed back.

## Export a matched pair

From the repository root, choose a **new output directory**:

```sh
python tools/export_kumiko_shared_fronts.py --export /absolute/path/to/new-folder
```

The K1 folder contains one two-material `Front.3mf`, two aligned front-color STL
files, the exact shared `Back.3mf` and `Back.stl`, and an assembly record. These
are geometry files in millimeters, with no machine settings or G-code. Keep both
front colors in their common coordinates. The front uses its model coordinates;
the back translates down 6.4 mm for the assembled pose. Do not scale the parts.

The ASCII STLs preserve every ordered binary64 triangle corner. They are
intended for slicers outside Bambu Studio as well. The two material meshes meet
at their bond plane and print as one front.

## Checks and reproducibility

```sh
python tools/export_kumiko_shared_fronts.py
python -m unittest discover -s tests -p 'test_*.py'
```

[fronts.json](fronts.json) binds the model, immutable back, original public K1
archive and exact geometry digests. [K1-source-patch.json](K1-source-patch.json)
replays both complete ordered material meshes from that source without a private
CAD runtime. It keeps original vertices where they match exactly and records
the new interface coordinates explicitly. Plate placement is kept separate
from mesh coordinates, avoiding a second translation of the original model.

The verifier checks closed oriented manifold surfaces, material assignment,
millimeter units, exact source replay and assembly poses. It performs no welding,
rounding or mesh repair. CI does not rerun CAD clearance or slicer analysis.
[review.json](review.json) records those separate source, appearance and actual
native-path reviews, including the earlier masking failures and their correction.

The native geometry scope is P2S, 0.4 mm nozzle, PLA, 0.20 mm first layer and
0.16 mm later layers, three walls, 100% zig-zag infill and zero elephant-foot
compensation. Supports, tower, raft and brim are off. Both normal material parts
use one filament in this geometry qualification; it does not qualify a two-color
tool-change process or every printer. Source coordinates remain binary64;
native saved-model serialization and the final layer's 0.06 mm height rounding
are recorded separately. Digital checks do not establish physical snap forces.

Models and interface data are CC0. Verification code is MIT, following the
repository's [license scope](../../../LICENSING.md).
