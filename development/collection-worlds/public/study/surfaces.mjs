// Display roughness for the materials shared by the rooms and workshop.
// Allow a collection to pick its own tint, relief and geometry.
export const finish=Object.freeze({
 cedar:.53, lacquer:.37, firedTile:.34, paper:.95, granite:.76,
 bark:.93, linen:.89, brushedSteel:.31, brass:.24, gilt:.29, satin:.38, chrome:.19, fan:.36, amber:.24
})
// Soft occlusion is evaluated when building a mesh or texture, never per frame.
export function contact(distance,radius,depth){
 const u=Math.min(1,Math.max(0,distance/radius))
 return 1-depth*(1-u)*(1-u)*(1+2*u)
}
export function vignette(ctx,x,y,radius,stops){
 const gradient=ctx.createRadialGradient(x,y,0,x,y,radius)
 for(const [at,color] of stops)gradient.addColorStop(at,color)
 ctx.fillStyle=gradient;ctx.fillRect(0,0,ctx.canvas.width,ctx.canvas.height)
}

// In surface units. Compact soft edge for a cove, reflected strip or window.
export const lightProfile=`
 float band(float offset,float width){
  float t=clamp(1.-abs(offset)/width,0.,1.);
  return t*t*(3.-2.*t);
 }
`
