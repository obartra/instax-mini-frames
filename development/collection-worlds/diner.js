import {tableMotion} from './traverse.mjs'
import {preferences,storePrefs} from './personal'
import {downloadDialog} from './downloads'
import {editPhoto} from './photo-editor'
import {replaceInk} from './spools.mjs'
import {mixInk} from './ink.mjs'
import {inks as extraInks,score,themes,remember,pickerHistory,compactLegacy,ranked,suggested} from './themes.mjs'
import {feedControl} from './feed'
import {illustrate} from './plates'
import frames from './dist/frames.json'
import {root,recipe,pack,unpack,isColor} from './core.mjs'
import {image,preview,printPhoto,num,still} from './images'
import {mechanismSound} from './sound'
window.rev=''
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const panel=$('#notes'),book=$('#book'),sound=mechanismSound($('#sound'))
const get=k=>{try{return localStorage.getItem('diner.'+k)}catch{return null}}
const save=(k,v)=>{try{localStorage.setItem('diner.'+k,v)}catch{}}
const url=new URL(location.href),q=url.searchParams
let night=(q.get('sky')||get('sky')||(matchMedia('(prefers-color-scheme: dark)').matches?'night':'day'))==='night'
function labelSky(button){
 button.title=button.ariaLabel=night?t('Daylight','Luz de día','Llum de dia'):t('Night lights','Luz de noche','Llum de nit')
 button.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" width="23" height="23" fill="currentColor">'+(night?'<circle cx="12" cy="12" r="5"/><path stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>':'<path d="M20.8 14.1A9.2 9.2 0 0 1 9.9 3.2 9.3 9.3 0 1 0 20.8 14.1Z"/><path d="m17 2 1.3 3.7L22 7l-3.7 1.3L17 12l-1.3-3.7L12 7l3.7-1.3Z"/>')+'</svg>'
}
function skyKey(){
 const b=document.createElement('button')
 b.type='button';b.className='sky-key'
 labelSky(b)
 b.onclick=()=>{
  night=!night;q.delete('sky');save('sky',night?'night':'day');sync()
  all('.sky-key').forEach(labelSky)
  live?.setSky(night)
 }
 return b
}
const openDownload=location.hash==='#download'
const fixedLight=()=>q.has('lighting')?q.get('lighting')==='fixed':get('lighting')==='fixed'
const langs=['en','es','ca']
let lang=langs.includes(q.get('lang'))?q.get('lang'):get('lang')||navigator.language.slice(0,2)
if(!langs.includes(lang))lang='en'
const t=(...strings)=>strings[langs.indexOf(lang)]||strings[0]
const names={
 '#f0eadb':['Ivory','Marfil','Ivori'],'#202323':['Charcoal','Carbón','Carbó'],'#ed701c':['Tangerine','Mandarina','Mandarina'],
 '#41a7ab':['Aqua','Turquesa','Turquesa'],'#e43c83':['Bubblegum','Chicle','Xiclet'],'#b89cc5':['Lilac','Lila','Lila'],
 '#a8bd37':['Lime','Lima','Llima'],'#24468f':['Cobalt','Cobalto','Cobalt'],'#d8aa32':['Gold','Dorado','Daurat'],'#d63825':['Tomato','Tomate','Tomàquet']}
Object.assign(names,extraInks)
let ensureReady,returnGuide=null
let ownedRolls=preferences().rolls.filter(isColor)
let recent=(get('recent')||'').split(',').filter(isColor).slice(0,20)
if(HALO&&!get('recentSessions')){
 const clean=compactLegacy(recent)
 if(clean.length<recent.length){
  save('recentBeforeSessions',recent.join(','))
  recent=clean
  save('recent',recent.join(','))
 }
 save('recentSessions','1')
}
function rememberColors(list){
 recent=remember(recent,list)
 save('recent',recent.join(','))
}
const name=v=>names[v.toLowerCase()]?t(...names[v.toLowerCase()]):v.toUpperCase()
const fmt=n=>Number(n).toLocaleString(lang,{useGrouping:false})
const dot=v=>'<i class="chip" style="--c:'+v+'"></i>'
const dims=f=>f.mm.map(fmt).join(' × ')+' mm'
const side=f=>f.wideRight?t('from the left, wide edge first','por la izquierda, borde ancho primero','per l’esquerra, vora ampla primer'):f.loading==='left'?t('from the left, narrow edge first','por la izquierda, borde fino primero','per l’esquerra, vora estreta primer'):t('from below, narrow edge first','por abajo, borde fino primero','per sota, vora estreta primer')
const registration=f=>{
 const edge=f.wideRight?t('right','derecha','dreta'):f.loading==='left'?t('left','izquierda','esquerra'):t('bottom','abajo','baix')
 return t('Dry-fit with the picture centered. Wide border as seen from the front: ','Centra la imagen en seco. Borde ancho visto de frente: ','Centra la imatge en sec. Vora ampla vista de front: ')+edge+'.'
}

