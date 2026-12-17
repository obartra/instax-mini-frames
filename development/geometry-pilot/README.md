# From concept image to printable frame and interactive model

Use this sequence when adding a design. The replay scripts cover the three Space Age pilot fronts only. They are development tools and never modify downloads.

## 1. Identify design intent before building the mesh

1. Record authorship, references, rights, AI assistance, target photo format, visible border, opening dimensions, entry side and front elevation. Establish a scale in millimeters. A single perspective image cannot determine depth or hidden interfaces.
2. Draw the opening, silhouette, section profiles and important color boundaries over the reference. Mark which are straight, conic, repeated, sculpted or intentionally asymmetric. Record the approved deviations. Keep those curves.
3. Start from the registered standard back, the photo plane and its loading sweep. Reserve the mating land, channels, locator and magnet clearance. Define installed and print transforms explicitly. Build the decorative front around those constraints.
4. Reuse named sketches, dimensions, radii and pattern rules. Prefer a few editable profiles to a dense traced outline. For irregular ornament use a bounded relief on a controlled base. For moving parts name the pivot, travel and collision envelope. Keep the original generator, parameters, licenses and tool versions.
5. Name each part and each independently printable color group in the generator. Link regions that share the same layer change. Keep the physical mat separate from a carved rim. Keep photos outside material masks.

## 2. Make the master verifiable

Generate the full-resolution reference, installed assembly and front, oblique, opposite, low, rear and section views. Overlay the intended opening and inspect highlights under grazing light. Record dimensions, transforms, triangle count, connected shells, genus, volume, film exposure and the smallest intended land or opening. Run the existing fit, loading, toolpath and packaging checks. A revised asset needs a stable key, input digest and a way back to the prior version.

For existing designs recover CAD or generation code first. For a recovered mesh, compare original, simplified derivative and a targeted reconstruction. Preserve source topology outside the selected region. Weld only new cut seams. A coincident point can belong to two different features. Check an actual parameter change and restoration. Label partial reconstructions as such.

## 3. Make two independent derivatives

**Print study.** Always start with the production coordinates. A nozzle diameter is not an XY error budget. Compare the XY boundary of each actual layer section, including tiny holes, island counts, thin walls and color transitions. Protect the interfaces and require zero change where a dimension is functional. For the three pilot fronts the nozzle is 0.4 mm. The first layer is 0.18 mm, followed by 0.08 mm fixed layers. Sample at 0.09 mm and at 0.22 + 0.08n mm relative to the bed. Guard these planes by 0.002 mm in either direction and protect both adjacent midpoints at swaps. Recompute from the real profile if anything changes. Never round all model coordinates to a nozzle or layer grid.

Compare every cross section to the master, including offsets of ±0.001 mm and the exact swap tops. Inspect changed material area and sampled boundary separation independently. Re-slice both with the intended profile and compare path continuity, support, seam behavior, layer count, pauses, time and grams before adopting a change. Preserve the original if the gain is small or the differences remain unexplained. This pilot stops before slicer verification.

**Display.** Reduce separately from the master. Lock extrema, important ledges and thin features. Restore local neighborhoods around invalid edges, vertex fans, collapsed triangles, intersections or excessive drift. Reject topology changes. Split only the display copy by its bed-relative visual color boundaries. Export named material groups in meters, with the photo independent. Compare silhouettes and material regions after decoding the GLB. Use the smallest level of detail that passes at its intended view size. Never feed the web asset back into the print path.

## 4. Review and stop conditions

Compare matched cameras and colors, bidirectional surface distances and layer sections. Inspect maxima, not just averages. Stress float32 at original coordinates and translated 128 mm. Have a separate reviewer recompute from the kit inputs. Record failures, fix the method and rerun. The pilot's sampled limits of 0.05 mm at p99 and 0.10 mm peak are screening criteria for ordinary decorative surfaces only. At a 1,200-pixel long edge, changed material or silhouette pixels must stay within the immediate 3 × 3 neighborhood of source boundaries. Neither test establishes printable equivalence.

## Pilot replay

Use a scratch directory outside tracked source. Linux, Python 3.12, GCC and G++ are the tested environment. Keep generated artifacts out of Git. From the repository root run

```sh
work=$(mktemp -d)
cp -R development/geometry-pilot/. "$work"
cd "$work"
python3.12 -m venv .venv
. .venv/bin/activate
CC=gcc CXX=g++ python -m pip install -r requirements.txt
mkdir kits
for id in R08 R09 R01; do
  curl -fLsS "https://obartra.github.io/instax-mini-frames/downloads/files/space-age-${id}-kit.zip" -o "kits/${id}.zip"
done
bash run.sh
```

The pinned archive hashes guard against future redirects or kit updates. If a hash changes, restore the corresponding archived kit or review the new source and settings before rebaselining. In the offline review bundle the kits are included. Copy them alongside the scripts and skip downloading. The mesh reader handles these three known single-object files only. A new assembly requires resolving its component transforms and units first.

- source.py checks the packaged front and reads the indexed mesh. colors.json snapshots the relevant gallery recipes, including the source metadata. The archive digest is authoritative for the actual kit.
- simplify.py uses a pinned native meshoptimizer binding with explicit argument types. The trace shows rejected local collapses and the final vertex locks. audit.py samples each vertex and face center, plus 100,000 additional surface points in each direction.
- loft.py rebuilds two raised contours between selected heights at each design. It retains the carrier and crown ends. The edit case applies a 0.2 mm peak profile offset tapered to zero at the seams. The inputs are mesh-derived sections. This is not a standalone analytic CAD master.
- printstudy.py creates the separate protected experiment. layers.py outputs layer number, bed-relative midpoint, original and candidate contour counts, section symmetric difference in mm² and sampled XY displacement in mm. strictreview.py independently reads instructions, compares changed facets and checks shifted sections. Only the tested planes have a section guarantee.
- checkfloat.py, verify_glb.py and indcolor.py cover numerical precision, decoded material groups and fixed-camera masks. render.py draws bare front parts in matching light. Teal on the edit render locates the upper region for inspection. It is not a filament instruction.
- NPZ files contain vertex and face arrays for inspection. The light, hybrid, edit and profile suffixes identify separate studies. Only the display GLBs are intended for a viewer. None are replacement printing files.
