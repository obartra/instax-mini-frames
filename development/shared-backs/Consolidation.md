# Back compatibility

[Pair registry](../../catalog/back-registry.json) · [Design matrix](Matrix.md) · [Kumiko views](kumiko-B2/studies/Screen.webp)

52 current designs use 20 back identities. A1 is an unassigned reference. The proposed set uses 13 identities. Eight Kumiko fronts on B2 could retire six legacy backs. Three Thin-Shared fronts on G04 could retire one more. CO-R2 replaces one identity with another. Public assignments stay unchanged. K2/K6 and K5/K7 have identical ordered back geometry within each pair. Their front geometry and materials are independent.

## Reading the registry

Each catalog key has one entry in `pairs`. Only these entries describe current assignments. A back digest covers counts, ordered binary64 XYZ coordinates and uint64 triangle indices in little-endian order. A change in compression, color name or plate placement cannot create a new back identity. Reordering can change the digest and needs inspection. Separate member digests bind both original 3MF files including their materials. Models in `studies` and `development_pairs` are excluded from downloads.

- Brutalist uses the print-to-installed matrices. Transform local B2 sheet and image XY with the back, with the film top at installed Z zero.
- Greco-Roman retains the complete assembly records, including entry side, sheet center, Z and orientation.
- Space Age references each frame's world matrices, photo outline and display transform in [the render catalog](../../catalog/space-age-renders.json). Use the pair hash to check the subject. The pending source meshes are absent from main.
- For original Kumiko and Rococo pairs the working coordinate system is the raw front before plate placement. Peg and socket coordinates coincide in XY. The rear seat is 4.8 mm above the Kumiko back base and 3.6 mm above the Rococo base. The estimated sheet center bisects the rails at 0.6 mm below the seat, with the far stop bounding the long edge. The long dimension is the rail span plus 32 mm. These are geometric inferences. Preserve the original plate poses in downloads.

Run `python tools/back_registry.py --releases DIR` with all eight Rococo Universal ZIPs. Without DIR the standard-library check compares remote links only. Pages, download normalization and the two shared-front CLIs check the registry. Bambu links are bound separately. Portable verification does not establish native profile equivalence.

## Twelve fronts on two backs

Run `python tools/consolidate_pairs.py NEW_DIRECTORY` with the Kumiko dependencies below. The review kit contains one copy of each back, twelve fronts and an Assemblies.json mapping. Apply each pair’s own transforms. The Greco-Roman parts use their original Universal files. The shared donor is the unmodified Corinthian Arch back.

![G04, G06, G07 and G08 in order, front, opposed obliques, low view, rear and exploded](G04.webp)

The registered film overlay uses a nominal 0.20 mm depth. The front and film placements are unchanged. At the original poses G06, G07 and G08 each show less rear projection than with Thin-Shared in the four-view screen below. G03 has four sockets along one line at Y 30 (X ±8 and ±34 mm). No rigid transform matches the rectangular G04 pattern at X ±30 and Y ±28.6 mm.

**Concealment limit.** The same fronts and poses mean the donor swap leaves the frontal mask unchanged. The original apertures can reveal film obliquely. `border_screen` in `tools/compare_carriers.py` samples border pixel centers on a 0.2 mm grid at eight azimuths, using the recorded image rectangle or a 46 × 62 mm top-border image for G06. All four clear the normal rays. The first sampled angle with exposed border is shown below. A dash means no sampled exposure through 75°.

| Front | 0.20 mm centered | 0.30 mm centered | 0.35 mm with play | 0.40 mm with play |
|---|---|---|---|---|
| G04 | 60° | 45° | 45° | 45° |
| G06 | 60° | 45° | 45° | 45° |
| G07 | 75° | 60° | 45° | 45° |
| G08 | — | 75° | 75° | 75° |

Depth is film recession plus uniform standoff. Play tests the four ±0.15 mm XY corners. These are sampled failures shared with the current pairs. A full 75° requirement at 0.40 mm would need more masking, with a corresponding loss of visible image. Keep the original apertures and hold adoption.

In print coordinates the G04 back adds 1.924 mm³ beyond X 43.35 and removes 882.435 mm³ below Z 3.56 relative to Thin-Shared. The seating profiles match. Each registered front has zero positive-volume overlap with the carrier and the continuous straight 54.3 × 1.2 mm sweep from outside to X 43.15. Three Ø6 × 3 mm magnets sit 1.1 mm proud at the rear with a 0.5 mm floor. Flush placement collides by 14.13 mm³ per magnet.

