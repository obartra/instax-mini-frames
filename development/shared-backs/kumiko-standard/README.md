# Kumiko fronts for the standard back

A development study that fits **K1, Asanoha Faceted Wings** and **K2, Goma Oblique Bands** to the shared [▲ standard back](../standard/Back.3mf). Each front has matching sockets, a triangle guide and a matching mark.

This K1/K2 study predates the [eight production kits](../Production.md). An original Kumiko front does not fit standard, so keep those pairs together.

| K1, Asanoha Faceted Wings | K2, Goma Oblique Bands |
| :---: | :---: |
| ![K1 assembled with standard](views/K1-Oblique.webp) | ![K2 assembled with standard](views/K2-Oblique.webp) |
| [Front](views/K1-Front.webp), [Rear](views/K1-Rear.webp), [Front model](K1-Front.3mf) | [Front](views/K2-Front.webp), [Rear](views/K2-Rear.webp), [Front model](K2-Front.3mf) |

The photograph and magnets in the renders are props, and the colors are suggestions. [K1 views](K1-views.json) and [K2 views](K2-views.json) record the cameras and image checksums.

## What changed

Both fronts keep their cedar lattice and outer outline. The cream base grows from 1.2 to 2.3 mm and the cedar lattice moves up by 1.1 mm to make room for the full pegs. The cream opening is slightly smaller so the film border stays hidden.

| Design | Front size | Opening area lost | Back and photo offset in X |
| --- | --- | --- | --- |
| K1 | 104 × 68 mm | 2.93% | 0 mm |
| K2 | 102 × 68 mm | 6.40% | +0.375 mm |

K1's opening goes from 60 × 44 mm to 59.25 × 43.25 mm. K2 keeps its two cut corners, with the opening inset 0.75 mm on each side. Its back and photo sit 0.375 mm to the right, and the sockets and guide are placed to match. This hides a narrow strip of film border on the left without enlarging the frame.

Both fronts are 6.7 mm deep, and 13.1 mm assembled. With the back fully seated, the whole 86 × 54 mm print slides through an 86.3 × 54.3 × 1.2 mm room after gluing.

## Export a matched pair

```sh
python tools/export_kumiko_shared_fronts.py --export /absolute/path/to/new-folder
```

Each design folder gets a two-material `Front.3mf`, two aligned front STLs (one per color), `Back.3mf`, `Back.stl` and `Assembly.json`. The files hold geometry in millimeters with no printer settings. Load both front colors as parts of one object, print the back separately, and do not scale anything.

In an assembly the back sits 6.4 mm below the front, plus the 0.375 mm X offset for K2. `Assembly.json` records the positions of the back, photo and photo room.

## Checks

```sh
python tools/export_kumiko_shared_fronts.py
python -m unittest discover -s tests -p 'test_*.py'
```

[fronts.json](fronts.json) lists each model, its source archive, its patch and its pose. [K1's patch](K1-source-patch.json) and [K2's patch](K2-source-patch.json) rebuild both material meshes from the public download without CAD software.

The check covers closed and consistently wound surfaces, material assignment, units, the rebuilt geometry, the preview images and the poses. It does not rerun CAD or slicing.

## What was checked, and its limits

- The fit assumes the back is fully seated with no glue gap.
- The front covers the film border with the photo up to 0.15 mm off center, and with the film surface between 0 and 0.3 mm below the front. Thinner film or a glue gap can show a small patch of border at a low viewing angle.
- The photo passes with the springs bent 0.35 mm outward. Insertion force was not measured.
- The slice used a P2S, 0.4 mm nozzle, PLA, 0.20 mm first layer then 0.16 mm layers, three walls and 100% zig-zag infill, with one filament for both front parts. Two-color printing and other printers were not sliced.

Models and interface data are CC0. Code is MIT. See the [license scope](../../../LICENSING.md).
