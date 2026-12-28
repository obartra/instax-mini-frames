// Continuous frame positions, in frames and seconds. Keep the unwrapped value
// across the 15/1 boundary so a reversal never takes the long way around.
export const wrap=(x,n=15)=>((x%n)+n)%n
export const nearest=(x,i)=>Math.round(x+wrap(i-x+7.5)-7.5)
export function landing(x,speed){
 return Math.round(x+Math.max(-.85,Math.min(.85,speed*.048)))
}
export function glide(x,v,target,seconds,rate=15){
 const delta=x-target,k=v+rate*delta,d=Math.exp(-rate*seconds)
 return [target+(delta+k*seconds)*d,(v-rate*k*seconds)*d]
}

// Integrated cosine acceleration and deceleration with a constant-speed middle.
export function cruiseAt(u,speed){
 const r=.24,c=(1-speed*r/2)/(1-r)
 const area=x=>(x-r*Math.sin(Math.PI*x/r)/Math.PI)/2
 return u<r?speed*u+(c-speed)*area(u):
  u>1-r?1-c*area(1-u):c*(u-r/2)+speed*r/2
}
