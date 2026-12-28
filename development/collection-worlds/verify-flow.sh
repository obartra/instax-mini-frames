set -eu
for test in verify-bay verify-touch verify-route; do
 ../node_modules/.bin/esbuild "$test.mjs" --bundle --platform=node --format=esm --define:HALO=true --outfile="/tmp/$test.mjs"
 node "/tmp/$test.mjs"
done
node verify-instant.mjs
node verify-coverage.cjs
node verify-receiver.mjs
node verify-table.mjs
../node_modules/.bin/esbuild verify-counter.mjs --bundle --platform=node --format=esm --define:HALO=true --define:ULTRA=true --banner:js='globalThis.location={search:""};' --outfile=/tmp/counter-test.mjs
node /tmp/counter-test.mjs
