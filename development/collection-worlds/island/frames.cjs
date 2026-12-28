const fs=require('node:fs')
const root='dist/atlas/'
const load=require('../dist/atlas/draco_wasm_wrapper.js')
async function bake(){
 const D=await load({wasmBinary:fs.readFileSync(root+'draco_decoder.wasm')})
 const bins=[],models=[]
 for(let k=1;k<=8;k++){
  const src=fs.readFileSync(root+'kumiko-K'+k+'.glb')
  const header=src.readUInt32LE(12),doc=JSON.parse(src.subarray(20,20+header)),base=28+header
  const parts=[]
  for(const {primitives} of doc.meshes)for(const part of primitives){
   const dr=part.extensions.KHR_draco_mesh_compression
   const {byteOffset=0,byteLength}=doc.bufferViews[dr.bufferView]
   const b=new D.DecoderBuffer(),codec=new D.Decoder(),mesh=new D.Mesh()
   b.Init(src.subarray(base+byteOffset,base+byteOffset+byteLength),byteLength)
   if(!codec.DecodeBufferToMesh(b,mesh).ok())throw Error('decode')
   const n=mesh.num_points(),size=3*mesh.num_faces()
   const arr=new D.DracoFloat32Array()
   const a=codec.GetAttributeByUniqueId(mesh,dr.attributes.POSITION)
   codec.GetAttributeFloatForAllPoints(mesh,a,arr)
   const pos=Int16Array.from({length:3*n},(_,i)=>Math.round(arr.GetValue(i)*32000))
   const f=new D.DracoInt32Array(),idx=new Uint16Array(size)
   for(let j=0;j<size/3;j++){codec.GetFaceFromMesh(mesh,j,f);for(let z=0;z<3;z++)idx[j*3+z]=f.GetValue(z)}
   bins.push(Buffer.from(pos.buffer),Buffer.from(idx.buffer))
   parts.push([n,size,part.material])
   const bounds=[0,1,2].map(a=>{const v=pos.filter((x,i)=>i%3===a);return [Math.min(...v),Math.max(...v)]})
   if(k===1||part.material===0)console.log(k,part.material,n,bounds)
   for(const thing of [f,arr,b,codec,mesh])D.destroy(thing)
  }
  models.push(parts)
 }
 const meta=Buffer.from(JSON.stringify(models)),len=Buffer.alloc(4)
 len.writeUInt32LE(meta.length)
 const packet=Buffer.concat([len,meta,Buffer.alloc(meta.length%2),...bins])
 fs.writeFileSync('dist/kumiko.bin',packet)
 fs.writeFileSync('dist/kumiko-packed.bin',require('node:zlib').gzipSync(packet,{level:9}))
}
bake()
