# Space Age source recovery

These are development inputs. The public catalog still has no Space Age download links. No original 3MF, material or installed pose changed. The recovery archive contained exactly 21 distinct models matching the pre-existing SHA-256 records in [the selection catalog](../../../catalog/space-age.json). The registry checks each role independently.

| Front | Back | Source location |
|---|---|---|
| R01, R02, R04, R05, R10, R12, R18 | standard | [Shared master](../standard/Back.3mf) |
| R06, R08, R09, R11, R13, R15, R16, R17 | standard | Same master |
| R07, R14 | C1 | [C1.3mf](C1.3mf) |
| R03 | R03-fitted | [R03-fitted.3mf](R03-fitted.3mf) |

Use the corresponding Rxx-Front.3mf. For assembly, apply the two print-to-world matrices and the physical photo registration from [the render catalog](../../../catalog/space-age-renders.json). The display image can sit off center on the sheet. R07 and R14 use different doors on C1. Never align parts by bounding box.

## Digital checks

Run `python tools/back_registry.py` for identities and `python tools/space_age_fit.py` to reproduce [the measurements](fit.json). The latter uses NumPy 2.3.5, manifold3d 4.0.0, libigl 2.6.3 and embreex 4.4.0.post1. The usual CI tests bind each report to the pair and full render record. The optional geometry replay compares measurements directly.

- **Seated volume** records front/back intersection in mm³ using source coordinates and a second pass rounding source coordinates to float32 before installation. Both measured zero on all 18 pairs. The second pass approximates native precision. It does not run a slicer.
- **Loading volume** records front against the complete room sweep, deflected back against the sweep, then front against the deflected back at full seating and 0.10 mm separation. All four measured zero on every pair. The sweep covers insertion and withdrawal of the untrimmed 86 × 54 sheet inside a continuous 86.3 × 54.3 × 1.2 mm envelope. It includes three seated 6 × 3 mm magnet clearance checks. Four contacts at rest and residual interference at 0.15 mm displacement are required negative controls. Moving the connected bulb patches 0.30 mm outward clears the room. C1's adjacent stationary lip must remain fixed. No new spring self-contact appeared at the sampled travel values. The standard back retains 32 existing facet contacts on its rear plane.
- **Border misses** records the worst exposed sample count at normal incidence and 60° over eight azimuths on a 0.2 mm grid. Every count was zero. Rows use effective film depths of 0, 0.30, 0.35 and 0.40 mm relative to the front. The last combines the prior 0.30 mm film recess with 0.10 mm uniform separation and tests all four ±0.15 mm sheet offsets from the room slack. This probes beyond the earlier 0.35 mm failure control on other fronts. It does not establish a glue specification, all-angle coverage, tilt tolerance or a continuous depth guarantee.

## Original surface controls

[The separate P1 study](Precision.md) resolves the flagged contacts on revised copies and records the slicing controls. The following counts describe the untouched sources.

The reported volumes are numerical screens. Front self-contact can affect solid classification. CGAL detection runs on unmodified indexed triangles at source precision and again after float32 rounding. Counts are flagged triangle pairs, not counts of printed fragments or proven holes.

| Front | Source | Float32 | Indexed shells |
|---|---:|---:|---:|
| R01 | 0 | 21 | 1 |
| R02 | 21 | 61 | 1 |
| R03 | 4 | 0 | 1 |
| R04 | 13 | 46 | 1 |
| R05 | 0 | 0 | 1 |
| R06 | 0 | 58 | 1 |
| R07 | 2 | 144 | 1 |
| R08 | 43 | 71 | 3 |
| R09 | 60 | 630 | 1 |
| R10 | 0 | 165 | 1 |
| R11 | 15 | 77 | 1 |
| R12 | 0 | 378 | 1 |
| R13 | 755 | 2506 | 1 |
| R14 | 6 | 15 | 1 |
| R15 | 0 | 19 | 1 |
| R16 | 9 | 127 | 1 |
| R17 | 294 | 294 | 1 |
| R18 | 4 | 3 | 1 |

R08 has a main surface and two four-face tetrahedra. The latter span less than 0.08 mm apiece, have thickness at numerical precision (smallest centered singular value below 4 × 10⁻¹⁵ mm), and zero measured distance to the main boundary. They have been retained exactly. Resolve against the original surface before changing topology. Inspect R13 first for rounding-sensitive contacts. R05 has no detected contacts in either representation.

See [native paired toolpaths](../Native.md) for the revised models. Test snap seating, magnet retention, spring force, adhesive squeeze-out and removal with the frame permanently bonded. A swept clearance result with imposed spring travel does not establish passive deflection or retention.
