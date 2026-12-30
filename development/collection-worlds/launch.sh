set -eu
../node_modules/.bin/esbuild diner.js --define:HALO=false --bundle --minify --outfile=dist/diner.js
../node_modules/.bin/esbuild cinema-live.js --define:ULTRA=false --define:HALO=false --bundle --minify --outfile=dist/app.js
node lite.mjs
../node_modules/.bin/esbuild arrival.js --define:HALO=false --bundle --minify --outfile=dist/arrival.js
../node_modules/.bin/esbuild kit-worker.js --define:HALO=false --bundle --minify --outfile=dist/kit-worker.js
bash build-ultra.sh
bash build-halo.sh