const downloadLabel=()=>t('Download','Descargar','Baixa')
function saveFile(url,name){
 const a=document.createElement('a')
 a.href=url;a.download=name
 document.body.append(a);a.click();a.remove()
}
function card(j){
 const f=frames[j],pal=colors(j)
 return [f.key+'   '+f.title+'   '+dims(f),registration(f),side(f),...recipe(pal).changes.map(({slot,i:k})=>(k?t('After layer','Tras la capa','Després de la capa')+' '+f.after[k-1]:t('Start','Inicio','Inici'))+'   '+slot+' / '+name(pal[k])+'   '+pal[k].toUpperCase())].join('\n')
}
function essentials(n){
 return [t('Opaque PLA','PLA opaco','PLA opac'),(n*3)+' × '+t('6 × 3 mm magnets','imanes de 6 × 3 mm','imants de 6 × 3 mm'),t('adhesive','adhesivo','adhesiu'),n+' × Instax Mini'].join(' · ')
}
function printRules(single=false){
 return [
 t('Print one Front.3mf and one copy of Back.3mf per frame. Slice separately, at 100% in the supplied orientation.','Imprime un Front.3mf y una copia de Back.3mf por marco. Lamina por separado al 100 % en la orientación original.','Imprimeix un Front.3mf i una còpia de Back.3mf per marc. Lamina per separat al 100 % en l’orientació original.'),
 t('Front: 0.18 mm first layer, then fixed 0.08 mm. Auto supports. Apollo Egg uses 20 top shell layers.','Frente: primera capa de 0,18 mm, luego 0,08 mm fijos. Soportes automáticos. Apollo Egg lleva 20 capas superiores.','Frontal: primera capa de 0,18 mm i després 0,08 mm fixos. Suports automàtics. Apollo Egg porta 20 capes superiors.'),
 t('Back: 0.20 mm first layer, then 0.08 mm. Any opaque PLA. No supports.','Dorso: primera capa de 0,20 mm, luego 0,08 mm. PLA opaco. Sin soportes.','Dors: primera capa de 0,20 mm i després 0,08 mm. PLA opac. Sense suports.'),
 t('Both: 0.4 mm nozzle, three walls, Arachne, 15% gyroid, arc fitting off.','Ambos: boquilla de 0,4 mm, tres paredes, Arachne, 15 % giroide, sin ajuste de arcos.','Tots dos: broquet de 0,4 mm, tres parets, Arachne, 15 % de giroide, sense ajust d’arcs.'),
 setupRule(),swapRule(single),t('Use three magnets per back. Dry-fit, then dab glue on the flat outer rails. Keep the slot and springs clear. Align, press and let cure before inserting the photo.','Usa tres imanes por dorso. Prueba en seco y pon gotas en los bordes planos exteriores. Evita la ranura y los muelles. Alinea, presiona y deja curar antes de insertar la foto.','Fes servir tres imants per dors. Prova l’encaix i posa gotes a les vores planes exteriors. Evita la ranura i les molles. Alinea, prem i deixa curar abans de posar la foto.')
 ].join('\n')
}
let changesMode=(preferences().mode||get('filamentChanges'))==='auto'?'auto':'manual'
function setupRule(){
 return t('Select your FDM printer and 0.4 mm nozzle in your slicer. Slice the two 3MF models separately.','Elige tu impresora FDM y una boquilla de 0,4 mm en el laminador. Lamina los dos modelos 3MF por separado.','Tria la impressora FDM i un broquet de 0,4 mm al laminador. Lamina els dos models 3MF per separat.')
}
function swapRule(single=false){
 if(single)return t('One color. No filament changes required.','Un color. No necesitas cambiar de filamento.','Un color. No cal canviar de filament.')
 return (changesMode==='auto'?
 t('Assign the spools in your slicer and add a filament change after each listed layer.','Asigna las bobinas en el laminador y añade un cambio de filamento tras cada capa indicada.','Assigna les bobines al laminador i afegeix un canvi de filament després de cada capa indicada.'):
 t('Add a pause after each listed layer. Swap the filament, then resume.','Añade una pausa tras cada capa indicada. Cambia el filamento y reanuda la impresión.','Afegeix una pausa després de cada capa indicada. Canvia el filament i reprèn la impressió.'))+' '+
 t('The 3MF files contain no programmed swaps. Follow FILAMENTS.txt for colors.','Los 3MF no incluyen cambios programados. Consulta los colores en FILAMENTS.txt.','Els 3MF no inclouen canvis programats. Consulta els colors a FILAMENTS.txt.')
}
function printerSetup(multiple){
 const choice=multiple?'<fieldset class="swaps"><legend>'+t('How do you change filament?','¿Cómo cambias el filamento?','Com canvies el filament?')+'</legend>'+['manual','auto'].map((v,k)=>'<label><input type="radio" name="swaps" value="'+v+'" '+(changesMode===v?'checked':'')+'><span>'+(k?t('Automatic','Automático','Automàtic'):t('Manual','Manual','Manual'))+'</span></label>').join('')+'</fieldset>':''
 return '<p>'+t('Choose your printer in the slicer. Slice each file separately.','Elige tu impresora en el laminador. Lamina cada archivo por separado.','Tria la impressora al laminador. Lamina cada fitxer per separat.')+'</p>'+choice
}
function setMode(mode){
 changesMode=mode
 const input=panel.querySelector('input[name=swaps][value='+mode+']')
 if(input){input.checked=true;panel.querySelector('#swap-rule').textContent=swapRule();feed.layout()}
}
window.addEventListener('storage',e=>{
 if(e.key==='diner.filamentChanges')setMode(e.newValue==='auto'?'auto':'manual')
 if(e.key==='workshop.v1'){
  const prefs=preferences()
  setMode(prefs.mode==='auto'?'auto':'manual')
  ownedRolls=prefs.rolls.filter(isColor)
  live?.preferences(true)
 }
})
function setPrefs(patch){
 if(patch.mode){setMode(patch.mode);save('filamentChanges',patch.mode)}
 const stored=storePrefs({...preferences(),...patch})
 if(patch.rolls&&stored){ownedRolls=patch.rolls;live?.preferences(true)}
 return stored
}
panel.addEventListener('change',e=>{
 if(e.target.name==='swaps')setPrefs({mode:e.target.value})
})
let packing=false
// Switch the covered station directly. Its own transition would otherwise
// play under the receiver and emerge halfway through a second pan.
async function switchTo(printer){
 if(page==='files')live?.bookmark(feed.step)
 if(page)dispose()
 if(overview)arrange(false)
 base=printer?'detail':'gallery'
 position=printer?1:0
 sync();chromeUI()
 await live?.place(base,i,'covered')
}

