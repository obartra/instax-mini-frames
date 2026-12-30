// The three finishes are rendered from CAD. Never recolor the staged gallery
// from the first print layer, which represents the clay body behind the face.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.resolve(process.env.DEST, '..');
const planner = fs.readFileSync(path.join(root, 'filaments/index.html'), 'utf8');
const {designs, plates} = JSON.parse(planner.match(/^const data=(.+);$/m)[1]);
const balconies = designs.filter(row => row.family === 'mediterranean-balconies');
assert.equal(balconies.length, 13);
for (const row of balconies) {
  assert(!plates.includes(row.key), row.key + ' must use its current CAD view');
  assert.equal(row.recipe.Back, 'Terracotta');
  assert.match(row.recipe.Wall, /^Terracotta, then /);
  const front = path.resolve(root, 'downloads', row.image);
  assert(front.endsWith('-cut.webp') && fs.statSync(front).size > 0, front);
  for (const theme of ['delft', 'spanish']) {
    const file = front.replace(/-cut\.webp$/, '-' + theme + '-front.webp');
    assert(fs.statSync(file).size > 0, file);
  }
}
