function add(c){if(!owned(c))state.stock.push(c)}
function stock(){openPanel('My spools');cabinet()}
$('stock').onclick=stock;
function options(apply){cabinet(apply)}
function cabinet(apply){
 const dialog=$('picker'),panel=$('panel')
 dialog.classList.add('cab')
 const activeFrame=data.designs.find(x=>x.key===location.hash.slice(1))||data.designs.find(x=>x.key===url().searchParams.get('frame')&&x.family===$('family').value)||data.designs.find(x=>x.family===$('family').value)
 const room=activeFrame?.family==='mediterranean-balconies'?activeFrame.key.slice(-3):activeFrame?.family||'space-age'
 dialog.dataset.studio=room
 const night=(document.body.dataset.light|| (matchMedia('(prefers-color-scheme: dark)').matches?'night':'day'))==='night'
 dialog.style.setProperty('--backdrop','url(hours/work/'+room+(night?'-night':'-day')+'.webp)')
 dialog.dataset.time=night?'night':'day'
 dialog.onclose=()=>{dialog.classList.remove('cab');dialog.onclose=null}
 dialog.querySelector('form button').textContent='Done'
 const root=document.createElement('div');root.className='mill';panel.append(root)
 const groups={'Design colors':Object.values(targets),...brands}
 const sample=targets[activeFrame?.spools?.find(n=>targets[n]&&!['Charcoal','White','Warm ivory'].includes(n))]||targets[activeFrame?.spools?.[0]]||targets.Tangerine
 let source=0,current=null,custom=false,selected=state.stock[0]||sample
 const same=(a,b)=>a.hex.toUpperCase()===b.hex.toUpperCase()
 const reel=(parent,c,big=false)=>{
  const el=document.createElement('canvas');el.dataset.tint=c.hex;el.className=big?'giant':'mini';el.style.setProperty('--tone',c.hex);el.setAttribute('aria-hidden','true');parent.append(el);return el
 }
 function draw(message='',jump=false){
  const positions=[...root.querySelectorAll('.track')].map(e=>e.scrollLeft)
  root.replaceChildren()
  const piece=(parent,cls,text='',tag='div')=>{const el=document.createElement(tag);el.className=cls;el.textContent=text;parent.append(el);return el}
  const key=(el,title,fn,cls='')=>{const b=button(el,title,fn);b.className=cls;b.type='button';return b}
  const header=piece(root,'loft')
  const hero=reel(header,selected,true)
  const caption=piece(header,'stamp')
  piece(caption,'code',custom?'CUSTOM PLA':current?'EDIT SPOOL':'PLA   /   '+selected.hex.toUpperCase())
  piece(caption,'tone',selected.name)
  function reset(){current=null;custom=false;selected=state.stock[0]||sample;draw('',true)}
  function mix(c){current=c;custom=true;selected=c||{name:'Mix a color',hex:'#167C78'};draw('',true)}
  function save(c){
   if(apply){apply(c,custom);return}
   const old=current
   if(!old&&owned(c)){mix(state.stock.find(x=>same(x,c)));return}
   editShelf(()=>{
    if(old){
     state.stock=state.stock.filter(x=>x!==old||!state.stock.some(y=>y!==old&&same(y,c))).map(x=>x===old?c:x)
     for(const map of [state.pins,...Object.values(state.local)])for(const k in map)if(map[k]&&same(map[k],old))map[k]=c
    }else add(c)
   })
   custom=false;current=null;selected=c;draw(old?'Changes saved':c.name+' added')
   const strip=root.querySelector('.mine');if(!old)strip.scrollLeft=strip.scrollWidth
  }
  if(custom){
   const form=piece(root,'ticket','','form')
   form.innerHTML='<label>Color<input type="color" aria-label="Pick a color"></label><label>Name<input aria-label="Spool name" placeholder="Optional" maxlength="40"></label><label>Hex<input aria-label="Custom hex" maxlength="7" pattern="#?[A-Fa-f0-9]{6}" autocapitalize="characters"></label><div class="keys"></div>'
   const [picker,name,hex]=form.elements
   picker.value=selected.hex;name.value=current?.name||'';hex.value=selected.hex.toUpperCase()
   function tint(){hero.dataset.tint=picker.value;hero.style.setProperty('--tone',picker.value);hero.repaint?.();caption.lastChild.textContent=name.value.trim()||picker.value.toUpperCase()}
   picker.oninput=()=>{hex.value=picker.value.toUpperCase();tint()}
   hex.oninput=()=>{if(/^#?[a-f0-9]{6}$/i.test(hex.value)){picker.value='#'+hex.value.replace('#','');tint()}}
   name.oninput=tint
   const keys=form.lastChild
   key(keys,'Cancel',reset)
   if(current)key(keys,'Remove',()=>{editShelf(()=>state.stock=state.stock.filter(x=>x!==current));reset()},'remove')
   piece(keys,'hot',apply?'Use color':current?'Save':'Add spool','button')
   form.onsubmit=e=>{e.preventDefault();const value=picker.value.toUpperCase();save({hex:value,name:name.value.trim()||value})}
  }
  const info=piece(root,'feedback',message||(custom?'Turn the reel or edit the label.':apply?'Choose a reel for this part.':'Tap a saved reel to edit. Swipe to browse.'))
  info.setAttribute('role','status')
  function rail(title,colors,mine){
   const bar=piece(root,'railhead')
   piece(bar,'legend',title)
   if(mine&&!custom)key(bar,'+ Mix color',()=>mix(null),'hot')
   if(!mine){
    const cycle=step=>{source=(source+step+Object.keys(groups).length)%Object.keys(groups).length;draw();root.querySelector('.catalog').scrollLeft=0;root.querySelector(step<0?'.prev':'.next').focus({preventScroll:true})}
    const left=key(bar,'‹',()=>cycle(-1),'prev');left.setAttribute('aria-label','Previous catalog')
    const right=key(bar,'›',()=>cycle(1),'next');right.setAttribute('aria-label','Next catalog')
   }
   const row=piece(root,'track '+(mine?'mine':'catalog'))
   if(!colors.length)piece(row,'empty','Choose a reel below to start your shelf.')
   for(const c of colors){
    const has=owned(c)
    const b=key(row,'',()=>{if(mine&&!apply)mix(c);else save(c)},'reel')
    b.title=c.name+' · '+c.hex
    b.setAttribute('aria-label',(mine&&!apply?'Edit ':apply?'Use ':current?'Replace with ':has?'Edit ':'Add ')+c.name)
    reel(b,c)
    piece(b,'tag',c.name)
    if(!mine&&has&&!apply)piece(b,'check','✓')
   }
   row.onwheel=e=>{if(!e.ctrlKey&&Math.abs(e.deltaY)>Math.abs(e.deltaX)&&row.scrollWidth>row.clientWidth){const last=row.scrollLeft;row.scrollLeft+=e.deltaY;if(last!==row.scrollLeft)e.preventDefault()}}
  }
  if(!custom&&(!apply||state.stock.length))rail('My shelf · '+state.stock.length,state.stock,true)
  if(apply&&!custom)key(header,'+ Mix color',()=>mix(null),'hot mix')
  const group=Object.keys(groups)[source]
  rail((current?'Replace with · ':custom?'Or use · ':apply?'':'Add · ')+group,groups[group],false)
  if(!apply&&!custom){
   const kits=piece(root,'kits')
   const batch=colors=>{editShelf(()=>colors.forEach(n=>add(targets[n])));draw('Shelf updated')}
   data.presets.forEach(([set,total])=>key(kits,set.length+' reels · '+total+' frames',()=>batch(set)))
   key(kits,'All colors',()=>batch(names))
   if(state.stock.length)key(kits,'Clear shelf',e=>{e.currentTarget.textContent='Confirm clear';e.currentTarget.onclick=()=>{editShelf(()=>state.stock=[]);reset()}})
  }
  root.querySelectorAll('.track').forEach((e,i)=>e.scrollLeft=positions[i]||0)
  if(jump)dialog.scrollTop=0
  loadViewer().then(()=>{if(root.isConnected&&dialog.open)window.showReels()}).catch(()=>{})
 }
 draw()
}
