import {panel} from './machine'
import {iris} from './iris'
import * as T from 'three'
const group=new T.Group(),wind=iris(group,panel),dial=group.children[1],c=dial.material.map.image,ctx=c.getContext('2d')
const snapshots=new Map()
let total=0
for(const dir of [1,-1,1,-1]){
 for(let i=0;i<15;i++){
  const to=dir===1?i:14-i
  for(const u of [.36,.398,.5,.61,.65]){
   wind({u,to,dir})
   if(!ctx.getTransform().isIdentity||ctx.getImageData(248,248,1,1).data[3])throw Error('offset')
   total++
  }
  const data=c.toDataURL()
  if(snapshots.has(to)&&snapshots.get(to)!==data)throw Error('mismatch')
  snapshots.set(to,data)
  wind(null)
 }
}
const renderer=new T.WebGLRenderer({antialias:true})
renderer.setSize(400,400)
const cam=new T.OrthographicCamera(-.88,.88,.88,-.88,.1,10);cam.position.z=2
const scene=new T.Scene();scene.add(group)
document.body.innerText=total+' checks, '+new Set(snapshots.values()).size+' unique badges'
for(const [u,to,dir] of [[.398,5,1],[.5,6,1],[.61,5,-1]]){
 wind({u,to,dir});renderer.render(scene,cam)
 const img=new Image();img.src=renderer.domElement.toDataURL();document.body.append(img)
}
