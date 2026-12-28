set -eu
../node_modules/.bin/esbuild study-counter.js --bundle --format=esm --define:HALO=true --define:ULTRA=true --minify --outfile=dist/study/counter.js
cp inertia.mjs dist/study/inertia.js
