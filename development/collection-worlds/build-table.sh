set -eu
../node_modules/.bin/esbuild cinema-live.js --bundle --define:ULTRA=true --define:HALO=true --minify --outfile=dist/table-scene.js
../node_modules/.bin/esbuild diner.js --bundle --define:HALO=true --minify --outfile=dist/table.js
sed 's/lounge.webp/earth-bay.webp/g;s/halo.js?v=74/table-scene.js?v=83/g;s/lounge.js?v=74/table.js?v=83/g;s@</head>@<link rel="stylesheet" href="table.css?v=83"></head>@' dist/halo.html >dist/table.html
