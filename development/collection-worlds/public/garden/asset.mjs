import {Geometry,Attribute,Texture,Mesh,Standard} from '../island-engine.js?v=222'
export async function asset(name){
 const revision=name==='tree'?'?v=276':name==='printer'||name==='cast-printer'?'?v=262':''
 const res=await fetch('./garden/'+name+'.bin'+revision,{priority:name==='tree'?'low':'auto'})
 if(!res.ok)throw Error(name)
 const data=await res.arrayBuffer(),[n,count]=new Uint32Array(data,0,2)
 const geo=new Geometry(),off=8+9*n+n%2
 geo.setAttribute('position',new Attribute(new Int16Array(data,8,n*3),3,true))
 geo.setAttribute('normal',new Attribute(new Int8Array(data,8+n*6,n*3),3,true))
 geo.setAttribute('uv',new Attribute(new Uint16Array(data,off,2*n),2,true))
 geo.setIndex(new Attribute(new Uint16Array(data,off+4*n,count),1))
 const end=off+4*n+2*count
 if(name==='roof')geo.userData.ranges=new Uint16Array(data,end,20)
 const url=URL.createObjectURL(new Blob([data.slice(end+(name==='roof'?40:0))],{type:'image/webp'}))
 const img=new Image();img.src=url
 try{await img.decode()}finally{URL.revokeObjectURL(url)}
 const map=new Texture(img);map.flipY=false;map.colorSpace='srgb';map.needsUpdate=true
 const mesh=new Mesh(geo,new Standard({map,roughness:.88,side:2}))
 mesh.castShadow=mesh.receiveShadow=true
 return mesh
}
