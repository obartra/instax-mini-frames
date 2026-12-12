# Canonical snap operands

These two small meshes preserve the full original split peg and its matching
socket cutter. They let a front adapter use the exact socket instead of trying to
infer an inverse from a finished back. They are engineering inputs, not parts to
print or consumer downloads.

| Operand | Role | Local Z bounds |
| --- | --- | --- |
| [Socket.3mf](Socket.3mf) | Negative cavity to subtract from a front | −0.02 to 4.7 mm |
| [Peg.3mf](Peg.3mf) | Positive full split-peg reference | 0 to 8 mm |

Each file has one indexed mesh in millimeters, with identity component and build
transforms. Its ordered binary64 vertices and integer faces match the frozen
original profile cache. [profiles.json](profiles.json) records the source helper
hashes, file checksums and ordered geometry digests. Neither profile is scaled,
smoothed, welded or repaired.

For A1/B2 front studies, place the socket origin at installed Z **−2.8 mm** and
use the exact XY sites and rotations in [interfaces.json](../interfaces.json).
The nominal ceiling is +1.9 mm. The literal binary64 translation of 4.7 − 2.8 is
1.9000000000000004 mm; retain that value in exact operand checks rather than
silently changing the source coordinates. The full peg is translated by
(0, 0, −6.4) mm when installed. Socket origin and peg origin are different.

These operands do not establish that a front fits. Check complete local host
stock, retaining lips, blind roofs, the type-specific guide and mark, full photo
loading after bonding, and current native toolpaths for every front. Preserve
approved visible surfaces. The immutable B2 back itself remains the reuse target;
a matching peg alone does not define a new compatible back revision.

Geometry and interface data are CC0 under the repository's
[license scope](../../../LICENSING.md).
