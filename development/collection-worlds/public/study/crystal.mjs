// One analytic sphere, shaded in the existing miniature pass. q is in
// view space so the surroundings stay still as a miniature rotates.
export const crystal=`
 float radius=length(q);
 float z=sqrt(max(0.,1.-radius*radius));
 float fresnel=(1.-z)*(1.-z);
 float shoulder=smoothstep(.72,.975,radius);
 float key=clamp(.54-.49*q.x+.31*q.y,0.,1.);
 vec3 sky=mix(vec3(.64,.83,1.),vec3(.29,.50,.84),twilight);
 vec3 ground=mix(vec3(.34,.21,.115),vec3(.029,.062,.105),twilight);
 vec3 reflected=mix(ground,sky,smoothstep(-.3,.24,q.y*z));
 float arc=abs(q.y-.69+.55*q.x*q.x);
 float strip=(1.-smoothstep(.007,.088,arc))*smoothstep(-.15,.62,-q.x);
 vec2 lightPatch=(q-vec2(-.34,.74))*vec2(.63,1.84);
 float glint=1.-smoothstep(.025,.121,length(lightPatch));
 float rim=1.-smoothstep(.002,.029,abs(radius-.956));
 float lower=(1.-smoothstep(.01,.108,abs(q.y+.80-.47*q.x*q.x)))*smoothstep(.06,.68,q.x);
 diffuseColor.rgb*=1.-.45*shoulder-.19*(1.-key);
 diffuseColor.rgb=mix(diffuseColor.rgb,reflected,min(.88,.02+.45*fresnel+.13*shoulder));
 diffuseColor.rgb+=sky*(.16*strip+.78*glint+.41*rim*key+.17*lower);
`
// The station and its live render target share a single transparent
// surface. Refract the view toward the limb and keep the opening clear.
export function stationGlass(material,live=false){
 const dusk={value:0}
 const previous=material.onBeforeCompile
 material.customProgramCacheKey=()=>live?'orbital-live-228':'orbital-228'
 material.onBeforeCompile=shader=>{
  if(live)previous(shader)
  shader.uniforms.stationDusk=dusk
  const body=`
    vec2 q=2.*vMapUv-1.;
    float r=length(q);
    if(r>1.) discard;
    float twilight=stationDusk;
    vec2 coord=.5+q*(.515+.044*r*r);
    vec4 room=texture2D(map,clamp(coord,.001,.999));
    ${live?'room=mix(room,texture2D(stationLive,clamp(coord,.001,.999)),stationBlend);':''}
    room.a*=1.-smoothstep(.91,.97,r);
    vec3 orbit=mix(vec3(.016,.09,.157),vec3(.001,.009,.031),twilight)*(.92+.67*q.y);
    float limb=abs(length(q-vec2(.47,-1.62))-1.19);
    orbit+=vec3(.025,.29,.45)*(.82-.53*twilight)*(1.-smoothstep(.0,.13,limb));
    vec2 cell=q*27.;
    float star=fract(52.982*fract(dot(floor(cell),vec2(.06711,.00584))));
    orbit+=vec3(.84,.9,1.)*step(.954,star)*(1.-smoothstep(0.,.21,length(fract(cell)-.5)));
    diffuseColor.rgb=mix(orbit,room.rgb,room.a);
    diffuseColor.a*=1.-smoothstep(.973,.998,r);
    ${crystal}
  `
  const slot=live?/vec4 still=texture2D\(map,vMapUv\);[\s\S]*?length\(vMapUv-\.5\)\*2\.\);/:'#include <map_fragment>'
  shader.fragmentShader='uniform float stationDusk;\n'+shader.fragmentShader.replace(slot,body)
 }
 return value=>{dusk.value=value}
}
