import * as T from 'three'
// Aperture leaves overlap in polar coordinates. The inner edge of every
// leaf is tangent to the opening, so the hole stays centered as it closes.
export function iris(well,panel){
 const uniforms={radius:{value:1},turn:{value:0},shine:{value:0}}
 const material=new T.ShaderMaterial({uniforms,transparent:true,depthTest:false,depthWrite:false,
 vertexShader:`varying vec2 p;void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec2 p;uniform float radius,turn,shine;
 void main(){
 float r=length(p);if(r>1.)discard;
 float a=atan(p.y,p.x)+turn;
 float pitch=.62831853;
 float b=mod(a+1.22*(r-radius),pitch);
 float lip=r*cos((b-.314159)*.94)-radius;
 float aa=max(.003,fwidth(r));
 float alpha=smoothstep(-aa,aa,lip)*(1.-smoothstep(.986,1.,r));
 float ridge=exp(-b*52.)+exp(-abs(lip)*130.);
 float bevel=exp(-(pitch-b)*19.);
 float silk=.5+.5*cos(2.*a-b*1.4+.42);
 float grain=.94+.06*sin(410.*r+3.*sin(b*3.));
 vec3 metal=mix(vec3(.022,.011,.012),vec3(.32,.104,.037),silk*silk)*(.53+.65*b)*grain;
 metal*=1.-.83*bevel;
 metal+=vec3(1.,.57,.18)*ridge*(.35+.66*silk);
 metal+=vec3(1.,.48,.14)*shine*exp(-abs(lip)*14.)*.48;
 metal+=vec3(.38,.16,.05)*exp(-abs(r-.96)*125.);
 gl_FragColor=vec4(metal,alpha);
 #include <colorspace_fragment>
 }`})
 const blades=new T.Mesh(new T.PlaneGeometry(1.74,1.74),material)
 well.add(blades);blades.position.z=.447;blades.renderOrder=10
 const dial=panel(well,.65,.65,0,0,.455,()=>{},256)
 dial.renderOrder=11;dial.material.depthTest=false
 let last=-1
 return function wind(fx){
  dial.visible=blades.visible=!!fx
  if(!fx)return
  const {u,dir,to}=fx,S=T.MathUtils.smoothstep
  const close=S(u,.045,.413)*(1-S(u,.587,.963))
  uniforms.radius.value=1.04-1.09*close
  uniforms.turn.value=dir*(1.19*close+.66*S(u,.28,.74))
  uniforms.shine.value=Math.sin(Math.PI*close)
  if(last!==to){
   last=to
   dial.paint((c,w,h)=>{
    c.translate(w/2,h/2)
    for(const [r,color] of [[114,'#ffdba0'],[110,'#693116'],[103,'#e5a859'],[101,'#21120d']]){
     c.fillStyle=color;c.beginPath();c.arc(0,0,r,0,2*Math.PI);c.fill()
    }
    c.textAlign='center';c.fillStyle='#ffc178';c.font='bold 21px monospace';c.fillText('S E L E C T',0,-41)
    c.fillStyle='#ffe6ae';c.font='italic 900 100px Arial';c.fillText(String(to+1).padStart(2,'0'),-4,47)
   })
  }
  const seal=S(u,.335,.446)*(1-S(u,.554,.66))
  dial.scale.setScalar(.76+.24*seal);dial.material.opacity=seal
  dial.rotation.z=dir*.23*(1-seal)
  return close
 }
}
