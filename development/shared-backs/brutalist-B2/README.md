# Brutalist fronts fitted to B2

Ten collection integrations adapt the existing Brutalist fronts to the same
unchanged [B2 back](../B2/Back.3mf). The matching sockets, triangle guide pocket
and hidden B2 mark are built into each front. The full split-peg profile,
86.3 × 54.3 × 1.2 mm photo room and existing photograph position are retained.

| Fronts | Shared back | Scope |
| --- | --- | --- |
| B01–B10 | **▲ B2** | Source, assembled appearance and complete current native pair reviews completed |

The collection downloads contain these exact reviewed B2 pairs. All ten fronts
share the same back. Match the triangular locator and B2 mark on both pieces.
Earlier Standard fronts belong to their original backs: their peg locations
and guide differ, so do not mix them with B2.

The visible fronts retain their existing form. B09 also receives local hidden
stock, no more than 0.04 mm high, beneath the sockets, guide and label. B05 and
B09 retain exact source patches that a general mesh operation would otherwise
change. B06 also closes inherited film-mask gaps and regularizes paired, near-coincident
source cracks inside two explicitly bounded regions. Its original literal-face
identity failure remains recorded. Complete surface coverage is preserved outside
those regions, and the current visible rim, aperture, corners and recesses pass
whole-object and focused actual-mesh review.


## Actual model previews

All rows use the same unchanged B2 back. Exploded separation is for display;
[views.json](views.json) records the source files, cameras and image checksums.

| Front model | Assembled | Parts and rear |
| --- | --- | --- |
| [B01 · Receding Steps](B01-Front.3mf) | ![B01 actual assembled model](views/B01-Oblique.webp) | [Exploded parts](views/B01-Exploded.webp) · [Rear](views/B01-Rear.webp) |
| [B02 · Rough Flutes](B02-Front.3mf) | ![B02 actual assembled model](views/B02-Oblique.webp) | [Exploded parts](views/B02-Exploded.webp) · [Rear](views/B02-Rear.webp) |
| [B03 · Coffered Lintel](B03-Front.3mf) | ![B03 actual assembled model](views/B03-Oblique.webp) | [Exploded parts](views/B03-Exploded.webp) · [Rear](views/B03-Rear.webp) |
| [B04 · Fin Screen](B04-Front.3mf) | ![B04 actual assembled model](views/B04-Oblique.webp) | [Exploded parts](views/B04-Exploded.webp) · [Rear](views/B04-Rear.webp) |
| [B05 · Triangular Relief](B05-Front.3mf) | ![B05 actual assembled model](views/B05-Oblique.webp) | [Exploded parts](views/B05-Exploded.webp) · [Rear](views/B05-Rear.webp) |
| [B06 · Perforated Panel](B06-Front.3mf) | ![B06 actual assembled model](views/B06-Oblique.webp) | [Exploded parts](views/B06-Exploded.webp) · [Rear](views/B06-Rear.webp) |
| [B07 · Architectural Ledge](B07-Front.3mf) | ![B07 actual assembled model](views/B07-Oblique.webp) | [Exploded parts](views/B07-Exploded.webp) · [Rear](views/B07-Rear.webp) |
| [B08 · Offset Blocks](B08-Front.3mf) | ![B08 actual assembled model](views/B08-Oblique.webp) | [Exploded parts](views/B08-Exploded.webp) · [Rear](views/B08-Rear.webp) |
| [B09 · Concrete Vista](B09-Front.3mf) | ![B09 actual assembled model](views/B09-Oblique.webp) | [Exploded parts](views/B09-Exploded.webp) · [Rear](views/B09-Rear.webp) |
| [B10 · Folded Monolith](B10-Front.3mf) | ![B10 actual assembled model](views/B10-Oblique.webp) | [Exploded parts](views/B10-Exploded.webp) · [Rear](views/B10-Rear.webp) |

## Get a matched pair

The indexed 3MF models use millimeters and preserve binary64 coordinates. The
same B2 back accompanies every integration. Export both STL and universal 3MF
files into a **new folder**:

```sh
python tools/export_shared_fronts.py --export /absolute/path/to/new-output-folder
```

Each design folder contains `Front.3mf`, `Front.stl`, `Back.3mf`, `Back.stl` and
`Assembly.json`. The assembly record retains the collection's exact installed
poses; both parts share the same orientation and XY registration, with the back
translated down 6.4 mm relative to the front. Do not scale either part.

ASCII STL preserves every ordered binary64 triangle corner, including faces
that binary STL rounding can collapse. No welding or mesh repair is applied.
The 3MFs contain geometry only, with no machine settings or G-code.

## Checks and scope

Keep an immutable source checkout for regeneration. Create it once (CI does this
automatically), or use an existing checkout of this exact commit:

```sh
git worktree add --detach .ci-source-baseline 2dfca722c68a66523d988fba199ef60931fac830
```

```sh
python tools/export_shared_fronts.py
python tools/verify_shared_front_regeneration.py --source-repo .ci-source-baseline
```

CI checks all ten file and ordered-geometry digests, closed oriented manifold
topology, exact published baseline sources and common installed poses. It
also regenerates every ordered vertex and face from its public source using
the [source-specific patch recipes](source-patches/README.md). These recipes
replay the reviewed integrations without a private CAD runtime or system font;
they do not optimize a new design. The rebuilt 3MF ZIP metadata differs, while
the complete ordered model geometry is identical to the supplied reference.
CI does not rerun CAD clearance, film masking or slicer analysis. The separate
engineering reviews cover the complete photo insertion/removal path, whole
film-border concealment, actual assembled mesh views and current P2S native
toolpaths. Native Front checks include all extrusion starts, bridge anchors,
socket roofs, guide and label, and all eight retaining flanks against the same
fresh single-filament B2 back slice. A separate review of that back's actual
toolpaths covers both mouths of each fork slot, all eight prongs, three magnet
pockets, the rear identification and loaded photo insertion/removal. These
records establish the recorded digital scope, not physical print acceptance.
The later public adoption changes distribution, without altering these reviewed meshes.

Front native scope: P2S, 0.4 mm nozzle, PLA, 0.20 mm first layer, 0.16 mm later
layers, three walls, 100% zig-zag infill and zero elephant-foot compensation.
Supports, tower, raft and brim are off. This scope does not qualify every printer
or a substituted process. Sparse infill and 0.15 mm compensation were rejected
in the pilot after native start and retaining-lip checks, respectively.

The [manifest](fronts.json) identifies the frozen sources, geometry and poses.
The [compact review record](review.json) binds each model to its completed
digital checks and preserves the scope and earlier rejected controls.
The compact review is the frozen qualification snapshot before public adoption;
its historical distribution flag remains unchanged. Current assignment is recorded
in `fronts.json`, the shared interface manifest and the public catalog.
Historical reviews are scoped to these exact models; changing a checksum is
not a new fit review. Geometry and interface data are CC0; the export tool and
tests are MIT, following the repository's [license scope](../../../LICENSING.md).
