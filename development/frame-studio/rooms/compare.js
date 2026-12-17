async function compareSets(){
 const r=find('space-age-R08'),wrap=document.createElement('div');
 game.classList.remove('playing');playing=false;$('studio').hidden=true;document.body.append(wrap);wrap.id='proof';
 wrap.innerHTML=`<div class="proofHead"><b>INSTAX MINI FRAMES　 /　 SPACE AGE</b><a href="./?collection=space-age">Open the pilot ↗</a></div>
 <h1>Apollo Egg</h1>
 <div class="proofTools"><button id="aspectMode"></button><button id="angleMode">Change angle</button><button id="saveProof" disabled>Save pair ↓</button></div>
 <div id="pairs"><figure><figcaption><b>01　Before</b>　Illustrated backdrop</figcaption><canvas id="beforeShot" aria-label="Previous cockpit with Apollo Egg"></canvas></figure>
 <figure><figcaption><b>02　After</b>　Modeled cockpit</figcaption><canvas id="afterShot" aria-label="3D flight deck with Apollo Egg"></canvas></figure></div>
 <p id="proofInfo" role="status"></p><div id="offstage" aria-hidden="true"></div>`;
 let portrait=innerWidth<760||url().searchParams.has("portrait"),angle=false;
 const scratch=$('offstage'),pairs=$('pairs'),info=$('proofInfo');
 const before=$('beforeShot'),after=$('afterShot'),save=$('saveProof');
 const buttons=wrap.querySelectorAll('button');
 async function pair(){
  buttons.forEach(b=>b.disabled=true);
  $('aspectMode').textContent=portrait?'Landscape':'Portrait';
  pairs.classList.toggle('portrait',portrait);info.textContent='Rendering both views…';
  const width=portrait?540:960,height=portrait?1080:540;
  scratch.style.width=width+'px';scratch.style.height=height+'px';
  try{
   const image=new Image();image.src='plates/'+(portrait?'cd52':'f47b')+'.webp';
   const [,tex]=await Promise.all([loadViewer(),getPhoto(r),image.decode()]);
   for(const canvas of [before,after]){
    const old=canvas===before;
    const turn=await window.turnFrame(scratch,assets[r.key],hexes(idmap(r)),tex.c,{chapter:0,file:r.key+'.glb',rich:!portrait&&!phone.matches,original:old,proof:true});
    canvas.width=width;canvas.height=height;
    const ctx=canvas.getContext('2d');
    if(old)ctx.drawImage(image,3,3,image.width/(portrait?3:1)-6,image.height/2-6,0,0,width,height);
    turn.still(ctx,angle?.46:0,angle?-.31:0);
    window.dropFrame();scratch.replaceChildren()
   }
   info.textContent='Same frame, colors, camera and pose. Both views use the '+((portrait||phone.matches)?'mobile':'desktop')+' rendering settings.';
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
 ctx.fillText('01    BEFORE    /    APOLLO EGG',20,38);ctx.fillText('02    AFTER    /    APOLLO EGG',w+28,38);
 ctx.drawImage(before,0,60);ctx.drawImage(after,w+8,60);
 const a=document.createElement('a');a.download='Apollo-Egg-comparison.png';c.toBlob(blob=>{if(!blob)return;const src=URL.createObjectURL(blob);a.href=src;wrap.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(src),60000)})
 };
 await pair()
}
if(url().searchParams.has('compare')){compareSets();return}
