(()=>{
const all=data.designs,find=k=>all.find(d=>d.key===k);
const sets=[
 ['space-age','Space Age','Space Age','R08'],
 ['rococo','Rococo','Rococo','acanthus-gallery'],
 ['greco-roman','Greco-Roman','Classical','G04'],
 ['mediterranean-balconies','Mediterranean Balconies','Balconies','C03'],
 ['kumiko','Kumiko','Kumiko','K1'],
 ['brutalist','Brutalist','Brutalist','B01']
];
const focus=$('focusRoom'),drawer=$('drawer'),wallBox=$('exhibit'),phone=matchMedia('(pointer:coarse),(max-width:760px)'),reduceMotion=matchMedia('(prefers-reduced-motion:reduce)');
const read=(k,f)=>{try{return JSON.parse(localStorage.getItem('studio-'+k))??f}catch{return f}};
function store(k,v){try{localStorage.setItem('studio-'+k,JSON.stringify(v));return true}catch{return false}}
let quality=read('detail','auto'),plain=read('plain',false),mode=read('mode','design'),saved=read('saved',[]),trials={},prev={},active=null,family='',rows=[],part,base,original=false,view=0,orbit=null,task=0,drag,trigger,observer,slow=false,selectedTray,token=0;
const frontFirst=r=>[...new Set(assets[r.key].groups)].sort((a,b)=>Number(a.startsWith('back:'))-Number(b.startsWith('back:')));
let shelfEdits={},noPick=0,priorMode='design';
try{({trials={},shelfEdits={},priorMode='design'}=JSON.parse(sessionStorage.getItem('room-trials')||'{}'))}catch{}
function remember(){try{sessionStorage.setItem('room-trials',JSON.stringify({trials,shelfEdits,priorMode}))}catch{}}
for(const item of saved)migrateMat(item.key,item.map);
for(const maps of [trials,shelfEdits])for(const [key,map] of Object.entries(maps))migrateMat(key,map);
const rich=()=>quality==='full'||(quality==='auto'&&!phone.matches&&!slow&&!navigator.connection?.saveData&&(navigator.hardwareConcurrency||4)>=6);
const lite=()=>quality==='light'||(quality==='auto'&&navigator.connection?.saveData);
const idmap=r=>Object.fromEntries(assets[r.key].groups.map(g=>[g,targets[g.replace(/^back:/,'')]]));
function palette(r){
 if(mode==='trial'&&trials[r.key])return trials[r.key];
 if(mode==='shelf'&&state.stock.length){const choice=shelfEdits[r.key];return choice&&Object.values(choice).every(owned)?choice:selected(r).map}
 if(mode==='trial'&&priorMode==='shelf'&&state.stock.length)return shelfEdits[r.key]||selected(r).map;
 if(mode==='planner'||(mode==='trial'&&priorMode==='planner'))return Object.fromEntries(assets[r.key].groups.map(g=>[g,match(r,g.replace(/^back:/,''),g.startsWith('back:'))]));
 return idmap(r)
}
const current=()=>original?idmap(active):base;
const hexes=m=>Object.fromEntries(Object.entries(m).map(([k,c])=>[k,c.hex]));
function tint(canvas,r,m,angle=0){return paint(canvas,r,false,{map:m},angle)}
function describe(r,g){
 if(g.startsWith('back:'))return 'Back';
 if(r.family==='rococo')return g===r.recipe.Mat?'Mat':'Frame';
 if(r.family==='kumiko')return g==='Warm ivory'?'Base':'Lattice';
 const parts=Object.keys(r.recipe).filter(p=>p!=='Back'&&r.recipe[p].split(', then ').some(x=>x.split(' after layer')[0]===g));
 if(parts.length===1&&parts[0]==='Front'){
  const steps=r.recipe.Front.split(', then ').map((x,i)=>x.split(' after layer')[0]===g?i+1:null).filter(Boolean);
  return r.recipe.Front.includes('after layer')?'Band '+steps.join(' + '):'Frame'
 }
 const simple=[...new Set(parts.map(p=>p.split('-')[0]))];return simple.slice(0,2).join(' + ')+(simple.length>2?' +'+(simple.length-2):'')
}
const dot=c=>'<i style="background:'+c.hex+'"></i>';
function btn(parent,label,fn,pressed){let b=button(parent,label,fn,pressed);return b}
function gotoPlanner(r,edit=false){
 const u=new URL('planner.html',location.href);u.searchParams.set('collection',family);if(r)u.hash=r.key;if(edit)u.searchParams.set('edit','1');
 const selectedFrame=rows[remembered[family]];
 if(selectedFrame)u.searchParams.set('frame',selectedFrame.key);
 if(!playing)u.searchParams.set('view','grid');
 location.href=u
}
function refreshState(){
 try{let s=JSON.parse(localStorage.getItem(key));if(s&&Array.isArray(s.stock))Object.assign(state,s)}catch{}
 plans.clear();previewStock=suggested(family,state.limit||2);
 if(mode==='trial'&&!Object.keys(trials).length)mode=priorMode==='planner'?'planner':'design';
 if(mode==='shelf'&&!state.stock.length)mode='design';if(mode==='shelf'){state.mode='My spools';state.variant={}}
 showShelfButton();
 $('saves').textContent='♡ Saved'+(saved.length?' ('+saved.length+')':'')
}
function route(f,r,how='push'){
 const u=url();u.hash=r?.key||'';u.searchParams.set('collection',f);
 history[how+'State']({room:f,focus:!!r&&(how==='push'||!!history.state?.focus),y:r?history.state?.y??scrollY:0},'',u);sync()
}
function nextRoom(n){route(sets[(sets.findIndex(x=>x[0]===family)+n+6)%6][0])}
function chooseMode(v){
 if(v==='shelf'&&!state.stock.length){gotoPlanner(null,true);return}
 if(v!==mode)prev={};mode=v;store('mode',mode);refreshState();renderWall()
}
function nav(){
 for(const [f,name,short,id] of sets){
  const b=btn($('rooms'),'',()=>{if(f!==family)route(f,null,playing?"replace":"push");else window.scrollTo(0,0)});
  b.dataset.f=f;b.setAttribute('aria-label',name);b.innerHTML='<canvas aria-hidden="true"></canvas>'+short;
  b.dataset.preview=f+'-'+id;
 }
}
function loadNavArt(){
 for(const b of $('rooms').children){
  if(b.firstChild.dataset.done)continue;
  const r=find(b.dataset.preview);tint(b.firstChild,r,idmap(r),lite()?'icon':'small')
 }
}
function renderWall(startScene=true){
 if(!playing)loadNavArt();
 if(startScene)arcade();
 observer?.disconnect();
 const gen=++token;
 $('studio').dataset.quality=lite()?'light':quality;
 $('room').classList.toggle('plain',plain);$('room').dataset.f=family;
 const index=sets.findIndex(x=>x[0]===family);
 $('edition').textContent='Room 0'+(index+1)+'   /   '+rows.length+' frames';$('name').textContent=sets[index][1];
 for(const b of $('rooms').children)b.setAttribute('aria-current',b.dataset.f===family);
 const wallMode=mode==='trial'&&!rows.some(r=>trials[r.key])?priorMode:mode;
 for(const [id,k] of [['catalogue','design'],['useShelf','shelf'],['trialMode','trial']])$(id).setAttribute('aria-pressed',wallMode===k||(k==='trial'&&wallMode==='planner'));
 $('trialMode').hidden=!rows.some(r=>trials[r.key])&&wallMode!=='planner';
 $('trialMode').textContent=mode==='planner'?'Planner colors':'My looks';
 $('useShelf').textContent=state.stock.length?'My spools ('+state.stock.length+')':'Add spools';
 if($('set').dataset.f!==family){$('set').dataset.f=family;$('set').innerHTML='<div class="setArt"><i></i><i></i><em></em></div>'}
 wallBox.replaceChildren();if(playing)return;wallBox.classList.toggle('many',rows.length>8);
 let bay;
 observer=new IntersectionObserver(entries=>{for(const e of entries){
 if(!e.isIntersecting||!e.target.isConnected||gen!==token)continue;
 const c=e.target,r=find(c.dataset.id);observer.unobserve(c);tint(c,r,palette(r),'small')
 }},{rootMargin:'70px'});
 rows.forEach((r,i)=>{
 if(rows.length<=8&&i%2===0){bay=document.createElement('div');bay.className='bay';wallBox.append(bay)}
 const b=btn(bay||wallBox,'',()=>{trigger=b;history.replaceState({room:family,y:scrollY},'',location.href);route(family,r)});
 b.className='piece';b.id='piece-'+r.key;b.setAttribute('aria-label',r.title);
 const c=document.createElement('canvas');c.width=c.height=232;c.dataset.id=r.key;b.append(c);
 b.dataset.number=String(i+1).padStart(2,'0');const text=document.createElement('span');text.textContent=r.title;b.append(text);observer.observe(c);
 if(mode==='shelf'&&state.stock.length&&selected(r).level===2){const tip=document.createElement('strong');tip.textContent='!';tip.title=selected(r).reason;b.append(tip);b.setAttribute('aria-label',r.title+' · '+tip.title)}
 if(!phone.matches&&!lite()&&!reduceMotion.matches){
 let timer;b.onpointerenter=()=>{timer=setTimeout(()=>{if(c.isConnected&&!focus.open)tint(c,r,palette(r),1)},115)};
 b.onpointerleave=()=>{clearTimeout(timer);if(c.isConnected)tint(c,r,palette(r),'small')};
 }
 })
}
function close3(){task++;$('scene3').onpointermove=$('scene3').onpointerleave=null;window.dropFrame?.();orbit=null;$('scene3').replaceChildren();$('spinNote').textContent=''}
function wallReturn(){
 if(history.state?.focus)history.back();
 else route(family,null,'replace')
}
function sync(){
 if(drawer.open){drawer.close();if(!history.state?.panel)return}
 const r=find(location.hash.slice(1)),requested=url().searchParams.get('collection');
 const f=r?.family||sets.find(x=>x[0]===requested)?.[0]||sets[0][0];
 if(f!==family){family=f;rows=all.filter(x=>x.family===f);refreshState();renderWall(!r);window.scrollTo(0,0)}
 if(r){show(r);return}
 if(focus.open){
 close3();focus.close();active=null;renderWall();
 if(playing){$('playEdit').focus({preventScroll:true});trigger=null}
 else if(trigger){const target=$(trigger.id);target?.focus({preventScroll:true});trigger=null}
 window.scrollTo(0,history.state?.y||0)
 }
}
function step(n){route(family,rows[(rows.indexOf(active)+n+rows.length)%rows.length],'replace')}
function show(r){
 $('leave').textContent=playing?'← Back to film':'← All frames';release();remembered[family]=rows.indexOf(r);
 close3();preset=0;active=r;original=false;view=0;part=frontFirst(r)[0];base={...palette(r)};
 focus.style.setProperty('--tone',getComputedStyle($('room')).backgroundColor);
 $('ftitle').textContent=r.title;$('noticeRoom').textContent=mode==='shelf'&&state.stock.length?selected(r).reason:'';
 if(!focus.open)focus.showModal();focus.scrollTop=0;focus.querySelector('.pap').scrollTop=0;$('partsList').scrollLeft=0;
 $('poster').pick=null;$('poster').width=$('poster').height=480;
 refresh();camButtons();
 if(!reduceMotion.matches&&quality!=='light'){
 const rect=$('piece-'+r.key)?.firstChild.getBoundingClientRect(),to=$('display').getBoundingClientRect();
 if(rect&&rect.top>0&&rect.bottom<innerHeight&&trigger?.id==='piece-'+r.key)$('display').animate([{transform:'translate('+(rect.left+rect.width/2-to.left-to.width/2)+'px,'+(rect.top+rect.height/2-to.top-to.height/2)+'px) scale('+(rect.width/to.width)+')'},{transform:'none'}],{duration:225,easing:'ease-out'})
 }
 if(!lite())spin(rich())
}
let preset=0;
const cameraStops=[['Front',0,0],['Angle',.23,-.63],['Edge',1.3,0],['Back',0,Math.PI],['Detail',.16,-.4,1.7]];
function camButtons(){
 const strip=$('cams');strip.replaceChildren();
 if(view!==3){
  ['Front','Angle','Edge'].forEach((v,i)=>btn(strip,v,()=>camera(i),view===i));return
 }
 cameraStops.forEach(([v,...pose],i)=>btn(strip,v,()=>{
  preset=i;orbit?.pose(...pose);
  cameraStops.forEach((_,j)=>strip.children[j].setAttribute('aria-pressed',i===j))
 },preset===i));
 if(active.family==='rococo')btn(strip,fullNow?'Lighter':'Full detail',()=>spin(!fullNow));
}
function camera(n){close3();view=n;tint($('poster'),active,current(),n);camButtons()}
let fullNow;
async function spin(full){
 close3();const r=active,stamp=task;view=3;fullNow=full;
 camButtons();$('spinNote').textContent='Loading 3D…';
 function failed(){if(stamp!==task)return;camera(1);$('spinNote').textContent='3D unavailable. Front, angle and edge still work.'}
 try{
 const [,tex]=await Promise.all([loadViewer(),getPhoto(r)]);if(stamp!==task)return;
 const file=(!full&&r.family==='rococo'?'small/':'')+r.key+'.glb';
 const ctl=await window.turnFrame($('scene3'),assets[r.key],hexes(current()),tex.c,{file,rich:full,pick:g=>selectPart(g),failed,slow:()=>{slow=true}});
 if(stamp!==task||!ctl)return;orbit=ctl;const [,pitch,yaw,zoom=1]=cameraStops[preset];orbit.pose(pitch,yaw,zoom,true);orbit.tint(hexes(current()));
 if(ctl.shutters){
 let open=true;const b=btn($('cams'),'Close shutters',()=>{open=!open;ctl.shutters(open,reduceMotion.matches||lite());b.textContent=open?'Close shutters':'Open shutters'});
 }
 if(full&&!reduceMotion.matches&&!phone.matches){
  const host=$('scene3');host.onpointermove=e=>{if(e.buttons||stamp!==task)return;const rect=host.getBoundingClientRect();ctl.light(((e.clientX-rect.left)/rect.width-.5)*5,((e.clientY-rect.top)/rect.height-.5)*-3)}
  host.onpointerleave=()=>ctl.light(0,0)
 }
 
 $('spinNote').textContent='Drag to turn · Tap a part to recolor'
 }catch{failed()}
}
function visualize(m){if(!active)return;if(orbit)orbit.tint(hexes(m));else tint($('poster'),active,m,view===3?0:view)}
function selectPart(g){if(!assets[active.key].groups.includes(g))return;part=g;refresh();$('partsList').querySelector('[aria-pressed=true]')?.focus({preventScroll:true})}
function apply(m){
 prev[active.key]=base;base={...m};original=false;if(mode==='shelf'&&state.stock.length){shelfEdits[active.key]=base}
 else{if(mode!=='trial')priorMode=mode;trials[active.key]=base;mode='trial';store('mode',mode)}
 remember();
 $('noticeRoom').textContent='Trying colors · Your spools are unchanged';refresh()
}
function alternatives(r){
 if(mode==='shelf'&&state.stock.length)return choicesFor(r).slice(0,3).map(x=>x.map);
 const options=[['Warm ivory','Charcoal','Tangerine','Cobalt'],['Honey wood','Warm ivory','Dark brown','Terracotta'],['Cobalt','Harvest gold','Warm ivory','Pool aqua']];
 if(r.family==='rococo')options[0]=['Charcoal',r.recipe.Mat];
 options.push(['Tangerine','Warm ivory','Cobalt'],['Pool aqua','Charcoal','Warm ivory']);
 const signature=m=>frontFirst(r).filter(g=>!g.startsWith('back:')).map(g=>m[g].hex).join(',');
 const seen=new Set([signature(idmap(r))]);
 return options.map(a=>Object.fromEntries(frontFirst(r).map((g,i)=>[g,targets[a[g.startsWith('back:')?0:i%a.length]]]))).filter(m=>{const k=signature(m);if(seen.has(k))return false;seen.add(k);return true}).slice(0,3)
}
function refresh(){
 const left=$('partsList').scrollLeft;
 const r=active,m=current(),g=frontFirst(r);
 visualize(m);
 $('compare').setAttribute('aria-pressed',original);$('compare').textContent=original?'My colors':'Original';
 $('undoColor').disabled=!prev[r.key];$('heart').textContent=saved.some(x=>x.key===r.key&&JSON.stringify(hexes(x.map))===JSON.stringify(hexes(m)))?'♥':'♡';
 $('partsList').replaceChildren();$('looks').replaceChildren();
 alternatives(r).forEach((a,i)=>{
 const b=btn($('looks'),'',()=>apply(a));b.innerHTML=[...new Set(g.filter(n=>!n.startsWith('back:')).map(n=>a[n].hex))].map(hex=>dot({hex})).join('')+' '+(i+1);
 b.setAttribute('aria-label','Try combination '+(i+1)+' · '+[...new Set(Object.values(a).map(c=>c.name))].join(', '))
 });
 for(const n of g){const b=btn($('partsList'),'',()=>selectPart(n),n===part);b.innerHTML=dot(m[n])+escapeText(describe(r,n))}
 $('partsList').scrollLeft=left;
 const tray=$('colorsRow');tray.replaceChildren();
 const available=mode==='shelf'&&state.stock.length?state.stock:[...state.stock,...Object.values(targets)];
 const unique=[...new Map(available.map(c=>[c.hex.toUpperCase(),c])).values()];
 const info=$('partInfo');
 function label(c){info.innerHTML=(r.family==='rococo'&&part===r.recipe.Mat?matPreview(r,c)+'<small>Use this color for the separate mat and the first three layers of the front.</small> ':'')+escapeText(describe(r,part)+' · '+c.name+(owned(c)?' · On shelf':''))}
 label(m[part]);
 for(const c of unique){
 const b=btn(tray,'',()=>{apply({...base,[part]:c});[...tray.children].find(x=>x.title===c.name)?.focus({preventScroll:true})},c.hex===m[part].hex);
 b.title=c.name;b.setAttribute('aria-label',c.name);b.innerHTML=dot(c);b.onfocus=()=>{visualize({...base,[part]:c});label(c)};b.onblur=()=>{if(b.isConnected){visualize(current());label(current()[part])}};
 b.onpointerenter=e=>{if(e.pointerType==='mouse'){visualize({...base,[part]:c});label(c)}};
 b.onpointerleave=()=>{if(b.isConnected){visualize(current());label(current()[part])}};
 }
}
$('poster').onclick=e=>{
 if(view===3||performance.now()<noPick)return;const c=e.target,rect=c.getBoundingClientRect();
 const name=c.dataset.mask&&c.pick?.(Math.floor((e.clientX-rect.left)*c.width/rect.width),Math.floor((e.clientY-rect.top)*c.height/rect.height));if(name)selectPart(name)
};
$('poster').onpointerdown=e=>drag=[e.clientX,e.clientY];
$('poster').onpointercancel=()=>drag=null;
$('poster').onpointerup=e=>{if(!drag)return;const dx=e.clientX-drag[0],dy=e.clientY-drag[1];drag=null;if(Math.abs(dx)>55&&Math.abs(dx)>2*Math.abs(dy)){noPick=performance.now()+400;step(dx<0?1:-1)}};
$('compare').onclick=()=>{original=!original;refresh()};
$('undoColor').onclick=()=>{const m=prev[active.key];if(m)apply(m)};
$('moreFrame').onclick=()=>step(1);$('last').onclick=()=>step(-1);$('leave').onclick=wallReturn;
focus.oncancel=e=>{e.preventDefault();wallReturn()};
function panel(name,fill){
 $('dtitle').textContent=name;const body=$('drawerBody');body.replaceChildren();fill(body);history.pushState({...history.state,panel:true},'',location.href);drawer.showModal();drawer.scrollTop=0
}
function dismiss(){if(history.state?.panel)history.back();else drawer.close()}
drawer.oncancel=e=>{e.preventDefault();dismiss()};
$('shut').onclick=dismiss;
for(const el of [focus,drawer])el.onclick=e=>{if(e.target!==el)return;const b=el.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)el===focus?wallReturn():dismiss()};
$('heart').onclick=()=>panel('Save this look',box=>{
 const label=document.createElement('label');label.textContent='Name';const input=document.createElement('input');input.value=active.title;input.maxLength=60;label.append(input);box.append(label);
 btn(box,'Save',()=>{saved.unshift({name:input.value.trim()||active.title,key:active.key,map:current()});const ok=store('saved',saved);dismiss();$('noticeRoom').textContent=ok?'Saved on this device':'Saved for this visit only';refreshState();refresh()}).className='dark'
});
$('saves').onclick=()=>panel('Saved looks',box=>{
 if(!saved.length)box.textContent='Open a frame and tap the heart to save a color combination.';
 saved.forEach(item=>{
 const r=find(item.key);if(!r)return;
 const line=document.createElement('div');line.className='line';line.id='savedList-'+item.key;
 const b=btn(line,item.name,()=>{trials[item.key]=item.map;mode='trial';prev={};remember();store('mode',mode);drawer.close();history.replaceState({room:family,focus:true,y:scrollY},'',location.href);route(r.family,r,'replace')});
 b.insertAdjacentHTML('afterbegin',Object.values(item.map).map(dot).join(''));btn(line,'Remove',()=>{saved=saved.filter(x=>x!==item);store('saved',saved);line.remove();refreshState()});box.append(line)
 })
});
$('printOpen').onclick=()=>printPanel(active,current());
function printPanel(r,m){return panel(r.title,box=>{
 const lines=r.family==='rococo'?rococoRecipe(r,(n,back)=>m[(back?'back:':'')+n]):Object.entries(r.recipe).map(([p,v])=>p+' · '+v.replace(pattern,n=>{let c=m[(p==='Back'?'back:':'')+n];return c.name+' ('+c.hex+')'}));
 const miss=[...new Map(Object.values(m).filter(c=>!owned(c)).map(c=>[c.hex.toUpperCase(),c.name+' '+c.hex])).values()];
 const note=document.createElement('p');note.textContent=miss.length?'Missing from shelf · '+miss.join(', '):'You have every color on this list.';box.append(note);
 const a=document.createElement('a');a.href=assets[r.key].download;a.className='dark';a.textContent='Download kit ↓';box.append(a);
 btn(box,'Save recipe',()=>download(r.key+'-colors.txt',[r.title,...lines,note.textContent].join('\n')));
 const help=document.createElement('small');help.textContent='Assign these colors in your slicer and follow the kit’s assembly instructions.';box.append(help);
 for(const s of lines){const line=document.createElement('div');line.className='line';line.textContent=s;box.append(line)}
})}
$('settings').onclick=()=>panel('Display',box=>{
 if(playing&&level===0){
  const bar=document.createElement('div');bar.className='sel';box.append(bar);
  btn(bar,'All frames',()=>{dismiss();toggleGame(false)});
  if(!film.hidden)btn(bar,'Replay',()=>{dismiss();progress=0;play()});
  if(!fs.hidden)btn(bar,'Fullscreen',()=>{fs.click();dismiss()});
  if(lightMode!=='Auto')btn(bar,'Use system light',()=>{lightMode='Auto';store('hours',lightMode);updateLight();dismiss()})
 }

 const label=document.createElement('label');label.textContent='Rendering';const s=document.createElement('select');
 for(const [v,t] of [['auto','Automatic'],['full','Full detail'],['light','Lightweight']])s.add(new Option(t,v));
 s.value=quality;s.onchange=()=>{quality=s.value;store('detail',quality);renderWall()};label.append(s);box.append(label);
 const p=document.createElement('small');p.textContent='Automatic uses a lighter model on phones. Lightweight uses still previews. Full detail uses the full carving.';box.append(p);
 const b=btn(box,'Plain wall',()=>{plain=!plain;b.setAttribute('aria-pressed',plain);store('plain',plain);renderWall()},plain)
});
$('home').onclick=()=>route('space-age');$('before').onclick=()=>nextRoom(-1);$('after').onclick=()=>nextRoom(1);
$('catalogue').onclick=()=>chooseMode('design');$('useShelf').onclick=()=>chooseMode('shelf');$('trialMode').onclick=()=>chooseMode(mode==='planner'?'planner':'trial');
$('showPlan').onclick=()=>gotoPlanner();
window.onpopstate=sync;
window.addEventListener('pageshow',e=>{if(e.persisted){refreshState();renderWall()}});
/*GAME*/
nav();sync();
})();
