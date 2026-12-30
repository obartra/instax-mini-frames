(()=>{function S(t){return Math.max(.77,.505/t)}function w(t,r){return Math.max(.686,.505/t)+.052*r}function T(t){let r=t<.92;return{shift:r?.148:Math.min(.135,.175/t),crop:Math.max(S(t),.473/(t*(r?.685:.54)))}}var l=document.querySelector("#rescue"),n=l.querySelector("canvas"),d=l.querySelector("img"),M=matchMedia("(prefers-reduced-motion:reduce)").matches,c=location.hash.slice(1),h=!c||["gallery","all"].includes(c),i=0,L,f=!1,g,e=n.getContext("webgl2",{alpha:!0,antialias:!1,premultipliedAlpha:!1});function k(){let t=e.createProgram();function r(a,x){let o=e.createShader(a);e.shaderSource(o,`#version 300 es
`+x),e.compileShader(o),e.attachShader(t,o)}if(r(e.VERTEX_SHADER,`out vec2 uv;void main(){
  uv=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));
  gl_Position=vec4(uv*2.-1.,0,1);
 }`),r(e.FRAGMENT_SHADER,`precision highp float;
 uniform vec4 lens;uniform float now,arrival;uniform sampler2D plate;
 in vec2 uv;out vec4 outColor;
 void main(){
  vec2 p=(uv-.5-lens.xy)*lens.zw;
  vec2 st=p*vec2(.75,-1.)+.5;
  vec2 safe=clamp(st,0.,1.);
  vec3 color=textureLod(plate,safe,1.15).rgb*exp(-length(st-safe)*10.5);
  float u=smoothstep(.0,1.,arrival);
  float y=mix(-1.74,2.35,u);
  float floorD=1.74/max(.001,-p.y);
  vec2 ground=vec2(p.x*floorD,6.4-floorD);
  float r=length(ground);
  float a=atan(ground.y,ground.x);
  float hot=1.-smoothstep(.52,1.,arrival);
  float tick=pow(max(0.,cos(a*36.+now*3.)),5.);
  float ring=exp(-abs(r-1.48)*48.)+exp(-abs(r-1.64)*70.)*(.25+tick);
  float spark=pow(max(0.,cos(a*3.-now*2.6)),12.);
  float glow=(ring*(.35+spark)+exp(-abs(r-1.48)*4.)*.24)*hot;
  float sweep=p.y*6.-y;
  float beam=exp(-abs(sweep)*29.)+.28*exp(-abs(sweep)*4.);
  float mask=1.-smoothstep(1.3,1.8,abs(p.x)*6.);
  float activeBeam=smoothstep(0.,.17,arrival)*(1.-smoothstep(.79,1.,arrival));
  color+=vec3(.95,.45,.13)*glow+vec3(1.,.82,.44)*beam*mask*activeBeam;
  float alpha=mix(1.,smoothstep(-.12,.0,sweep),smoothstep(.0,.14,arrival));
  alpha*=1.-smoothstep(.8,1.,arrival);
  outColor=vec4(color,alpha);
 }`),e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS))return;e.useProgram(t);let s=a=>e.getUniformLocation(t,a),u=s("lens"),D=s("now"),A=s("arrival");e.bindTexture(e.TEXTURE_2D,e.createTexture()),e.texImage2D(e.TEXTURE_2D,0,e.RGB,e.RGB,e.UNSIGNED_BYTE,d),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR);for(let a of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,a,e.CLAMP_TO_EDGE);g=(a,x)=>{let o=innerWidth,p=innerHeight,E=o/p,m=Math.min(1.5,devicePixelRatio,Math.sqrt(11e5/(o*p)));(n.width!==Math.round(o*m)||n.height!==Math.round(p*m))&&(n.width=Math.round(o*m),n.height=Math.round(p*m),e.viewport(0,0,n.width,n.height));let R=c==="finish"?1:0,{shift:P,crop:y}=h?T(E):{shift:0,crop:w(E,R)};e.uniform4f(u,P,h?0:.012+.046*R,y*E,y),e.uniform1f(D,M?0:a*.001),e.uniform1f(A,x),e.drawArrays(e.TRIANGLES,0,3)}}function v(){f||(removeEventListener("resize",_),f=!0,cancelAnimationFrame(L),l.hidden=!0,e?.getExtension("WEBGL_lose_context")?.loseContext())}function b(t){if(f)return;i===-1&&(i=t);let r=i?Math.min(1,(t-i)/740):0;if(r>=1)return v();g?.(t,Math.max(r,0)),L=requestAnimationFrame(b)}window.landCabinet=()=>{if(!(f||i)){if(!g||M||!h||c==="all")return v();i=-1,l.style.background="transparent",l.querySelector("a").hidden=!0}};function _(){let t=innerWidth/innerHeight,r=c==="finish"?1:0,{shift:s,crop:u}=h?T(t):{shift:0,crop:w(t,r)};Object.assign(d.style,{visibility:"visible",opacity:1,width:innerHeight*4/3/u+"px",height:innerHeight/u+"px",left:innerWidth*(.5+s)+"px",top:innerHeight*(h?.5:.488-.046*r)+"px",transform:"translate(-50%,-50%)",objectFit:"fill"})}_();addEventListener("resize",_);d.decode().then(()=>{f||!e||(k(),g&&(d.hidden=!0,b(performance.now())))}).catch(()=>{});window.addEventListener("pointerdown",()=>{i&&v()},{capture:!0});window.addEventListener("pagehide",v,{once:!0});})();