The first-contact bound uses only the moving bulbs at |Y| ≥ 26.85 mm. A wider selection also moved fixed ledge vertices at |Y| 26.20–26.23 mm and fails the anchor test. The first pair ramps from X −12.3974 to −11.5 mm and the second from 10.6026 to 11.5 mm. Reverse the motion to unload. Four relaxed tips intrude by 1.499 mm³ combined. Moving the tip vertices outward 0.25 mm still fails. At 0.30 and 0.35 mm the entire sweep clears in both directions assuming preflex and a fully seated bond. This does not prove passive engagement or clearance with glue in the channel. Independent geometry review confirmed the 0.35 mm case.

CuraEngine 5.0 diagnostic slicing produced 79 layers for the back and 240, 189, 111 and 246 for the fronts in row order. At X 0 both 0.4 mm rails have extrusion centerlines within 0.002 mm of Y ±27.55 at every 0.1 mm layer from Z 2.5 through 3.6 mm. This sample does not establish full rail continuity. All four unchanged fronts triggered overlapping-face warnings. Check native P2S paths, reduced bond area, spring force and magnet retention before adoption.

## Exporting the eight Kumiko pairs

With Python 3.12, NumPy 2.3.5, manifold3d 4.0.0 and Shapely 2.2.0, run `python tools/kumiko_trials.py NEW_DIRECTORY`. It checks the B2 loading sweep and writes a front, canonical back and assembly registration per design. Both front colors remain separate. The earlier `export_kumiko_shared_fronts.py` replays the original K1/K2 development subjects with their original evidence limits.

![K1 through K8, front, opposed obliques, low, rear and exploded](kumiko-B2/studies/Screen.webp)

Red marks the film border and teal the image. The overlay shows centered film at −0.40 mm. Exploded separation is illustrative.

The current recipe holds the outline and cedar geometry, raises the lattice 1.1 mm and makes the cream base 2.3 mm thick. K2, K6 and K8 rotate clockwise. K1 supplies the full socket cavities, locating guide and mark. Each socket has 0.4 mm nominal roof. The sheet center is (0,0), the image spans (−24,−23) to (38,23) and the B2 translation is (0,0,−6.4). K2 shifts the back relative to its original artwork by 0.85 mm. Masu retains its grid and flush base.

The earlier K1/K2 proof stopped at −0.30 mm fully seated. The −0.35 mm failure motivated the revised aperture. The sensitivity screen adds 0.05 mm uniform standoff to that failure depth. For rays through 75° from normal, the maximum lateral displacement to the underside is 0.40 tan(75°) = 1.493 mm. After ±0.15 mm sheet play the inner margin is at least 1.55 mm. The expanded sheet must also fit inside the exterior outline with that radial clearance. Centered K4 and K7 failed with 0.850 and 1.193 mm. Moving their fronts +0.7 Y and −0.35 X respectively leaves 1.55 and 1.534 mm. K7 has only 0.041 mm spare. Aperture loss is 5.441% except K2 at 4.435% and K8 at 3.964%.

The fit check tests uniform gaps of 0, 0.025 and 0.05 mm. These are geometric stress cases. They do not establish tolerance to warp, lateral misalignment, adhesive squeeze-out or shrinkage.

The reversible straight sweep spans the entire 86.3 × 54.3 × 1.2 mm room from the left with three seated 6 × 3 mm magnets. For the widest envelope, the first spring pair engages at leading X −12.3974 mm and reaches full displacement at −11.5. The second engages at 10.6026 and peaks at 11.5. The model translates the bulb and interpolates to fixed arm anchors. At 0.15 and 0.25 mm displacement the sweep still intersects 0.54634 and 0.10688 mm³. At 0.30 it just clears and 0.35 gives a nominal 0.05 mm margin. This is a kinematic bound. Passive insertion force, strain, retention and glue behavior require measurement.

CuraEngine 5.0.0, generic FDM definitions, 0.4 mm nozzle, 0.2 mm first layer then 0.16 mm, three walls, 0.4 mm zigzag line spacing, no supports or adhesion. The two front meshes share one extruder. Each front has 42 layers and B2 has 50. Centerlines first cross within 0.4 mm of all 32 sockets at Z 2.12. Minimum magnet-center distance through Z 3 is 3.325 mm. Native P2S two-color paths and actual bead widths remain unqualified.

## Native P2S validation

