// Center-of-mass translation and independent attitude. An arrival starts
// off axis. A tap adds velocity to the current pose without moving its pivot.
const zero=()=>[0,0,0,0,0,0]
const clip=(x,l)=>Math.max(-l,Math.min(l,x))
export function drift(){
 let start=-Infinity,base=zero(),speed=zero(),duration=0
 function sample(time){
  const u=Math.max(0,(time-start)/duration)
  if(u>=1){start=-Infinity;return zero()}
  // Cubic approach with a soft brake, then one short corrective roll.
  const t=Math.min(1,u/.68),p=1-t
  const coast=p*p*(1+1.18*t),pulse=6.75*t*p*p
  const v=Math.max(0,(u-.51)/.49)
  const trim=Math.sin(2*Math.PI*v)*Math.sin(Math.PI*v)**2
  return base.map((x,i)=>{
   const tail=[.057,.048,.075,.18,.14,.24][i]
   return x*coast+speed[i]*pulse-(x+speed[i])*tail*trim
  })
 }
 return {
  sample,
  arrive(sign,time=performance.now(),length=840){
   base=[-.83*sign,.67,-1,.63,.97*sign,-.88*sign]
   speed=zero();start=time;duration=length
  },
  push(force,time=performance.now()){
   const before=sample(time),next=sample(time+1)
   const x=clip(force/2.95,1),z=Math.abs(x)
   base=before
   speed=[x,-.62*z,.91*z,-.8*z,-x,x].map((n,i)=>{
    const thrust=n+(next[i]-before[i])*66
    return clip(thrust,1.24-Math.min(1.24,Math.abs(before[i])))
   })
   start=time;duration=680
  },
  get active(){return start!==-Infinity},
  reset(){start=-Infinity}
 }
}
