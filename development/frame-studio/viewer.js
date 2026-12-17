import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {DRACOLoader} from 'three/addons/loaders/DRACOLoader.js';
import wrapper from './draco_wasm_wrapper.txt';
import binary from './draco_decoder.wasm';
class EmbeddedDecoder extends DRACOLoader {
 _loadLibrary(name){
 if(name.endsWith('.wasm'))return Promise.resolve(Uint8Array.from(atob(binary),x=>x.charCodeAt(0)).buffer);
 if(name==='draco_wasm_wrapper.js')return Promise.resolve(wrapper);
 return Promise.reject(Error('WebAssembly required'));
 }
}
let renderer,epoch=0,current;
const loader=new GLTFLoader().setDRACOLoader(new EmbeddedDecoder().setWorkerLimit(2));
function dispose(group){if(!group)return;group.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.map?.dispose();o.material.dispose()}})}
window.dropFrame=()=>{epoch++;dispose(current);current=null};
window.turnFrame=async(host,meta,colors,photo)=>{
 window.dropFrame();const id=epoch;
 renderer??=new T.WebGLRenderer({alpha:true,antialias:true});
 const bytes=await window.modelBytes(meta.key);
 if(id!==epoch)return;
 const {scene:model}=await loader.parseAsync(bytes,'');
 if(id!==epoch||!host.isConnected){dispose(model);return}
 const group=current=new T.Group(),scene=new T.Scene();
 const box=new T.Box3().setFromObject(model),center=box.getCenter(new T.Vector3()),size=box.getSize(new T.Vector3());
 model.position.sub(center);group.add(model);scene.add(group);
 model.traverse(o=>{if(o.isMesh){
  const color=colors[o.material.name];
  if(!color)throw Error('Unmapped part '+o.material.name);
  o.material.color.set(color);o.material.roughness=.5;
 }});
 for(const [rect,picture] of [[meta.sheet,false],[meta.photo,true]]){
  const [x,y,z,w,h]=rect;
  const map=picture?new T.CanvasTexture(photo):null;
  if(map)map.colorSpace=T.SRGBColorSpace;
  const sheet=new T.Mesh(new T.PlaneGeometry(w/1000,h/1000),new T.MeshBasicMaterial({color:picture?0xffffff:0xfffcf4,map,side:T.DoubleSide}));
  sheet.position.set(x/1000,y/1000,z/1000).sub(center);group.add(sheet)
 }
 scene.add(new T.HemisphereLight(0xfffaff,0xd5c9bc,1.48));
 for(const [x,y,z,p] of [[-3,4,4,2.1],[3,-1,2,.8],[-2,2,-4,1.6]]){
 const l=new T.DirectionalLight(0xffffff,p);l.position.set(x,y,z);scene.add(l)}
 const w=Math.max(size.x,size.y)*.59,cam=new T.OrthographicCamera(-w,w,w,-w,.01,2);cam.position.z=.6;
 renderer.setSize(Math.min(1152,Math.max(540,host.clientWidth*devicePixelRatio)),Math.min(1152,Math.max(540,host.clientWidth*devicePixelRatio)),false);
 const el=renderer.domElement;el.style.cssText='touch-action:none;cursor:grab;width:100%;display:block';el.tabIndex=0;el.setAttribute('aria-label',meta.title+' in 3D. Arrow keys rotate. Home resets.');
 let x=.19,y=-.34,start;
 function draw(){if(id!==epoch)return;group.rotation.set(x,y,0,'YXZ');renderer.render(scene,cam)}
 el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);start=[e.clientX,e.clientY,x,y]};
 el.onpointermove=e=>{if(start){x=Math.max(-1.5,Math.min(1.5,start[2]+(e.clientY-start[1])*.011));y=start[3]+(e.clientX-start[0])*.011;draw()}};
 el.onlostpointercapture=el.onpointercancel=el.onpointerup=()=>start=null;
 el.onkeydown=e=>{if(!['Home','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();if(e.key==='Home')x=y=0;else{x+=e.key==='ArrowUp'?-.2:e.key==='ArrowDown'?.2:0;y+=e.key==='ArrowLeft'?-.2:e.key==='ArrowRight'?.2:0}draw()};
 host.replaceChildren(el);host.dataset.ready=meta.key;draw();
 return (a,b,zoom=1)=>{x=a;y=b;cam.zoom=zoom;cam.updateProjectionMatrix();draw()}
};
