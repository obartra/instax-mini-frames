import fs from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
const code=fs.readFileSync('louvre/wall-texture.js','utf8')
assert(fs.readFileSync('dist/study/atelier.js','utf8').includes(code))
assert(fs.existsSync('dist/study/salon/window-reserve.png'))
class Image {
 naturalWidth=1536
 naturalHeight=1024
 async decode(){if(this.src==='broken')throw Error('decode')}
}
class Texture{
 constructor(data,width,height){this.image={data,width,height}}
}
const document={createElement(){
 let img
 return {getContext:()=>({
  translate(){},scale(x,y){assert.equal(y,-1)},
  drawImage(t){img=t},
  getImageData(x,y,w,h){
   const data=new Uint8ClampedArray(w*h*4).fill(img.src==='blank'?0:170)
   if(img.src==='reserve')data.fill(0,0,data.length/4)
   return {data}
  }
 })}
}}
const load=vm.runInNewContext(code+';bf',{document,Image,Ui:Texture,ct:'srgb',Jt:1006,An:1008,phoneGPU:()=>true,console:{warn(){}}})
for(const src of ['broken','blank','opaque']){
 const img=Object.assign(new Image(),{src,dataset:{reserve:'reserve'},hasAttribute:()=>true,classList:{contains:()=>true}})
 const tex=await load(img)
 assert.equal(tex.image.width,1152)
 assert.equal(tex.image.data[3],0)
 assert.equal(tex.image.data.at(-1),170)
 assert(tex.generateMipmaps&&tex.needsUpdate)
 assert.equal(tex.colorSpace,'srgb')
}
