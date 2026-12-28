// The winding is the transparent part of the rendered lathe. The mask
// keeps the selected filament inside its silhouette at every camera angle.
export function drawer(grid,name,apply){
 function swap(slot,hex){
  let spool=slot.firstElementChild
  if(!spool){
   spool=document.createElement('i')
   slot.append(spool)
  }
  spool.style.setProperty('--spool',hex)
 }
 function paint(list){
  const slots=[...grid.children]
  list.forEach((hex,j)=>{
   let slot=slots[j]
   if(!slot){
    slot=document.createElement('button')
    grid.append(slot)
   }
   slot.ariaLabel=name(hex)
   slot.setAttribute('aria-pressed',String(j===0))
   slot.onclick=()=>apply(hex)
   swap(slot,hex)
  })
  for(const slot of slots.slice(list.length))slot.remove()
 }
 return {paint,swap}
}
