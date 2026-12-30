// A transaction owns its preview. Only Apply changes the stored colour recipe.
export function paletteStore(key,original,render,storage){
 let saved
 try{storage??=localStorage;saved=JSON.parse(storage.getItem(key))}catch{}
 const valid=v=>Array.isArray(v)&&v.length===2&&v.every(s=>/^#[\da-f]{6}$/i.test(s))
 let state={pair:valid(saved?.pair)?saved.pair:original,frames:Object.fromEntries(Object.entries(saved?.frames||{}).filter(([,p])=>valid(p)))}
 const undo=[]
 const get=(id,s=state)=>s.frames[id]||s.pair
 const paint=s=>render(id=>get(id,s))
 function save(s){
  state=s;paint(s)
  try{storage.setItem(key,JSON.stringify(state))}catch{}
 }
 return {get,paint:()=>paint(state),begin(id){
  const single=id!=null
  let draft=state,history=[]
  const select=pair=>{
   history.push(draft)
   if(!single)draft={...draft,pair:pair||original}
   else{
    const frames={...draft.frames}
    if(pair)frames[id]=pair
    else delete frames[id]
    draft={...draft,frames}
   }
   paint(draft)
  }
  return {select,get pair(){return get(id,draft)},get canUndo(){return !!(history.length||undo.length)},
   reset:()=>select(null),cancel:()=>paint(state),
   undo(){if(history.length)draft=history.pop();else if(undo.length)draft=undo.at(-1);paint(draft)},
   apply(){
    if(draft===state)return
    if(draft===undo.at(-1))undo.pop()
    else{undo.push(state);if(undo.length>24)undo.shift()}
    save(draft)
   }}
 }}
}
export function tray({brand,rows,sets,store,control,preview}){
 const d=document.createElement('dialog')
 d.className='samples '+brand
 d.setAttribute('aria-labelledby','scope')
 d.innerHTML='<header><strong id="scope"></strong><button aria-label="Cancel" class="dismiss">×</button></header><section class="pairs"></section><div class="chips"></div><footer><button class="original"></button><button class="undo">Undo</button><button class="apply">Apply</button></footer>'
 document.body.append(d)
 const find=s=>d.querySelector(s)
 let session,committed
 function add(parent,name,fn){
  const b=document.createElement('button')
  b.type='button';b.textContent=name;b.onclick=fn;parent.append(b);return b
 }
 function change(pair){session.select(pair);update()}
 const choices=sets.map(([name,a,b])=>{
  const pair=[rows[0][1][a][1],rows[1][1][b][1]]
  const button=add(find('.pairs'),name,()=>change(pair))
  button.style.setProperty('--first',pair[0]);button.style.setProperty('--last',pair[1])
  return ()=>button.ariaPressed=String(pair.join()===session.pair.join())
 })
 rows.forEach(([label,colors],i)=>{
  const row=document.createElement('section')
  row.className='chiprow'
  const name=document.createElement('span')
  row.append(name)
  const select=c=>{const pair=session.pair.slice();pair[i]=c;change(pair)}
  for(const [title,hex] of colors){
   const b=add(row,'',()=>select(hex))
   b.title=title;b.ariaLabel=label+' · '+title;b.style.setProperty('--sample',hex)
   choices.push(()=>b.ariaPressed=String(session.pair[i]===hex))
  }
  const input=document.createElement('input')
  input.type='color';input.ariaLabel='Custom '+label
  input.onchange=()=>select(input.value)
  row.append(input);find('.chips').append(row)
  choices.push(()=>{
   const value=session.pair[i]
   input.value=value
   name.textContent=label+' · '+(colors.find(c=>c[1]===value)?.[0]||value)
  })
 })
 function update(){choices.forEach(sync=>sync());find('.undo').disabled=!session.canUndo}
 find('.original').onclick=()=>{session.reset();update()}
 find('.undo').onclick=()=>{session.undo();update()}
 find('.dismiss').onclick=()=>d.close()
 find('.apply').onclick=()=>{session.apply();committed=true;d.close()}
 d.onclose=()=>{if(!committed)session.cancel();preview?.(false);control.focus({preventScroll:true})}
 d.onkeydown=e=>e.stopPropagation()
 return (id,name)=>{
  if(d.open)return
  session=store.begin(id);committed=false
  find('#scope').textContent=name||'Collection materials'
  find('.original').textContent=id==null?'Original':'Use collection'
  update();d.showModal();preview?.(true)
 }
}
export function sample(control,pair){
 control.style.setProperty('--first',pair[0]);control.style.setProperty('--last',pair[1])
}
