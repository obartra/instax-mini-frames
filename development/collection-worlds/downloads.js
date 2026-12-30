// Both physical keys and the global shortcut open the same compact set of controls.
export function downloadDialog({t,collectionOnly,exit,count,format,mode,onChange,run,sound}){
 if(document.getElementById('kits'))return
 const box=document.createElement('dialog')
 box.id='kits'
 box.setAttribute('aria-labelledby','kits-title')
 const add=(parent,tag,label='')=>{
  const el=document.createElement(tag)
  el.textContent=label;parent.append(el);return el
 }
 const head=add(box,'div');head.className='kit-head'
 add(head,'h2',t('Download','Descargar','Baixa')).id='kits-title'
 const close=add(head,'button','×')
 close.ariaLabel=t('Close','Cerrar','Tanca')
 function leave(){
  if(!box.open)return
  box.close()
  if(exit)exit()
  else box.remove()
 }
 close.onclick=leave
 box.oncancel=e=>{e.preventDefault();leave()}
 box.addEventListener('pointerdown',e=>{if(e.target.closest('button,label'))sound.click()})
 const controls=add(box,'div');controls.className='kit-options'
 const status=add(box,'output')
 status.setAttribute('aria-live','polite')
 const announce=text=>status.textContent=text
 const prefs={format,mode}
 function pair(key,label,options){
  const group=add(controls,'fieldset')
  add(group,'legend',label)
  for(const [value,name] of options){
   const cell=add(group,'label')
   const input=add(cell,'input')
   input.type='radio';input.name=key;input.value=value;input.checked=prefs[key]===value
   add(cell,'span',name)
   input.onchange=()=>{
    prefs[key]=value
    announce(onChange(prefs)?'':t('For this visit only','Solo para esta visita','Només per a aquesta visita'))
   }
  }
 }
 pair('format',t('File format','Formato','Format'),[['3mf','3MF'],['stl','STL']])
 pair('mode',t('Filament changes','Cambio de filamento','Canvi de filament'),[['manual','Manual'],['auto',t('Automatic','Automático','Automàtic')]])
 const keys=add(box,'div');keys.className='kit-actions'
 const choices=[[true,t(`All ${count} frames`,`Los ${count} marcos`,`Els ${count} marcs`)]]
 if(!collectionOnly)choices.unshift([false,t('This frame only','Solo este marco','Només aquest marc')])

 for(const [all,label] of choices){
  const key=add(keys,'button')
  const icon=all?'M8 3H21V16H8ZM5 7V19H17M2 10V22H14':'M3 3H21V21H3Z'
  key.dataset.scope=all?'collection':'frame'
  key.insertAdjacentHTML('beforeend',`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" aria-hidden="true"><path d="${icon}"/></svg>`)
  add(key,'span',label)
  key.insertAdjacentHTML('beforeend','<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M10 2h4v9h5l-7 7-7-7h5zM4 19h16v3H4z"/></svg>')
  key.onclick=async()=>{
   const lock=flag=>box.querySelectorAll('input,.kit-actions button').forEach(el=>el.disabled=flag)
   lock(true)
   try{await run(all,prefs,announce);await leave()}
   catch{announce(t('Download failed. Try again.','Error de descarga. Reintenta.','Error de baixada. Torna-hi.'))}
   finally{lock(false)}
  }
 }
 document.body.append(box)
 if(!exit)box.showModal()
 return box
}
