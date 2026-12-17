# Four-way print study

After running the parent README replay in scratch, enter this directory and run
`bash benchmark.sh` with PrusaSlicer 2.9.2 on PATH or SLICER set to its CLI path.
Use a clean default configuration. Allow several GB for temporary models and toolpaths.
The files in this directory are development tools. Keep all outputs outside releases.

The unsuffixed file is the original kit front. The light control is the closed mesh before GLB color splitting, used only to isolate the effect of simplification. Hybrid reconstructs selected trim. The opt candidate retimes the raised profiles of that reconstruction against a fixed layer grid. Only that candidate receives the new color schedule. Insert pauses separately after the completed model heights in the plan. Never use the preview offset to schedule changes.

For future relief designs, protect the interface, film clearance and visible aperture first. Set decorative shoulder and crown heights on the target layer grid. Keep smooth interpolation between those landmarks. Check frontal color masks and low views before accepting a depth change. Recheck serialized triangles after float conversion and bed translation. The tiny Twin Arc XY corrections depend on this exact vertex order and are guarded by a digest. Do not reuse them on other meshes. The fit replay adapts tools/space_age_fit.py with only the pilot poses and film metadata from the catalog. Inspect all reported contacts, volumes and misses for zero.

Each stem produces a log, G-code, statistics and four matching views. Inspect logs for repairs and compare support and bridge usage as well as total time and mass. The projection in paths.py is an approximate diagnostic. The separate review used a second projection at 12 pixels/mm. The G-code is for measurement only. It excludes color changes, purge and the shared back.

| Front | Original | Light | Hybrid | Revised |
|---|---|---|---|---|
| Apollo Egg | 14:28:32 / 67.46 g | 14:31:58 / 67.43 g | 14:28:44 / 67.47 g | 14:11:01 / 65.58 g |
| Orbit Receiver | 4:06:09 / 28.62 g | 4:06:24 / 28.63 g | 4:06:04 / 28.62 g | 3:51:26 / 26.92 g |
| Twin Arc Console | 4:31:09 / 28.43 g | 4:30:32 / 28.01 g | 4:31:04 / 28.43 g | 4:19:32 / 27.36 g |
