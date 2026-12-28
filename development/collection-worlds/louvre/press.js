function wm(env,redraw){return machine=>{
 const mount=new rt()
 mount.name='Atelier Louis XV'
 machine.add(mount)
 const enamel=new Mt({color:0x103631,roughness:.36,metalness:.22,envMap:env})
 const brass=new Mt({color:0xc19854,metalness:.71,roughness:.29,envMap:env})
 function block(material,w,h,d,x,y,z){
  const part=new Qe(new qr(w,h,d,2,Math.min(.032,h/3)),material)
  part.position.set(x,y,z);mount.add(part);return part
 }
 block(new Mt({color:0x242829}),2.86,2.22,.065,0,-.12,-1.04)
 block(enamel,2.48,.42,1.66,0,-.84,-.09)
 // Small fixed texture tiles keep the finish stable through the pan.
 function surface(w,h,paint,repeat=1){
  const c=document.createElement('canvas')
  c.width=w;c.height=h
  paint(c.getContext('2d'),w,h)
  const tex=new Ht(c)
  tex.wrapS=tex.wrapT=1000
  tex.repeat.set(repeat,repeat)
  tex.anisotropy=4;tex.needsUpdate=true
  return tex
 }
 let seed=1823
 function noise(){seed=Math.imul(seed,1664525)+1013904223|0;return (seed>>>0)/4294967296}
 const grain=surface(256,256,(ctx,w,h)=>{
  const pixels=ctx.createImageData(w,h)
  for(let y=0;y<h;y++){
   const line=noise()*28
   for(let x=0;x<w;x++){
    const v=90+line+noise()*120
    pixels.data.set([v,v,v,255],4*(y*w+x))
   }
  }
  ctx.putImageData(pixels,0,0)
 },4)
 const patina=surface(768,128,(ctx,w,h)=>{
  const shade=ctx.createLinearGradient(0,0,0,h)
  for(const [pos,color] of [[0,'#426355'],[.11,'#255145'],[.38,'#163e36'],[.94,'#0c2821'],[1,'#305144']])shade.addColorStop(pos,color)
  ctx.fillStyle=shade;ctx.fillRect(0,0,w,h)
  for(let j=0;j<3200;j++){
   ctx.fillStyle=noise()<.48?'#f7efc908':'#06090811'
   ctx.fillRect(noise()*w,noise()*h,noise()*48,.8)
  }
  // Recessed cooling slots with a burnished lower lip.
  for(let j=0;j<19;j++){
   const x=47+17*j
   for(const [dy,color] of [[3,'#628171'],[0,'#071e1b']]){
    ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(x,36+dy,8,56,4);ctx.fill()
   }
  }
  for(const x of [18,w-18])for(const y of [20,h-20]){
   ctx.fillStyle='#061d15';ctx.beginPath();ctx.arc(x,y+1,6,0,2*Math.PI);ctx.fill()
   ctx.fillStyle='#ccaf74';ctx.beginPath();ctx.arc(x,y,4.5,0,2*Math.PI);ctx.fill()
   ctx.fillStyle='#624d27';ctx.fillRect(x-3,y-1,6,2)
  }
 })
 patina.colorSpace=ct
 const panel=new Mt({map:patina,metalness:.27,roughness:.55,roughnessMap:grain,bumpMap:grain,bumpScale:.0018,envMap:env})
 const bezel=new Mt({color:0xb99154,metalness:.68,roughness:.52,roughnessMap:grain,envMap:env})
 const inset=new Mt({color:0x091915,metalness:.37,roughness:.33,envMap:env})
 block(panel,2.77,.454,.053,-.164,-1.257,.933)
 block(bezel,.739,.355,.056,.8,-1.257,.964)
 block(inset,.698,.314,.043,.8,-1.257,.986)
 const dial=new Qe(new gn(.119,.124,.069,32),bezel)
 dial.rotation.x=Math.PI/2;dial.position.set(1.34,-1.257,1.005);mount.add(dial)
 const cap=new Qe(new gn(.096,.096,.008,32),brass)
 cap.rotation.x=Math.PI/2;cap.position.set(1.34,-1.257,1.042);mount.add(cap)
 block(inset,.013,.046,.006,1.34,-1.197,1.047)
 // Soft rectangular contact shadow on the writing desk.
 const pad=document.createElement('canvas')
 pad.width=256;pad.height=160
 const ctx=pad.getContext('2d')
 ctx.filter='blur(8px)';ctx.fillRect(18,16,220,128)
 const shade=new Ht(pad);shade.needsUpdate=true
 const shadow=new Qe(new tn(3.84,2.95),new _t({map:shade,color:0x130c07,transparent:true,opacity:.76,depthWrite:false}))
 shadow.rotation.x=-Math.PI/2;shadow.position.set(0,-1.574,-.02);mount.add(shadow)
 const reels=[-1,1].map(side=>{
  const x=side*.71
  const stand=new rt()
  mount.add(stand);stand.position.set(x,1.65,.06);stand.rotation.y=side*.34
  const spool=im(stand)
  spool.rotation.set(Math.PI/2,0,0);spool.scale.setScalar(.91)
  const witness=new Qe(new gn(.038,.038,.014,12),brass)
  witness.position.set(.377,.365,0);spool.add(witness)
  const axle=new Qe(new gn(.079,.079,.99,20),brass)
  axle.rotation.x=Math.PI/2;stand.add(axle)
  block(brass,.095,.64,.105,x-side*.153,1.37,-.37)
  block(enamel,.42,.09,.26,x-side*.153,1.18,-.37)
  const tube=new Cs([new N(x-side*.31,1.82,.18),new N(side*.21,1.64,.43),new N(side*.07,1.33,.79),new N(0,1.23,1.03)])
  mount.add(new Qe(new Jo(tube,12,.019,6,false),spool.thread))
  return spool
 })
 block(brass,.145,.19,.14,0,1.17,1.03)
 machine.userData.outlet=new N(0,1.09,1.03)
 let active=1
 machine.userData.tintFeed=m=>m.color.copy(reels[active].thread.color)
 machine.userData.setPair=pair=>reels.forEach((s,i)=>s.thread.color.set(pair[i]))
 machine.userData.feed=(mode,t)=>{
  const progress=mode==='base'?t:mode==='relief'?1+t:mode==='back'?2+t:mode==='clear'?2:null
  if(progress===null)return
  active=mode==='relief'||mode==='clear'?0:1
  reels.forEach((s,i)=>s.rotation.y=(i?1:-1)*SharedBench.feedAngle([2,1,2],i+1,progress))
 }
 machine.userData.loadHousing=function load(){
 delete machine.userData.loadHousing
 const map=new Image()
 map.fetchPriority='auto';map.src='./study/press.webp'
 Promise.all([fetch('./study/press.bin',{priority:'auto'}).then(r=>{if(!r.ok)throw Error('Missing housing');return r.arrayBuffer()}),map.decode()]).then(([data])=>{
  const count=new DataView(data).getUint32(0,true)
  const geo=new lt()
  geo.setAttribute('position',new nt(Float32Array.from(new Int16Array(data,4,count*3),v=>v/32000),3))
  geo.setAttribute('uv',new nt(new Uint16Array(data,4+count*6,count*2),2,true))
  geo.setIndex(new nt(new Uint16Array(data,4+count*10),1))
  geo.scale(1.71,1.57,1.35);geo.computeBoundingBox();geo.translate(0,-1.575-geo.boundingBox.min.y,-.06)
  geo.computeVertexNormals()
  const finish=new Ht(map)
  finish.colorSpace=ct;finish.flipY=false;finish.anisotropy=4;finish.needsUpdate=true
  mount.add(new Qe(geo,new Mt({map:finish,envMap:env,metalness:.28,roughness:.57,roughnessMap:grain,bumpMap:grain,bumpScale:.003,envMapIntensity:.78})))
  machine.userData.housingReady=true
  redraw()
 }).catch(err=>{machine.userData.loadHousing=load;console.warn('Retry housing on next workshop visit',err)})
 }
}}