function download(){
 if(!stillOnly)return motion.go(-1)
 makeReceiver()
}
function makeReceiver(exit){
 const j=i
 return downloadDialog({t,collectionOnly:overview,exit,count:frames.length,sound,format:preferences().format,mode:changesMode,
  onChange:setPrefs,run:(all,prefs,announce)=>bundle(all,j,prefs,announce)})
}
function bundle(whole,j,profile,progress){
 return new Promise((resolve,reject)=>{
  if(packing)return reject()
  const ids=whole?frames.map((_,n)=>n):[j],format=profile.format
  const jobs=ids.map(n=>({key:frames[n].key,notes:card(n)}))
  const index=[essentials(ids.length),printRules(ids.every(n=>recipe(colors(n)).changes.length===1)).replaceAll('3MF',format.toUpperCase()).replaceAll('.3mf','.'+format),...jobs.map(x=>x.notes)].join('\n\n')
  const worker=new Worker('kit-worker.js?v=70')
  packing=true
  let done=0
  progress('0 / '+ids.length)
  const finish=cb=>{worker.terminate();packing=false;cb()}
  worker.onerror=()=>finish(reject)
  worker.onmessage=({data})=>{
   if(data.error)return finish(reject)
   if(data.key)return progress(++done+' / '+ids.length)
   const href=URL.createObjectURL(new Blob([data.bytes],{type:'application/zip'}))
   saveFile(href,(whole?'Space-Age-15':jobs[0].key)+'-'+format+'.zip')
   setTimeout(()=>URL.revokeObjectURL(href),60000);finish(resolve)
  }
  worker.postMessage({jobs,index,format})
 })
}
const fileLink=()=>act('kit',downloadLabel()+' ↓','key')

