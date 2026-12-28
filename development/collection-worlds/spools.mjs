// Keep the slicer's order independent of the unique physical reels.
export function spoolPlan(bands){
 const colors=[],slots=new Map()
 const steps=bands.map(value=>{
  const hex=value.toUpperCase()
  if(!slots.has(hex)){
   colors.push(hex)
   slots.set(hex,colors.length)
  }
  return slots.get(hex)
 })
 return {colors,steps}
}

// A reel represents one filament, even when a later band reuses it.
// A hit on the frame itself targets only that physical band.
export function replaceInk(palette,band,wholeReel,color){
 const selected=palette[band].toLowerCase()
 return palette.map((ink,n)=>n===band||(wholeReel&&ink.toLowerCase()===selected)?color:ink)
}
