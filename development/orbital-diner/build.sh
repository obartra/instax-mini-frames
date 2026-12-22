set -eu
cd "$(dirname "$0")"
mkdir -p dist
cp -R assets/. dist/
node build-parts.mjs ../..
python3 slice.py --back
python3 slice.py
node motion-mesh.mjs
node finish-preview.mjs
node_modules/.bin/esbuild kit-worker.js --bundle --minify --outfile=dist/kit-worker.js
node_modules/.bin/esbuild study-counter.js --bundle --format=esm --define:HALO=true --define:ULTRA=true --minify --outfile=dist/study/counter.js
cp inertia.mjs dist/study/inertia.js
