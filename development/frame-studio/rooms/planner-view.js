// One model per active frame. A palette change only retints its materials.
async function mount3D(r){
 const host=$('spin'),stage=$('stage'),tools=$('turnTools');
 if(!host)return;
 const label=$('caption');
 const controls=$('angles');
 let detail;
 try{detail=JSON.parse(localStorage.getItem('studio-detail'))}catch{}
 const enabled=detail!=='light'&&(detail==='full'||!navigator.connection?.saveData);
 const staticView=()=>{
  if(!host.isConnected)return;
  host.hidden=tools.hidden=true;stage.hidden=false;
  for(const b of controls.children)b.hidden=false;
  label.textContent='Tap to enlarge'
 };
 if(!enabled||host.failed){staticView();return}
 const colors=()=>mapped(r,angle==='original');
 const pose=()=>angle==='oblique'?[.23,-.63]:angle==='low'?[1.3,0]:[0,0];
 for(const b of controls.children)b.hidden=['oblique','low'].includes(b.dataset.angle);
 if(host.orbit){host.orbit.tint(colors());label.textContent='Drag to turn';return}
 if(host.loading)return;
 host.loading=true;label.textContent='Loading 3D…';
 function failed(){host.failed=true;staticView()}
 try{
  const [,texture]=await Promise.all([loadViewer(),getPhoto(r)]);
  if(!host.isConnected)return;
  const ctl=await window.turnFrame(host,assets[r.key],colors(),texture.c,{failed});
  if(!ctl||!host.isConnected)return;
  host.orbit=ctl;ctl.pose(...pose(),1,true);ctl.tint(colors());
  host.hidden=tools.hidden=false;stage.hidden=true;
  label.textContent='Drag to turn';
  for(const b of tools.querySelectorAll('button'))b.onclick=()=>ctl.pose(...JSON.parse(b.dataset.pose))
 }catch{failed()}
}
