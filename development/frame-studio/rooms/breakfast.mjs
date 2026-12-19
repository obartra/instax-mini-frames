import * as T from 'three';

// Coordinates are relative to each photographic plate. Lock the lens to
// the gap between glove and thumb, including when the viewport crops the set.
export function breakfast(scene,hero,size,opts,aspect,camera,renderer){
 const wide=aspect>=1.15;
 const scale=1;
 const x=wide?.695:.52,y=wide?.45:.50;
 const anchor=new T.Vector2(wide?.699:.514,wide?.453:.49);
 // Keep both the window and the glove in the crop as the viewport changes.
 // Fit the physical aspect of the plate, cropping the dark booth or
 // extending its shadows at the edges on square screens.
 const plateRatio=wide?2:.5;
 const plateWidth=wide?Math.min(1.19,Math.max(.88,2/aspect)):Math.min(1.045,Math.max(.66,.5/aspect));
 const extent=new T.Vector2(plateWidth,plateWidth*aspect/plateRatio);
 const tex=new T.Texture(opts.plate);tex.needsUpdate=true;tex.colorSpace=T.SRGBColorSpace;
 const night=img=>img.src.includes('-night.');
 const alternate=new T.Texture();alternate.colorSpace=T.SRGBColorSpace;
 const drift=new T.Vector2(),glint=new T.Vector2();
 // Keep GPU texture dimensions fixed across preview, thumbnail and full poster swaps.
 const reflection=document.createElement('canvas');reflection.width=reflection.height=232;
 const brush=reflection.getContext('2d');
 const mirror=new T.CanvasTexture(reflection);mirror.colorSpace=T.SRGBColorSpace;
 function reflect(canvas){
  if(!canvas)return;
  brush.clearRect(0,0,232,232);brush.drawImage(canvas,0,0,232,232);mirror.needsUpdate=true
 }
 reflect(opts.poster);
 const wake=new T.Vector2();
 const uniforms={wake:{value:wake},dusk:{value:+night(opts.plate)},midnight:{value:tex},image:{value:tex},reflected:{value:mirror},extent:{value:extent},anchor:{value:anchor},origin:{value:new T.Vector2(x,y)},drift:{value:drift},glint:{value:glint},wide:{value:wide?1:0},push:{value:1}};
 const backdrop=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
 uniforms,depthWrite:false,depthTest:false,
 vertexShader:`varying vec2 st;void main(){st=vec2(uv.x,1.-uv.y);gl_Position=vec4(position.xy,0.999,1.);}`,
 fragmentShader:`varying vec2 st;uniform vec2 extent,anchor,origin,drift,glint,wake;uniform float wide,push;
 uniform float dusk;uniform sampler2D midnight;uniform sampler2D image;uniform sampler2D reflected;
 void main(){
 vec2 p=(st-anchor)/extent/push+origin+drift;
 // Three suspended drops on each plate. Leave the stream and cup fixed.
 vec2 c=mix(vec2(.232,.439),vec2(.378,.211),wide);
 vec2 delta=(p-c)*vec2(mix(.5,2.,wide),1.)*mix(2.,1.,wide);
 if(abs(delta.x)<.066 && abs(delta.y)<.086){
  float a=1.-smoothstep(.015,.031,length(delta));
  float b=1.-smoothstep(.010,.022,length(delta-vec2(.030,.035)));
  float d=1.-smoothstep(.009,.019,length(delta-vec2(-.020,.057)));
  p-=wake*(a+.71*b+.49*d);
 }
 vec2 uv=vec2(p.x,1.-p.y);
 // A single solar disc descends behind the limb. Exposures are
 // mixed in linear light and the diner lamp stays fixed on the right.
 float t=dusk;
 float fade=smoothstep(.06,.86,t);
 vec3 base=t<=0.?texture2D(image,uv).rgb:t>=1.?texture2D(midnight,uv).rgb:
  mix(texture2D(image,uv).rgb,texture2D(midnight,uv).rgb,fade);
 if(t<.86){
  float sx=mix(.25,.256,wide)+.032*t;
  float horizon=mix(.288+.042*p.x+.116*p.x*p.x,.243+.039*p.x+.57*p.x*p.x,wide);
  float contact=mix(.288+.042*sx+.116*sx*sx,.243+.039*sx+.57*sx*sx,wide);
  vec2 metric=vec2(mix(.5,2.,wide),1.);
  vec2 d=(p-vec2(sx,contact+mix(.096,.24,wide)*(t-.55)))*metric;
  d/=mix(.5,1.,wide);
  float dist=length(d);
  float horizonGlow=exp(-abs(p.y-horizon)*125.-abs(p.x-sx)*15.);
  float sunset=smoothstep(.12,.55,t)*(1.-smoothstep(.55,.85,t));
  vec3 sun=mix(vec3(1.,.77,.47),vec3(1.,.25,.045),sunset);
  float disk=(1.-smoothstep(.013,.017,dist))*(1.-smoothstep(horizon-.002,horizon+.002,p.y));
  float ray=pow(abs(cos(4.*atan(d.y,d.x+.00001))),16.)*exp(-dist*22.);
  float hot=1.-smoothstep(.46,.69,t);
  base+=sun*(disk*5.+hot*(2.25*exp(-dist*54.)+.33*exp(-dist*11.)+.52*ray)+sunset*1.7*horizonGlow);
  vec2 cup=mix(vec2(.116,.536),vec2(.29,.463),wide);
  vec2 c=(p-cup)*metric;
  base+=vec3(1.,.62,.28)*sunset*sunset*(exp(-length(c)*99.)+.32*exp(-abs(c.y)*580.-abs(c.x)*24.));
  base+=vec3(.28,.087,.018)*sunset*exp(-abs(p.x-.58)*28.-abs(p.y-.86)*9.);
 }
 float vignette=smoothstep(-.015,.07,p.y)*(1.-smoothstep(.9,1.02,p.y));
 float edge=smoothstep(-.012,.077,p.x)*(1.-smoothstep(.9,1.012,p.x));
 // Soft reflection on the brushed tray. The shape follows the frame and
 // the metal's own highlights break up the reflected colors.
 vec2 r=(p-vec2(origin.x,mix(.925,.91,wide))-glint)*vec2(mix(1.81,3.87,wide),2.74);
 r.x+=r.y*.12+(base.g-.12)*.037;
 vec4 tint=texture2D(reflected,r+.5,3.);
 float strength=tint.a*smoothstep(.737,.82,p.y)*(1.-smoothstep(.88,1.13,p.y));
 base=mix(base,base*.54+tint.rgb*vec3(.82,.53,.32),strength*mix(.55,.17,dusk));
 gl_FragColor=vec4(mix(vec3(.006,.002,.001),base,edge*vignette),1.);
 #include <colorspace_fragment>
 }`
 }));
 backdrop.frustumCulled=false;backdrop.renderOrder=-100;scene.add(backdrop);
 camera.near=2.45;camera.far=7;camera.clearViewOffset();camera.aspect=aspect;camera.updateProjectionMatrix();
 const height=9*Math.tan(35*Math.PI/360);
 const h=wide?Math.min(.536,extent.y*.55):Math.min(.303,aspect*.65,extent.y*.42);
 const factor=height*h/Math.max(size.y,size.x*(wide?1.12:1.05));
 hero.scale.setScalar(factor);
 const [ambient,key,fill,rim]=scene.children.slice(1,5);
 ambient.color.set(0xffdbb8);ambient.groundColor.set(0xc17048);ambient.intensity=.82;
 key.color.set(0xffdbac);key.position.set(-4,2.3,1.45);key.intensity=3.4;
 fill.color.set(0xffc796);fill.intensity=.51;fill.position.set(4,-1,3);
 rim.position.set(-3,1.7,-1.8);rim.color.set(0xffe6c4);rim.intensity=6.7;
 scene.environmentIntensity=.36;
 const warm=new T.Color(0xffdbac),cool=new T.Color(0xb9d7ff);
 const photoShade=new T.Color(0xcda47b);
 let clock=0;
 function illuminate(amount){
  uniforms.dusk.value=amount;
  const k=amount*amount*(3-2*amount);
  const sun=1-T.MathUtils.smoothstep(amount,.28,.68);
  const lamp=T.MathUtils.smoothstep(amount,.39,.93);
  key.color.copy(warm).lerp(cool,lamp);
  key.intensity=.41+sun*2.13;
  key.position.set(-4,2.8-3*k,1.9);
  ambient.color.set(0xffe2c5).lerp(cool,lamp*.74);
  ambient.intensity=.97-.25*k;
  rim.color.set(0xffe6c4).lerp(cool,lamp);
  rim.intensity=.48+sun*4.9;
  fill.position.set(2.65,1.8,3.65);fill.color.set(0xffa454);
  fill.intensity=.62+lamp*3.36;
  scene.environmentIntensity=.33-.16*k;
  hero.traverse(o=>{if(o.material?.map)o.material.color.set(0xffead5).lerp(photoShade,k)})

 }
 illuminate(uniforms.dusk.value);
 function relight(img,motion,request){
  const target=+night(img),slot=target?'midnight':'image';
  if(img.src!==opts.plate.src){
   if(alternate.image!==img){alternate.image=img;alternate.needsUpdate=true}
   uniforms[slot].value=alternate
  }
  cancelAnimationFrame(clock);
  const start=uniforms.dusk.value,at=performance.now();
  if(!motion||start===target){illuminate(target);request();return}
  function tick(now){
   const t=Math.min(1,Math.max(0,now-at)/(980*Math.sqrt(Math.abs(target-start))));
   illuminate(start+(target-start)*t);request();
   if(t<1)clock=requestAnimationFrame(tick)
  }
  clock=requestAnimationFrame(tick)
 }
 const shift=new T.Vector2();
 function finish(hero){hero.traverse(o=>{
 if(!o.isMesh)return;
 const m=o.material;
 if(!m.isMeshStandardMaterial){if(m.map)m.color.set(0xffead5).lerp(photoShade,uniforms.dusk.value);return}

 m.roughness=m.name==='Tangerine'?.245:.39;m.envMapIntensity=.34;
 m.onBeforeCompile=s=>{
 s.uniforms.dusk=uniforms.dusk;s.uniforms.center={value:shift};s.uniforms.halfH={value:h*.5};s.uniforms.aspect={value:aspect};
 s.vertexShader='varying vec4 clipPos;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nclipPos=gl_Position;');
 s.fragmentShader='uniform float dusk;varying vec4 clipPos;uniform vec2 center;uniform float halfH,aspect;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
 vec2 p=((clipPos.xy/clipPos.w*.5+.5)-center)*vec2(aspect,1.)/halfH;
 float grain=fract(sin(dot(floor(gl_FragCoord.xy),vec2(12.9898,78.233)))*43758.54);
 float edge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
 outgoingLight=mix(min(outgoingLight,vec3(.95,.66,.42)),outgoingLight,smoothstep(.47,.62,length(p)));
 outgoingLight*=.96+.066*grain;
 outgoingLight*=mix(vec3(1.),vec3(.77,.63,.53),smoothstep(-.34,.76,(1.-2.*dusk)*p.x-.38*p.y));
 outgoingLight+=vec3(1.,.56,.24)*edge*smoothstep(.52,.76,length(p))*(.08+.56*max(0.,(2.*dusk-1.)*normal.x));
 float finger=length(vec2(max(.455-p.x,0.),p.y-.25+.68*(p.x-.455)));
 float thumb=length(vec2(max(.36-p.x,0.),p.y+.78-.52*(p.x-.36)));
 outgoingLight*=1.-.22*(1.-smoothstep(.02,.215,min(finger,thumb)));
 #include <opaque_fragment>`)
 };
 })}
 finish(hero);
 function pose(px,py,t=1){
 const f=Math.sin(Math.PI*t);
 camera.position.set(0,0,4.5);camera.lookAt(0,0,0);camera.updateMatrixWorld();

 const X=anchor.x+(.025*px*t-f*.045)*scale/aspect,Y=1-anchor.y+(.026*py*t-.066*f)*scale;
 shift.set(X,Y);hero.position.set((X-.5)*height*aspect,(Y-.5)*height,0);
 hero.rotation.set((.058+py*.23)*t+f*.21,(Math.atan((X-.5)*height*aspect/-4.5)-.392+px*.34)*t+f*.42,(.028-.05*px)*t-.19*f,'YXZ');
 drift.set((.009*px+.009*f),.012*py-.017*f);uniforms.push.value=1+.095*f;
 // Reuse the damped pointer pose. The displacement vanishes at rest.
 const dx=(px+.5-anchor.x)/extent.x/(1+.095*f)+x+drift.x-(wide?.378:.232);
 const dy=(py+.5-anchor.y)/extent.y/(1+.095*f)+y+drift.y-(wide?.211:.439);
 const force=Math.exp(-36*((dx*plateRatio)**2+dy*dy))*Math.min(1,8*Math.hypot(px,py))*t;
 wake.set(-dx,-dy).multiplyScalar(force*(wide?.10:.053));
 glint.set((px*.022-.06*f),py*.024+.05*f);
 }
 return {camera,pose,finish,reflect,relight,clear(){cancelAnimationFrame(clock);alternate.dispose();key.shadow.dispose();tex.dispose();mirror.dispose()}}
}
