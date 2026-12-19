const $=id=>document.getElementById(id);
const {models,colors}=JSON.parse($('catalog').textContent);
const stock=Object.entries(colors).map(([name,hex])=>({name,hex}));
const valid=c=>typeof c?.name==='string'&&/^#[a-f0-9]{6}$/i.test(c.hex);
function read(storage,key,fallback){
 try{return JSON.parse(window[storage].getItem(key))??fallback}catch{return fallback}
}
const saved=read('localStorage','instax-planner-v1',{}).stock;
const owned=Array.isArray(saved)?saved.filter(valid):[];
const choices=[...owned,...stock.filter(c=>!owned.some(s=>s.hex===c.hex))];
const defaults=g=>({name:g.replace(/^back:/,''),hex:colors[g.replace(/^back:/,'')]});
const drawings=new Map();
const kit=new Map();
const rgb=h=>h.slice(1).match(/../g).map(x=>parseInt(x,16));
function palette(key){
 const old=read('sessionStorage','room-trials',{}),mode=read('localStorage','studio-mode','design');
 const map=(mode==='trial'?old.trials?.[key]:null)??(['shelf','trial'].includes(mode)?old.shelfEdits?.[key]:null);
 return Object.fromEntries(models[key].groups.map(g=>[g,valid(map?.[g])?map[g]:defaults(g)]))
}
function save(key,map){
 try{
  const state=read('sessionStorage','room-trials',{});
  const mode=read('localStorage','studio-mode','design');
  if(mode!=='trial')state.priorMode=mode;
  state.trials??={};state.trials[key]=map;
  sessionStorage.setItem('room-trials',JSON.stringify(state));
  localStorage.setItem('studio-mode','"trial"');
  return true
 }catch{return false}
}
// Each product PNG contains the original printable material IDs, shading and
// photo coordinates. Decode once per design, never during the scroll loop.
function mask(key){
 if(!drawings.has(key)){
  const img=new Image();img.src=key+'0.png';
  drawings.set(key,img.decode().then(()=>{
   const sheet=document.createElement('canvas');
   sheet.width=sheet.height=img.width;
   const ctx=sheet.getContext('2d');ctx.drawImage(img,0,0);
   const image=ctx.getImageData(0,0,img.width,img.width);
   const data=image.data;
   let left=img.width,top=img.height,right=0,bottom=0;
   for(let j=0;j<data.length;j+=4){
    if(!data[j+3])continue;
    const x=(j/4)%img.width,y=Math.floor(j/4/img.width);
    left=Math.min(left,x);right=Math.max(right,x);
    top=Math.min(top,y);bottom=Math.max(bottom,y)
   }
   return {image,left,top,w:right-left+1,h:bottom-top+1}
  }))
 }
 return drawings.get(key)
}
export function customArt(key){return kit.get(key)}
export function jukebox(collection,load,request,reduced,open,launch){
 const frames=collection.frames,guide=$('guide'),machine=$('machine');
 const sections=[$('proofs'),$('materials'),$('assembly')],keys=[...$('keys').children];
 const backImage=load('reel/42.webp');
 const images=[],maps=frames.map(f=>palette(f.key)),undos=frames.map(()=>[]),cache=[];
 let index=7,tab=0,slot=0,angle=0,busy=false,transition=0;
 let stage,loading;
 function syncStage(){stage?.update(index,tab,slot,angle)}
 function prepare(){
  if(loading)return loading;
  if(!window.WebGL2RenderingContext)return Promise.resolve();
  loading=new Promise((resolve,reject)=>{
   const script=document.createElement('script');
   script.src='jukebox-stage.js?v=73';
   script.onload=resolve;script.onerror=reject;document.head.append(script)
  }).then(()=>window.buildJukebox({frames,models,maps,reduce:reduced,load,fail:()=>{
   stage?.close();stage=null;frames.forEach((_,i)=>{if(!cache[i])refresh(i)})
  }})).then(value=>{stage=value;syncStage()}).catch(()=>{stage=null});
  return loading
 }
 $('manual').addEventListener('pointerenter',prepare,{once:true});
 $('manual').addEventListener('touchstart',prepare,{passive:true,once:true});
 if(!navigator.connection?.saveData)setTimeout(prepare,1200);
 const fly=(el,steps,duration=540)=>el.animate(steps,{duration:reduced.matches?0:duration,easing:'cubic-bezier(.22,.74,.22,1)'});
 const photos=['holiday.webp','reel/collection/coast.webp'].map(url=>load(url).then(img=>{
  if(!img)return;
  const box=document.createElement('canvas');box.width=box.height=256;
  const ctx=box.getContext('2d');ctx.drawImage(img,0,0,256,256);return ctx.getImageData(0,0,256,256).data
 }));
 async function render(i){
  const {key,photo,size}=frames[i],wide=photo[2]>photo[3];
  const map=maps[i];
  const [{image,left,top,w,h},print,back]=await Promise.all([mask(key),photos[+wide],backImage]);
  if(maps[i]!==map)return;
  const sheet=document.createElement('canvas');sheet.width=sheet.height=image.width;
  const ctx=sheet.getContext('2d'),data=new ImageData(new Uint8ClampedArray(image.data),image.width,image.height);
  const p=data.data,paints=models[key].groups.map(g=>rgb(map[g].hex));
  for(let j=0;j<p.length;j+=4){
   if(!p[j+3])continue;
   const id=p[j];
   if(id===254&&print){
    const n=4*(p[j+1]+256*p[j+2]);p[j]=print[n];p[j+1]=print[n+1];p[j+2]=print[n+2]
   }else if(id===255||!paints[id-1]){p[j]=252;p[j+1]=248;p[j+2]=239}
   else{
    const light=p[j+1]/150,color=paints[id-1];
    for(let c=0;c<3;c++)p[j+c]=color[c]*Math.min(light,1)+(255-color[c])*Math.max(0,light-1)*.47
   }
  }
  const canvas=images[i],preview=canvas.getContext('2d');
  ctx.putImageData(data,0,0);
  preview.clearRect(0,0,canvas.width,canvas.height);
  const z=Math.min((canvas.width-12)/w,(canvas.height-15)/h);
  preview.drawImage(sheet,left,top,w,h,(canvas.width-w*z)/2,(canvas.height-h*z)/2,w*z,h*z);
  if(Object.keys(map).some(g=>map[g].hex!==defaults(g).hex)){
   for(let j=0;j<p.length;j+=4)if(image.data[j]===254||image.data[j]===255)p[j+3]=0;
   ctx.putImageData(data,0,0);
   const front=document.createElement('canvas');front.width=front.height=720;
   front.getContext('2d').drawImage(sheet,left,top,w,h,360*(1-size[0]),360*(1-size[1]),size[0]*720,size[1]*720);
   const rear=document.createElement('canvas');rear.width=rear.height=360;
   const pen=rear.getContext('2d');
   if(back){
    pen.translate(180,180);if(wide)pen.rotate(Math.PI/2);
    const span=360*Math.min(...photo.slice(2))/.3008;
    pen.drawImage(back,-span*.402,-span/2,span*.804,span);
    pen.globalCompositeOperation='source-atop';pen.fillStyle=map['back:Charcoal'].hex;pen.globalAlpha=.86;
    pen.fillRect(-180,-180,360,360)
   }
   kit.set(key,{front,rear})
  }else kit.delete(key);
  if(index===i)copy();
  collection.invalidate();request()
 }
 function refresh(i){
  cache[i]=render(i).catch(()=>{images[i].replaceWith(document.createTextNode(frames[i].title))})
 }
 function copy(){
  for(const box of [$('sample'),$('face')]){
   const c=images[index].cloneNode();c.getContext('2d').drawImage(images[index],0,0);box.replaceChildren(c)
  }
 }
 const num=i=>String(i+1).padStart(2,'0');
 frames.forEach((f,i)=>{
  const btn=document.createElement('button'),canvas=images[i]=document.createElement('canvas');
  canvas.width=360;canvas.height=260;
  btn.title=f.title;btn.setAttribute('aria-label',f.title);btn.dataset.num=num(i);btn.append(canvas);
  btn.onclick=()=>{tune(i);exit(true)};
  $('proofs').append(btn);
  if(Object.keys(maps[i]).some(g=>maps[i][g].hex!==defaults(g).hex))refresh(i)
 });
 function spool(box,c,label,pressed,action){
  const btn=document.createElement('button'),disc=document.createElement('i');
  disc.style.setProperty('--ink',c.hex);
  btn.append(disc,label);btn.title=c.name;btn.setAttribute('aria-label',[label,c.name].join(' ').trim());
  btn.setAttribute('aria-pressed',pressed);btn.onclick=action;box.append(btn)
 }
 function change(map,undo=false){
  if(!undo)undos[index].push(maps[index]);
  maps[index]=map;refresh(index);update();
  if(!save(frames[index].key,map))$('readout').textContent='Storage unavailable · Preview only';
  fly($('sample'),[{transform:'rotateY(-16deg) scale(.92)'},{transform:'none'}],320)
 }
 function update(){
  const {title,key,photo}=frames[index],{groups,recipe}=models[key],map=maps[index];
  const wide=photo[2]>photo[3],g=groups[slot],current=map[g];
  const unique=[...new Set(groups.map(k=>map[k].hex.toUpperCase()))];
  const missing=unique.filter(hex=>!owned.some(s=>s.hex.toUpperCase()===hex)).length;
  const info=unique.length+' spool'+(unique.length===1?'':'s')+(owned.length?' · '+(missing?missing+' to add':'All on hand'):' · PLA');
  $('readout').textContent=num(index)+' / 15　'+title+'　·　'+(wide?'Landscape':'Portrait');
  [...$('proofs').children].forEach((b,i)=>b.setAttribute('aria-current',i===index));
  document.querySelectorAll('.tuner b').forEach(b=>b.textContent=num(index)+'　'+title);
  $('supply').textContent=info+'\n'+current.name+'  ·  '+current.hex;
  $('slots').replaceChildren();
  groups.forEach((group,i)=>{
   const numbers=recipe.Front.split(', then ').flatMap((text,n)=>text.split(' after layer ')[0]===group?[n+1]:[]);
   const label=group.startsWith('back:')?'Back':'Band '+numbers.join('+');
   spool($('slots'),map[group],label,i===slot,()=>{slot=i;update();$('slots').children[i].focus({preventScroll:true})})
  });
  const row=$('colors'),x=row.scrollLeft,focused=Array.from(row.children).indexOf(document.activeElement);
  row.replaceChildren();
  choices.forEach(c=>spool(row,c,'',current.hex===c.hex,()=>change({...map,[g]:c})));
  row.scrollLeft=x;
  if(focused>=0)row.children[focused].focus({preventScroll:true});
  $('mix').value=current.hex;
  $('undo').disabled=!undos[index].length;
  $('film').src=wide?'reel/collection/coast.webp':'holiday.webp';
  for(const part of [$('film'),$('rear')])part.classList.toggle('wide',wide);
  $('rear').style.setProperty('--ink',map['back:Charcoal'].hex);
  const name=c=>c.name==='Custom'?c.hex:c.name;
  const layers=recipe.Front.split(', then ').map((step,i)=>{
   const [group,n]=step.split(' after layer ');
   return (i?'After layer '+n:'Start')+' · '+name(map[group])
  });
  $('recipe').textContent=layers.join('\n')+'\nBack · '+name(map['back:Charcoal'])+'\n\nOpaque PLA · 0.4 mm nozzle · three 6 × 3 mm magnets · compatible glue.\n\nPrint the front with automatic supports. Print the back without supports or cast it in resin. Dry-fit the slot before gluing. Let the glue cure before inserting the photo.';
  $('recipe').scrollTop=0;
  $('buildLink').href='./?collection=space-age&frame='+key+'&lesson=start';
  copy();syncStage()
 }
 function tune(i){
  index=(i+frames.length)%frames.length;slot=0;update()
 }
 function step(d){
  angle+=d*24;$('dial').style.rotate=angle+'deg';tune(index+d);
  fly(images[index],[{transform:'translateY(-12%) scale(1.08)'},{transform:'none'}],340)
 }
 $('mix').onchange=e=>change({...maps[index],[models[frames[index].key].groups[slot]]:{name:'Custom',hex:e.target.value.toUpperCase()}});
 $('undo').onclick=()=>change(undos[index].pop(),true);
 $('restore').onclick=()=>change(Object.fromEntries(models[frames[index].key].groups.map(g=>[g,defaults(g)])));
 for(const b of document.querySelectorAll('.tuner button'))b.onclick=()=>step(b===b.parentNode.firstElementChild?-1:1);
 $('sample').onclick=()=>exit(true);
 const dial=$('dial');
 let drag,turned=false;
 dial.onpointerdown=e=>{
  drag=e.clientX-e.clientY;turned=false;dial.setPointerCapture(e.pointerId)
 };
 dial.onpointermove=e=>{
  if(drag==null)return;
  const now=e.clientX-e.clientY;
  if(Math.abs(now-drag)>17){turned=true;step(Math.sign(now-drag));drag=now}
 };
 dial.onlostpointercapture=()=>{drag=null};
 dial.onclick=e=>{if(!turned||!e.detail)step(1)};
 $('colors').onwheel=e=>{
  if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){e.preventDefault();$('colors').scrollLeft+=e.deltaY}
 };
 $('dial').onwheel=e=>{e.preventDefault();if(Math.abs(e.deltaY)>1)step(Math.sign(e.deltaY))};
 function switchTo(n){
  if(tab===n)return;
  const from=sections[tab],to=sections[n],d=Math.sign(n-tab);
  tab=n;syncStage();const ticket=++transition;
  keys.forEach((k,i)=>k.setAttribute('aria-pressed',i===n));
  sections.forEach(s=>{
   s.getAnimations().forEach(a=>a.cancel());
   s.hidden=s!==from&&s!==to;s.inert=s!==to
  });
  // The solid cabinet rotates the labels and their objects on one clock.
  if(guide.classList.contains('solid'))return;
  fly(from,[{transform:'none'},{transform:'translateY('+(-105*d)+'%) rotateX('+(55*d)+'deg)'}]);
  fly(to,[{transform:'translateY('+(105*d)+'%) rotateX('+(-55*d)+'deg)'},{transform:'none'}]).finished.then(()=>{
   if(ticket===transition)from.hidden=true
  }).catch(()=>{});
  if(n===2)Array.from($('parts').children).forEach((el,i)=>fly(el,[{transform:'translateX('+((1-i)*88)+'%)'},{transform:'none'}],780))
 }
 keys.forEach((key,i)=>{
  key.setAttribute('aria-pressed',i===0);key.setAttribute('aria-controls',sections[i].id);
  key.onclick=()=>switchTo(i)
 });
 // Animate the whole scene beneath the moving mechanism. Keep the table
 // locked to the viewport while the player works the keys.
 guide.addEventListener('wheel',e=>{
  if(!e.target.closest('#colors,#recipe')&&guide.scrollHeight<=guide.clientHeight)e.preventDefault()
 },{passive:false});
 const camera=[{transform:'translateY(96%) perspective(120vh) rotateX(48deg) scale(.54)'},{transform:'translateY(-1%) perspective(120vh) rotateX(-2deg) scale(1.012)',offset:.81},{transform:'none'}];
 const scene=document.querySelector('main');
 const pan=[{transform:'none'},{transform:'translateY(-22%) scale(1.32)'}];
 $('manual').onclick=async()=>{
  if(busy||guide.open)return;
  open();
  busy=true;
  $('manual').setAttribute('aria-busy','true');
  const ready=prepare();
  const press=new Promise(resolve=>setTimeout(resolve,reduced.matches?0:125));
  tune(frames.findIndex(f=>f.title===$('modelName').textContent));
  switchTo(0);
  await Promise.all([press,Promise.race([ready,new Promise(resolve=>setTimeout(resolve,1550))])]);
  busy=false;
  $('manual').removeAttribute('aria-busy');
  if(!stage)frames.forEach((_,i)=>{if(!cache[i])refresh(i)});
  guide.showModal();guide.scrollTop=0;
  syncLight();
  if(stage){
   stage.move(1);return
  }
  fly(scene,pan,700);fly(machine,camera,760);
  Array.from($('proofs').children).forEach((btn,i)=>fly(btn,[{transform:'translateY(28%) rotateX(-60deg)'},{transform:'none'}],470+i*29))
 };
 async function exit(select=false){
  if(busy)return;
  busy=true;
  const chosen=index;let token;
  machine.inert=true;
  try{
   if(guide.classList.contains('solid')&&stage){
    if(select)collection.select(chosen);
    await stage.move(0,select);
    if(!guide.open)return;
    stage?.close();guide.close();
    if(select)launch(chosen);
    return
   }
   if(select){
    const source=tab===1?$('sample'):images[chosen];
    await fly(source,[{transform:'scale(1)'},{transform:'scale(.88) translateY(4%)'},{transform:'scale(1.14)'}],190).finished;
    await cache[chosen];
    if(!reduced.matches){
     const rect=source.getBoundingClientRect(),art=images[chosen];
     token=art.cloneNode();token.getContext('2d').drawImage(art,0,0);
     token.style.cssText='position:fixed;pointer-events:none;object-fit:contain;filter:drop-shadow(0 16px 14px #17050088)';
     Object.assign(token.style,{top:rect.top+'px',left:rect.left+'px',width:rect.width+'px',height:rect.height+'px'});
     guide.append(token);
     const d=Math.min(innerWidth*.65,innerHeight*.43);
     const x=innerWidth/2-rect.left-rect.width/2,y=innerHeight*.484-rect.top-rect.height/2;
     const scale=d/Math.min(rect.width,rect.height*360/260)*Math.max(frames[chosen].size[0],frames[chosen].size[1]*360/260);
     fly(token,[{transform:'scale(1.1)'},{transform:'translate('+x+'px,'+y+'px) scale('+scale+')'}],540)
    }
   }
   fly(scene,[...pan].reverse(),490);
   const move=fly(machine,[{transform:'none'},camera[0]],520);
   await move.finished;
   guide.close();
   if(select)launch(chosen)
  }finally{token?.remove();machine.inert=false;busy=false}
 }
 $('closeGuide').onclick=()=>exit();
 guide.addEventListener('close',()=>{if(guide.classList.contains('solid'))stage?.close()});
 guide.oncancel=e=>{e.preventDefault();exit()};
 function syncLight(){
  guide.classList.toggle('night',$('light').getAttribute('aria-label').includes('day'));
  $('boxLight').textContent=$('light').textContent;syncStage()
 }
 $('boxLight').onclick=()=>{$('light').click();syncLight()};
 if(new URLSearchParams(location.search).has('jukebox')){
  requestAnimationFrame(()=>requestAnimationFrame(()=>$('manual').click()))
 }
 guide.onkeydown=e=>{
  if(e.target.tagName==='INPUT'||busy)return;
  if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();step(e.key==='ArrowLeft'?-1:1)}
 };
}
