import * as T from 'three'
import {machine} from './machine'
async function run(){
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,.1,10)
 cam.position.set(0,.24,5)
 const renderer=new T.WebGLRenderer({antialias:true})
 renderer.setSize(315,315)
 const frames=await (await fetch('frames.json')).json()
 const photos=await Promise.all(['coast.webp','holiday.webp'].map(async file=>{const map=await new T.TextureLoader().loadAsync(file);map.colorSpace=T.SRGBColorSpace;return map}))
 const m=machine(scene,frames,photos)
 scene.add(new T.HemisphereLight(0xffe9ce,0xeca478,1.75))
 const l=new T.DirectionalLight(0xffddbb,2);l.position.set(1,3,4);scene.add(l)
 for(let i=0;i<15;i++)m.parse(await (await fetch(('0'+(i+1)).slice(-2)+'.bin')).arrayBuffer(),i)
 m.show(7);m.tint(0)
 for(const [from,to,dir] of [[7,8,1],[8,7,-1]]){
  m.cue(dir>0?3:1,from,to,dir)
  for(const t of (dir>0?[0,.24,.3,.36,.42,.5,.68,1]:[.26,.48,.65,1])){
   m.advance(t);m.update(1,3000,0,0,true)
   renderer.render(scene,cam)
   const im=new Image();im.src=renderer.domElement.toDataURL();document.body.append(im)
  }
 }
 document.body.append('Done')
}
run().catch(e=>document.body.append(String(e)))
