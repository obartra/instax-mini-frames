#!/usr/bin/env bash
set -euo pipefail
export DEST="${DEST:-$PWD/dist}"
mkdir -p "$DEST" lossless mobile
sed '/^bash bundle.sh/i cp out/*.glb lossless/' build.sh | bash
cp out/{*.png,*.glb,*.zip,*.txt,*.csv,manifest.json} "$DEST/"
cp draco_wasm_wrapper.txt draco_decoder.wasm rooms/
node rooms/mobile.mjs
node rooms/mobile-read.mjs
python rooms/check-mats.py
PYTHONPATH=. python rooms/mobile-test.py | tee rooms/mobile-results
awk '$6>0.004 || $7>0.15 {bad=1} END {exit (NR!=8 || bad)}' rooms/mobile-results
python rooms/assets.py
bash rooms/build.sh
node rooms/check-planes.mjs "$DEST"
