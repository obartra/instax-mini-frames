export function layout(w,h,bar){
 const cols=w>=h?5:3, rows=15/cols
 const top=Math.max(9,h*.025),available=h-top-bar-6
 const width=Math.min(w*.965/cols,available/rows*1.38)
 const height=Math.min(available/rows,width*1.36)
 const font=Math.max(10,Math.min(16,width/10.45,height*.122))
 const diameter=Math.min(width*.77,(height-font-13)*.86)
 const cells=Array.from({length:15},(_,i)=>{
  const col=i%cols,row=Math.floor(i/cols)
  return {x:w*.5+(col-(cols-1)*.5)*width,
   y:top+available*.5+(row-(rows-1)*.5)*height-(font+4)*.5,
   diameter,delay:.14*(row+col)/(cols+rows-2)}
 })
 return {cols,width,height,font,cells}
}
