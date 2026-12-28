const fs=require('fs'),root='dist/atlas/'
const Draco=require('../dist/atlas/draco_wasm_wrapper.js')
Draco({wasmBinary:fs.readFileSync(root+'draco_decoder.wasm')}).then(D=>{
 const read=n=>fs.readFileSync(root+n)
 const items=JSON.parse(read('six.json')).find(x=>x.id==='brutalist').items
 fs.writeFileSync('dist/cast/catalogue.json',JSON.stringify(items))
 for(const item of items){
 const raw=read(item.key+'.glb'),size=raw.readUInt32LE(12),doc=JSON.parse(raw.subarray(20,20+size))
 console.log(item.key,doc.meshes.map(m=>m.primitives.length),doc.accessors[1].min,doc.accessors[1].max)
 for(const [i,m] of doc.meshes.entries()){
 const prim=m.primitives[0],ext=prim.extensions.KHR_draco_mesh_compression,v=doc.bufferViews[ext.bufferView],offset=28+size+(v.byteOffset||0)
 const dec=new D.Decoder(),buf=new D.DecoderBuffer(),mesh=new D.Mesh()
 buf.Init(new Int8Array(raw.buffer,raw.byteOffset+offset,v.byteLength),v.byteLength)
 const status=dec.DecodeBufferToMesh(buf,mesh)
 if(!status.ok())throw Error(status.error_msg())
 const p=dec.GetAttributeByUniqueId(mesh,ext.attributes.POSITION)
 const posBytes=mesh.num_points()*12,indexBytes=mesh.num_faces()*12,ptr=D._malloc(posBytes+indexBytes)
 dec.GetAttributeDataArrayForAllPoints(mesh,p,D.DT_FLOAT32,posBytes,ptr)
 dec.GetTrianglesUInt32Array(mesh,indexBytes,ptr+posBytes)
 const header=Buffer.alloc(8);header.writeUInt32LE(mesh.num_points());header.writeUInt32LE(mesh.num_faces(),4)
 fs.writeFileSync('/tmp/'+item.key+'-'+i+'.raw',Buffer.concat([header,Buffer.from(D.HEAPU8.buffer,ptr,posBytes+indexBytes)]))
 D._free(ptr);D.destroy(mesh);D.destroy(buf);D.destroy(dec)
 }
 }
})
