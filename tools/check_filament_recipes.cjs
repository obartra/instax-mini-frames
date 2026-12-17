// SPDX-License-Identifier: MIT
// Exercise the same planner and recipes embedded in the generated Pages site.
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const html = fs.readFileSync(process.argv[2] || 'dist/filaments/index.html', 'utf8');
const planner = html.split('<script>').at(-1).split('function save()')[0];
assert(planner.includes('function visibleColors') || planner.includes('const visibleColors'));
function checkRecipes() {
let checked=0;
function audit(r){
 const front=visibleColors(r), all=colors(r),back=match(r,r.recipe.Back,true);
 assert(front.some(c=>c.hex===back.hex),r.key+' new back');
 assert.equal(front.length,all.length);
 const lines=printRecipe(r);
 const used=new Set(lines.join(' ').match(/#[0-9a-f]{6}/gi).map(hex=>hex.toUpperCase()));
 assert.equal(used.size,front.length);
 for(const c of front)assert(used.has(c.hex.toUpperCase()), r.key+' recipe mismatch');
 assert(lines.includes('Back · '+back.name+' ('+back.hex+')'));
 if(shelfMode())assert(all.every(c=>supply().some(sc=>sc.hex===c.hex)));
 if(r.family==='rococo'&&shelfMode()&&supply().length>1)assert.equal(front.length,2);
 checked++;
}
for(const mode of ['Recommended',...Object.keys(brands)]){
 state.mode=mode;plans.clear();
 for(const r of data.designs)audit(r);
}
state.mode='Recommended';
for(const [set,count] of data.presets){
 state.stock=set.map(n=>targets[n]);assert.equal(data.designs.filter(r=>!missing(r).length).length,count);
}
for(let n=1;n<=15;n++)for(const f of Object.keys(palettes)){
 state.mode='By count';previewStock=suggested(f,n);plans.clear();
 for(const r of data.designs.filter(r=>f==='all'||f===r.family)){
  for(const [i,v] of choicesFor(r).entries()){state.variant={[r.key]:i};audit(r)}
 }
}
state.mode='My spools';
for(const [i,n] of names.entries())for(const m of names.slice(i)){
 state.stock=[...new Set([targets[n],targets[m]])];plans.clear();
 for(const r of data.designs)for(const [j,v] of choicesFor(r).entries()){state.variant={[r.key]:j};audit(r)}
}
state.mode='Recommended';
const r=data.designs.find(x=>x.key==='space-age-R08');
assert.equal(colors(r).length,2);
assert(printRecipe(r).includes('Front · Warm ivory (#F0EADB), then Tangerine (#ED701C) after layer 150'));
state.local[r.key]={'back:Charcoal':targets.Charcoal};assert.equal(colors(r).length,3);
state.mode='My spools';plans.clear();state.stock=[targets.Tangerine];audit(r);
state.local={};state.variant={};
for(const stock of [[],[targets['Warm ivory']],[targets.Charcoal,targets['Stone gray']],Object.values(targets)]){
 state.stock=stock;
 for(extra of [1,2]){
  const saved=JSON.stringify(state);
  const p=upgrades(data.designs);
  assert.equal(JSON.stringify(state),saved);
  assert(p.used.length<=extra);
  for(const c of p.used){
   assert(!owned(c));
   assert(p.improved.some(r=>Object.values(p.best.get(r.key).map).includes(c)));
  }
  for(const r of data.designs){
   const v=p.best.get(r.key);
   assert(v.level<=(p.initial.get(r.key)?.level??3));
   assert(Object.values(v.map).every(c=>p.pool.includes(c)));
  }
  if(stock.length===names.length)assert.equal(p.used.length,0);
  console.log(stock.length,extra,p.used.map(c=>c.name),p.improved.length);
 }
}
focusKeys=[r.key];excluded=new Set(['Tangerine']);state.stock=[targets['Warm ivory']];
const subset=upgrades(data.designs);
assert.equal(subset.scope.length,1);assert(!subset.used.includes(targets.Tangerine));
console.log(checked,'recipes validated');
}
vm.runInNewContext(planner+'\n('+checkRecipes.toString()+')()', {assert,console}, {timeout:30000});
