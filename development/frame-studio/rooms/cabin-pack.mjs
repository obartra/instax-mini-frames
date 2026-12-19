// Pack transparent offline renders into independently decodable film strips.
// node rooms/cabin-pack.mjs /path/to/recordings /path/to/rooms/reel
import sharp from 'sharp';
import {mkdir} from 'node:fs/promises';
const [src,out]=process.argv.slice(2);
await mkdir(out,{recursive:true});
for(let i=0;i<43;){
 const count=i<40?4:1, width=450,height=560;
 const layers=[];
 for(let j=0;j<count;j++){
  const input=await sharp(src+'/'+(i+j)+'.png').resize(width,height).png().toBuffer();
  layers.push({input,top:0,left:j*width});
 }
 const sheet=sharp({create:{width:width*count,height,channels:4,background:'#00000000'}});
 await sheet.composite(layers).webp({quality:74,alphaQuality:85,effort:5}).toFile(out+'/'+i+'.webp');
 i+=count
}
// The straight-on still bridges the two rooms at full capture resolution.
await sharp(src+'/43.png').webp({quality:88,effort:5}).toFile(out+'/macro.webp');
