const assets=/*MANIFEST*/null;
const imgCache=new Map();
function imageLoad(src){
 if(!imgCache.has(src)){
 const img=new Image();img.src=window.localArt?.[src]||src;imgCache.set(src,img.decode().then(()=>img).catch(err=>{imgCache.delete(src);throw err}));
 if(imgCache.size>42)imgCache.delete(imgCache.keys().next().value)
 }
 return imgCache.get(src)
}
const textures={};
async function getPhoto(r){
 const ratio=assets[r.key].photo[3]>50?'wide':'tall';
 if(!textures[ratio]){
 const img=await imageLoad('coast-'+ratio+'.jpg'),c=document.createElement('canvas');c.width=c.height=256;
 const ctx=c.getContext('2d');ctx.drawImage(img,0,0,256,256);textures[ratio]={c,p:ctx.getImageData(0,0,256,256).data}
 }
 return textures[ratio]
}
window.modelBytes=async k=>{
 if(location.protocol!=='file:'){const res=await fetch(k+'.glb');if(!res.ok)throw Error(k);return res.arrayBuffer()}
 return new Promise((ok,fail)=>{
 const s=document.createElement('script');s.src='offline/'+k+'.js';
 s.onload=()=>{const str=atob(window.localModel[k]);delete window.localModel[k];s.remove();ok(Uint8Array.from(str,c=>c.charCodeAt(0)).buffer)};
 s.onerror=fail;document.head.append(s)
 })
};
window.localModel={};
function mapped(r,original,variant){
 return Object.fromEntries(assets[r.key].groups.map(g=>{
 const back=g.startsWith('back:'),name=back?g.slice(5):g;
 return [g,(original?targets[name]:variant?.map[name]||match(r,name,back)).hex]
 }))
}
async function paint(canvas,r,original=false,variant=null,view=0){
 const meta=assets[r.key],pal=mapped(r,original,variant);
 canvas.setAttribute('aria-label',r.title);
 const token=canvas.drawId=(canvas.drawId||0)+1;
 try{
 const [img,tex]=await Promise.all([imageLoad(r.key+view+'.png'),getPhoto(r)]);
 if(!canvas.isConnected||token!==canvas.drawId)return;
 const frame=img;
 const size=canvas.width=canvas.height=img.width;
 const ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.drawImage(frame,0,0);;
 const pixels=ctx.getImageData(0,0,size,size),p=pixels.data,colors=meta.groups.map(g=>rgb(pal[g]));
 for(let i=0;i<p.length;i+=4){
 if(!p[i+3])continue;
 if(p[i]===254){const j=4*(p[i+1]+256*p[i+2]);p[i]=tex.p[j];p[i+1]=tex.p[j+1];p[i+2]=tex.p[j+2];continue}
 if(p[i]===255){p[i+1]=252;p[i+2]=244;continue}
 const light=p[i+1]/150,color=colors[p[i]-1];
 for(let n=0;n<3;n++)p[i+n]=color[n]*Math.min(light,1)+(255-color[n])*Math.max(0,light-1)*.47
 }
 ctx.putImageData(pixels,0,0);canvas.dataset.done=r.key
 }catch(error){console.error(error);canvas.replaceWith('Preview unavailable')}
}
let active3D=false,engine;
function loadViewer(){
 if(!engine)engine=new Promise((ok,fail)=>{
  const script=document.createElement('script');script.src='viewer.js';script.onload=ok;script.onerror=()=>{engine=null;fail(new Error('3D renderer unavailable'))};document.head.append(script)
 });
 return engine
}
async function mount3D(r){
 const host=$('spin');if(!host)return;
 const live=active3D;
 host.hidden=true;$('stage').hidden=false;$('rotate').setAttribute('aria-pressed',live);
 $('turnTools').hidden=!live;
 if(!live){window.dropFrame?.();return}
 $('caption').textContent='Drag to turn · Arrow keys rotate';
 try{
 await loadViewer();const texture=await getPhoto(r);if(!host.isConnected||!active3D)return;
 host.hidden=false;$('stage').hidden=true;const snap=await window.turnFrame(host,assets[r.key],mapped(r,angle==='original'),texture.c);
 if(!snap||!host.isConnected)return;
 for(const b of $('turnTools').querySelectorAll('button'))b.onclick=()=>snap(...JSON.parse(b.dataset.pose))
 }catch(e){if(host.isConnected){active3D=false;mount3D(r);$('caption').textContent='3D unavailable here. Choose another angle above.';console.warn(e)}}
}
