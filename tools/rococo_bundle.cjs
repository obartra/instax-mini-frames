// SPDX-License-Identifier: MIT
// Exercise the published browser packer using the staged kit files.
const fs = require('node:fs');
const {runInNewContext} = require('node:vm');
const src = fs.readFileSync('downloads.js','utf8');
const pack = runInNewContext('('+src.slice(src.indexOf('async function collectionBlob'),src.indexOf('function collectionLink')).trim()+')', {
  TextEncoder, Blob,
  versioned: (path, rev) => {
    if (!rev) throw Error('Missing kit revision');
    return path;
  },
  fetch: async path => new Response(fs.readFileSync(path))
});
const rows = JSON.parse(fs.readFileSync('catalog.json')).designs.filter(r=>r.family===(process.argv[3] || 'rococo'));
pack(rows).then(async blob=>fs.writeFileSync(process.argv[2],Buffer.from(await blob.arrayBuffer())));
