// Both photographs share the same projection. Keep the sky in the reflective scene.
const phase={value:Number(document.body.classList.contains('night'))}
const daylight={value:f},moonlight={value:f}
const other=phase.value?daylight:moonlight
let pendingSky,skyFrame=0,skySerial=0,closed=false
function prepareSky(){
 if(other.value!==f)return Promise.resolve(true)
 if(!pendingSky){
  const image=new Image()
  image.fetchPriority='low'
  image.src=other===daylight?h.dataset.day:h.dataset.night
  pendingSky=bf(image).then(tex=>{
   if(closed||!tex){tex?.dispose();return false}
   o.initTexture(tex)
   other.value=tex
   return true
  }).finally(()=>pendingSky=null)
 }
 return pendingSky
}
d.material.onBeforeCompile=shader=>{
 Object.assign(shader.uniforms,{daylight,moonlight,phase})
 shader.fragmentShader='uniform sampler2D daylight, moonlight; uniform float phase;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
 vec2 st=vMapUv;
 vec2 metric=vec2(1.5,1.);
 float fall=smoothstep(.0,.53,phase),rise=smoothstep(.47,1.,phase);
 float dusk=smoothstep(.05,.46,phase)*(1.-smoothstep(.46,.79,phase));
 float dark=smoothstep(.15,.83,phase);
 vec3 day=texture2D(daylight,st).rgb;
 vec3 night=texture2D(moonlight,st).rgb;
 // Reconstruct the small patch under the photographed moon from adjacent cloud.
 vec2 original=vec2(.289,.844);
 float moonMask=1.-smoothstep(.018,.075,length((st-original)*metric));
 night=mix(night,texture2D(moonlight,st+vec2(.077,0.)).rgb,moonMask);
 vec2 sun=vec2(.34-.026*fall,.699-.13*fall);
 vec2 moon=vec2(.31+.024*rise,.566+.133*rise);
 float ds=length((st-sun)*metric),dm=length((st-moon)*metric);
 float sky=smoothstep(.602,.621,st.y)*smoothstep(.27,.30,st.x)*(1.-smoothstep(.73,.76,st.x));
 float afterglow=exp(-abs(st.y-.61)*7.);
 vec3 evening=day*vec3(.58,.235,.18)+vec3(.32,.08,.008)*sky*afterglow;
 vec3 scene=mix(mix(day,evening,dusk),night,dark);
 scene+=sky*(1.-smoothstep(.46,.55,phase))*vec3(1.,.55,.19)*(.56*exp(-ds*23.)+1.4*exp(-ds*92.));
 scene=mix(scene,vec3(1.,1.-.25*fall,.89-.55*fall),sky*(1.-smoothstep(.015,.018,ds)));
 vec3 lunar=texture2D(moonlight,original+(st-moon)*.52).rgb;
 scene+=sky*vec3(.17,.21,.32)*exp(-dm*37.)*smoothstep(.5,.71,phase);
 scene=mix(scene,vec3(.55,.59,.63)+.53*lunar,sky*(1.-smoothstep(.015,.017,dm)));
 diffuseColor.rgb*=scene;
 `)
}
const tint=new Ze()
function blendColor(color,from,to,t){color.setHex(from).lerp(tint.setHex(to),t)}
function illuminate(time){
 phase.value=time
 const night=dt.smoothstep(time,.08,.94)
 const amber=dt.smoothstep(time,.02,.4)*(1-dt.smoothstep(time,.4,.73))
 K.forEach(apply=>apply(night,amber))
 R.forEach(frame=>frame.light(night))
 v.material.uniforms.moon.value=night
 blendColor(p.material.color,16777215,3489376,night)
 blendColor(g.color,16775150,11783935,night)
 blendColor(g.groundColor,14135688,5785399,night)
 g.intensity=1.14-.44*night
 m.forEach(([light,power],i)=>{
  blendColor(light.color,16774625,[11785983,13754111,16753008][i],night)
  light.color.lerp(tint.setHex(0xff9d53),amber*.68)
  light.intensity=dt.lerp(power,[1.69,.44,.76][i],night)
 })
 P.userData.strength=.64-.41*night
 for(const bar of u)blendColor(bar.material.color,7558198,1579815,night)
}
// Keep reflection directions stable. Bake the room once with a neutral
// window so that a cold night start and a sunset have the same finish.
function bakeRoom(){
 const t=phase.value
 illuminate(.18)
 const windowPane=y.children[c.length],original=windowPane.material
 windowPane.material=original.clone()
 windowPane.material.map=null
 windowPane.material.color.setRGB(1.8,1.94,2.1)
 try{M.update(o,y)}finally{
  windowPane.material.dispose()
  windowPane.material=original
  illuminate(t)
 }
}
bakeRoom()
async function Oe(night,onChange,covered=false){
 const serial=++skySerial
 cancelAnimationFrame(skyFrame)
 const target=Number(night),start=phase.value
 if(start===target){onChange(start);return}
 const ready=await prepareSky().catch(()=>false)
 if(closed||serial!==skySerial)return
 if(!ready){onChange(start);return false}
 if(covered){illuminate(target);onChange(target);Ee(O);return true}
 let last,elapsed=0
 function tick(now){
  if(closed||serial!==skySerial)return
  elapsed+=Math.min(50,Math.max(0,now-(last??now)))
  last=now
  const distance=quiet.matches?1:Math.min(1,elapsed/2800)
  const point=target?Math.min(1,start+distance):Math.max(0,start-distance)
  illuminate(point);onChange(point);Ee(O)
  if(point!==target)skyFrame=requestAnimationFrame(tick)
 }
 skyFrame=requestAnimationFrame(tick)
}
