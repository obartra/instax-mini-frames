import {printImage} from './study/film.mjs'
import {finish} from './study/surfaces.mjs?v=225'
import {Geometry,Attribute,Mesh,Standard,Plane,Group,Texture,Color} from './island-engine.js?v=222'
export const collection=[["Asanoha Faceted Wings", [7.0, 0.0, -0.288, 62.0, 46.0], "./japan/fuji.webp"], ["Goma Oblique Bands", [0.0, 7.0, -0.288, 46.0, 62.0], "./japan/torii.webp"], ["Senbon Transom", [7.0, 0.0, -0.288, 62.0, 46.0], "./japan/joinery.webp"], ["Masu Stepped Panels", [7.0, 0.0, -0.288, 62.0, 46.0], "./japan/koi.webp"], ["Kagome Hexagonal Halo", [7.0, 0.0, -0.288, 62.0, 46.0], "./japan/sakura.webp"], ["Tsumiishi Lattice", [0.0, 7.0, -0.288, 46.0, 62.0], "./japan/parasol.webp"], ["Izutsu Diamond Crossings", [7.0, 0.0, -0.288, 62.0, 46.0], "./japan/maple.webp"], ["Sakura Modular Screen", [0.0, 7.0, -0.288, 46.0, 62.0], "./japan/shiba.webp"]]
async function packet(){
 if(typeof DecompressionStream==='function'){
  try{
   const compressed=await fetch('./kumiko-packed.bin')
   if(compressed.ok)return await new Response(compressed.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
  }catch{/* Older browsers and stale edge caches can use the original. */}
 }
 const res=await fetch('./kumiko.bin')
 if(!res.ok)throw Error('Missing Kumiko geometry')
 return res.arrayBuffer()
}
export async function hang(group,request,renderer){
 const photos=collection.map(([, ,file])=>{
  const image=new Image();image.src=file
  return image.decode().then(()=>image,()=>null)
 })
 const bytes=await packet(),n=new DataView(bytes).getUint32(0,true)
 const models=JSON.parse(new TextDecoder().decode(new Uint8Array(bytes,4,n)))
 let cursor=4+n+n%2
 const paints=[0xfff0ce,0xbd7536,0x423e38].map((color,i)=>new Standard({color,roughness:[finish.paper,finish.cedar,.65][i],side:2}))
 const frames=[],portraits=[]
 for(const [index,parts] of models.entries()){
  const frame=new Group()
  const [name,[x,y,z,w,h],file]=collection[index]
  frame.name=name
  for(const [vertices,count,slot] of parts){
   const geo=new Geometry()
   const packed=new Int16Array(bytes,cursor,vertices*3),pos=new Float32Array(packed.length)
   for(let j=0;j<pos.length;j++)pos[j]=packed[j]/32000
   cursor+=vertices*6
   geo.setAttribute('position',new Attribute(pos,3))
   geo.setIndex(new Attribute(new Uint16Array(bytes,cursor,count),1));cursor+=count*2
   geo.computeVertexNormals()
   const part=new Mesh(geo,paints[slot].clone());part.castShadow=part.receiveShadow=true;frame.add(part)
  }
  const portrait=new Mesh(new Plane(w*.001,h*.001),new Standard({color:0xfff0ce}))
  portrait.position.set(x*.001,y*.001,z*.001)
  portraits.push(photos[index].then(image=>{
   if(!image)return false
   const texture=new Texture(printImage(image)),ratio=image.naturalWidth/image.naturalHeight
   texture.colorSpace='srgb';texture.repeat.set(Math.min(1,w/h/ratio),Math.min(1,ratio*h/w))
   texture.offset.set((1-texture.repeat.x)*.5,(1-texture.repeat.y)*.5)
   texture.needsUpdate=true;renderer?.initTexture?.(texture);portrait.material.map=texture;portrait.material.color.set(0xffffff);portrait.material.needsUpdate=true;request()
   return true
  }).catch(()=>false))
  frame.add(portrait);frame.scale.setScalar(2.94)
  frame.position.set((index%4-1.5)*.417,index<4?.205:-.205,0)
  group.add(frame);frames.push(frame)
  await new Promise(resolve=>requestAnimationFrame(resolve))
 }
 if(cursor!==bytes.byteLength)throw Error('Invalid Kumiko mesh packet')
 frames.painted=Promise.all(portraits).then(results=>results.every(Boolean))
 return frames
}