const ext=(s,label)=>'<a href="'+root+s+'" target="_blank" rel="noopener">'+label+' ↗</a>'
const act=(id,label,cls='')=>'<button class="'+cls+'" data-act="'+id+'">'+label+'</button>'
const go=(id,label)=>'<button data-go="'+id+'">'+label+'</button>'
let edits=unpack(q.get('colors')??get('edits')??'',frames)
let i=Math.min(14,Math.max(0,(parseInt(q.get('frame')||get('frame'))||8)-1)),base='gallery',page='',live,scene,stamp=0,mode=0,stillOnly=false
let wholeReel=true,band=0,custom=null,ret='',lastFrame=-1
const colors=j=>edits[j]||frames[j].palette
// Each sample is a different physical print. Only an imported print is
// shared, including its quarter turn when the receiving slot changes.
const stock=[],pending=[]
function develop(j){
 const wide=frames[j].loading==='left'
 const src='riviera/'+num(j)+'.webp'
 return pending[j]??=image(src).catch(()=>image(wide?'coast.webp':'holiday.webp')).then(img=>{
  const c=document.createElement('canvas')
  c.width=wide?496:368;c.height=wide?368:496
  stock[j]=printPhoto(img,wide,1,0,0,c)
  return stock[j]
 })
}
const photo=j=>custom?custom[frames[j].wideRight?2:+(frames[j].orientation==='portrait')]:stock[j]
const draw=(c,j,values=colors(j),show=false)=>{if(c)preview(c,j,values,photo(j),frames[j].loading==='left',show,frames[j].wideRight).catch(()=>{})}
const thumb=j=>'<canvas aria-label="'+frames[j].title+'" data-img="'+j+'" width="400" height="400" style="background:center/contain no-repeat url('+still(j)+')"></canvas>'
const label=b=>({gallery:t('Gallery','Galería','Galeria'),detail:t('Jukebox','Rocola','Jukebox'),diner:t('Diner','Cafetería','Cafeteria'),all:t('All 15','Los 15','Tots 15'),bench:t('Print & files','Imprimir','Imprimeix'),color:t('Color','Color','Color'),photo:t('Photo','Foto','Foto'),about:'Space Age',casting:t('Cast a back','Moldear la base','Emmotlla el dors')})[b]
const sections=['front','layers','back','assembly','care']
const spools=n=>n+' '+(n===1?t('spool','bobina','bobina'):t('spools','bobinas','bobines'))
let position=0,overview=false
const routes={eject:2.1,rear:2.48,transfer:2.89,join:4.55,detail:0,color:0,bench:1,front:1,layers:1.5,back:3,assembly:3.72,care:5.92,finish:7}
function sync(){
 q.set('frame',i+1);q.set('lang',lang);save('frame',i+1)
 const code=pack(edits)
 if(code)q.set('colors',code);else q.delete('colors')
 url.hash=page||(overview?'all':'')|| (base==='gallery'?'gallery':position<.6?'color':position<1.12?'front':position<2.04?'layers':position<2.17?'eject':position<2.73?'rear':position<2.98?'transfer':position<3.1?'back':position<4?'assembly':position<5?'join':position<6.5?'care':'finish')
 if(page)q.set('at',base==='gallery'?'gallery':position.toFixed(2));else q.delete('at')
 try{history.replaceState({i,base,page,position},'',url)}
 catch(error){
  // Safari can throttle URL updates while scrubbing the printer.
  if(error.name!=='SecurityError')throw error
  clearTimeout(sync.retry);sync.retry=setTimeout(sync,1000)
  return
 }
 clearTimeout(sync.retry)
}
function select(j){
 i=(j+15)%15;wholeReel=true;band=colors(i).length-1;sync();chromeUI()
}
const feed=feedControl(panel,{
 page:()=>page,
 refresh:()=>live?.refreshPaper()
})
// Keep the gallery live while trying collection-wide colorways.
const quickThemes=[0,1,2,3]
function themeDial(inks){
 return 'conic-gradient(from -45deg,'+inks.map((v,k)=>v+' '+k*100/inks.length+'% '+(k+1)*100/inks.length+'%').join(',')+')'
}
function activeTheme(){
 return themes.findIndex((_,k)=>frames.every((f,j)=>score(f,j,k).join()===colors(j).join()))
}
function toggleThemes(open){
 const strip=$('#quick-themes')
 if(!strip)return
 strip.hidden=!open
 $('#view-tools').classList.toggle('expanded',open)
 $('#theme-key').setAttribute('aria-expanded',String(open))
 viewControls()
}
function chooseTheme(k){
 if(k<0){
  if(!get('customPalette'))return
  edits=unpack(get('customPalette'),frames)
 }else{
  if(activeTheme()<0)save('customPalette',pack(edits))
  edits=frames.map((f,j)=>k?[...score(f,j,k)]:null)
 }
 save('edits',pack(edits));sync();viewControls()
 live?.preferences(true)
 if(page)refresh()
 ambient(colors(i).at(-1),true)
 $('#announcement').textContent=k<0?t('Custom colors','Colores propios','Colors propis'):t(...themes[k].labels)
}
// A native modal makes everything outside it inert. Move the same controls
// into the top layer and return them before the modal is discarded.
function mountTools(host=document.body){
 const tools=$('#view-tools')
 if(!tools)return
 host.append(tools);toggleThemes(false)
}
let cancelInk
function addInk(){
 if(cancelInk)return
 const frame=i,layer=band,start=colors(i)[band]
 cancelInk=mixInk(start,t,v=>live?.previewInk(nextPalette(v)),v=>{
  cancelInk=null
  if(frame!==i||layer!==band||page||base!=='detail')return
  if(v&&v!==start)api.change(v,pickerHistory(recent,start))
  else live?.refreshInks()
 },mountTools,()=>ownedRolls,rolls=>setPrefs({rolls}))
}
function viewControls(){
 if(!HALO)return
 let tools=$('#view-tools')
 if(!tools){
  tools=document.createElement('div');tools.id='view-tools'
  tools.innerHTML='<button id="set-kit" data-act="kit"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M10 2h4v9h5l-7 7-7-7h5zM4 19h16v3H4z"/></svg></button><div id="quick-themes" role="group" hidden></div><button id="theme-key" data-act="swatches" aria-controls="quick-themes" aria-expanded="false"><i class="ink"></i><svg class="close-key" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6L18 18M6 18L18 6" stroke="currentColor" stroke-linecap="round" stroke-width="2"/></svg></button><button data-act="view"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><g class="tiles"><rect x="2" y="2" width="8" height="8" rx="2"/><rect x="14" y="2" width="8" height="8" rx="2"/><rect x="2" y="14" width="8" height="8" rx="2"/><rect x="14" y="14" width="8" height="8" rx="2"/></g><g class="wheel"><ellipse cx="12" cy="12" rx="11" ry="6" transform="rotate(-48 12 12)"/><circle cx="12" cy="12" r="3" fill="currentColor"/><circle cx="19" cy="5" r="2" fill="currentColor"/></g></svg></button>'
  const language=document.createElement('label')
  language.id='language-key'
  language.innerHTML='<span aria-hidden="true"></span><select id="lang"><option value="en">English</option><option value="es">Español</option><option value="ca">Català</option></select>'
  tools.prepend(language,skyKey())
  const close=document.createElement('button')
  close.id='close-guide';close.dataset.act='back';close.textContent='×';tools.append(close)
  document.body.append(tools)
  $('#lang').onchange=e=>{
   lang=e.target.value;save('lang',lang);toggleThemes(false)
   live?.preferences(false)
   if(page)refresh()
   else {chromeUI();sync()}
   $('#darkroom')?.localize?.()
   $('#mix-ink')?.localize?.()
  }
  const strip=$('#quick-themes')
  strip.ariaLabel=t('Collection themes','Temas de la colección','Temes de la col·lecció')
  for(const k of [-1,...quickThemes]){
   const button=document.createElement('button')
   button.dataset.act='preset'+k
   button.title=button.ariaLabel=k<0?t('Restore custom colors','Recuperar mis colores','Recupera els meus colors'):t(...themes[k].labels)
   button.innerHTML=k<0?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5v6h6M4 11a8 8 0 1 1 2 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>':'<i class="ink"></i>'
   if(k>=0)button.style.setProperty('--inks',themeDial(themes[k].colors))
   strip.append(button)
  }
  const more=document.createElement('button')
  more.id='more-colors';more.dataset.act='manual';more.textContent=t('More','Más','Més')
  strip.append(more)
  document.addEventListener('pointerdown',e=>{
   if(!strip.hidden&&!tools.contains(e.target))toggleThemes(false)
  },true)
  tools.addEventListener('focusout',e=>{
   if(e.relatedTarget&&!tools.contains(e.relatedTarget))toggleThemes(false)
  })
 }
 const modal=tools.closest('dialog')
 all('.sky-key').forEach(labelSky)
 $('#lang').value=lang
 $('#lang').ariaLabel=t('Language','Idioma','Idioma')
 $('#language-key span').textContent=lang.toUpperCase()
 $('#close-guide').hidden=!page||!!modal||page==='files'
 $('#close-guide').ariaLabel=t('Close guide','Cerrar guía','Tanca la guia')
 $('#more-colors').textContent=t('More','Más','Més')
 $('#more-colors').hidden=!!modal||!!page||base!=='gallery'
 $('#quick-themes').ariaLabel=t('Collection themes','Temas de la colección','Temes de la col·lecció')
 const allFiles=tools.querySelector('#set-kit')
 allFiles.title=allFiles.ariaLabel=downloadLabel()
 const palette=$('#theme-key'),toggle=tools.querySelector('[data-act=view]')
 toggle.hidden=base!=='gallery'||!!page||!!modal
 const active=activeTheme()
 const inks=active<0?[...new Set(colors(i))]:themes[active].colors
 palette.style.setProperty('--inks',themeDial(inks))
 palette.ariaLabel=palette.title=tools.classList.contains('expanded')?t('Close themes','Cerrar temas','Tanca els temes'):t('Colors and themes','Colores y temas','Colors i temes')
 for(const button of all('#quick-themes [data-act^=preset]')){
  const k=Number(button.dataset.act.slice(6))
  button.title=button.ariaLabel=k<0?t('Restore custom colors','Recuperar mis colores','Recupera els meus colors'):t(...themes[k].labels)
  if(k<0)button.hidden=!get('customPalette')||active<0
  else button.setAttribute('aria-pressed',String(k===active))
 }
 toggle.ariaLabel=toggle.title=overview?t('Show wheel','Ver rueda','Mostra la roda'):t('Show grid','Ver cuadrícula','Mostra la graella')
 toggle.setAttribute('aria-pressed',String(overview))
}
function chromeUI(){
 viewControls()
 feed.layout()
 document.documentElement.lang=lang
 document.title=frames[i].title+' · Space Age'
 book.hidden=base!=='gallery'||stillOnly
 all('.stack button').forEach((b,k)=>{b.tabIndex=k===i?0:-1;b.setAttribute('aria-current',k===i)})
 if(base==='gallery')caption(num(i)+' / 15    ·    SPACE AGE',frames[i].title,t('Swipe to browse · Tap the photo to replace it, or the frame to change colors','Toca la foto para cambiarla o el marco para elegir colores','Toca la foto per canviar-la o el marc per triar colors'))
}
function caption(k,h,d){
 const el=$('#announcement'),value=[k,h,d].join(' · ')
 if(el.textContent!==value)el.textContent=value
}
function readRoute(){
 overview=location.hash==='#all'
 const hash=location.hash==='#photo'?'gallery':location.hash==='#palette'?'color':location.hash.slice(1)
 page=['files','casting'].includes(hash)?hash:''
 base=page||Object.hasOwn(routes,hash)?'detail':'gallery'
 position=page?Math.min(7,Math.max(0,Number(q.get('at'))||0)):Object.hasOwn(routes,hash)?routes[hash]:0
 wholeReel=true;band=colors(i).length-1
}
function dispose(){
 if(panel.open)panel.close()
 document.body.classList.remove('reading')
 book.inert=false;$('#access').inert=overview;panel.onscroll=null
 panel.replaceChildren();page='';feed.reset();scene=null
}
function arrange(open,chosen=i){
 overview=open;feed.layout();viewControls()
 if(open){
  const bar=$('#gridbar')
  bar.innerHTML=act('orbit','‹ '+t('Wheel','Rueda','Roda'),'key')+go('palette',t('Colors','Colores','Colors'))+act('allkits',t('Download all','Descargar todo','Baixa-ho tot')+' ↓')
 }
 $('#access').inert=open
 sync();live?.arrange(open,chosen)
}
function navigate(where,mark){
 if(where==='photo')return upload()
 if(HALO&&where==='palette')where='color'
 returnGuide=page==='files'&&where==='casting'?{step:feed.step,amount:feed.view.amount}:null
 if(page)dispose()
 if(where==='all'){
  if(base!=='gallery'||live?.isReading()){base='gallery';position=0;chromeUI();live?.place(base,i,'')}
  arrange(true);return
 }
 if(overview)arrange(false)
 if(where==='color'){
  feed.layout()
  if(base==='detail'&&position<.57&&!live?.isReading()){position=0;sync();live?.resetView();return}
  where='color'
 }
 if(where==='gallery'||Object.hasOwn(routes,where)){
  const before=base
  base=where==='gallery'?'gallery':'detail';position=routes[where]||0
  if(before==='gallery'&&base==='detail')history.pushState({},'')
  sync();chromeUI();return live?.place(base,i,before)
 }else{
  page=where;ret=base;sync();openPage({mark})
 }
}
function back(after){
 if(page==="files"&&live)return live.travel(0)
 if(!page)return navigate('gallery')
 if(returnGuide){
  const last=returnGuide;returnGuide=null;dispose();ambient(colors(i).at(-1),true);page='files';sync();openPage({mark:last.step,amount:last.amount});return
 }
 const done=()=>{
  const printer=HALO&&page==='files'
  if(page==='files')position=Math.max(1,feed.step)
  if(printer)live?.bookmark(feed.step)
  dispose();ambient(colors(i).at(-1),true);sync();chromeUI()
  if(printer)return navigate('gallery')
  live?.resume()
  if(typeof after==='function')after()
 }
 if(live)live.retractPaper(done);else done()
}
window.onpopstate=e=>{
 live?.resetTravel()
 cancelInk?.()
 returnGuide=null
 dispose();Object.assign(url,{href:location.href})
 readRoute();sync();chromeUI();live?.place(base,i,'');if(overview)arrange(true);else $('#access').inert=false;if(page)openPage({})
}
function fallback(){
 stillOnly=true;book.hidden=true;$('#rescue').hidden=false;
}
function refresh(){
 const mark=feed.step,amount=feed.view.amount,which=page
 dispose();page=which;chromeUI();sync();openPage({mark,amount})
}
function thumbnails(){
 all('#notes [data-img]').forEach(c=>draw(c,+c.dataset.img))
}

