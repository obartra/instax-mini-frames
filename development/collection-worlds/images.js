import origins from './origins.json'
const maps=new Map()
export const num=i=>String(i+1).padStart(2,'0')
export const still=i=>'rack/'+num(i)+'.webp'
export function image(src){
 const img=new Image()
 img.src=src
 return img.decode().then(()=>img)
}
export function printPhoto(img,wide,zoom=1,x=0,y=0,reuse){
 const cv=reuse||document.createElement('canvas')
 const w=reuse?cv.width:(wide?744:552),h=reuse?cv.height:(wide?552:744)
 if(!reuse){cv.width=w;cv.height=h}
 else cv.getContext('2d').clearRect(0,0,w,h)
 const scale=Math.max(w/img.width,h/img.height)*zoom
 cv.getContext('2d').drawImage(img,(w-img.width*scale)*(1+x)/2,(h-img.height*scale)*(1+y)/2,img.width*scale,img.height*scale)
 return cv
}
export async function preview(canvas,i,colors,source,wide,full=false,right=false){
 const token=canvas.ticket=Symbol()
 if(!maps.has(i))maps.set(i,image('relief/'+num(i)+'.png').then(img=>{
  const cv=document.createElement('canvas');cv.width=cv.height=400
  const c=cv.getContext('2d');c.drawImage(img,0,0);return c.getImageData(0,0,400,400).data
 }))
 const data=await maps.get(i)
 if(canvas.ticket!==token||!canvas.isConnected)return
 canvas.width=canvas.height=400
 const c=canvas.getContext('2d'),s=400/150,[x,y]=origins[i]
 const w=(wide?62:46)*s,h=(wide?46:62)*s
 c.save();c.translate(200-x*s,200+y*s)
 if(full){c.fillStyle='#fff8ea';c.fillRect(-(wide?(right?35:51):27)*s,-(wide?27:35)*s,(wide?86:54)*s,(wide?54:86)*s)}
 if(source)c.drawImage(source,-w/2,-h/2,w,h)
 c.restore()
 if(!full){
  const pix=c.getImageData(0,0,400,400),a=pix.data
  const pal=colors.map(v=>v.slice(1).match(/../g).map(k=>parseInt(k,16)))
  for(let j=0;j<a.length;j+=4){
   if(data[j]===255)continue
   if(!data[j]){a[j+3]=0;continue}
   const color=pal[data[j]-1]
   for(let k=0;k<3;k++)a[j+k]=color[k]*data[j+1]/200+data[j+2]
   a[j+3]=255
  }
  c.putImageData(pix,0,0)
 }
 canvas.style.background='none'
}
