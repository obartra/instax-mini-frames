#!/usr/bin/env bash
set -eu
file=$1
top=3
[[ $file == R08* ]] && top=20
"${SLICER:-prusa-slicer}" --export-gcode --threads 2 --layer-height 0.08 --first-layer-height 0.18 --nozzle-diameter 0.4 --filament-diameter 1.75 --filament-density 1.24 --support-material --support-material-auto --fill-density 15% --fill-pattern gyroid --perimeter-generator arachne --top-solid-layers "$top" --perimeters 3 --center 128,128 --bed-shape 0x0,256x0,256x256,0x256 --output "$file.gcode" "$file.3mf" > "$file.log" 2>&1
grep -E '^; (filament used|estimated printing time)' "$file.gcode"
