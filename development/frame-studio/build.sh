#!/usr/bin/env bash
set -euo pipefail
unset PYTHONOPTIMIZE
export OPENBLAS_NUM_THREADS=1
: "${FRAME_ROOT:?Absolute path to the planner checkout}"
: "${PILOTS:?Path to the completed geometry-pilot/layers directory}"
for dir in kits cache out archive;do mkdir "$dir";done
cp "$FRAME_ROOT/assets/brand/simulated-coastal-photo.png" coast.png
npm install --no-audit --no-fund
python fetch.py
python pilots.py "$PILOTS"
families=(space-age brutalist greco-roman kumiko mediterranean-balconies rococo)
python reduce.py "${families[@]}"
python verify.py "${families[@]}"
python assemble.py "${families[@]}"
node pack.mjs
node_modules/.bin/esbuild viewer.js --bundle --minify --outfile=out/viewer.js
python site.py
cat "$FRAME_ROOT/tools/LICENSE" node_modules/three/LICENSE node_modules/meshoptimizer/LICENSE.md >out/Notices.txt
cp "$FRAME_ROOT/LICENSE" out/CC0.txt