function shell(title,content,kind){
 ret=base
 panel.className=kind
 panel.innerHTML='<div class="rail"><span></span></div>'+content
 panel.setAttribute('aria-label',title)
 viewControls()
 panel.show();panel.scrollTop=0
 document.body.classList.add('reading')
 panel.onscroll=null
 panel.style.setProperty('--feed',live?0:1)

 panel.querySelector('.rail span').textContent='SPACE AGE  /  '+num(i)+'  ·  '+frames[i].title.toUpperCase()
 book.inert=true;$('#access').inert=true

}
function paperState(){
 const stages=all('#notes [data-stage]')
 let progress=6,model=i,stage=0,turn=0
 if(page==='files')progress=feed.step
 if(page==='casting'){
  const n=Math.max(0,Math.floor(feed.step)-1)
  const fraction=feed.step>=stages.length+1?1:feed.step%1
  stage=Math.min(n,3);turn=feed.step<1?0:fraction
 }
 return {page,progress,stage,model,turn,inks:null}
}
function chapters(){
 const root=panel.querySelector('.storyText,.paper')
 const wrap=nodes=>{
  if(!nodes.length)return
  const group=document.createElement('div')
  nodes[0].before(group);group.append(...nodes);group.className='beat'
 }
 const nodes=[...root.children],first=nodes.findIndex(el=>el.matches('section'))
 const lead=nodes.slice(0,first)
 const split=lead.findIndex(el=>el.matches('.supplies'))
 if(split>0){wrap(lead.slice(0,split));wrap(lead.slice(split))}
 else wrap(lead)
 const sections=[...root.querySelectorAll(':scope > section')]
 for(const section of sections){
  if(section.id!=='assembly'){section.classList.add('beat');continue}
  const titles=[t('Fit the magnets','Coloca los imanes','Col·loca els imants'),t('Attach the back','Pega el dorso','Enganxa el dors'),t('Insert the photo','Inserta la foto','Insereix la foto')]
  section.querySelector('ol').setAttribute('role','list')
  section.querySelectorAll('li').forEach((el,j)=>{
   const text=document.createElement('span'),title=document.createElement('strong')
   title.textContent=titles[j];text.append(...el.childNodes);el.append(title,text)
   el.classList.add('beat')
  })
 }
 if(page==='casting')root.querySelector(':scope > button[data-act=back]')?.remove()
 const beats=[...root.querySelectorAll('.beat')]
 beats.forEach((el,j)=>el.dataset.count='✦  '+num(j)+' / '+num(beats.length-1))

}
function openPage(s){
 const f=frames[i],title=f.title
 if(page==='files'||page==='casting'){
  const paper=document.createElement('div')
  paper.innerHTML=page==='files'?bench(f):casting()
  paper.querySelector('.anchors')?.remove()
  paper.querySelector('[data-go=photo]')?.remove()
  paper.querySelectorAll('h3 button').forEach(b=>b.replaceWith(b.textContent))
  paper.querySelectorAll('button.change').forEach(b=>{
   const line=document.createElement('div');line.className='change';line.innerHTML=b.innerHTML;b.replaceWith(line)
  })
  paper.querySelectorAll('[data-go=color]').forEach(b=>b.dataset.go='palette')
  if(page==='files'){
   paper.querySelector('#layers h3').insertAdjacentHTML('afterend','<figure class="diagram">'+thumb(i)+'</figure>')
  }
  if(page==='files'){
   illustrate(paper,f)
   const steps=paper.querySelectorAll('li')
   steps.forEach((li,j)=>li.dataset.order=j)
  }
  shell(title,'<main class="paper">'+paper.innerHTML+'</main>','ticket')
 }
 chapters()
 thumbnails()
 feed.start(s.mark??(page==='files'&&base==='detail'?position:0),s.amount)
 if(s.y){panel.scrollTop=s.y;feed.track()}
 live?.read()
}

