# The standard back

[Native slice checks](Native.md) · [Back variants and counts](Variants.md) · [Design matrix](Matrix.md) · [Fit studies](Consolidation.md) · [Mold study](Molding.md)

Start every new design with the **standard** one-piece back. Record a specific fit failure before choosing a specialist back. Keep the approved back geometry frozen and qualify each front separately.

Use the triangular locator to identify the current pair. Earlier circular-locator fronts need their matching backs. For all ten Brutalist designs, use the updated front in the current download with the standard back.

The seven Space Age fronts that migrated from the prior shared interface are R01, R02, R03, R04, R08, R10 and R15. All seven recovered fronts were screened with the same standard model. [Space Age evidence](space-age/README.md) covers all 15 pairs. The [production build](Production.md) checks the revised meshes before packaging. A previously printed circular-locator front cannot be converted by swapping the back alone.

![Mating side](standard/Inside.jpg)

[Rear view](standard/Rear.jpg) · [Back.3mf](standard/Back.3mf) · [Back.stl](standard/Back.stl)

The back measures 87.4 × 60.8 × 8 mm. Peg centers are at (±30, ±29) mm in installed coordinates.

The 3MF files hold geometry in millimeters with no printer settings. Print height runs from Z 0 to 8 mm. To place a back in an assembly, move the whole model by (0, 0, −6.4) mm.

The STL files are ASCII so they keep the full coordinate precision. Binary STL rounds coordinates and can collapse small faces, so do not swap it in without checking.

## Interface

[interfaces.json](interfaces.json) records the dimensions, poses, peg sites, guide shapes, marks and file checksums.

- The photo room is 86.3 × 54.3 × 1.2 mm for an untrimmed 86 × 54 mm Instax Mini print. The front must cover the whole white border.
- The pegs span installed Z −6.4 to +1.6 mm. The socket origin is at Z −2.8 mm and the socket ceiling at +1.9 mm.
- Each back has three rear magnet pockets, 6.3 mm across and 3.1 mm deep, for 6 × 3 mm magnets.
- The guide pocket in a front must match the back's guide: the recorded rounded triangle.
- The photo must still slide in and out after the front and back are glued together.

The peg sites and guide are not enough to rebuild a socket. Use the socket and peg models in [canonical-snap/](canonical-snap/README.md), and check each front for socket roofs, spring movement, glue surfaces, the photo path and border coverage. Do not resize a back to make it fit. Change the hidden side of the front, or give the front its own back.

## Fronts fitted to standard

- [Brutalist](brutalist-standard/README.md): the ten fronts that ship in the Brutalist downloads.
- [Kumiko](kumiko-standard/README.md): the original K1 and K2 fits and [eight revised standard candidates](Consolidation.md). The Kumiko downloads still ship their original backs.

## Checks

Python 3.12, no third-party packages:

```sh
python tools/verify_shared_backs.py
python -m unittest discover -s tests -p 'test_*.py'
```

The check covers file checksums, units, poses, print bounds, a single closed and consistently wound surface, positive volume, and that each STL matches its 3MF triangle for triangle. It does not cover self-intersections, clearance to a front or slicing.

## Changing a back

A back stays the same for every front that uses it. A change to its geometry or connector needs a new code. `public_assignments` in interfaces.json lists the frames whose downloads ship one of these backs.

Models and interface data are CC0. Code and tests are MIT. See the [license scope](../../LICENSING.md).
