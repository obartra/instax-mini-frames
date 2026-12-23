import * as T from 'three'
import maps from './surface-maps'

// Decode only on first entry into casting. All geometry stays in kit mm.
let textures
export function loadFinishes(){
 return textures??=Promise.all(maps.map(async (data,i)=>{
  if(typeof Image==='undefined')return new T.Texture()
  const map=await new T.TextureLoader().loadAsync('data:image/webp;base64,'+data)
  map.wrapS=map.wrapT=i<2?T.RepeatWrapping:T.MirroredRepeatWrapping
  map.anisotropy=4
  return map
 }))
}
export function tool(color,kind,tiles){
 const print=kind==='print',resin=kind==='resin'
 const mat=new T.MeshPhysicalMaterial({color,roughness:print?.42:resin?.27:.64,
  clearcoat:resin?.38:.06,clearcoatRoughness:.29,side:T.DoubleSide,
  emissive:color,emissiveIntensity:print?.12:.16})
 mat.userData.contact={value:0}
 mat.customProgramCacheKey=()=>kind
 mat.onBeforeCompile=shader=>{
  shader.uniforms.contact=mat.userData.contact
  shader.uniforms.skin={value:tiles[print?0:resin?3:2]}
  shader.uniforms.wallMap={value:tiles[1]}
  const vary='varying vec3 stock; varying vec3 axis;\n'
  shader.vertexShader=vary+shader.vertexShader.replace('#include <begin_vertex>',
   '#include <begin_vertex>\n stock=position;axis=normal;')
  shader.fragmentShader=vary+'uniform sampler2D skin,wallMap; uniform float contact;\n'+shader.fragmentShader
   .replace('#include <roughnessmap_fragment>',`
    #include <roughnessmap_fragment>
    vec3 w=pow(abs(normalize(axis)),vec3(6.));
    w/=max(dot(w,vec3(1.)),.0001);
    vec3 loc=stock/${print?'20.':resin?'96.':'119.'}+.5;
    float face=texture2D(skin,loc.xy).r;
    float sideX=texture2D(${print?'wallMap':'skin'},loc.yz).r;
    float sideY=texture2D(${print?'wallMap':'skin'},loc.xz).r;
    float grain=dot(w,vec3(sideX,sideY,face))-.5;
    vec3 pigment=1.+grain*${resin?'vec3(.42,.77,1.16)':print?'vec3(.58)':'vec3(.87,.68,.68)'};
    // Recesses and the two clamped interfaces lose indirect light.
    ${print?`
    float bore=length(abs(stock.xy)-vec2(65.,36.));
    pigment*=1.-.43*(1.-smoothstep(2.9,4.25,bore));
    float margin=min(56.-abs(stock.x),44.-abs(stock.y));
    pigment*=1.-.25*smoothstep(-.1,1.6,margin)*exp(-abs(stock.z-4.)*.52)*exp(-abs(margin)*.35);
    `:resin?`
    float well=min(length(stock.xy-vec2(30.,0.)),length(vec2(stock.x+30.,abs(stock.y)-15.)));
    pigment*=1.-.48*(1.-smoothstep(3.,3.55,well))*(1.-smoothstep(3.,7.9,stock.z));
    `:`
    pigment*=1.-contact*(.38*exp(-abs(stock.z)*.68)+.32*exp(-abs(stock.z-${kind==="lid"?"8.":"14."})*.5));
    `}
    diffuseColor.rgb*=pigment;
    totalEmissiveRadiance*=pigment;
    roughnessFactor=clamp(roughnessFactor-.49*grain,.14,.88);
    `)
   .replace('#include <normal_fragment_maps>',`
    #include <normal_fragment_maps>
    // Surface gradient from the same filtered height field as the pigment.
    vec3 dpX=normalize(dFdx(-vViewPosition)),dpY=normalize(dFdy(-vViewPosition));
    vec3 cx=cross(dpY,normal),cy=cross(normal,dpX);
    vec3 slope=(cx*dFdx(grain)+cy*dFdy(grain))*sign(dot(dpX,cx));
    normal=normalize(normal-slope*${print?'1.15':resin?'.18':'.66'});
    `)
 }
 return mat
}
export function wet(color){
 const mat=new T.MeshPhysicalMaterial({color,side:T.DoubleSide,roughness:.16,clearcoat:1,clearcoatRoughness:.09,emissive:color,emissiveIntensity:.32})
 // Broad strip reflections from the work lights. Preserve the liquid's
 // silhouette and a wet specular response under the low night sky.
 mat.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 eye=normalize(vViewPosition);
   vec3 ray=reflect(-eye,normal);
   float edge=pow(1.-abs(dot(eye,normal)),3.);
   float soft=exp(-12.*pow(abs(ray.x+.35*ray.y+.32),2.));
   float strip=exp(-600.*pow(abs(ray.x+.24*ray.y+.44),2.));
   float glint=exp(-210.*pow(abs(ray.y-.78),2.));
   outgoingLight+=vec3(.81,.94,1.)*(.45*edge+.12*soft+.33*strip+.17*glint);
   #include <opaque_fragment>
  `)
 }
 return mat
}
