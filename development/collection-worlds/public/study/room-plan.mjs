// Repeated bearings stay unwrapped. Only the index wraps at the entrance.
export function loop(stops){
 const count=stops.length
 if(!count||new Set(stops).size!==count)throw Error('Use distinct stops')
 const wrap=i=>(i%count+count)%count
 return {
  name:t=>stops[wrap(Math.round(t))],
  bearing:t=>t*2*Math.PI/count,
  target(t,name){
   const i=stops.indexOf(name)
   if(i<0)throw Error('Unregistered stop '+name)
   return i+count*Math.round((t-i)/count)
  },
  next:(t,dir)=>dir>0?Math.floor(t+.045)+1:Math.ceil(t-.045)-1
 }
}
export const others=(worlds,current)=>worlds.filter(w=>w.id!==current&&!w.aliases?.includes(current))
export const budgets={pixelCount:1550000,previewPixels:180000,previewTriangles:4500,wallTriangles:150000}
// Keep the entire hatch and mail tube below the shelf. Normalized to
// viewport height so the projected meshes and DOM hit areas agree.
export function stationShelf(a){
 const tall=a<=1.04
 const radius=tall?Math.min(.16*a,.106):Math.min(.10*a,.139)
 const offset=tall?Math.min(.23*a,.23):Math.min(.36*a,.49)
 const y=tall?.20:.30
 return {radius,offset,y,cubeY:tall?.412:y,diameter:tall?Math.min(.285*a,.17):1.84*radius}
}
export function slot(host,w,h,target='brutalist'){
 const dir=target==='greco-roman'?1:-1
 if(host==='study'){
  const {offset,cubeY,diameter}=stationShelf(w/h)
  return [w/2+dir*offset*h*(w/h<=1.04?1:1/3),cubeY*h,diameter*h]
 }
 if(host==='island'){
  // Both the WebGL globes and the two iframe previews share these seats.
  const outside=target==='study'||target==='rococo'
  const side=outside?(target==='study'?-1:1):dir
  if(w/h<1.23){
   const d=Math.max(44,Math.min(w*.199,h*.12))
   return [w*(.5+(outside?.36:.12)*side),Math.max(h*.17,68+d/2),d]
  }
  const d=Math.max(44,Math.min(w*.188,h*.238))
  return [w*(.5+.375*side),outside?h*.64:Math.max(h*.314,64+d/2),d]
 }
 if(host==='rococo'){
  if(w<h)return [w*(.268+dir*.126),h*.608,w*.21]
  return [w*(.264-dir*.102),h*.65,Math.min(w*.166,h*.23)]
 }
 return [w/2+1.5*Math.min(w*.245,h*.317),h*.49,Math.min(w*.218,h*.277)]
}
