export const pathFile=i=>'paths/'+(i==='back'?'back':String(i+1).padStart(2,'0'))+'.bin'
export function decodePaths(buffer){
 const data=new DataView(buffer),layers=[]
 for(let pos=0;pos<data.byteLength;){
  const loops=data.getUint8(pos++),lines=[]
  let total=0,prev
  for(let l=0;l<loops;l++){
   for(let j=0;j<=(l?32:64);j++){
    const x=data.getInt16(pos,true)*.01,y=data.getInt16(pos+2,true)*.01
    pos+=4
    if(prev)total+=Math.hypot(x-prev.x,y-prev.y)*(j?1:.6)
    prev={x,y,d:total,travel:!j}
    lines.push(prev)
   }
  }
  layers.push({total,lines})
 }
 return layers
}
export function samplePath(layer,u){
 const {lines,total}=layer,d=total*u
 const n=Math.max(1,lines.findIndex(p=>p.d>=d))
 const a=lines[n-1],b=lines[n],s=(d-a.d)/(b.d-a.d||1)
 return {x:a.x+(b.x-a.x)*s,y:a.y+(b.y-a.y)*s,n,travel:b.travel}
}
