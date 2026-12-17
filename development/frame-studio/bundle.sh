set -eu
cp node_modules/three/examples/jsm/libs/draco/gltf/draco_wasm_wrapper.js draco_wasm_wrapper.txt
cp node_modules/three/examples/jsm/libs/draco/gltf/draco_decoder.wasm .
node_modules/.bin/esbuild viewer.js --bundle --loader:.wasm=base64 --minify --outfile=out/viewer.js
cp draco/*.glb out/
python site.py
cat "${FRAME_ROOT:-../repo}/tools/LICENSE" node_modules/three/LICENSE node_modules/meshoptimizer/LICENSE.md >out/Notices.txt
echo 'Draco decoder. Copyright Google LLC. Apache License 2.0.' >>out/Notices.txt
cat /usr/share/common-licenses/Apache-2.0 >>out/Notices.txt
cp "${FRAME_ROOT:-../repo}/LICENSE" out/CC0.txt
