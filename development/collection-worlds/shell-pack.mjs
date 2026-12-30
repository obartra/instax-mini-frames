// Rebuild from Meshy's uncompressed GLB export. Keep the original outside dist.
import fs from 'node:fs'
import {execFileSync} from 'node:child_process'
import {MeshoptSimplifier as simplify} from 'meshoptimizer'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
// Pass 'receiver' for the download terminal. Never package the source GLB.
const receiver=process.argv[3]==='receiver'
const prefix=receiver?'receiver-':''
const b=fs.readFileSync(process.argv[2]),end=20+b.readUInt32LE(12)
const data=JSON.parse(b.subarray(20,end)),bin=b.subarray(end+8)
const src=data.materials[0].pbrMetallicRoughness
function image(ref,file,width,quality){
 if(!ref)return
 const view=data.bufferViews[data.images[data.textures[ref.index].source].bufferView]
 const offset=view.byteOffset||0
 execFileSync('convert',['-','-resize',width+'x'+width+'>','-quality',String(quality),file],{input:bin.subarray(offset,offset+view.byteLength)})
}
image(src.baseColorTexture,'dist/'+prefix+'enamel.webp',receiver?1024:1536,receiver?84:91)
image(src.metallicRoughnessTexture,'dist/'+prefix+'polish.webp',receiver?384:768,83)
delete data.images;delete data.textures;data.materials=data.materials.map(()=>({}))
data.buffers[0].uri='data:application/octet-stream;base64,'+bin.toString('base64')
globalThis.ProgressEvent=class{}
const {scene}=await new GLTFLoader().parseAsync(JSON.stringify(data),'')
scene.updateMatrixWorld(true)
const parts=[]
scene.traverse(o=>{
 if(!o.isMesh)return
 const g=o.geometry.clone().applyMatrix4(o.matrixWorld)
 for(const key of Object.keys(g.attributes))if(!['position','normal','uv'].includes(key))g.deleteAttribute(key)
 parts.push(g)
})
const g=mergeGeometries(parts)
g.computeBoundingBox()
console.log('source',g.boundingBox,g.index.count/3)
const {position,normal,uv}=g.attributes
await simplify.ready
const attr=new Float32Array(position.count*5)
for(let j=0;j<position.count;j++){
 attr.set(normal.array.subarray(j*3,j*3+3),j*5)
 attr.set(uv.array.subarray(j*2,j*2+2),j*5+3)
}
const [idx,err]=simplify.simplifyWithAttributes(Uint32Array.from(g.index.array),position.array,3,attr,5,[.06,.06,.06,.26,.26],null,3*(receiver?6500:36000),receiver?.09:.025,['Prune'])
const [map,n]=simplify.compactMesh(idx)
console.log('shell',n,idx.length/3,err)
if(n>65535)throw Error('Too many vertices')
const out=Buffer.alloc(4+n*16+idx.length*2)
out.writeUInt32LE(n)
for(let j=0;j<map.length;j++){
 const v=map[j]
 if(v>=n)continue
 const offset=4+v*16
 for(let a=0;a<3;a++){
  out.writeInt16LE(Math.round(position.array[j*3+a]*12000),offset+a*2)
  out.writeInt16LE(Math.round(normal.array[j*3+a]*32767),offset+6+a*2)
 }
 for(let a=0;a<2;a++)out.writeUInt16LE(Math.round(65535*Math.min(1,Math.max(0,uv.array[j*2+a]))),offset+12+2*a)
}
out.set(Buffer.from(Uint16Array.from(idx).buffer),4+n*16)
fs.writeFileSync('dist/'+prefix+'housing.bin',out)