const section=(id,n,title,html)=>'<section id="'+id+'" data-stage="'+n+'"><h3>'+title+'</h3>'+html+'</section>'
function intro(eyebrow){
 return '<small>'+eyebrow+'</small><h2 id="sceneName">'+frames[i].title+'</h2>'
}
function bench(f){
 const list=colors(i),{colors:rolls,changes}=recipe(list)
 const labels=[t('Front','Frente','Frontal'),t('Layers','Capas','Capes'),t('Back','Dorso','Dors'),t('Assembly','Montaje','Muntatge'),t('Photo','Foto','Foto')]
 const from=side(f),first=t('Start','Inicio','Inici'),after=t('After layer','Tras la capa','Després de la capa')
 const rows=changes.map(({slot,i:j,reused})=>'<button class="change" data-stage="1" data-reel="'+(slot-1)+'" data-act="slot'+(slot-1)+'">'+dot(list[j])+'<span>'+(j?after+' '+f.after[j-1]:first)+'</span><b>'+slot+' · '+name(list[j])+(reused?' ↺':'')+'</b></button>').join('')
 const mm=fmt(.08),front=fmt(.18),nozzle=fmt(.4)
 return intro(t('Print','Imprimir','Imprimeix')+' / '+num(i))+'<p class="meta">'+dims(f)+' · '+spools(rolls.length)+' · FDM · '+fmt(.4)+' mm</p>'+printerSetup(changes.length>1)+'<div class="links">'+fileLink()+'</div>'+
 '<div class="supplies"><h3>'+t('Materials','Materiales','Materials')+'</h3><p>'+essentials(1)+'</p><p>Front.3mf + Back.3mf</p></div>'+
 '<div class="anchors">'+labels.map((s,j)=>act('jump'+j,s)).join('')+'</div>'+
 section('front',0,labels[0],'<div class="spec"><b>PLA · Ø '+nozzle+' mm</b><span>'+t('First layer','Primera capa','Primera capa')+' '+front+' mm</span><span>'+t('Then','Después','Després')+' '+mm+' mm</span><span>3 '+t('walls','paredes','parets')+' · Arachne</span><span>15% '+t('gyroid','giroide','giroide')+'</span><span>'+t('Auto supports','Soportes automáticos','Suports automàtics')+'</span></div><p>'+t('Keep the supplied orientation at 100%. One front per plate. Turn off arc fitting.','Conserva la orientación y la escala. Un frente por placa. Desactiva el ajuste de arcos.','Conserva l’orientació i l’escala. Un frontal per placa. Desactiva l’ajust d’arcs.')+'</p>'+(i===7?'<b>'+t('Use 20 top shell layers.','Usa 20 capas superiores.','Fes servir 20 capes superiors.')+'</b>':''))+
 section('layers',1,spools(rolls.length)+' · '+(changes.length-1)+' '+(changes.length===2?t('change','cambio','canvi'):t('changes','cambios','canvis')),rows+'<p id="swap-rule">'+swapRule(changes.length===1)+'</p><div class="links">'+go('color',t('Edit colors','Editar colores','Edita els colors'))+act('notes',t('Save notes','Guardar notas','Desa les notes')+' ↓')+act('share',t('Copy link','Copiar enlace','Copia l’enllaç'))+'</div>')+
 section('back',3,t('Shared back','Dorso común','Dors comú'),'<p>'+t('0.20 mm first layer, then 0.08 mm. Print separately in opaque PLA. No supports. Three walls, Arachne, 15% gyroid. Disable arc fitting.','Imprime aparte en PLA opaco, sin soportes. Tres paredes, Arachne, 15% giroide. Desactiva el ajuste de arcos.','Imprimeix a part en PLA opac, sense suports. Tres parets, Arachne, 15% giroide. Desactiva l’ajust d’arcs.')+'</p>'+go('casting',label('casting')+' ↗'))+
 section('assembly',2,labels[3],'<ol>'+[
 t('Glue three 6 × 3 mm disc magnets into the pockets. Let the adhesive cure.','Pega tres imanes de disco de 6 × 3 mm en los huecos. Deja curar el adhesivo.','Enganxa tres imants de disc de 6 × 3 mm als encaixos. Deixa curar l’adhesiu.'),
 registration(f)+' '+t('Dab glue on the flat outer rails, clear of the slot and springs. Align and press. Let cure.','Pon gotas en los bordes planos exteriores, lejos de la ranura y los muelles. Alinea, presiona y deja curar.','Posa gotes a les vores planes exteriors, lluny de la ranura i les molles. Alinea, prem i deixa curar.'),
 t('Once cured, slide the untrimmed 86 × 54 mm Instax Mini in','Cuando seque, introduce la Instax Mini de 86 × 54 mm sin cortar','Quan sigui sec, introdueix la Instax Mini de 86 × 54 mm sense retallar')+' <b>'+from+'</b>.'].map(s=>'<li>'+s+'</li>').join('')+'</ol>')+
 section('care',4,t('Changing photos','Cambiar la foto','Canvia la foto'),'<p>'+t('Slide the print out the same way it went in. Leave the back attached.','Extrae la foto por la misma abertura sin despegar el dorso.','Treu la foto per la mateixa obertura sense desenganxar el dors.')+'</p><div class="links">'+go('photo',t('Try a photo','Probar foto','Prova una foto'))+act('paper',t('Print instructions','Imprimir instrucciones','Imprimeix les instruccions'))+ext('guide/#questions',t('Help','Ayuda','Ajuda'))+ext('license/',t('Credits','Créditos','Crèdits'))+'</div>')
}
function casting(){
 const steps=[
 [t('Make the mold','Prepara el molde','Prepara el motlle'),t('Pour silicone into trays 01 and 02 separately. Cure, peel out both halves and check the keys.','Vierte silicona en las bandejas 01 y 02 por separado. Deja curar, desmolda y comprueba el encaje.','Aboca silicona a les safates 01 i 02 per separat. Deixa curar, desemmotlla i comprova l’encaix.')],
 [t('Fill','Rellenar','Omple'),t('Pour resin into the silicone mold, never the printed trays. Fill the fork tips from the bottom. Wet the springs and magnet seats, then fill the rail.','Vierte resina en la silicona, nunca en las bandejas impresas. Rellena las puntas desde el fondo. Cubre los muelles y los alojamientos de los imanes, luego el carril.','Aboca resina a la silicona, mai a les safates impreses. Omple les puntes des del fons. Cobreix les molles i els encaixos dels imants, després el carril.')],
 [t('Close','Cerrar','Tanca'),t('Roll the lid down from one short end. Leave all seven outlets clear and tighten evenly to the spacers.','Cierra desde un extremo corto. Deja libres las siete salidas y aprieta por igual hasta los topes.','Tanca des d’un extrem curt. Deixa lliures les set sortides i prem fins als topalls per igual.')],
 [t('Release','Desmoldar','Desemmotlla'),t('After curing, release and trim. Dry-fit, bond with guide 03, then seat the magnets with stop 04 after curing.','Tras el curado, desmolda y recorta. Prueba en seco, pega con la guía 03 y, una vez seco, coloca los imanes con el tope 04.','Desemmotlla i retalla un cop curat. Prova en sec, enganxa amb la guia 03 i, un cop sec, posa els imants amb el topall 04.')]]
 return '<small>SPACE AGE</small><h2 id="sceneName">'+label('casting')+'</h2><div class="links">'+'<a href="cast.zip" download="Gravity-Casting-Kit.zip">Kit ZIP ↓</a>'+ext('casting/Gravity-Casting-Guide.pdf','PDF')+'</div><p>'+t('Before mixing, follow the material safety sheets and supplier instructions for protection, ventilation and curing.','Antes de mezclar, consulta las fichas de seguridad e instrucciones de protección, ventilación y curado.','Abans de barrejar, consulta les fitxes de seguretat i les instruccions de protecció, ventilació i curat.')+'</p>'+steps.map(([a,b],j)=>section('cast'+j,5+j,act('mold'+j,num(j)+' · '+a),'<p>'+b+'</p>')).join('')+act('back','‹ '+label(ret),'key')
}
let inkCache,inkKey
function sessionInks(){
 const js=colors(i)
 const owned=ownedRolls.slice(0,4)
 const cacheKey=[i,band,...owned,...js,"/",...recent].join()
 if(cacheKey===inkKey)return inkCache
 inkKey=cacheKey
 return inkCache=[...new Set([...(HALO?[js[band],...recent,...js]:recent),...suggested(frames[i],i,recent,js,band),...js,...Object.keys(names)])].filter(v=>!owned.includes(v)).slice(0,20)
}
function upload(){
 editPhoto({t,mountTools,right:!!frames[i].wideRight,wide:frames[i].orientation==='landscape',
  restore:custom?api.clearPhoto:null,
  eject:()=>live?.expose?.(true),finish:()=>live?.stopFilm?.(),
  commit(pair,wide,right){
   custom=pair;live?.photos()
   if(stillOnly)draw($('#dummy canvas'),i)
   live?.expose?.(false,wide,right)
  }
 })
}
panel.oncancel=e=>{e.preventDefault();back()}
document.onclick=async e=>{
 const b=e.target.closest('button');if(!b)return
 const a=b.dataset.act,dest=b.dataset.go
 if(!a&&!dest)return
 sound.click()
 if(a==='swatches')return toggleThemes($('#quick-themes').hidden)
 if(a?.startsWith('preset')){toggleThemes(false);return chooseTheme(Number(a.slice(6)))}
 if(HALO&&b.closest('#view-tools'))toggleThemes(false)
 if(a==='manual')return navigate('color')
 if(dest)return navigate(dest)
 if(a==='kit'||a==='allkits')return download()
 if(a==='view')return arrange(!overview)
 if(a==='orbit')return arrange(false)
 if(['cancel','done','back'].includes(a))return back()
 if(a.startsWith('print')){select(+a.slice(5));live?.place(base,i,'');return navigate('files')}
 if(a==='paper')window.print()
 else if(a==='light'){
  const match=fixedLight();q.delete('lighting');save('lighting',match?'match':'fixed');sync();ambient(colors(i).at(-1),true)
  b.textContent=(match?'✓ ':'○ ')+t('Match lighting','Luz a juego','Llum a joc')
 }else if(a==='notes'){
  const text=[essentials(1),printRules(recipe(colors(i)).changes.length===1),card(i)].join('\n\n')
  const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([text],{type:'text/plain'}));link.download=frames[i].key+'.txt';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),10000)
 }else if(a==='share'){
  try{await navigator.clipboard.writeText(location.href);b.textContent='✓ '+t('Copied','Copiado','Copiat')}catch{prompt('URL',location.href)}
 }else if(a==='sound'){$('#sound').click();b.textContent=t('Sound','Sonido','So')+' '+($('#sound').ariaPressed==='true'?'✓':'○')}

}
readRoute();sync();chromeUI();if(overview)arrange(true);if(page)openPage({})
const loaded={develop,photo}
const nextPalette=v=>replaceInk(colors(i),band,wholeReel,v)
// Keep the gesture alive across the script and environment-map loads.
let routeHooks
const motion=tableMotion({
 reduce:matchMedia('(prefers-reduced-motion:reduce)'),
 current:()=>routeHooks?.current()??Number(page==='files'),
 allowed:(el,...args)=>!stillOnly&&(routeHooks?routeHooks.allowed(el,...args):!overview&&!el.closest('a,button,select,input')),
 settled:n=>routeHooks.settled(n),
 paint(x,...args){
  if(routeHooks)return routeHooks.paint(x,...args)
  const image=$('#rescue img')
  if(image)image.style.transform='scale(1.1) translateX('+(-4*Math.sin(x*Math.PI*2/3))+'%)'
  return false
 }
})
const api={night:()=>night,skyKey,attachTable(hooks){routeHooks=hooks;return motion},makeReceiver,switchTo,download,feed,paperState,back,overview:()=>overview,arrange,restoreCaption:chromeUI,frames,select,colors,sound,openFrame:()=>navigate('detail'),initial:()=>i,getPage:()=>page,getBase:()=>base,lang:()=>lang,
 t,name,caption,navigate,side,spools,fmt,dim:dims,position:()=>position,
 hasPhoto:()=>!!custom,
 crop:()=>[1,0,0],
 clearPhoto(){custom=null;live?.photos()},
 upload,
 band:()=>band,setBand(n,reel=false){band=Math.max(0,Math.min(colors(i).length-1,n));wholeReel=reel},inks:sessionInks,personal:()=>ownedRolls,
 report(p){
  const last=position;position=p
  if((last>=1)!==(p>=1))feed.layout()
  if(last!==p&&(Math.floor(last*10)!==Math.floor(p*10)||p===0||p===7))sync()
 },
 addInk,
 change(v,session){
  const a=nextPalette(v)
  if(session){recent=session(v);save('recent',recent.join(','))}
  else rememberColors([v,colors(i)[band]])
  edits[i]=a.join()===frames[i].palette.join()?null:a
  if(base==='detail'&&position<.57)live?.refreshInks()
  save('edits',pack(edits));sync();viewControls();ambient(v,true)
 },
 fail:fallback}
