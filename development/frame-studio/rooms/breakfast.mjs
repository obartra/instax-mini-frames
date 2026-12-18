import * as T from 'three';

// Coordinates are relative to each photographic plate. Lock the lens to
// the gap between glove and thumb, including when the viewport crops the set.
export function breakfast(scene,hero,size,opts,aspect,camera,renderer){
 const wide=aspect>=1.15,ratio=wide?1182/658:.748;
 const scale=opts.proof?1:wide?1.025:Math.min(1.025,aspect/.63);
 const x=wide?.671:.46,y=wide?.433:.421;
 const anchor=new T.Vector2(wide?.687:.495,opts.proof?y:wide?(aspect>1.95?.529:.453):.481);
 // Frame the window below the navigation even on short landscape screens.
 const extent=wide?new T.Vector2(aspect>1.95?.74:.91,aspect>1.95?.69:.84):new T.Vector2(ratio*scale/aspect,scale);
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
 const uniforms={dusk:{value:+night(opts.plate)},moon:{value:tex},image:{value:tex},reflected:{value:mirror},extent:{value:extent},anchor:{value:anchor},origin:{value:new T.Vector2(x,y)},drift:{value:drift},glint:{value:glint},wide:{value:wide?1:0},push:{value:1}};
 const backdrop=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
 uniforms,depthWrite:false,depthTest:false,
 vertexShader:`varying vec2 st;void main(){st=vec2(uv.x,1.-uv.y);gl_Position=vec4(position.xy,0.999,1.);}`,
 fragmentShader:`varying vec2 st;uniform vec2 extent,anchor,origin,drift,glint;uniform float wide,push;
 uniform float dusk;uniform sampler2D moon;uniform sampler2D image;uniform sampler2D reflected;
 void main(){
 vec2 p=(st-anchor)/extent/push+origin+drift;
 vec2 uv=vec2(p.x,1.-p.y);
 // Turn both celestial bodies on the same wheel behind the window.
 // Sample the photographed moon and sun so their resting frames match exactly.
 vec3 base;
 if(dusk<=0.)base=texture2D(image,uv).rgb;
 else if(dusk>=1.)base=texture2D(moon,uv).rgb;
 else{
  vec2 metric=vec2(mix(.748,1.796,wide),1.);
  vec2 sun=mix(vec2(.121,.23),vec2(.148,.087),wide);
  vec2 lunar=mix(vec2(.141,.233),vec2(.174,.10),wide);
  float r=mix(.048,.086,wide);
  float t=dusk;
  float blend=smoothstep(.06,.94,t);
  vec3 day=texture2D(image,uv).rgb,night=texture2D(moon,uv).rgb;
  base=mix(day,night,blend);
  float windowL=mix(.039,.064,wide),windowR=mix(.408,.429,wide);
  float horizon=mix(.30+.135*p.x,.188+.32*p.x,wide);
  float aperture=smoothstep(windowL,windowL+.012,p.x)*(1.-smoothstep(windowR-.04,windowR,p.x))
    *(1.-smoothstep(horizon-.014,horizon,p.y))*smoothstep(mix(.148+.16*p.x,-.05,wide),mix(.16+.16*p.x,-.01,wide),p.y);
  if(aperture>.001){
   // Anticipation and a small overshoot on a reversible half-turn.
   float alpha=3.141593*t-.62*sin(6.283185*t)-.14*sin(12.56637*t);
   vec2 orbit=vec2(sin(alpha),1.-cos(alpha))*r*1.38;
   vec2 daylight=(p-sun)*metric+orbit;
   vec2 moonlight=(p-lunar)*metric-vec2(orbit.x,2.76*r-orbit.y);
   vec2 skyUV=vec2(mix(.254,.303,wide)+.18*(p.x-lunar.x),1.-p.y);
   vec3 sky=mix(texture2D(image,skyUV).rgb,texture2D(moon,skyUV).rgb,blend);
   float clearArea=1.-smoothstep(lunar.x+1.05*r/metric.x,lunar.x+1.75*r/metric.x,p.x);
   sky+=vec3(.14,.075,.028)*(1.-blend)*exp(-length(daylight)*8.);
   vec3 skyBase=mix(base,sky,clearArea);
   vec2 ds=sun+daylight/metric;
   vec2 ms=lunar+mat2(cos(alpha),sin(alpha),-sin(alpha),cos(alpha))*(-moonlight)/metric;
   vec3 star=texture2D(image,vec2(ds.x,1.-ds.y)).rgb;
   vec3 rock=texture2D(moon,vec2(ms.x,1.-ms.y)).rgb;
   skyBase=mix(skyBase,star,1.-smoothstep(.47*r,1.22*r,length(daylight)));
   skyBase=mix(skyBase,rock,1.-smoothstep(.965*r,1.10*r,length(moonlight)));
   float movingSky=smoothstep(0.,.11,t)*(1.-smoothstep(.89,1.,t));
   base=mix(base,skyBase,aperture*movingSky);
  }
 }
 float vignette=smoothstep(-.015,.085,p.y)*smoothstep(-.02,.09,1.-p.y);
 float side=min(p.x,1.-p.x);
 float roll=mix(.032,.19,wide);
 float edge=smoothstep(-.008,roll,side);
 if(extent.x*push>1.01 && wide<.5)edge=1.;
 if(extent.y*push>=1.)vignette=1.;
 if(wide>.5&&extent.x*push>=1.01)edge=smoothstep(-.008,.023,1.-p.x);
 // Soft reflection on the brushed tray. The shape follows the frame and
 // the metal's own highlights break up the reflected colors.
 vec2 r=(p-vec2(origin.x,mix(.925,.91,wide))-glint)*vec2(mix(1.81,3.87,wide),2.74);
 r.x+=r.y*.12+(base.g-.12)*.037;
 vec4 tint=texture2D(reflected,r+.5,3.);
 float strength=tint.a*smoothstep(.737,.82,p.y)*(1.-smoothstep(.88,1.13,p.y));
 base=mix(base,base*.54+tint.rgb*vec3(.82,.53,.32),strength*.65);
 gl_FragColor=vec4(mix(vec3(.006,.002,.001),base,edge*vignette),1.);
 #include <colorspace_fragment>
 }`
 }));
 backdrop.frustumCulled=false;backdrop.renderOrder=-100;scene.add(backdrop);
 camera.near=2.45;camera.far=7;camera.clearViewOffset();camera.aspect=aspect;camera.updateProjectionMatrix();
 const height=9*Math.tan(35*Math.PI/360);
 const h=(wide?.446:aspect<.58&&aspect>.53?.391:.434)*scale;
 const factor=height*h/Math.max(size.y,size.x*(wide?1.12:1.05));
 hero.scale.setScalar(factor);
 const [ambient,key,fill,rim]=scene.children.slice(1,5);
 ambient.color.set(0xffdbb8);ambient.groundColor.set(0xc17048);ambient.intensity=.82;
 key.color.set(0xffdbac);key.position.set(-4,2.3,1.45);key.intensity=3.4;
 fill.color.set(0xffc796);fill.intensity=.51;fill.position.set(4,-1,3);
 rim.position.set(-3,1.7,-1.8);rim.color.set(0xffe6c4);rim.intensity=6.7;
 scene.environmentIntensity=.36;
 const warm=new T.Color(0xffdbac),cool=new T.Color(0xb9d7ff);
 let clock=0;
 function illuminate(amount){
  uniforms.dusk.value=amount;
  const k=amount*amount*(3-2*amount);
  key.color.copy(warm).lerp(cool,k*.68);
  key.intensity=3.4-.76*k-.92*Math.sin(k*Math.PI);
  key.position.x=-4+3.1*Math.sin(k*Math.PI);
  key.position.y=2.3-2.7*Math.sin(k*Math.PI);
  rim.color.set(0xffe6c4).lerp(cool,k);
  rim.intensity=6.7+2.5*Math.sin(k*Math.PI);
  fill.intensity=.51+.23*k
 }
 illuminate(uniforms.dusk.value);
 function relight(img,motion,request){
  const target=+night(img),slot=target?'moon':'image';
  if(img.src!==opts.plate.src){
   if(alternate.image!==img){alternate.image=img;alternate.needsUpdate=true}
   uniforms[slot].value=alternate
  }
  cancelAnimationFrame(clock);
  const start=uniforms.dusk.value,at=performance.now();
  if(!motion||start===target){illuminate(target);request();return}
  function tick(now){
   const t=Math.min(1,Math.max(0,now-at)/(1120*Math.sqrt(Math.abs(target-start))));
   illuminate(start+(target-start)*t);request();
   if(t<1)clock=requestAnimationFrame(tick)
  }
  clock=requestAnimationFrame(tick)
 }
 const shift=new T.Vector2();
 function finish(hero){hero.traverse(o=>{
 if(!o.isMesh)return;
 const m=o.material;
 if(!m.isMeshStandardMaterial){if(m.map)m.color.set(0xe8d4bf);return}

 m.roughness=m.name==='Tangerine'?.245:.39;m.envMapIntensity=.34;
 m.onBeforeCompile=s=>{
 s.uniforms.center={value:shift};s.uniforms.halfH={value:h*.5};s.uniforms.aspect={value:aspect};
 s.vertexShader='varying vec4 clipPos;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nclipPos=gl_Position;');
 s.fragmentShader='varying vec4 clipPos;uniform vec2 center;uniform float halfH,aspect;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
 vec2 p=((clipPos.xy/clipPos.w*.5+.5)-center)*vec2(aspect,1.)/halfH;
 float grain=fract(sin(dot(floor(gl_FragCoord.xy),vec2(12.9898,78.233)))*43758.54);
 float edge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
 outgoingLight=mix(min(outgoingLight,vec3(.87,.55,.32)),outgoingLight,smoothstep(.47,.62,length(p)));
 outgoingLight*=.96+.066*grain;
 outgoingLight*=mix(vec3(1.),vec3(.77,.63,.53),smoothstep(-.34,.76,p.x-.38*p.y));
 outgoingLight+=vec3(1.,.56,.24)*edge*smoothstep(.52,.76,length(p))*(.27+.43*max(0.,-normal.x));
 float finger=length(vec2(max(.455-p.x,0.),p.y-.25+.68*(p.x-.455)));
 float thumb=length(vec2(max(.36-p.x,0.),p.y+.78-.52*(p.x-.36)));
 outgoingLight*=1.-.22*(1.-smoothstep(.02,.215,min(finger,thumb)));
 #include <opaque_fragment>`)
 };
 })}
 finish(hero);
 function pose(px,py,t=1){
 const f=1-t;
 camera.position.set(0,0,4.5);camera.lookAt(0,0,0);camera.updateMatrixWorld();
 const X=anchor.x+(.025*px-f*.045)*scale/aspect,Y=1-anchor.y+(.026*py-.066*f)*scale;
 shift.set(X,Y);hero.position.set((X-.5)*height*aspect,(Y-.5)*height,0);
 hero.rotation.set(.058+py*.23+f*.47,Math.atan((X-.5)*height*aspect/-4.5)-.165+px*.34+f*.92,.028-.46*f-.05*px,'YXZ');
 drift.set((.014*px+.024*f)/ratio,.012*py-.017*f);uniforms.push.value=1+.095*f;
 glint.set((px*.035-.08*f)/ratio,py*.024+.05*f);
 }
 return {camera,pose,finish,reflect,relight,clear(){cancelAnimationFrame(clock);alternate.dispose();key.shadow.dispose();tex.dispose();mirror.dispose()}}
}
