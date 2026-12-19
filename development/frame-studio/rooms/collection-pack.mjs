import sharp from 'sharp';
const [src,dest]=process.argv.slice(2);
const layers=[];
for(const [i,size,left,top] of [[0,720,0,0],[1,360,720,0],...Array.from({length:8},(_,i)=>[i+2,288,288*(i%4),720+288*Math.floor(i/4)])]){
 layers.push({input:await sharp(src+'/'+i+'.png').resize(size).png().toBuffer(),left,top})
}
await sharp({create:{width:1152,height:1296,channels:4,background:'#0000'}}).composite(layers).webp({quality:79,alphaQuality:88,effort:5}).toFile(dest)