window.onkeydown=e=>{
 if($('#kits[open]')||e.target.id==='lang'||$('#darkroom'))return
 if(HALO&&$('#quick-themes')&&!$('#quick-themes').hidden){
  if(e.key==='Escape'){e.preventDefault();toggleThemes(false);$('#theme-key').focus();return}
  if(e.key.startsWith('Arrow')){
   const list=all('#quick-themes button').filter(b=>!b.hidden)
   const dir=['ArrowRight','ArrowDown'].includes(e.key)?1:-1
   const n=list.indexOf(e.target)
   list[n<0?0:(n+dir+list.length)%list.length].focus();e.preventDefault()
  }
  return
 }
 if(e.target.closest('#view-tools')&&e.key!=='Escape')return
 if(overview&&!page){
  if(e.key==='Escape'){e.preventDefault();arrange(false);return}
  const buttons=all('.stack button'),current=buttons.indexOf(e.target)
  const delta={ArrowRight:1,ArrowLeft:-1,ArrowDown:live?.columns,ArrowUp:-live?.columns}[e.key]
  if(delta){e.preventDefault();buttons[((current<0?i:current)+delta+15)%15].focus()}
  else if(e.key==='Enter'&&current<0&&!e.target.closest('button,a'))arrange(false)
  return
 }
 if(page&&e.key==='Escape'){e.preventDefault();back();return}
 if(page&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.target.matches('input,select,textarea')){
  const delta={PageDown:panel.clientHeight,PageUp:-panel.clientHeight,ArrowDown:50,ArrowUp:-50,Home:-panel.scrollHeight,End:panel.scrollHeight}[e.key]
  if(delta){e.preventDefault();panel.scrollBy({top:delta,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});return}
 }
 if(page||e.target.matches('input,select,button')||e.ctrlKey||e.metaKey)return
 if(e.key==='Escape'){if(base!=='gallery')navigate('gallery');return}
 const k={ArrowLeft:1,ArrowRight:3,ArrowDown:3,ArrowUp:1,Enter:base==='detail'&&position>.74?3:2,f:5,c:2,p:4,o:9}[e.key]
 if(k){e.preventDefault();live?.action(k)}
}

