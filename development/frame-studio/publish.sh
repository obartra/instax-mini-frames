set -euo pipefail
cd "$(dirname "$0")"
export DEST="$(cd ../../dist && pwd)/studio"
export CASTING_SOURCE="$PWD/../../website/casting"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
mkdir -p "$DEST"
export FRAME_ROOT="$(cd ../.. && pwd)"
cp -R rooms package.json assemble.py add_balconies.py pack.mjs draco.mjs "$tmp/"
cp ../../assets/brand/simulated-coastal-photo.png "$tmp/coast.png"
for archive in review-assets/*.zip; do
  case "$archive" in
    *-R??.zip) cp "$archive" "$DEST/" ;;
    *) unzip -qo "$archive" -d "$tmp" ;;
  esac
done
cd "$tmp"
cp out/* "$DEST/"
if [[ -n "${STUDIO_MODULES:-}" ]]; then
  ln -s "$STUDIO_MODULES" node_modules
else
  npm install --no-audit --no-fund
fi
decoder=node_modules/three/examples/jsm/libs/draco/gltf
cp "$decoder/draco_wasm_wrapper.js" rooms/draco_wasm_wrapper.txt
cp "$decoder/draco_decoder.wasm" rooms/
mkdir -p cache draco
python add_balconies.py
node pack.mjs $(cat keys.txt)
node draco.mjs $(cat keys.txt)
cp draco/*.glb out/*.png "$DEST/"
python rooms/assets.py
bash rooms/build.sh
node rooms/balcony-gallery.cjs
bytes=$(du -sb "$DEST/.." | cut -f1)
echo "Published bytes including Studio: $bytes"
test "$bytes" -lt 1000000000
