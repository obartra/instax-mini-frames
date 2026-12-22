import * as T from 'three'

// Traced from the 10 fps reference, starting with frame 8 at the slot.
// Local X right, Y up, Z toward the viewer, in mm. Last four columns are
// unit quaternion XYZW. The 54 x 86 mm rectangle constrains the depth fit.
const w=.054,h=.086,thickness=.00034
const range=w/(2*Math.tan(.0612*31/.784*Math.PI/360))
const scale=14/range
const poses=[
 [0,-125.5*range,-1000*range,0,0,.009,1],
 [-2,-170,-1258,0.0595,0.0534,-0.0339,0.9962],
 [-9,-176,-1200,0.1409,0.1239,-0.0943,0.9777],
 [-30,-178,-1110,0.2522,0.1473,-0.1835,0.9386],
 [-48,-168,-1035,0.3263,0.1451,-0.2819,0.8905],
 // Keep the reference release, then roll through the edge once and drop.
 [-65,-155,-979,.384,.207,-.391,.811],
 [-78,-145,-937,.455,.320,-.469,.685],
 [-86,-142,-905,.490,.465,-.511,.531],
 [-89,-151,-879,.504,.638,-.495,.309],
 [-89,-173,-859,.482,.768,-.408,.103],
 [-85,-214,-842,.441,.837,-.305,-.099],
 [-79,-288,-829,.379,.853,-.247,-.255],
 // Continue below the room-only camera, where there is no counter.
 [-72,-418,-818,.303,.844,-.231,-.376],
 [-63,-634,-809,.229,.815,-.222,-.488],
 [-53,-990,-802,.163,.779,-.232,-.562],
 [-42,-1500,-797,.110,.738,-.242,-.620],
 [-30,-2200,-793,.071,.696,-.250,-.671],
 [-17,-3150,-790,.044,.651,-.256,-.713]
]
// Interpolate at actual elapsed time. Keep adjacent quaternions on the same
// hemisphere and normalize the cubic result so the paper never stretches.
export function flight(){
 const pos=new T.Vector3(),rotation=new T.Quaternion(),values=new Float64Array(7)
 function advance(seconds){
  const frame=T.MathUtils.clamp(seconds*10,0,poses.length-1)
  const i=Math.min(Math.floor(frame),poses.length-2),u=frame-i
  const a=poses[Math.max(0,i-1)],b=poses[i],c=poses[i+1],d=poses[Math.min(i+2,poses.length-1)]
  for(let k=0;k<7;k++){
   const m=(c[k]-a[k])*.5,n=(d[k]-b[k])*.5,delta=c[k]-b[k]
   values[k]=b[k]+u*(m+u*(3*delta-2*m-n+u*(m+n-2*delta)))
  }
  pos.fromArray(values).multiplyScalar(.001)
  rotation.fromArray(values,3).normalize()
 }
 advance(0)
 return {pos,rotation,advance}
}

// The image emulsion and the crimped seals have different finishes.
// Dimensions in tenths of a millimetre, measured relative to the film edges.
function reverseFilm(){
 const tile=document.createElement('canvas')
 tile.width=540;tile.height=860
 const c=tile.getContext('2d')
 function band(y,height,...colors){
  const g=c.createLinearGradient(0,y,0,y+height)
  colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
  c.fillStyle=g;c.fillRect(0,y,540,height)
 }
 band(0,860,'#151317','#201e21','#161416')
 band(0,77,'#f3ede1','#d5d1c9','#444346','#343237','#353438','#2a292d','#111013')
 band(707,153,'#161416','#555458','#454448','#47464a','#333236','#f3ede1')
 band(705,6,'#19171a','#58585c','#323135')
 band(68,10,'#1a1819','#48474a','#171618')
 c.fillStyle='#d7d6cf';c.textAlign='center'
 for(const x of [194,460]){
  c.font='bold 25px Arial';c.fillText("Don't put in mouth.",x,55,212)
  c.font='bold 26px Arial';c.fillText('⊘',x-131,55)
  c.font='bold 48px Arial';c.fillText('instax',x,791)
  c.font='bold 23px Arial';c.fillText('FUJIFILM',x,824)
 }
 const texture=new T.CanvasTexture(tile)
 texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=4
 return texture
}

export function paper(item){
 const {photo,rotation}=item
 const tile=document.createElement('canvas')
 tile.width=540;tile.height=860
 const ctx=tile.getContext('2d')
 ctx.fillStyle='#fff3d6';ctx.fillRect(0,0,540,860)
 ctx.translate(270,350);ctx.rotate(-rotation*Math.PI/2)
 const width=rotation?620:460,height=rotation?460:620
 const image=photo.image,x=image.width*photo.repeat.x,y=image.height*photo.repeat.y
 ctx.drawImage(image,(image.width-x)/2,(image.height-y)/2,x,y,-width/2,-height/2,width,height)
 const print=new T.CanvasTexture(tile)
 print.colorSpace=T.SRGBColorSpace;print.anisotropy=4
 const edge=new T.MeshStandardMaterial({color:0xd7c7ac,roughness:.74})
 const front=new T.MeshStandardMaterial({map:print,roughness:.41})
 const reverse=reverseFilm()
 const back=new T.MeshStandardMaterial({map:reverse,roughness:.38})
 back.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <roughnessmap_fragment>',`
   #include <roughnessmap_fragment>
   if(vMapUv.y<.18||vMapUv.y>.91)roughnessFactor=.72;
  `)
 }
 const sheet=new T.Mesh(new T.BoxGeometry(w,h,thickness),[edge,edge,edge,edge,front,back])
 const pivot=new T.Group(),motion=flight()
 pivot.rotation.y=-163.456*Math.PI/180
 pivot.scale.setScalar(scale)
 pivot.add(sheet)
 return {pivot,update(seconds){
  motion.advance(seconds)
  sheet.position.copy(motion.pos);sheet.quaternion.copy(motion.rotation)
 },dispose(){
  pivot.removeFromParent()
  sheet.geometry.dispose();print.dispose();reverse.dispose();edge.dispose();front.dispose();back.dispose()
 }}
}