Bambu Studio 02.09.02.62 rejected the original prefixed XML as an empty model. The exporters now use the default 3MF namespace. K1–8 have unchanged coordinates, triangles and material indices. Use newly exported files throughout.

1. Export the twelve-front kit. Run `python tools/kumiko_native.py KIT PROJECTS`. This applies the pinned K1 two-filament P2S template to each checked study. It replaces both meshes and keeps cream on slot 1 and cedar on slot 2. This also standardizes the K4 study on 100% infill. Use these projects for color verification. A plain Universal import can use just one filament.
2. For each project use `bambu-studio --orient 0 --arrange 0 --slice 0 --outputdir OUT/K1 --export-3mf K1.3mf PROJECTS/K1.3mf`, substituting the design ID throughout. Keep output outside Git. For each back use the corresponding KIT file, `--arrange 1`, `--load-settings "MACHINE;PROCESS"` and `--load-filaments FILAMENT`. Use the Studio BBL full presets for Bambu Lab P2S 0.4 nozzle, 0.08mm High Quality and Bambu PLA Basic. For G04 change only `wall_generator` to `arachne` in an external copy of the full process JSON. Name output directories OUT/B2 and OUT/G04-existing-fitted.
3. Run `python tools/check_p2s_paths.py OUT` with NumPy and Shapely. Retain the stock Classic G04 slice separately as a failure control. It drops central rail paths above Z 2.44 mm despite an empty plate warning field.

All eight native projects produced 82 layers and one switch to slot 2. Comparing triangles after Studio's component transforms gave one-to-one correspondence in each material, maximum coordinate difference below 0.000003 mm. The first centerline within 0.4 mm of each of the 32 socket centers occurs at Z 1.96 mm, followed by four more through 2.28 mm. Below 1.9 mm the minimum centerline radius exceeds 1.40 mm.

Both backs produced 98 layers. Arachne on G04 and Classic on B2 kept extrusion within 0.02 mm at 51 points per rail spanning X ±5 mm on 15 layers. Minimum magnet centerline radii exceeded 3.33 and 3.29 mm respectively. These samples cannot certify bead clearance or adhesion. G04, G06, G07 and G08 fronts produced 240, 189, 111 and 245 layers with empty plate warning fields. The CLI also logged filler diagnostics, a T65535 diagnostic during the AMS unload sequence and headless preview errors. Inspect machine commands before any printer use. No print authorization or physical qualification follows from this screen.

## Canted Octagon

Run `python tools/canted_back.py DIR NEW_DIRECTORY` with the released archive and libigl 2.6.3, trimesh 5.2.5, NumPy, SciPy and Shapely. The exporter copies the front unchanged and preserves the back's material and build pose. The exporter requires manifold3d 4.0.0 and emits CO-R2. It regenerates CO-R1 as a failed precision control.

The original contains 83 indexed shells and 56 zero-area faces. A six-face negative wedge spans 66.09 mm in X and contributes −0.887778 mm³ signed volume. Solid-angle probes give main/wedge/total windings (1,−1,0) inside the cut and (0,−1,−1) outside the main body. Both must remain empty. Removing the wedge fills a void. Welding source vertices creates non-manifold edges.

CO-R1 reconstructs the positive-winding boundary, separates touching sectors by angular order and subdivides 14 pinched edges. The component carrying all three peg tips is retained. The 37 residual regions include sub-resolution specks and cavities with total absolute volume 0.00001683 mm³. This is an approximation to printable material. Preserving every positive speck exactly conflicts with a connected back. The maximum symmetric difference at 50 section planes is 0.0000222 mm². The exported binary64 mesh has 32,425 vertices, 65,062 triangles, one closed oriented surface and no zero-area triangles. Touching seams remain. Float32 conversion can collapse triangles. Cura reports overlapping faces on both source and reconstruction. Studio also reported floating regions on both the released front and CO-R1. After slicing the exact registered CO-R1, 1,593 of 65,062 faces have zero cross product on reloading the exported object coordinates as binary32 and computing the cross products in binary64. The mesh statistics reported zero degenerates. Treat the independent count as a failure. The CO-R1 control remains excluded.

### Canted precision and loading

