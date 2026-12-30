// Fixed in print space. Never animate grain or re-expose a restored print.
const prints=new WeakMap()
export function expose(data,w,h){
 let seed=7399
 for(let y=0,i=0;y<h;y++){
  const v=(2*y+1)/h-1
  for(let x=0;x<w;x++,i+=4){
   const u=(2*x+1)/w-1,r=data[i],g=data[i+1],b=data[i+2]
   const l=(.25*r+.65*g+.10*b)/255
   const edge=u*u+v*v
   const gain=.925-.025*edge*edge
   const grain=((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296-.5)*7
   const lift=grain+17*l*(1-l)
   data[i]=r*gain+lift+12+5*l
   data[i+1]=g*gain+lift+17-5*l
   data[i+2]=b*gain+lift+22-22*l
  }
 }
}
export function develop(canvas){
 const {width:w,height:h}=canvas,ctx=canvas.getContext('2d')
 const im=ctx.getImageData(0,0,w,h)
 expose(im.data,w,h)
 ctx.putImageData(im,0,0)
 return canvas
}
export function printImage(img){
 if(!img||!img.width||typeof document==='undefined')return img
 if(prints.has(img))return prints.get(img)
 const c=document.createElement('canvas')
 c.width=img.naturalWidth||img.width;c.height=img.naturalHeight||img.height
 c.getContext('2d',{willReadFrequently:true}).drawImage(img,0,0)
 develop(c);prints.set(img,c);prints.set(c,c)
 return c
}
