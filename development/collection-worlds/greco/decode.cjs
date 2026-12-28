const fs=require('fs'),root=process.cwd()+'/dist/atlas/'
const out=process.argv[2]||"dist/greco",temp=process.env.GRECO_TMP||"/tmp/greco-assets/raw"; for(const dir of [out,temp])fs.mkdirSync(dir,{recursive:true})
const Draco=require(root+'draco_wasm_wrapper.js')
Draco({wasmBinary:fs.readFileSync(root+'draco_decoder.wasm')}).then(D=>{
 const read=n=>fs.readFileSync(root+n)
 const items=JSON.parse(read('six.json')).find(x=>x.id==='greco-roman').items

 for(const item of items){
 const raw=read(item.key+'.glb'),size=raw.readUInt32LE(12),doc=JSON.parse(raw.subarray(20,20+size))
 if(doc.nodes.length!==2||doc.nodes.some((n,i)=>n.mesh!==i||n.name!==["Front","Back"][i]||n.matrix||n.translation||n.rotation||n.scale)||doc.meshes.some(m=>m.primitives.length!==1))throw Error("Re-evaluate transforms: "+item.key)
 console.log(item.key,doc.meshes.map(m=>m.primitives.length),doc.accessors[1].min,doc.accessors[1].max)
 const [x,y,z,w,h]=item.photo,wide=w>h
 item.stock=wide?[7.05,0]:[0,y>0?-7.05:7.05]
 item.loading=wide?'left':item.key.endsWith('G01')?'top':'bottom'
 item.photo[2]=.012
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
 // Rebase both components onto the common mating plane used by cedar-bench.
 // Legacy G03/04/06/07/08 previews have an extra 2.8 mm back translation.
 const xyz=new Float32Array(D.HEAPU8.buffer,ptr,mesh.num_points()*3)
 let bottom=Infinity
 for(let j=2;j<xyz.length;j+=3)bottom=Math.min(bottom,xyz[j])
 const shift=i===0?(z-.012)/1000:Math.round(10000*(bottom+.0064))/10000
 if(i===0&&Math.abs(bottom-shift)>.000004)throw Error('Unexpected front seat')
 if(i===1&&Math.abs(shift-(z-.012)/1000-(item.key.match(/G0[34678]$/) ? .0028 : 0))>.000004)throw Error('Unexpected backing seat')
 for(let j=2;j<xyz.length;j+=3)xyz[j]-=shift
 const header=Buffer.alloc(8);header.writeUInt32LE(mesh.num_points());header.writeUInt32LE(mesh.num_faces(),4)
 fs.writeFileSync(temp+'/'+item.key+'-'+i+'.raw',Buffer.concat([header,Buffer.from(D.HEAPU8.buffer,ptr,posBytes+indexBytes)]))
 D._free(ptr);D.destroy(mesh);D.destroy(buf);D.destroy(dec)
 }
 }
 fs.writeFileSync(out+'/catalogue.json',JSON.stringify(items))
})
