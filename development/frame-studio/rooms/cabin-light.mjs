// The plates share a camera. Sweep the shadow across the room, with the
// last direct light at the planet's limb and a delayed pool from the lamp.
export function cabinLight(load,request,reduce){
 const button=document.getElementById('light'),dark=matchMedia('(prefers-color-scheme:dark)');
 let manual;
 try{manual=sessionStorage.getItem('studio-light')}catch{}
 let night=manual?manual==='night':dark.matches,value=+night,start=value,then=0,ticket=0;
 const sets=['orbit','bench'].map(id=>{
  const box=document.getElementById(id),canvas=document.createElement('canvas');
  const mask=document.createElement('canvas');
  return {box,canvas,mask,ctx:canvas.getContext('2d'),ink:mask.getContext('2d')}
 });
 function glow(ctx,x,y,r,color,opacity,stretch=1){
  ctx.save();ctx.globalCompositeOperation='screen';ctx.globalAlpha=opacity;
  ctx.translate(x,y);ctx.scale(1,stretch);
  const g=ctx.createRadialGradient(0,0,0,0,0,r);
  g.addColorStop(0,color);g.addColorStop(.25,color+'75');g.addColorStop(1,color+'00');
  ctx.fillStyle=g;ctx.fillRect(-r,-r,r*2,r*2);ctx.restore()
 }
 function paint(set){
  const {ctx,ink,canvas,mask,day,midnight,wide,desk}=set;
  if(!day||!midnight)return;
  const w=canvas.width,h=canvas.height;
  ctx.drawImage(value===1?midnight:day,0,0);
  if(value===0||value===1)return;
  ink.globalCompositeOperation='source-over';ink.drawImage(midnight,0,0);
  const x=1.55*value-.28,g=ink.createLinearGradient(0,h*.27,w,h*.73);
  for(let i=0;i<=24;i++){
   const f=Math.max(0,Math.min(1,.5+(x-i/24)*1.74));
   g.addColorStop(i/24,'rgba(0,0,0,'+(f*f*(3-2*f))+')')
  }
  ink.globalCompositeOperation='destination-in';ink.fillStyle=g;ink.fillRect(0,0,w,h);
  ctx.drawImage(mask,0,0);
  const sun=Math.sin(Math.PI*Math.min(1,value/.78))**2,lamp=Math.sin(Math.PI*value)**2;
  if(!desk){
   const sx=w*(wide?.233:.275),sy=h*((wide?.288:.311)+.085*(value-.375));
   glow(ctx,sx,sy,w*(wide?.22:.34),'#ff7324',.81*sun);
   glow(ctx,sx,sy,w*.35,'#ffbe68',.72*sun,.065);
   glow(ctx,sx,h*.83,w*.12,'#ff9736',.38*sun,1.9);
   if(value<.42){
    ctx.fillStyle='rgba(255,251,217,'+sun*(1-Math.max(0,value-.37)*20)+')';
    ctx.beginPath();ctx.arc(sx,sy,w*(wide?.009:.017),0,Math.PI*2);ctx.fill()
   }
  }
  glow(ctx,w*(desk?.778:wide?.65:.735),h*(desk?.1:wide?.077:.218),w*.26,'#ffa23e',.56*lamp);
  if(desk)glow(ctx,w*.55,h*.62,w*.31,'#ffab4a',.6*lamp,.37)
 }
 let orientation;
 async function sync(){
  const wide=innerWidth>=innerHeight;
  if(orientation===wide)return;
  orientation=wide;const id=++ticket;
  await Promise.all(sets.map(async(s,i)=>{
   const src='hours/'+(i?'bench':wide?'orbit':'tall');
   const [day,midnight]=await Promise.all(['day','night'].map(mode=>load(src+'-'+mode+'.webp')));
   if(id!==ticket||!day||!midnight)return;
   Object.assign(s,{day,midnight,wide,desk:i});
   for(const c of [s.canvas,s.mask]){c.width=day.naturalWidth;c.height=day.naturalHeight}
   paint(s);s.box.replaceChildren(s.canvas);request()
  }))
 }
 function switchTo(next){
  night=next;start=value;then=performance.now();
  button.textContent=night?'☾':'☼';
  button.setAttribute('aria-label',night?'Switch to daylight':'Switch to night');
  request()
 }
 button.onclick=()=>{
  manual=night?'day':'night';
  try{sessionStorage.setItem('studio-light',manual)}catch{}
  switchTo(!night)
 };
 dark.onchange=()=>{if(!manual)switchTo(dark.matches)};
 addEventListener('resize',sync);sync();switchTo(night);
 return now=>{
  if(value===+night)return value;
  const t=reduce.matches?1:Math.max(0,Math.min(1,(now-then)/1560));
  value=t===1?+night:start+(+night-start)*t*t*(3-2*t);
  sets.forEach(paint);if(t<1)request();
  return value
 }
}
