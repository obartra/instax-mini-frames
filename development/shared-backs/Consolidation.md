# Back compatibility at f37a910

[Registry](../../catalog/back-registry.json) · [Exact pair matrix](Matrix.md) · [Study views](kumiko-B2/studies/Screen.webp)

52 current designs, 20 active back identities, **zero retired**. A1 is an additional unassigned reference. All downloads stay as they were, including 18 pending Space Age entries. Replacing all eight Kumiko pairs would remove six identities only after separate approvals. K2/K6 and K5/K7 share ordered back geometry. Each has its own front and material binding.

The registry keys pairs by catalog key. A back mesh digest covers counts and ordered binary64 XYZ and uint64 triangle indices, little endian. It ignores colors, compression and the build pose. Separate front/back member digests bind exact 3MF materials and placement. Reordering can change the digest and requires review. Existing assembly matrices take precedence over plate transforms. Missing registrations remain unknown. In particular, the public Kumiko and Rococo print offsets cannot be substituted for installation. Space Age source hashes come from the catalog, with no pending pair payloads in main. Bambu URLs are locked, but this check does not read every printer project.

Run the standard library check with `python tools/back_registry.py --releases DIR` where DIR holds the eight released Universal ZIPs. Without DIR the check compares remote links only. Pages, normalization and both shared front CLI exporters check the ledger. Existing manifests remain required for replay.

## Kumiko B2 development

Run the two existing exporters for B01–10 and K1/K2. With Python 3.12, NumPy 2.3.5, manifold3d 4.0.0 and Shapely 2.2.0, run `python tools/kumiko_trials.py NEW_DIRECTORY` for six matched studies and `python tools/b2_loading.py` for the mechanism screen. Each study references the unchanged [B2](B2/Back.3mf). The exporter verifies the regenerated XML before emitting a pair. No trial changes a public ZIP.

K1/K2 retain the PR 20 limits. Fully seated, film top −0.30 through 0 mm only. The earlier −0.35 probe exposed patches. Do not extend this evidence to another front.

K3–8 keep the outline and rigid cedar artwork, lift it 1.1 mm and rebuild cream to 2.3 mm. K6/K8 turn clockwise for assembly. The underside transfers K1's full sockets, guide and mark in two strips. Nominal roof is 0.4 mm. Film center is (0,0), image bounds (−24,−23) to (38,23) and the back moves −6.4 in Z. Masu keeps the stepped silhouette, grid and bottom line. Each island has positive contact in a 0.001 mm penetration probe. Mesh checks include each shell, connected union and zero positive seated interference at gaps 0, 0.025 and 0.05 mm.

The masking stress case includes the prior 0.35 mm failure depth plus 0.05 mm uniform standoff. These are sensitivity probes, not measured glue or film tolerances. Rays through 75° from normal can move 0.4 tan(75°) = 1.493 mm by the underside. With ±0.15 mm play, the aperture leaves at least 1.55 mm. The outer silhouette must also cover the entire expanded sheet plus that radial distance. Original centered controls failed on K4 (0.850) and K7 (1.193). Moving the fronts +0.7 Y and −0.35 X respectively preserves the designs. K7 has only 0.041 mm spare. No warp, lateral assembly error, adhesive squeeze-out, seating force or shrinkage allowance. Aperture area loss is 5.441% except Sakura at 3.964%.

![K3 through K8 in order, front, opposite obliques, low, rear, exploded](kumiko-B2/studies/Screen.webp)

Red is film border, teal is image. The overlay uses a nominal centered sheet at −0.4 mm. Exploded separation is illustrative. Independent review caught the exterior failures, then checked the updated outlines, projected back containment, XML and loading sweep. This is a bounded engineering review only.

The straight left entry sweep covers the full 86.3 × 54.3 × 1.2 room from outside to seated, reversible with a fixed front. Three nominal 6 × 3 magnets are seated flush. Four relaxed spring tips intrude. Predeflection by 0.15 and 0.25 mm leaves 0.54634 and 0.10688 mm³ interference. At 0.35 it clears. This assumes the tips are already displaced, interpolating along the arm triangles. It does not establish passive camming, spring strain, retention force or a bonded loading test.

CuraEngine 5.0.0 with generic fdmprinter and fdmextruder definitions, 0.4 nozzle, 0.2 first then 0.16 layers, three walls, 0.4 infill line spacing, zigzag, no supports or adhesion. Both front meshes on one extruder, raw coordinates. Every front produced 42 layers with XY extrusion commands on each, B2 produced 50. This does not verify native P2S profiles, multi-material paths, unsupported spans or every local feature. Hold for native toolpath inspection, measured seating, independent process review and physical acceptance.

## Other collections

Run `python tools/roof_screen.py DIR` and `python tools/rococo_screen.py DIR` with the same releases and trimesh 5.2.5. Roof counts in the matrix use nine XY translations. At each socket, nine vertical samples must reach Z 2.3, allowing a nominal 0.4 roof above 1.9. The highest surface is an optimistic bound that ignores internal gaps. Greco-Roman offsets are −0.5, 0, +0.5 around the recorded film center. Rococo hypotheses use −3, 0, +3 around raw (128,128), swapping axes for Portrait and Segmental. Those are exploratory poses only. Recover exact photo planes and old rejection records before cutting. No visible Rococo mesh changed.

The released Rococo peg tip sets have mutually distinct distance signatures. Acanthus has two tip clusters and the others have three. B2 has four. Direct interchange fails regardless of rigid relocation. Prior X4 and Acanthus failures remain open, with the original studies unavailable here. Obtain the source coordinates, replay the failed controls against these member hashes and check concealed refill and the whole loading channel before considering a new interface.

Canted has 29,913 vertices, 59,874 triangles, 56 zero-area faces and 83 indexed shells. The largest shell has 59,368 faces. Several slivers have zero volume. A six-face negative wedge spans 66.09 mm in X and contributes −0.887778 mm³ signed volume. Independent solid-angle probes in the script yield main/wedge/total winding (1,−1,0) inside the cut and (0,−1,−1) outside the main body. Under positive fill both must be empty. Deletion fills a void. Coincident-vertex welding broke manifoldness. A libigl 2.6.3 CGAL union control produced six vertex-connected bodies and two zero-area faces. Simple wedge subtraction also left multiple bodies. None is a correction. Preserve the original, resolve the positive-winding boundary and prove local material equivalence and one printable solid before using it.

Greco-Roman historical evidence comes from commit 01b8607, development/greco-roman/Validation-Evidence.zip, models/*/MODEL.json and checks. Preserve the failed thin control with disconnected cups, G07 rear wedge, and fitted G03/G04 limits. Space Age rejections are bound to the current pairs in catalog/space-age.json. Excluded are the older nine-design gallery and Seventies experiments.
