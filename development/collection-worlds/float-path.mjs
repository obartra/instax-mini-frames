// Coordinates in the camera plane. The unseen return arc stays outside
// the viewport until it reaches the table or the top of the picture.
import {wrap} from './inertia.mjs'
const mix=(a,b,t)=>a+(b-a)*t
const clamp=x=>Math.min(1,Math.max(0,x))
function ease(x,a,b){
 const t=clamp((x-a)/(b-a))
 return t*t*(3-2*t)
}
export function stage(w,h){
 const wide=ease(w/h,.75,1.58)
 return {wide,cut:mix(.744,.81,wide)*h,gate:mix(.169,.348,wide)*w,
  span:Math.min(h*.221,w*.265),center:mix(.16,.309,wide)*w}
}
export function arc(i,pos,travel,w,h,layout){
 const {wide,gate,span,center}=layout
 const slot=wrap(2+pos-i+7.5)-7.5
 // An extended tangent at the top keeps the silhouette intact past the edge.
 const q=Math.max(-2.65,Math.min(2.7,slot+travel*mix(-4,.7,ease(slot,1,2))))
 const a=q*2*Math.PI/15,c=Math.cos(a),s=Math.sin(a)
 const through=ease(q,1,1.31)
 // Project a large inclined ring. The camera crops the upper arc.
 const seed=i*2.39996,free=1-through
 const x=mix(center+span*(1.84*(1-c)-.13*s+.081*Math.sin(seed+.8)),gate,through)
 const y=h*(mix(.383,.408,wide)+s*.604+Math.sign(q)*.16*Math.max(0,Math.abs(q)-1))+
  span*.022*Math.cos(seed)*free
 const z=.21+1.86*c-.58*s+.24*Math.sin(seed+.35)
 // Constant physical width at the upper boundary. Size varies with perspective.
 const diameter=span*(1+.135*(1-through))*Math.max(.74,(.82+.06*c+.034*Math.sin(seed))*4.38/(6.4-z))
 return {x,y,z,diameter,slot,q,turn:.61*Math.cos(a*5.9)+.19*s+.19*Math.sin(seed),
  tilt:.78*s-.08+.27*Math.cos(seed+.4),roll:.24*Math.cos(a*7)+s*.22+.19*Math.sin(seed-.9)}
}
// Damped oscillation about the center of mass. Each frame coasts about
// a slightly different axis and comes to rest without a pendulum pivot.
export function floatPose(i,age,kick,phase){
 const t=Math.max(0,age),a=i*2.39996,tail=1-ease(t,2.55,3.55)
 const k=ease(t,0,.2)*tail*Math.exp(-.71*t),j=tail*kick*Math.sin(8.6*t)*Math.exp(-3.4*t)
 return {bob:k*.038*Math.sin(3.7*t+a)+j*.056,
  yaw:k*.132*Math.sin(3.12*t+a)+j*.11,
  tilt:k*.098*Math.cos(3.85*t+a*.7)-j*.135,
  roll:k*.072*Math.sin(3.47*t+a+.35)+j*.09+phase*.056}
}

// Keep the selected frame in the socket throughout the handoff.
export function transfer(t){
 return {
  feed:ease(t,.34,.76),
  pop:1-ease(t,0,.26)+ease(t,.78,1),
  wide:1-ease(t,.56,1)
 }
}

// The far side moves upward from behind the desk and turns above the
// viewport. Match the near arc at rank four, outside the camera crop.
export function orbitPath(i,rank,travel,w,h,deck){
 const front=arc(i,i-Math.min(rank,4),travel,w,h,deck)
 if(rank<=4)return front
 const {span,crown,behind}=deck
 const phase=2.39996*i
 const depth=rank-5
 const t=ease(rank,4,5)
 const back=depth+travel*2.6
 const low=ease(back,1,2)
 const sweep=Math.sin(Math.PI*clamp(back))
 // Stay on the cabinet centerline until the frame clears the roof.
 // Turn back toward the front only above the case.
 const bend=Math.sin(Math.PI*.5*clamp(back))
 const x=behind+span*(.025*Math.sin(phase)+.065*sweep-.09*low)
 const top=Math.max(.06*h,crown-.14*span)
 const y=mix(top,.515*h,back)+.27*h*low+span*.018*Math.sin(phase+.5)
 const z=-1.48-1.06*bend-.55*sweep+.32*Math.cos(phase)
 const rear={
  x,y,z,diameter:span*4.80/(6.4-z),
  turn:mix(.54,-.61,ease(depth,0,1))+.16*Math.cos(phase),
  tilt:mix(-.48,.39,ease(depth,0,1))+.16*Math.sin(phase),
  roll:mix(.31,-.28,ease(depth,0,1))+.11*Math.sin(phase+.3)
 }
 for(const key of ['x','y','z','diameter','turn','tilt','roll']){
  const weight=key==='x'?ease(rank,4,4.72):t
  front[key]=mix(front[key],rear[key],weight)
 }
 return front
}
