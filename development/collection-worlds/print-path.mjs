// Each color band gets equal travel, including very thin top coats.
// CAD elevations are absolute. Slicer layers count from the bottom of the part.
export function printPath(f, minZ, maxZ, fraction){
 const stops=[minZ,...f.levels,maxZ]
 // The source coordinates are hundredths of a millimeter. Float32 bounds
 // can round a whole layer just above an integer, adding a phantom pass.
 const end=Math.ceil((Math.round(maxZ*100)-Math.round(minZ*100)-18)/8)+1
 const n=stops.length-1
 const progress=Math.max(0,Math.min(1,fraction))*n
 const band=Math.min(n-1,Math.floor(progress))
 const u=progress-band
 const start=band?f.after[band-1]+1:1
 const last=f.after[band]??end
 return {
  band,
  elevation:stops[band]+(stops[band+1]-stops[band])*u,
  layer:Math.min(last,start+Math.floor(u*(last-start+1)))
 }
}
