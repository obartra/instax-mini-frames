// Collection mark for direct entry. Orb transitions keep the source scene visible.
// All artwork is inline so it can paint before the first network response.
function palaceVeil(host,night,reduced){
 const card=document.createElement('div')
 const center=night?'#192d48':'#1c483c',edge=night?'#070e1b':'#071913'
 card.style.cssText='position:absolute;inset:0;display:grid;place-items:center;overflow:hidden;pointer-events:none;z-index:15;background:radial-gradient(ellipse at 50% 45%,'+center+','+edge+' 84%);color:#e6cc98;text-align:center'
 // Two mirrored gilded tendrils trace outward beneath the collection mark.
 card.innerHTML=`<div role="status" aria-label="Loading Rococo" style="width:min(69vw,61vh,370px);transform:translateY(-4%)">
 <img src="/*GILT*/" alt="Rococo" style="display:block;width:100%;height:auto;aspect-ratio:3;filter:drop-shadow(0 5px 6px #0008)">
 <svg aria-hidden="true" viewBox="-150 -22 300 48" style="display:block;width:78%;margin:12px auto 0;overflow:visible">
 <defs><linearGradient id="gild" x2="0" y2="1"><stop stop-color="#fff5c3"/><stop offset=".46" stop-color="#dda44a"/><stop offset="1" stop-color="#8f5820"/></linearGradient></defs>
 <g fill="none" stroke="url(#gild)" stroke-width="1.8" stroke-linecap="round">
 ${[1,-1].map(side=>`<g transform="scale(${side} 1)">
 <path pathLength="100" d="M5 5 C29 23 48 -22 70 -4 C82 8 61 19 57 7 C55 0 64 -3 66 3 C67 6 64 7 63 5 M72 -2 Q91 14 112 0 Q129 -10 142 0 M30 4 Q40 17 51 9 M84 5 Q95 -9 104 -6"/>
 <path pathLength="100" stroke-width="1" d="M7 10 Q21 19 36 7 M32 2 Q40 -9 55 -12 M77 6 Q89 17 110 4"/>
 </g>`).join('')}
 </g><path fill="#f3c574" d="M0 -9 Q1 0 6 3 Q1 6 0 15 Q-1 6 -6 3 Q-1 0 0 -9"/></svg></div>`
 host.prepend(card)
 if(!reduced)for(const curl of card.querySelectorAll('path[pathLength]')){
  curl.style.strokeDasharray='100 100'
  curl.animate([{strokeDashoffset:100,opacity:.35},{strokeDashoffset:0,opacity:1,offset:.7},{strokeDashoffset:0,opacity:.25}],{duration:2300,iterations:Infinity,easing:'ease-in-out',direction:'alternate'})
 }
 let done=false
 return function dismiss(fade){
  if(done)return
  done=true
  if(!fade||reduced){card.remove();return}
  const timer=setTimeout(()=>card.remove(),900)
  const finish=()=>{clearTimeout(timer);card.remove()}
  card.animate([{opacity:1,transform:'scale(1)'},{opacity:0,transform:'scale(1.09)'}],
    {duration:600,easing:'cubic-bezier(.36,0,.26,1)',fill:'forwards'}).finished.then(finish,finish)
 }
}
