set -eu
cd "$(dirname "$0")"
node verify-study.mjs
node visual.mjs --preflight
node_modules/.bin/esbuild verify-counter.mjs --bundle --platform=node --format=esm --define:HALO=true --define:ULTRA=true --banner:js='globalThis.location={search:""};' --outfile=dist/test.mjs
trap 'rm -f dist/test.mjs' EXIT
node dist/test.mjs
