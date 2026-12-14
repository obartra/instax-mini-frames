# Casting the existing one-piece backs

This is a tooling feasibility study for flexible molds. All front, back, photo, socket, spring and magnet locations remain as registered. Make a changeover by exchanging a matched lid and cavity in one sleeve. For a replacement frame use the original back code before bonding. A glued frame cannot accept a field swap without breaking its bond.

![B2 sleeve, rear lid, flexible cavity and unchanged reference](Mold-study.png)

## Interface

- The sleeve is 146 × 142 × 26 mm with an opening of 136.6 × 132.6 mm. The inserts are 136 × 132 mm with 0.30 mm nominal side clearance. The sleeve supports the inserts. The tapered keys register them. Three asymmetric keys set orientation and a fourth selects the back identity. Different stations obstruct one another in the nominal closed pose.
- The lid carries the three actual pocket cores and any isolated mark details. The flexible cavity forms the snap hooks, spring arms and outer shape. This keeps the hooks intact. An ordinary rigid two-plate tool can trap them. Do not infer a straight pull or tool life from cavity closure.
- Open the 3MF files together in raw coordinates, with automatic arrangement disabled. The cavity occupies Z 0 to 18 and the lid starts at −8. The CO-R3 split is at +0.1 because its rear face is uneven. Small isolated regions touching that split are joined to the opposing half and included in the reconstruction test. No part is scaled. Undo the recorded XY translation to return to the source mesh, then apply the existing assembly record.
- The files describe nominal negatives for an open-fill casting trial. They contain no feed, vent or overflow system, production clearance or shrink compensation. The sleeve is a through frame, with external support plates and clamping still to be designed. Do not treat these as injection tooling, approved print files or tested positives for pouring silicone.

## Coverage

| Current identity | Tools | Current designs |
|---|---:|---:|
| B2 | 1 | 28 |
| G03, G04 and Thin-Shared | 3 | 5 |
| Legacy Kumiko, including K2/K6 and K5/K7 | 6 | 8 |
| Acanthus, Landscape Oval, Floral Corners, Segmental Arch and Cushion Cartouche | 5 | 5 |

D1 and CO-R3 have two additional development sets. They keep their own qualification limits and cannot replace released backs by code alone. The removable gate and spacer remain separate parts. A1 is unassigned.

Exclude the damaged original Canted Octagon. Botanical Garland and Portrait Oval generated 5,338 and 12 intersecting cavity facet pairs respectively in the initial unkeyed split. Resolve the affected surfaces against their original geometry before retrying. C1 and R03 lack source meshes on this branch. The Space Age B2 count reflects catalog assignments only. No missing Space Age source was implicitly qualified.

## Evidence and reuse

Run from the repository root with the geometry dependencies used by edge_shields.py. RELEASES contains the eight original Rococo Universal archives. KIT contains the exact D1 and CO-R3 exports. Omit either option to restrict generation to available inputs.

```sh
python tools/mold_inserts.py OUTPUT --releases RELEASES --studies KIT
python tools/mold_inserts.py NEXT --releases RELEASES --studies KIT --previous OUTPUT/Tooling.json
```

Tooling.json records source geometry, transforms, station keys, tool digests and assignment fingerprints. All 17 pairs produced one connected solid per half with zero detected self-intersections. The exporter reads the meshes back, checks key occupancy at Z 1.5, and subtracts both halves from the closed stock. Across these runs the overlap and both directions of the volume difference from the input registered zero. This numerical test is sensitive to the solid kernel. B2, K4 and the K5/K7 master have 32, 11 and 19 source facet contacts respectively confined to Z 0. Keep these flags for inspection even though their generated halves passed. No master was repaired.

The comparison marks only identical nominal pair records backed by the same mesh and code as candidates for prior digital evidence. Changing one placement invalidates that pair. Changing a shared master invalidates its group. A stable digest cannot create missing evidence. Never transfer conclusions between distinct fronts, processes or material batches solely from matching peg centers.

Start physical qualification with one B2 trial and a representative matched front. Inspect filling and air traps at the fork tips, release without tears, flash on the sliding path, shrink and warp over the rail span, socket engagement, spring return, magnet retention and glue fit. Verify insertion and removal after bonding and repeat the edge views at measured seating extremes. Use the passing part to define inspection gauges and process limits. Extend only the checks justified by measured common features. For rigid production molds, reassess draft, side actions at the hooks, ejection and shrink before cutting metal.
