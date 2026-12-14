# Shared backs: A1 and B2

[Current pair matrix](Matrix.md) · [Consolidation evidence and limits](Consolidation.md)

Two one-piece backs that many fronts can share. Every Brutalist frame uses B2, and so do most Space Age frames. A1 is the larger alternative. Other collections keep their own matched backs.

| A1: Standard | B2: Rounded |
| :---: | :---: |
| ![A1, mating side](A1/Inside.jpg) | ![B2, mating side](B2/Inside.jpg) |
| [Rear view](A1/Rear.jpg) | [Rear view](B2/Rear.jpg) |

| Back | Mark | Print size | Peg centers (installed XY) |
| --- | --- | --- | --- |
| **A1: Standard** | Circle guide and engraved **● A1** | 87.5 × 64.8 × 8 mm | (±30, ±30.2) mm |
| **B2: Rounded** | Triangle guide and engraved **▲ B2** | 87.4 × 60.8 × 8 mm | (±30, ±29) mm |

Match both the symbol and the code on a front and its back. A back with a diamond and its own code is custom, and two custom backs are not interchangeable.

## Files

| Type | Model | Mesh |
| --- | --- | --- |
| A1 | [Back.3mf](A1/Back.3mf) | [Back.stl](A1/Back.stl) |
| B2 | [Back.3mf](B2/Back.3mf) | [Back.stl](B2/Back.stl) |

The 3MF files hold geometry in millimeters with no printer settings. Print height runs from Z 0 to 8 mm. To place a back in an assembly, move the whole model by (0, 0, −6.4) mm.

The STL files are ASCII so they keep the full coordinate precision. Binary STL rounds coordinates and can collapse small faces, so do not swap it in without checking.

## Interface

[interfaces.json](interfaces.json) records the dimensions, poses, peg sites, guide shapes, marks and file checksums.

- The photo room is 86.3 × 54.3 × 1.2 mm for an untrimmed 86 × 54 mm Instax Mini print. The front must cover the whole white border.
- The pegs span installed Z −6.4 to +1.6 mm. The socket origin is at Z −2.8 mm and the socket ceiling at +1.9 mm.
- Each back has three rear magnet pockets, 6.3 mm across and 3.1 mm deep, for 6 × 3 mm magnets.
- The guide pocket in a front must match the back's guide: a 1.2 mm radius circle for A1, the recorded rounded triangle for B2.
- The photo must still slide in and out after the front and back are glued together.

The peg sites and guide are not enough to rebuild a socket. Use the socket and peg models in [canonical-snap/](canonical-snap/README.md), and check each front for socket roofs, spring movement, glue surfaces, the photo path and border coverage. Do not resize a back to make it fit. Change the hidden side of the front, or give the front its own back.

## Fronts fitted to B2

- [Brutalist](brutalist-B2/README.md): the ten fronts that ship in the Brutalist downloads.
- [Kumiko](kumiko-B2/README.md): the original K1 and K2 fits and [eight revised B2 candidates](Consolidation.md). The Kumiko downloads still ship their original backs.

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
