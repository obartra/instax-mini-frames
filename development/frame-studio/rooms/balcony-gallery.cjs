// Match the baked gallery lighting to the facade palette at build time.
// Studio uses exact material IDs. Only the older WebPs lack part channels.
const sharp = require('sharp');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(process.env.DEST, '..');
const dir = path.join(root, 'mediterranean-balconies/media');
const planner = fs.readFileSync(path.join(root,'filaments/index.html'),'utf8');
const {colors,designs,plates} = JSON.parse(planner.match(/^const data=(.+);$/m)[1]);
const clamp = n => Math.max(0,Math.min(1,n));
async function render(file, areas) {
  const {data,info} = await sharp(file).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  const {width,height} = info;
  for (const {tile,target} of areas) {
    const w=tile<0?width:width/6, h=tile<0?height:height/7;
    const left=tile<0?0:tile%6*w, top=tile<0?0:Math.floor(tile/6)*h;
    for(let y=top;y<top+h;y++)for(let x=left;x<left+w;x++){
      const i=(y*width+x)*4;
      const r=data[i],g=data[i+1],b=data[i+2];
      // The original sunlit plaster is roughly RGB 220,194,150.
      // Exclude reddish tile, timber, sky, ironwork and neutral paper.
      const weight=clamp((g-b-7)/16)*clamp((r-g-2)/9)*clamp((g-b-(r-g)*.65)/11);
      if(!weight)continue;
      const light=(r+g+b)/564;
      for(let c=0;c<3;c++){
        const shaded=target[c]*Math.min(1,light)+(255-target[c])*clamp(light-1);
        data[i+c]=Math.round(data[i+c]*(1-weight)+shaded*weight);
      }
    }
  }
  await sharp(data,{raw:{width,height,channels:4}}).webp({quality:94}).toFile(file);
}
(async()=>{
  const tiles=[];
  for(const id of ['C02','C06','C08']){
    const row=designs.find(r=>r.key==='mediterranean-balconies-'+id);
    const target=Buffer.from(colors[row.recipe.Wall.split(',')[0]][0].slice(1),'hex');
    tiles.push({tile:plates.indexOf(row.key),target});
    for(const name of fs.readdirSync(dir).filter(n=>n.startsWith(id.slice(1)+'-')&&n.endsWith('.webp')))
      await render(path.join(dir,name),[{tile:-1,target}]);
  }
  if(tiles.some(a=>a.tile<0)) throw Error('Missing balcony gallery tile');
  await render(path.join(root,'filaments/fronts.webp'),tiles);
})();
