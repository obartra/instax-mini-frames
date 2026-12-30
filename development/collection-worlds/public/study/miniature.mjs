
import {Geometry as Tt,Attribute as It,Basic as Xt,Mesh as Ze,Texture} from '../island-engine.js?v=222'
const Pt='srgb',salonYards='./study/salon-glass.webp'
const qe={smoothstep(x,a,b){const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)}}
class Wn{
 load(src,done,fail){
  const image=new Image(),texture=new Texture(image)
  image.onload=()=>{texture.needsUpdate=true;done(texture)};image.onerror=fail;image.src=src
  return texture
 }
 loadAsync(src){return new Promise((ok,fail)=>this.load(src,ok,fail))}
}
export // The poster and the live miniature share one pick plane. Only load the
// 3D version on the shelf, and preserve the poster on constrained networks.
function portraitSalon(plane,redraw){
 let model,pending=false,readyAt
 const lens={x:0,y:0,z:0,set(x,y,z){this.x=x;this.y=y;this.z=z}}
 plane.userData.salonLens=lens
 const duskValue={value:0}
 const pair=typeof Wn==='undefined'?null:new Wn().load(salonYards,redraw)
 if(pair){
  pair.flipY=false;pair.colorSpace=Pt
  plane.material.customProgramCacheKey=()=>'salon-poster-glass'
  plane.material.onBeforeCompile=shader=>salonGlass(shader,pair,duskValue,true,lens)
 }
 async function load(){
  const response=await fetch('./study/salon-mini.bin',{priority:'low'})
  if(!response.ok)throw Error('Missing salon model')
  const data=await response.arrayBuffer()
  const header=new DataView(data),n=header.getUint32(0,true),count=header.getUint32(4,true)
  const geo=new Tt()
  geo.setAttribute('position',new It(new Int16Array(data,8,3*n),3,true))
  geo.setAttribute('uv',new It(new Uint16Array(data,8+6*n,2*n),2,true))
  geo.setIndex(new It(new Uint16Array(data,8+10*n,count),1))
  const url=URL.createObjectURL(new Blob([new Uint8Array(data,8+10*n+2*count)],{type:'image/webp'}))
  let map
  try{map=await new Wn().loadAsync(url)}finally{URL.revokeObjectURL(url)}
  map.colorSpace=Pt;map.flipY=false
  const mat=new Xt({map,side:2,toneMapped:false,transparent:true})
  // Offset the off-axis perspective so the circular shell always lines
  // up with the aperture, including near the edge of a narrow viewport.
  mat.customProgramCacheKey=()=>'salon-mesh-glass'
  mat.onBeforeCompile=shader=>{
   salonGlass(shader,pair,duskValue,false,lens)
   shader.vertexShader=shader.vertexShader.replace('#include <project_vertex>',`
    #include <project_vertex>
    vec3 center=modelViewMatrix[3].xyz;
    mvPosition.xy+=center.xy*(mvPosition.z-center.z)/center.z;
    gl_Position=projectionMatrix*mvPosition;`)
  }
  model=new Ze(geo,mat)
  model.userData.salonLens=lens
  model.scale.setScalar(1.026)
  model.visible=false;model.renderOrder=plane.renderOrder+1
  plane.add(model)
  // Reuse the original UV atlas at native resolution on the approach.
  // Never hold the shelf or a tap for the optional detail texture.
  if(!navigator.connection?.saveData){
   new Wn().loadAsync('./study/salon-detail.webp').then(detail=>{
    detail.colorSpace=Pt;detail.flipY=false
    detail.anisotropy=4
    mat.map=detail;map.dispose();redraw()
   },()=>{})
  }
  redraw()
 }
 return (opacity,light,time)=>{
  const dusk=1-qe.smoothstep(light,.2,1)
  duskValue.value=dusk
  plane.material.color.setRGB(1-.12*dusk,1-.34*dusk,1-.48*dusk)
  if(!pending&&opacity>.6&&!navigator.connection?.saveData){
   pending=true
   load().catch(error=>console.warn('Using salon poster',error))
  }
  if(!model)return
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches
  const now=performance.now()
  readyAt??=now
  const blend=still?1:qe.smoothstep(now-readyAt,0,320)
  // Keep the exact target and scale while the higher detail shell develops.
  model.visible=opacity>.001
  plane.material.colorWrite=blend<1
  plane.userData.hitOpacity=opacity
  plane.material.opacity=opacity*(1-blend)
  model.material.opacity=blend*opacity
  model.material.color.copy(plane.material.color)
  model.rotation.y=-.29+blend*(still?0:.043*Math.sin(time*.00059))
  model.rotation.x=still?0:.022*blend*Math.cos(time*.00052)
  if(blend<1)requestAnimationFrame(redraw)
 }
}
// Orthographic survey of the original Meshy window, looking left at
// yaw -0.87. Coordinates are in the 900 px reference render. Only the
// glass receives the first courtyard frame. Keep the model's glazing bars.
function salonGlass(shader,atlas,night,flat,lens){
 shader.uniforms.salonLens={value:lens}
 shader.vertexShader='varying vec4 surveyClip;uniform vec3 salonLens;\n'+shader.vertexShader.replace('#include <project_vertex>',`
  #include <project_vertex>
  // Straighten the arched opening using the same survey as the glass.
  vec2 opening=${flat?'vec2(position.x+.745,position.y-.013)':'vec2(.644827*position.x-.764329*position.z+.503,position.y-.02)'};
  gl_Position.xy=mix(gl_Position.xy,opening*salonLens.yz*gl_Position.w,salonLens.x);
  surveyClip=gl_Position;`)
 shader.uniforms.courtyardPair={value:atlas}
 shader.uniforms.salonDusk=night
 shader.vertexShader='varying vec2 shellUV;varying vec3 salonLocal;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
  #include <begin_vertex>
  salonLocal=position;
  shellUV=mat2(modelViewMatrix)*position.xy+modelViewMatrix[2].xy*position.z;
  shellUV/=max(.0001,length(modelViewMatrix[0].xyz));`)
 shader.fragmentShader='varying vec4 surveyClip;uniform vec3 salonLens;varying vec2 shellUV;varying vec3 salonLocal;uniform sampler2D courtyardPair;uniform float salonDusk;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
  #include <map_fragment>
  vec3 p=salonLocal;
  vec2 pane;
  float glass;
  ${flat?`
   vec2 px=vec2(1.+p.x,1.-p.y)*151.;
   pane=(px-vec2(26.,95.))/vec2(25.,108.);
   glass=step(.0,pane.x)*step(pane.x,1.)*step(0.,pane.y)*step(pane.y,1.);
   glass*=smoothstep(.025,.075,abs(fract(pane.x*3.+.16)-.5));
   glass*=smoothstep(.02,.07,abs(fract(pane.y*5.+.05)-.5));
  `:`
   vec3 ref=vec3(.644827*p.x-.764329*p.z,p.y,.764329*p.x+.644827*p.z);
   vec2 px=vec2(370.,260.)+vec2(ref.x,-ref.y)*439.714/(1.-.01026*ref.z);
   float y=px.y;
   float bow=(y-263.)/165.;bow*=bow;
   float x=px.x-12.*bow;
   float top=86.+.0085*(x-134.)*(x-134.);
   glass=step(ref.z,-.26)*smoothstep(top,top+6.,y)*(1.-smoothstep(402.,411.,y))
        *smoothstep(73.,80.,x)*(1.-smoothstep(220.,226.,x));
   float rail=min(abs(y-137.-.15*(x-121.)),abs(y-191.-.105*(x-121.)));
   rail=min(rail,min(abs(y-245.-.05*(x-121.)),abs(y-303.-.035*(x-121.))));
   rail=min(rail,abs(y-359.-.02*(x-121.)));
   float bar=min(abs(x-104.),abs(x-149.+.034*(y-242.)));
   glass*=smoothstep(1.3,4.,rail)*smoothstep(1.6,4.2,bar)*smoothstep(5.,10.,abs(x-195.));
   pane=(px-vec2(34.,88.))/vec2(196.,326.);
  `}
  // The courtyard stays fixed in camera space as the frame passes us.
  // Project its first photograph through the glass before opening the
  // casements so the palace and pyramid stay registered across the bars.
  vec2 cameraUV=.5+vec2(.5,-.5)*surveyClip.xy/surveyClip.w;
  float fit=smoothstep(.64,2.32,salonLens.z);
  pane=mix(pane,cameraUV,fit);
  vec2 st=clamp(pane,.006,.994)*vec2(.5,1.);
  vec3 outside=mix(texture2D(courtyardPair,st).rgb,texture2D(courtyardPair,st+vec2(.5,0.)).rgb,salonDusk);
  diffuseColor.rgb=mix(diffuseColor.rgb,outside,glass);
  // A curved reflection runs along the gilded lip, leaving the portrait clear.
  vec2 q=shellUV;
  float radial=length(q);
  float sideLight=smoothstep(-.55,.8,dot(q,vec2(-.7,.72)));
  float edge=smoothstep(.64,.96,radial);
  vec3 gilt=vec3(1.,.725,.38);
  float glint=exp(-pow(abs(radial-.89)*53.,2.))*sideLight;
  float skyBand=exp(-pow(abs(q.y-.54+.42*q.x*q.x)*12.,2.))*sideLight;
  diffuseColor.rgb*=.98+.12*q.y-.16*edge;
  diffuseColor.rgb+=gilt*(edge*(.027+.12*sideLight)+.36*glint)+skyBand*vec3(.085,.093,.105);
  diffuseColor.rgb+=salonDusk*(.085*glass+.035*sideLight)*gilt;
 `)
}
