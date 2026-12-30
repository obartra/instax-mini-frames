// Fixed stock. Only the cut and its bevel change between titles.
export function inscription(surface, invalidate) {
 const W=1080,H=144
 const stock=document.createElement('canvas')
 for(const c of [surface,stock]){c.width=W;c.height=H}
 const b=stock.getContext('2d'), ctx=surface.getContext('2d')
 const brass=b.createLinearGradient(0,0,W,200)
 ;['#86522b','#d9ae69','#f2d89b','#b98b49','#dbb26e','#87522b'].forEach((v,i)=>brass.addColorStop(i/5,v))
 b.fillStyle=brass;b.fillRect(0,0,W,H)
 let seed=127
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 for(let i=0;i<6600;i++){
  b.fillStyle=rnd()<.5?'#40200414':'#fff7db1a'
  b.fillRect(rnd()*1200-120,rnd()*H,4+rnd()*116,.7)
 }
 for(const [inset,width,color] of [[2,5,'#4e2c13'],[6,4,'#ffe7aa'],[14,2,'#633919'],[17,2,'#ffe1a3']]){
  b.strokeStyle=color;b.lineWidth=width;b.strokeRect(inset,inset,W-2*inset,H-2*inset)
 }
 for(const x of [51,W-51]){
  const stud=b.createRadialGradient(x-4,66,1,x,72,13)
  ;['#ffefbf','#dca961','#503111','#ffe6ab'].forEach((v,i)=>stud.addColorStop(i/3,v))
  b.fillStyle=stud;b.beginPath();b.arc(x,72,13,0,Math.PI*2);b.fill()
  b.save();b.translate(x,72);b.rotate(x===51?.68:-.32);b.fillStyle='#422914';b.fillRect(-8,-2,16,4);b.restore()
 }
 let title='',raf=0,amount=1
 function cut(r){
  amount=r;ctx.drawImage(stock,0,0)
  ctx.save();ctx.textAlign='center';ctx.font='600 66px Georgia, serif';ctx.letterSpacing='4px'
  const text=title.toUpperCase(), width=Math.min(892,ctx.measureText(text).width)
  const edge=(W-width)/2+(width+44)*r
  ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(edge,0);ctx.lineTo(edge-44,H);ctx.lineTo(0,H);ctx.clip()
  for(const [x,y,c] of [[2,4,'#ffecb6'],[-1,-2,'#331a09'],[0,0,'#49290e']]){
   ctx.fillStyle=c;ctx.fillText(text,W/2+x,95+y,892)
  }
  ctx.restore();invalidate()
 }
 return (next,animate)=>{
  if(next===title&&!raf)return
  cancelAnimationFrame(raf);raf=0
  if(!animate||!title){title=next;cut(1);return}
  const start=performance.now(),from=amount,erase=title===next?0:175*from
  function tick(now){
   const elapsed=Math.max(0,now-start)
   if(elapsed<erase)cut(from*(1-elapsed/erase))
   else {title=next;cut(Math.min(1,(elapsed-erase)/340+(erase?0:from)))}
   raf=elapsed<erase||amount<1?requestAnimationFrame(tick):0
  }
  raf=requestAnimationFrame(tick)
 }
}
