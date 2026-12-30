set -eu
../node_modules/.bin/esbuild cinema-live.js --bundle --define:ULTRA=true --define:HALO=true --minify --outfile=dist/halo.js
../node_modules/.bin/esbuild diner.js --bundle --define:HALO=true --minify --outfile=dist/lounge.js
sed -e '/<div id="status"/d' -e 's@<button id="pull".*</button><dialog@<dialog@' -e '/<div id="float"/d' -e 's/ultra.js/halo.js?v=74/g;s/diner.js?v=25/lounge.js?v=74/g' -e 's@<strong[^>]*>SPACE AGE</strong>@<img style="opacity:1" src="lounge.webp" alt="" fetchpriority="high">@' -e 's@<title>@<link rel="preload" href="lounge.webp" as="image"><title>@' -e 's@</head>@<link rel="stylesheet" href="view-controls.css?v=74"><link rel="stylesheet" href="print.css?v=74"></head>@' dist/ultra.html >dist/halo.html
../node_modules/.bin/esbuild kit-worker.js --bundle --minify --outfile=dist/kit-worker.js
