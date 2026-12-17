async function compareSets(){
 const r=find('space-age-R08'),wrap=document.createElement('div');
 game.classList.remove('playing');playing=false;$('studio').hidden=true;document.body.append(wrap);wrap.id='proof';
 wrap.innerHTML=`<div class="proofHead"><b>INSTAX MINI FRAMES　 /　 SPACE AGE</b><a href="./?collection=space-age">Open the pilot ↗</a></div>
 <h1>Apollo Egg</h1>
 <div class="proofTools"><button id="aspectMode"></button><button id="angleMode">Change angle</button><button id="saveProof" disabled>Save pair ↓</button></div>
 <div id="pairs"><figure><figcaption><b>01　Concept art</b></figcaption><canvas id="beforeShot" aria-label="Zero-G Breakfast concept art"></canvas></figure>
 <figure><figcaption><b>02　Live 3D</b></figcaption><canvas id="afterShot" aria-label="Zero-G Breakfast with Apollo Egg"></canvas></figure></div>
 <p id="proofInfo" role="status"></p><div id="offstage" aria-hidden="true"></div>`;
 let portrait=!url().searchParams.has("wide"),angle=false;
 const scratch=$('offstage'),pairs=$('pairs'),info=$('proofInfo');
 const before=$('beforeShot'),after=$('afterShot'),save=$('saveProof');
 const buttons=wrap.querySelectorAll('button');
 async function pair(){
  buttons.forEach(b=>b.disabled=true);
  $('aspectMode').textContent=portrait?'Landscape':'Portrait';
  pairs.classList.toggle('portrait',portrait);info.textContent='Rendering both views…';
  const width=portrait?720:960,height=portrait?900:540;
  scratch.style.width=width+'px';scratch.style.height=height+'px';
  try{

   const [,tex]=await Promise.all([loadViewer(),getPhoto(r)]);
   for(const canvas of [before,after]){
    if(canvas===before){
     const ref=await imageLoad('concept.webp');canvas.width=width;canvas.height=height;
     const ctx=canvas.getContext('2d');ctx.fillStyle='#160e0b';ctx.fillRect(0,0,width,height);
     ctx.drawImage(ref,(width-height*.8)/2,0,height*.8,height);continue
    }
    await tint(pic,r,idmap(r),0);
    const turn=await window.turnFrame(scratch,assets[r.key],hexes(idmap(r)),tex.c,{chapter:0,poster:pic,file:r.key+'.glb',rich:!portrait&&!phone.matches,proof:true});
    canvas.width=width;canvas.height=height;
    const ctx=canvas.getContext('2d');
    turn.still(ctx,angle?.46:0,angle?-.31:0);
    window.dropFrame();scratch.replaceChildren()
   }
   info.textContent='Apollo Egg uses the printable model with '+((portrait||phone.matches)?'mobile':'desktop')+' rendering settings.';
   buttons.forEach(b=>b.disabled=false)
  }catch(err){info.textContent='Could not render both views. Open with WebGL 2 enabled and reload.';window.dropFrame?.()}
 }
 $('aspectMode').onclick=()=>{portrait=!portrait;pair()};
 $('angleMode').onclick=()=>{angle=!angle;pair()};
 save.onclick=()=>{
 const c=document.createElement('canvas'),w=before.width;
 c.width=2*w+8;c.height=before.height+60;
 const ctx=c.getContext('2d');ctx.fillStyle='#081017';ctx.fillRect(0,0,c.width,c.height);
 ctx.font='bold 22px Arial';ctx.fillStyle='#fff6df';
 ctx.fillText('01    CONCEPT    /    APOLLO EGG',20,38);ctx.fillText('02    LIVE 3D    /    APOLLO EGG',w+28,38);
 ctx.drawImage(before,0,60);ctx.drawImage(after,w+8,60);
 const a=document.createElement('a');a.download='Apollo-Egg-comparison.png';c.toBlob(blob=>{if(!blob)return;const src=URL.createObjectURL(blob);a.href=src;wrap.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(src),60000)})
 };
 await pair()
}
if(url().searchParams.has('compare')){compareSets();return}
