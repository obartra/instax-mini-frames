# Kumiko fronts with the shared B2 back

These development pairs fit **K1 · Asanoha Faceted Wings** and **K2 · Goma Oblique
Bands** to the same unchanged [▲ B2 back](../B2/Back.3mf) used by all ten Brutalist
frames. They add no back type. Each front has matching sockets, a triangle
locator and a B2 mark.

The public Kumiko collection downloads still contain their original matched
backs. Keep those pairs together; an original Kumiko front is not a B2 front.
The integrations here have their own models, assembly registrations and reviews.

| K1 · Asanoha Faceted Wings | K2 · Goma Oblique Bands |
| :---: | :---: |
| ![K1 assembled with B2](views/K1-Oblique.webp) | ![K2 assembled with B2](views/K2-Oblique.webp) |
| [Front](views/K1-Front.webp) · [Rear](views/K1-Rear.webp) · [Front model](K1-Front.3mf) | [Front](views/K2-Front.webp) · [Rear](views/K2-Rear.webp) · [Front model](K2-Front.3mf) |

The renders use actual supplied triangles. The photograph and three magnets are
display props; colors illustrate the washi-and-cedar palette rather than limiting
filament choices. [K1 views](views.json) and [K2 views](K2-views.json) record the
cameras and image checksums. Geometry is shown in its common film-registration
coordinates; Goma's portrait display is a rotation of the complete assembly.

## What changed

Both fronts preserve the existing cedar lattice and outer outline. The cream
foundation increases from 1.2 to 2.3 mm, and the complete cedar structure moves up
by 1.1 mm to accommodate the full original split snaps. Small cream aperture
changes hide the film border during the reviewed photo movement and low-angle
views.

| Design | Overall front, in model coordinates | Opening-area reduction | Back and film X registration |
| --- | --- | --- | --- |
| K1 | 104 × 68 mm | 2.93% | 0 mm |
| K2 | 102 × 68 mm | 6.40% | +0.375 mm |

K1's rectangular opening changes from 60 × 44 mm to 59.25 × 43.25 mm. K2 keeps
its two truncated corners, with an even 0.75 mm cardinal inset from its original
opening. Its unchanged B2 back and whole photograph shift 0.375 mm right relative
to the fixed front, and the hidden sockets and guide match that position. This
covers the narrow outer-left film shadow without enlarging the visible frame.
The extra cream inset keeps the reveal balanced around the original cedar rim.

Both fronts have 6.7 mm source depth and 13.1 mm assembled source depth. In the
nominal fully seated assembly, the whole 86 × 54 mm sheet slides through an
86.3 × 54.3 × 1.2 mm room after bonding.
B2 retains its complete pegs, open fork slots, springs and three magnet pockets.

## Export matching pairs

From the repository root, choose a **new output directory**:

```sh
python tools/export_kumiko_shared_fronts.py --export /absolute/path/to/new-folder
```

Each design folder contains one two-material `Front.3mf`, two aligned front-color
STLs, the same exact `Back.3mf` and `Back.stl`, and an `Assembly.json` record.
These are geometry files in millimeters, with no machine settings or G-code.
Load both front colors as parts of one object in their common coordinates. Print
the back separately. Do not scale the parts.

For assembly visualization the front uses its model coordinates. The complete
back translates down 6.4 mm, with the additional +0.375 mm X translation for K2.
The exported assembly records include the correct per-design back, film, image
and room registration; the physical sockets locate each back in that position.

The ASCII STLs preserve every ordered binary64 triangle corner and work with
slicers outside Bambu Studio. Each pair's two material meshes meet at their bond
plane and form one front.

## Checks and reproducibility

```sh
python tools/export_kumiko_shared_fronts.py
python -m unittest discover -s tests -p 'test_*.py'
```

[fronts.json](fronts.json) binds each exact model, immutable back, current public
source archive, source patch, compact review and assembly registration.
[K1's source patch](K1-source-patch.json) and [K2's source patch](K2-source-patch.json)
replay complete ordered material meshes without a private CAD runtime. K2's raw
source quarter-turn is declared separately from its original print-plate pose.
The verifier also checks public names and source archives against the catalogs;
stale working-file names cannot substitute a different design.

Verification covers closed oriented manifold surfaces, material assignment,
millimeter units, exact source replay, previews, reviewed subjects and assembly
poses. Preview records are checksum-bound, with finite cameras and valid image
bounds; the exporter rechecks model bytes before copying and after writing.
It performs no welding, rounding or mesh repair. CI does not rerun CAD or
slicer analysis. [K1's review](review.json) and [K2's review](K2-review.json) record
the separate source, appearance and actual native-path evidence, with prior
failed masking controls retained outside this repository.

Fit checks assume the back is fully seated, with no adhesive stand-off. Film
masking covers continuous ±0.15 mm in-plane sheet movement and a film top surface
from Z=−0.3 to 0 mm relative to the front's underside, in the seven recorded
view directions. The physical sheet thickness has not been measured. Thinner
stock, a different seated height or a bond gap is outside that masking proof;
check the actual sheet and bonded fit before adopting these pairs for release.
An out-of-range stress check at Z=−0.35 mm exposes a small border patch in both
models at a recorded low viewing angle. The loading witness includes 0.35 mm
outward spring-tip deflection; it does not establish insertion force or elastic
return.

The native geometry scope is P2S, 0.4 mm nozzle, PLA, 0.20 mm first layer and
0.16 mm later layers, three walls, 100% zig-zag infill and zero elephant-foot
compensation. Supports, tower, raft and brim are off. Both normal material parts
use one filament in this geometry qualification; this does not qualify a
consumer two-color process or every printer. Source and saved native-model
coordinates are checked separately, including serializer and final-course
height differences. Digital checks do not establish physical snap forces.

Models and interface data are CC0. Verification code is MIT, following the
repository's [license scope](../../../LICENSING.md).
