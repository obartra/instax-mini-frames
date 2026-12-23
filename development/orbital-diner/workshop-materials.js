import * as T from 'three'

// Texture in fabrication coordinates (mm) so layer pitch and surface grain
// stay attached to the part during release and assembly.
export function tool(color,printed=false){
 const mat=new T.MeshStandardMaterial({color,roughness:printed?.37:.7,side:T.DoubleSide,emissive:color,emissiveIntensity:printed?.155:.22})
 mat.customProgramCacheKey=()=>printed?'toolpath':'silicone'
 mat.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 stock;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n stock=position;')
  shader.fragmentShader='varying vec3 stock;\n'+shader.fragmentShader.replace('#include <roughnessmap_fragment>',`
   #include <roughnessmap_fragment>
   float grain=fract(sin(dot(floor(stock*9.),vec3(17.11,21.97,4.77)))*43758.54)-.5;
   ${printed?`
   float wall=smoothstep(.01,.1,fwidth(stock.z));
   float strand=mix(dot(stock.xy,vec2(.7071,.7071))/.44,stock.z/.20,wall);
   float ridge=cos(6.28318*strand)*(1.-smoothstep(.27,.94,fwidth(strand)));
   // Bundles of extruded lines stay legible below the single-line resolution.
   float passes=cos(6.28318*strand*.14)*(1.-smoothstep(.3,.92,fwidth(strand)*.14));
   diffuseColor.rgb*=1.+ridge*.14+passes*.115+grain*.09;
   totalEmissiveRadiance*=1.+passes*.12;
   roughnessFactor+=.12*ridge+.05*grain;`:`
   diffuseColor.rgb*=1.+grain*.105;
   roughnessFactor+=grain*.14;`}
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
