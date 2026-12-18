set -euo pipefail
cd "$(dirname "$0")"
export DEST="$(cd ../../dist && pwd)/studio"
export CASTING_SOURCE="$PWD/../../website/casting"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
mkdir -p "$DEST"
cp -R rooms package.json "$tmp/"
cp ../../tools/shared_palette.py "$tmp/rooms/"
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
python rooms/assets.py
python rooms/integrated.py
bash rooms/build.sh

test "$(du -sb "$DEST/.." | cut -f1)" -lt 1000000000
