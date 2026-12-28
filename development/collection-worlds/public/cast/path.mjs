// Gallery origin at -5, concrete at -5.115. Keep the assembled back
// at least .005 in front of it, even when a deep frame scales up.
export const mountDepth=(rear,scale)=>Math.max(0,-rear*scale-.110)
export const clamp=t=>Math.max(0,Math.min(1,t))
export const smooth=t=>clamp(t)**2*(3-2*clamp(t))
export const seal=2.28,open=2.35,hero=6
export const count=a=>hero+3*(a>1.16?5:3)
// Projected centre, depth, width and height in view units, entry and fall duration.
const loose=[
 [-.49,.32,1.22,.54,.38,.16,.87],
 [.41,-.36,1.49,.41,.42,.04,1.12],
 [-.365,-.23,2.83,.24,.22,.21,.92],
 [.37,.28,2.12,.33,.23,.49,.59],
 [-.035,.356,3.8,.098,.077,.48,.52],
 [.51,.04,3.21,.2,.17,.30,.68]
]
const mix=(l,r,s)=>l+(r-l)*s
// Accelerate into the drop, then brake briefly into a seated joint. No bounce.
function fall(t){
 const x=clamp(t)
 return x<.975?x*x/.975:1-(1-x)**2/.025
}
export function pier(i,a,t){
 const cols=(count(a)-hero)/3,k=i-hero,row=Math.floor(k/cols),col=k%cols
 const lead=i<hero
 let x,y,d,w,h,start,duration
 if(lead){
  ;[x,y,d,w,h,start,duration]=loose[i]
  w*=Math.min(1.48,a);h*=Math.min(1,a*1.65);x*=a
 }else{
  const seams=cols===3?[[0,.27,.68,1],[0,.43,.77,1],[0,.31,.59,1]]:[[0,.16,.39,.61,.79,1],[0,.22,.46,.66,.85,1],[0,.18,.35,.55,.72,1]]
  const edges=seams[row],l=edges[col],r=edges[col+1]
  x=((l+r)*.5-.5)*a;w=(r-l)*a*1.13
  y=[-.364,-.018,.348][row];h=[.376,.397,.407][row]
  d=1.02+.121*((k*7+row)%9)
  start=.73+row*.296+.083*((col*2+row)%cols)
  duration=1.61+row*.225+.16*((col*2+row)%cols)/(cols-1)-start
 }
 const u=fall((t-start)/duration),settle=smooth((t-start)/duration/.86)
 const exit=smooth((t-open-(lead?.02:(col%3)*.035+row*.045))/(lead?1.46:1.75))
 const side=x<0?-1:1,depth=d*(1+.18*(1-settle))
 const zThickness=lead?.24*d:.094*d
 const dy=(.74+h*.9-y)*(1-u)
 const yaw=(i%2?1:-1)*((lead?.42:.28)*(1-settle)+(lead?.2:0))*(1-exit)
 const tilt=(lead?.22:.16)*(1-settle)*(i%3===0?1:-1)*(1-exit)
 const targetX=lead?6.6:5.82
 const targetY=lead?(i%2?2.36:-2.36):(row-1)*1.925
 const targetZ=lead?-4+Math.floor(i/2)*1.46:-4.24+(col+.55)*3.2/cols
 return [mix(depth*(x+.035*side*(1-settle)),side*targetX,exit),mix(depth*(y+dy),targetY,exit),
  mix(-depth,targetZ,exit*exit),mix(depth*w,lead?.62:.5,exit),mix(depth*h,lead?.85:1.91,exit),
  mix(zThickness,lead?1.25:.72,exit),yaw,tilt,t-start-duration]
}
