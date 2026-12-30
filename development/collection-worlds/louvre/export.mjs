import fs from 'node:fs'
import vm from 'node:vm'
const {groups,palette,uv,textures}=vm.runInNewContext(fs.readFileSync('louvre/world.js','utf8')+';palace()')
const path=vm.runInNewContext(fs.readFileSync('louvre/view.html','utf8').match(/function path\(f\)[\s\S]*?\n}/)[0]+';path',{Math})
const g={asset:{version:'2.0',generator:'Cour Napoleon study'},scene:0,scenes:[{nodes:[]}],nodes:[],meshes:[],materials:[],buffers:[{byteLength:0}],bufferViews:[],accessors:[],cameras:[],animations:[]},chunks=[]
function add(values,n=3){
 const a=new Float32Array(values),bytes=Buffer.from(a.buffer),buf=g.buffers[0],min=Array(n).fill(Infinity),max=Array(n).fill(-Infinity)
 a.forEach((v,i)=>{if(!Number.isFinite(v))throw Error('invalid');min[i%n]=Math.min(min[i%n],v);max[i%n]=Math.max(max[i%n],v)})
 chunks.push(bytes)
 let bufferView=g.bufferViews.push({buffer:0,byteLength:bytes.length,byteOffset:buf.byteLength})-1;buf.byteLength+=bytes.length
 return g.accessors.push({bufferView,componentType:5126,type:n===1?'SCALAR':'VEC'+n,count:a.length/n,min,max})-1
}
function node(o){let i=g.nodes.push(o)-1;g.scenes[0].nodes.push(i);return i}
g.images=[];g.textures=[]
let ids={}
for(let file of new Set(Object.values(textures))){
 const bytes=fs.readFileSync('dist/study/'+file+'.jpg'),pad=Buffer.alloc((4-bytes.length%4)%4),buf=g.buffers[0]
 let bufferView=g.bufferViews.push({buffer:0,byteLength:bytes.length,byteOffset:buf.byteLength})-1
 chunks.push(bytes,pad);buf.byteLength+=bytes.length+pad.length
 let source=g.images.push({mimeType:'image/jpeg',bufferView})-1
 ids[file]=g.textures.push({source})-1
}
for(let [name,v] of Object.entries(palette)){
 let c=[16,8,0].map(s=>(((v>>s)&255)/255)**2.2)
 g.materials.push({name,doubleSided:true,alphaMode:name==='glass'?'BLEND':'OPAQUE',pbrMetallicRoughness:{...(textures[name]?{baseColorTexture:{index:ids[textures[name]]}}:{}),baseColorFactor:[...c,name==='glass'?.53:1],roughnessFactor:.72,metallicFactor:0}})
}
for(let [name,m] of Object.entries(groups)){
 let primitives=Object.entries(m).map(([key,v])=>({material:Object.keys(palette).indexOf(key),attributes:{POSITION:add(v),...(textures[key]?{TEXCOORD_0:add(uv[name][key].map((x,i)=>i%2?1-x:x),2)}:{})}}))
 node({name,mesh:g.meshes.push({name,primitives})-1})
}
function rotation([x,y,z],[a,b,c],roll=0){
 let yaw=Math.atan2(x-a,z-c)/2,pitch=Math.atan2(b-y,Math.hypot(x-a,z-c))/2
 let C=Math.cos,S=Math.sin
 let X=C(yaw)*S(pitch),Y=S(yaw)*C(pitch),Z=-S(yaw)*S(pitch),W=C(yaw)*C(pitch),d=C(roll/2),e=S(roll/2)
 return [X*d+Y*e,Y*d-X*e,Z*d+W*e,W*d-Z*e]
}
function camera(name,[p,q],yfov){return node({name,camera:g.cameras.push({name,type:'perspective',perspective:{yfov,znear:.075,zfar:850,aspectRatio:1.5}})-1,translation:p,rotation:rotation(p,q)})}
camera('Pavillon · window',[[0,22,108.5],[-3.85,11.2,0]],2*Math.atan(400/900))
const fly=camera('Orb · arrival',path(0),48*Math.PI/180),t=[],xyz=[],rot=[]
for(let i=0;i<=360;i++){
 const [p,q,r]=path(i/360);t.push(i/30);xyz.push(...p);let h=rotation(p,q,r);if(i&&h.reduce((a,v,j)=>a+v*rot[rot.length-4+j],0)<0)h=h.map(x=>-x);rot.push(...h)
}
const input=add(t,1)
g.animations.push({name:'Approach · 12 s',samplers:[{input,output:add(xyz)},{input,output:add(rot,4)}],channels:['translation','rotation'].map((path,sampler)=>({sampler,target:{node:fly,path}}))})
function u(n){let a=Buffer.alloc(4);a.writeUInt32LE(n);return a}
let json=Buffer.from(JSON.stringify(g));json=Buffer.concat([json,Buffer.alloc((4-json.length%4)%4,32)])
let bin=Buffer.concat(chunks)
fs.writeFileSync('/mnt/data/Louvre-Flight.glb',Buffer.concat([Buffer.from('glTF'),u(2),u(28+json.length+bin.length),u(json.length),Buffer.from('JSON'),json,u(bin.length),Buffer.from('BIN\0'),bin]))
console.log(g.meshes.length,'meshes',g.cameras.length,'cameras',bin.length,'bytes')
