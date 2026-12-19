set -eu
dest=${DEST:-../rooms/.sites-checkout/dist}
node_modules/.bin/esbuild rooms/viewer.js --bundle --loader:.wasm=base64 --minify --outfile="$dest/viewer.js"
node_modules/.bin/esbuild rooms/cabin.mjs --bundle --loader:.wasm=base64 --minify --outfile="$dest/cabin.js"
python rooms/build.py
node rooms/jukebox-pack.mjs "$dest"
node_modules/.bin/esbuild rooms/jukebox-stage.mjs --bundle --minify --outfile="$dest/jukebox-stage.js"
node rooms/check-experience.mjs "$dest"
node rooms/gallery-build.mjs "$dest"
