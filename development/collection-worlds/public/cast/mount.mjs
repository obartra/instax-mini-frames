import {Geometry,Attribute} from '../island-engine.js?v=222'
import {count,payload} from './flat-back.mjs?v=280'

// Cache only immutable geometry. Each back uses its own photo origin.
const cache=new Map()
export function mount(film,flat){
 const wide=film.geometry.parameters.width>.05
 const loading=flat&&!wide?'top':film.userData.loading||(wide?'left':'top')
 const stock=film.children.find(c=>c.name==='Instant paper')
 // The 7.05 mm stock offset includes 0.05 mm of clearance at the stop.
 const offset=stock.position
 const x=film.position.x+Math.sign(offset.x)*.007
 const y=film.position.y+Math.sign(offset.y)*.007
 return {x,y,loading,angle:wide?0:loading==='top'?-Math.PI/2:Math.PI/2,flat}
}
export function flatBack({x,y,angle}){
 const key=[x,y,angle].join()
 if(cache.has(key))return cache.get(key)
 const bytes=Uint8Array.from(atob(payload),c=>c.charCodeAt(0))
 const v=new DataView(bytes.buffer),p=new Float32Array(3*count)
 for(let i=0;i<count;i++){
  p[i*3]=v.getInt32(i*10,true)/1e6
  p[i*3+1]=v.getInt32(i*10+4,true)/1e6
  p[i*3+2]=v.getInt16(i*10+8,true)/1e6
 }
 const g=new Geometry()
 g.setAttribute('position',new Attribute(p,3))
 g.setIndex(new Attribute(new Uint16Array(bytes.buffer,count*10),1))
 g.rotateZ(angle);g.translate(x,y,0);g.computeVertexNormals();g.computeBoundingBox()
 cache.set(key,g)
 return g
}
