async function bf(s){
 // Keep a stable pixel source through delayed uploads and context restores.
 // The window's alpha cutout must survive both the main and reserve decode.
 for(const candidate of [s,s.dataset.reserve]){
  if(!candidate)continue
  const probe=document.createElement('canvas')
  try{
   const image=typeof candidate==='string'?new Image():candidate
   if(image!==candidate)image.src=candidate
   await image.decode()
   if(!image.naturalWidth)continue
   const mobile=phoneGPU()
   const limit=mobile?(s.classList.contains('plate')?1152:1536):24
   const width=probe.width=Math.min(image.naturalWidth,limit)
   const height=probe.height=Math.max(1,Math.round(width*image.naturalHeight/image.naturalWidth))
   const ctx=probe.getContext('2d',{willReadFrequently:true})
   ctx.translate(0,height);ctx.scale(1,-1)
   ctx.drawImage(image,0,0,width,height)
   const pixels=ctx.getImageData(0,0,width,height).data
   let lit=0,clear=0
   for(let y=0;y<16;y++)for(let x=0;x<24;x++){
    const i=4*(Math.floor((y+.5)*height/16)*width+Math.floor((x+.5)*width/24))
    if(pixels[i+3]<64)clear++
    else if(Math.max(pixels[i],pixels[i+1],pixels[i+2])>22)lit++
   }
   if(lit<12||(s.hasAttribute('data-window')&&clear<4))continue
   if(!mobile)return ya(image)
   const tex=new Ui(new Uint8Array(pixels.buffer),width,height)
   tex.colorSpace=ct
   tex.magFilter=Jt;tex.minFilter=An;tex.generateMipmaps=true
   tex.needsUpdate=true
   return tex
  }catch(error){console.warn('Retrying room texture',error)}
  finally{probe.width=probe.height=1}
 }
 return null
}
