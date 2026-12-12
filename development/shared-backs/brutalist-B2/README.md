# Brutalist fronts fitted to B2

Nine development integrations adapt the existing Brutalist fronts to the same
unchanged [B2 back](../B2/Back.3mf). The matching sockets, triangle guide pocket
and hidden B2 mark are built into each front. The full split-peg profile,
86.3 × 54.3 × 1.2 mm photo room and existing photograph position are retained.

| Fronts | Shared back | Scope |
| --- | --- | --- |
| B01–B05, B07–B10 | **▲ B2** | Source, assembled appearance and individual native Front reviews completed |
| B06 | No replacement supplied | Local film-mask repair remains unresolved |

The collection downloads still use their original Standard back. These models
are staged integrations, not public assignments. Do not mix a published
Standard front with B2: its peg locations and guide differ.

The visible fronts retain their existing form. B09 also receives local hidden
stock, no more than 0.04 mm high, beneath the sockets, guide and label. B05 and
B09 retain exact source patches that a general mesh operation would otherwise
change. B06 is excluded because fixing its inherited film-mask gaps with that
operation also removes thin source returns; it needs a localized repair.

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

```sh
python tools/export_shared_fronts.py
```

CI checks all nine file and ordered-geometry digests, closed oriented manifold
topology, exact published baseline sources and common installed poses. It
does not rerun CAD clearance, film masking or slicer analysis. The separate
engineering reviews cover the complete photo insertion/removal path, whole
film-border concealment, actual assembled mesh views and current P2S native
toolpaths. Native Front checks include all extrusion starts, bridge anchors,
socket roofs, guide and label, and all eight retaining flanks against the same
fresh single-filament B2 back slice. A separate review of that back's actual
toolpaths covers both mouths of each fork slot, all eight prongs, three magnet
pockets, the rear identification and loaded photo insertion/removal. These
records do not authorize a print or publication.

Front native scope: P2S, 0.4 mm nozzle, PLA, 0.20 mm first layer, 0.16 mm later
layers, three walls, 100% zig-zag infill and zero elephant-foot compensation.
Supports, tower, raft and brim are off. This scope does not qualify every printer
or a substituted process. Sparse infill and 0.15 mm compensation were rejected
in the pilot after native start and retaining-lip checks, respectively.

The [manifest](fronts.json) identifies the frozen sources, geometry and poses.
The [compact review record](review.json) binds each model to its completed
digital checks and preserves the scope and earlier rejected controls.
Historical reviews are scoped to these exact models; changing a checksum is
not a new fit review. Geometry and interface data are CC0; the export tool and
tests are MIT, following the repository's [license scope](../../../LICENSING.md).
