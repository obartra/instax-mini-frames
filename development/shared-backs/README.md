# Shared backs: A1 and B2

Two frozen, single-piece back types let many fronts share an identical back.
All ten current Brutalist downloads use B2. A1 remains the larger fallback
reference; other collections keep their separately matched backs until their
individual integrations are adopted.

A1 has the same 87.5 x 64.8 x 8 mm envelope as the retired Standard back in earlier
Brutalist downloads, with the locating guide and engraved mark added. They are
different files, so a front made for one is not assumed to fit the other.

| A1: Standard | B2: Rounded |
| :---: | :---: |
| ![A1 actual mesh, mating side](A1/Inside.jpg) | ![B2 actual mesh, mating side](B2/Inside.jpg) |
| [Rear view with identification](A1/Rear.jpg) | [Rear view with identification](B2/Rear.jpg) |

These are renders of the supplied meshes, with no added magnets or other props.
The view records preserve the cameras and source checksums. Display coordinates
are rounded to float32 by the renderer; the model exports remain binary64.

| Back | Identification | Overall print bounds | Peg centers in installed XY |
| --- | --- | --- | --- |
| **A1: Standard** | Circle guide and engraved **● A1** | 87.5 × 64.8 × 8 mm | (±30, ±30.2) mm |
| **B2: Rounded** | Triangle guide and engraved **▲ B2** | 87.4 × 60.8 × 8 mm | (±30, ±29) mm |

The symbol is a separate locating guide. Both types retain the same full 8 mm
split snap profile; the pegs themselves have not been replaced by circles or
triangles. Match **both the symbol and the revision code** on a front and back.
Backs with a diamond and an individual code are custom: a diamond alone never
means two custom parts are interchangeable.

## Reference files

| Type | Indexed model | Interchange mesh |
| --- | --- | --- |
| A1 | [Back.3mf](A1/Back.3mf) | [Back.stl](A1/Back.stl) |
| B2 | [Back.3mf](B2/Back.3mf) | [Back.stl](B2/Back.stl) |

The 3MF files contain geometry in millimeters, with identity component and build
transforms. They contain no printer preset or toolpaths. Print-space Z is 0 to 8 mm.
For assembly studies, translate the complete model by **(0, 0, −6.4) mm** to its
installed coordinates. Preserve this relationship when positioning sockets.

The ASCII STL files preserve the original binary64 triangle coordinates. Binary
STL commonly rounds coordinates to binary32; it must not replace these files
without checking for lost small faces. STL stores triangles rather than an
indexed vertex table, so the verifier compares every ordered triangle corner to
the indexed 3MF. It performs no welding or repair.

## Interface contract

[interfaces.json](interfaces.json) records dimensions, poses, peg sites, guide
plans, engraved marks, file checksums and ordered geometry digests.

- The working photo room is **86.3 × 54.3 × 1.2 mm** for an untrimmed 86 × 54 mm
  Instax Mini sheet. A front must mask the whole white border in its own pose.
- The full pegs span installed Z −6.4 to +1.6 mm. Socket-profile origin Z −2.8 mm
  and socket ceiling +1.9 mm are separate interface values, not the peg root.
- Each back includes three rear magnet pockets, nominally **6.3 mm diameter ×
  3.1 mm depth**, for 6 × 3 mm magnets. Their XY centers and rear-opening plane
  (installed Z −6.4 mm) are recorded; that plane is not the pocket's volume center.
- The guide pocket must match the type's actual plan, clearance and height.
  A1 uses a nominal 1.2 mm radius polygonal circle; B2 uses the recorded rounded
  triangle. Do not substitute a scaled snap or a generic triangle.
- A frame must preserve photo insertion and removal **after the front and back
  are permanently bonded**. An empty assembled fit alone does not establish this.

These are back references only. The four peg sites and guide dimensions are not
enough to rebuild the socket profile, so a front needs the exact canonical socket
profile and its own check of socket roofs, spring motion, glue surfaces, photo
passage and masking. Do not resize a back to make it fit; change the front's
hidden interface, or keep an individually matched back.

The [canonical snap operands](canonical-snap/README.md) supply the original
full socket cutter and split-peg reference as small, lossless indexed 3MF files.
They are engineering inputs rather than printable models. Their file and ordered
geometry checks run alongside the back-reference checks below.

The [Brutalist B2 integrations](brutalist-B2/README.md) supply ten matching
collection fronts and a lossless paired STL/3MF exporter. The public Brutalist
downloads contain these exact reviewed fronts and the unchanged B2 back.

The separate [Kumiko B2 integrations](kumiko-B2/README.md) extend that same back
to Asanoha Faceted Wings and Goma Oblique Bands, with reproducible two-material
fronts and a matched-pair exporter. These are development integrations; public Kumiko downloads still retain
their original matched backs.

## Validation

Run with Python 3.12 and no third-party packages:

```sh
python tools/verify_shared_backs.py
python -m unittest discover -s tests -p 'test_*.py'
```

The check verifies:

1. File checksums and ordered binary64 vertex / int64 face digests.
2. Millimeter units, one mesh instance, identity poses and exact print bounds.
3. One connected closed surface, opposite edge winding, circular vertex links,
   no duplicate faces and no exactly zero-area triangles.
4. Positive signed volume and literal STL/3MF triangle equality.

Finite faces are retained regardless of their area. Negative controls cover
missing and reversed faces, disconnected or point-touching solids, degenerate
triangles, inward winding, incorrect units and transforms, extra instances,
coordinate rounding, corrupted files and STL drift. The same checks run in CI.

These are surface topology and export checks. They do not cover self-intersections,
clearance to a front, or slicing. The reference 3MFs contain no printer settings. Current B2 process settings
are included with the Brutalist collection downloads.

## Revision and release rules

Keep each back immutable across the fronts that use it. A geometry or connector
change needs a new revision code; updating a checksum does not make an old front
fit. `public_assignments` in interfaces.json lists the frames whose downloads
ship one of these backs. It currently lists all ten Brutalist fronts as B2.

These original parametric engineering models were developed with AI assistance.
Model geometry, interface data and this documentation are CC0; verification code
and tests are MIT, following the repository's [license scope](../../LICENSING.md).
