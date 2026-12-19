// Run after build.sh. Exercise the shared planner and film code shipped in both pages.
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {runInNewContext} from 'node:vm';
import assert from 'node:assert/strict';

const root=process.argv[2]||process.env.DEST||'../rooms/.sites-checkout/dist';
for(const file of ['index.html','planner.html']){
 const html=readFileSync(join(root,file),'utf8');
 function section(start,end){
  const i=html.indexOf(start),j=html.indexOf(end,i);
  assert(i!==-1&&j>i,start);
  return html.slice(i,j)
 }
 const code=section('const data={','function save(){')+section('const assets={','window.modelBytes=async')+section('function mapped(','async function paint(');
 let reads=0;
 const api=runInNewContext(code+`
  ({data,assets,targets,match,mapped,getPhoto,migrateMat,printRecipe,selected,
    choose(mode,stock=[]){state.mode=mode;state.stock=stock;previewStock=suggested('rococo',2);plans.clear()}})
 `,{
  window:{},localStorage:{getItem:()=>null},
  Image:class {width=1254;height=1254;async decode(){}},
  document:{createElement:()=>({getContext:()=>({
   drawImage(){},getImageData(x,y,w,h){reads++;return {data:new Uint8ClampedArray(4*w*h)}}
  })})}
 });
 const {data,assets,targets}=api;
 const recipes=file==='index.html'?runInNewContext(code+section('function kitLines','function printPanel')+';kitLines',{window:{},localStorage:{getItem:()=>null}}):null;
 const rococo=data.designs.filter(r=>r.family==='rococo');
 assert.equal(rococo.length,8);
 for(const r of data.designs){
  const map=api.mapped(r,true);
  for(const g of assets[r.key].groups)assert.match(map[g],/^#[a-f0-9]{6}$/i);
  if(recipes){
   const colors=Object.fromEntries(assets[r.key].groups.map(g=>[g,targets[g.replace(/^back:/,'')]]));
   const lines=recipes(r,colors);
   assert.equal(lines.length,Object.keys(r.recipe).length,r.key);
   assert(lines.every(s=>s.includes('#')&&!s.includes('undefined')),r.key)
  }
  if(r.family==='mediterranean-balconies'){
   assert('Terracotta' in map && 'back:Terracotta' in map);
   assert(r.recipe.Wall.startsWith('Terracotta, then ') && r.recipe.Wall.includes('after layer 22'));
  }
  if(r.family!=='rococo')continue;
  assert.equal(map['Antique gold'],'#D39D53');assert.equal(map.White,'#FFFFFF');
  assert(!('Warm ivory' in map));
  assert.equal(map['back:White'],'#FFFFFF');
  assert.equal(api.printRecipe(r)[2],'Back · White (#FFFFFF)');
  assert.equal(r.spools.length,2);
  assert.equal(api.printRecipe(r)[1],'Integrated mat · White (#FFFFFF)');
 }
 assert.equal(targets['Warm ivory'].hex,'#F0EADB');
 const saved={'Warm ivory':targets.Lilac};
 api.migrateMat(rococo[0].key,saved);
 assert.equal(saved.White,targets.Lilac);
 api.choose('By count');
 for(const r of rococo){
  assert.equal(api.match(r,'White').hex,'#FFFFFF');
  assert.equal(api.match(r,'Antique gold').hex,'#D39D53')
 }
 api.choose('My spools',[targets.Charcoal,targets['Stone gray']]);
 for(const r of rococo)for(const c of Object.values(api.selected(r).map))
  assert([targets.Charcoal,targets['Stone gray']].includes(c));
 for(const family of new Set(data.designs.map(r=>r.family))){
  const rows=data.designs.filter(r=>r.family===family);
  const start=reads;
  const photos=await Promise.all([...rows,rows[0]].map(api.getPhoto));
  assert.equal(reads-start,new Set(photos).size,family+' duplicate readbacks');
  const cold=reads;
  await Promise.all(rows.map(api.getPhoto));
  assert.equal(reads,cold,family+' cache miss')
 }
 console.log(file,data.designs.length,'designs, palettes, saved colors and photo cache passed')
}

// An entry shot and its bench must travel together in both lighting modes.
const studios=['space-age','rococo','greco-roman','kumiko','brutalist',...Array.from({length:8},(_,i)=>'C0'+(i+1))];
const images=new Set();
for(const studio of studios)for(const time of ['day','night'])for(const shot of ['','-entry']){
 const path=join(root,'hours/work',studio+'-'+time+shot+'.webp');
 const bytes=readFileSync(path);
 assert.equal(bytes.toString('ascii',8,12),'WEBP',path);
 assert.ok(bytes.length<300000,path);
 images.add(bytes.toString('base64'));
}
assert.equal(images.size,52,'Each workshop needs distinct day and night shots');