CO-R2 uses a 0.001 mm simplification tolerance. After quantization at original, centered and offset coordinates, only corners on intersecting or collapsed faces move along their incident normals. Three passes move 512, 97 and 35 vertices by 0.0004, 0.00045 and 0.0005 mm respectively. Recompute the positive boundary after each pass. Blend excess at the envelope, check the resulting internal tetrahedral void (absolute volume below 3 × 10⁻¹² mm³), and provide sub-millimeter relief at the seat, entrance and stationary room walls. This is a separate approximation. The R1 comparison keeps its original 0.0001 mm² limit. The R2 maximum section difference from release is 0.30982 mm² over the same 50 planes. Its signed volume differs from R1 by 1.1811 mm³ (0.044%). Neither test bounds every local surface displacement.

The registered R2 file and its Studio re-export have 11,980 vertices, 24,036 triangles, one closed oriented surface, zero collapsed faces and zero detected self-intersections. Repeat with the P2S full settings above and normal automatic supports enabled, including support on the model. Both plate warning fields were empty. Bed-only tree supports failed to reach four overhangs on the preceding seam trial. Physical access for support removal remains unverified.

The 86.3 × 54.3 × 1.2 mm right-entry sweep contacts only four tips at rest and clears with 0.301 and 0.35 mm imposed outward motion. It fails at 0.25 mm. Nominal flush Ø6 × 3 magnets clear the model at XY (108, 93.5), (108.27733, 162.5), (126.02993, 93.5). Retention, engagement force and adhesive behavior remain open. Each front part clears the sweep. The one signed intersection with the carrier is −0.00004335 mm³ in an inverted region of the original front. The recipe verifies opposite winding at the witness and rejects any positive intersection separately.

**Canted remains on hold.** With the inferred sheet center (124,128) and wide border left, a 0.2 mm normal-ray grid found 1,001 exposed border samples. Reversing the film produced 8,325. A 2.8 mm left shift of the working room intersects 25.33 mm³ at the stop and connector. Recheck the original photo datum before redesigning the stop. Preserve the released front.

## Greco-Roman aperture trials

Run `python tools/consolidate_pairs.py KIT --masked` and `python tools/compare_carriers.py --masked KIT`. Each M1 front retains its outline, material and installed pose. It gains a 0.84 mm rear lip that clips the original opening 1.75 mm inside the image edges. The CLI checks the four file hashes, registered sweep and exact back clearance. All four native slices returned empty plate warning fields.

![M1 G04, G06, G07, G08 and CO-R2 from top to bottom](MaskAndCanted.webp)

The overlay shows film at −0.40 mm with the inferred Canted registration. The red rear surface marks the sheet. In front views exposed red indicates border. The six columns show frontal, opposed oblique, low, rear and exploded views.

| Study | Aperture area lost | First exterior leak at 0.40 mm with play |
|---|---:|---:|
| G04 | 3.22% | 45° |
| G06 | 11.00% | 75° |
| G07 | 10.81% | 45° |
| G08 | 1.06% | 75° |

No sampled border ray escaped through the image area in the four depth cases above. Exterior rays still escape past the frame edges. A rejected 3.25 mm rear strip increased the envelope by 1.55, 0.57, 0.22 and 1.64 mm respectively and G07 still leaked. It is excluded. The M1 aperture tradeoff and residual edge exposure preclude adoption. Keep the unmodified fronts as the default export.

## Comparing alternate backs

Use `python tools/rococo_screen.py DIR` and `python tools/roof_screen.py DIR` with embreex installed. The latter samples nine offsets of −0.5, 0 and +0.5 mm around each registered sheet center. At nine locations per socket even the highest exterior surface must reach 2.3 mm. For the surviving poses a normal-ray grid at 0.5 mm spacing screens border exposure in either film orientation. A surviving sample establishes neither continuous roof stock nor oblique concealment.

The eight Rococo peg-distance signatures differ. Acanthus has two tip clusters and the others have three. B2 has four. Rigid relocation alone cannot align these patterns. Previous X4 and Acanthus failures remain open. Replay their exact subjects before cutting new hidden interfaces.

Greco-Roman controls in commit 01b8607 include detached thin magnet cups, a visible G07 rear wedge and the fitted G03/G04 limits. Keep that historical archive out of the checkout. Space Age rejections are bound to exact pairs in the [selection catalog](../../catalog/space-age.json). The older gallery and Seventies experiments are excluded.

Run `python tools/compare_carriers.py` to compare projected carrier area beyond the Greco-Roman front and sheet. The screen takes the largest exposed area across four cardinal views at 60° from normal on a 0.25 mm grid, then minimizes that peak across the nine B2 placements. G01, G02 and G05 reproduce the existing exposure with centered B2. Even the best tested position increases exposed area for all five exceptions. These are silhouette comparisons with the existing front, before any interface cuts.
