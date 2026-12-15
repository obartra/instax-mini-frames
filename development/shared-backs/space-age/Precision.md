# Space Age front precision study

The [recovered originals](README.md) remain authoritative. P1 is a separate engineering revision of 17 fronts. R05 passed both surface checks unchanged. All 18 retain the same print-to-installed transforms, film registration, materials and three backs. The seven former shared-interface designs R01, R02, R04, R05, R10, R12 and R18 fit standard in the digital screen. R03 keeps its fitted back. R07 and R14 keep C1. No back variant was eliminated in this step. Downloads remain pending.

## Reproduce outside the checkout

Use Python 3.12 with the [geometry dependencies](README.md#digital-checks) and PrusaSlicer 2.9.2. Run from the repository root with two new output directories. Use the same geometry library builds for deterministic triangulation.

```sh
python tools/space_age_precision.py /tmp/space-fronts --compare
python tools/check_space_age_paths.py /tmp/space-fronts /tmp/space-paths --slicer prusa-slicer
```

For an existing front directory add `--check-only` to the first command. [The report](precision.json) binds the source archive, assembly input digest, resulting 3MF model XML and path counts. The source pair digest describes the originals only. The ordinary tests check coverage and registration. The optional commands check actual meshes and toolpaths.

## Boundary checks

The recipe simplifies at 0.00025 mm, rounds to a binary grid of 1/32768 mm, protects the film plane and relaxes vertices of flagged triangles. It reconstructs residual folds using positive winding, checks provenance and applies local offsets at the room and attachment walls. These offsets address arithmetic contact and do not establish manufacturing clearance. P1 coordinates survive float32 at origin, centered and translated by 128 mm. The output must have one shell, the original main shell genus, no degenerate triangles and no CGAL contact pairs. The check reads back the model before measuring fit.

- R08's two extra four-face surfaces coincide with the main boundary to measurement precision. Their thickness is below 4 × 10⁻¹⁵ mm. The recipe checks their size, volume and planarity before simplifying the whole input. No shell is selected for deletion by face count.
- R04 source vertex 90434 (zero based) is the tip of a three-triangle fold with opposing normals. The smallest singular value of its neighbor offsets is about 0.000009 mm. The largest sampled distance to P1 is 0.739897 mm at this fold. In reverse it is 0.000211 mm. The peak section difference is 0.0264 mm². Review this local change before accepting the revision.
- R13 has the largest reciprocal deviation in the revised-to-original direction, 0.047874 mm. All absolute volume changes are below 0.01%. Distances sample vertices and triangle centroids in both directions. They do not bound every surface point.

With the matching backs, both seated intersection volumes and all four loading volumes were zero for each pair. All eight border counts per pair were zero. The [fit assumptions](README.md#digital-checks) still apply, including imposed 0.30 mm spring travel, fully seated and 0.10 mm separated checks and discrete film depths through 0.40 mm. These tests cannot establish passive force, adhesive behavior, tilt or continuous tolerance coverage. Existing rear-plane contacts on standard were left intact.

## Slicing controls

Sections compare symmetric differences at nominal 0.20 mm first layer and 0.08 mm pitch from each mesh minimum. The peak areas include phase-sensitive failures. At 6.40 mm on R10 and 5.20 mm on R12 the sampling plane coincides with a broad ledge. At 0.001 mm below and above those planes the differences fall to 0.0933 and 0.0438 mm² on R10 and 0.0451 and 0.0556 mm² on R12. Both were sliced again with 0.18 mm first layers to move the sample planes clear.

R14 at 0.20 mm produced only support on the first layer. Its section 0.10 mm above the bed contains 76 regions totaling 1.92 mm². A 0.28 mm first layer samples 19.35 mm² and produces a model perimeter on the bed. Verify adhesion and contact finish on the intended printer.

All other first layers use 0.20 mm. The cross-check uses a 0.4 mm nozzle, three perimeters, 15% infill and automatic supports. All 18 front slices exported without reported repairs or warnings. The parser requires in-bed positive extrusion, model paths starting on layer one and uninterrupted model pitch. Support and model counts can overlap. This does not verify every thin feature, support removal, the backs' native paths or a Bambu P2S profile. The subsequent [native paired checks](../Native.md) cover all 18 fronts and their matching backs.