const script=document.createElement('script')
script.src=HALO?(location.pathname.endsWith("/prior.html")?"prior.js":"table-scene.js?v=79"):location.pathname.endsWith('/ultra.html')?'ultra.js':'app.js?v=24'
script.onload=async()=>{
 try{
  live=await window.startDiner(api,loaded)
  if(stillOnly){stillOnly=false;$('#rest').hidden=true}
  chromeUI();live.place(base,i,null)
  motion.refresh()
  ambient(colors(i).at(-1),true)

 }catch(err){console.error(err);api.fail()}
}
script.onerror=api.fail
function boot(){
 if(script.isConnected)return
 document.head.append(script)
 setTimeout(()=>{if(!live)fallback()},6500)
}
ensureReady=boot
boot()
if(openDownload)download()

function ambient(value,fast=false){
 clearTimeout(ambient.job)
 const apply=()=>{
  const fixed=fixedLight()
  const vivid=colors(i).findLast(v=>!['#202323','#f0eadb'].includes(v))
  const hex=fixed?'#ff9145':page!=='palette'&&['#202323','#f0eadb'].includes(value)?vivid||value:value
  const root=document.documentElement.style
  root.setProperty('--accent',hex)
  root.setProperty('--tint','color-mix(in srgb,'+hex+' 42%,#fff3d5)')
  live?.light(hex)
  scene?.light(hex)
  const b=$('[data-act=light]')
  if(b)b.textContent=(fixed?'○ ':'✓ ')+t('Match lighting','Luz a juego','Llum a joc')
 }
 if(fast)apply();else ambient.job=setTimeout(apply,340)
}
