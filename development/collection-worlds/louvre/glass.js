// Planar glass faces reflect the photo atlas according to the eye direction.
// The low sun and the palace are on the horizon, with sky above the roofline.
function pyramidGlass(Shader,atlas,sky,night){
 return new Shader({
  uniforms:{stoneImage:{value:atlas},skyImage:{value:sky},dusk:{value:night?1:0}},
  transparent:true,depthWrite:false,side:2,forceSinglePass:true,
  vertexShader:`varying vec3 worldPos,faceNormal;
   varying vec2 pane;
   void main(){
    float count=position.y>5.||max(abs(position.x),abs(position.z))>6.?18.:5.;
    pane=gl_VertexID%3==0?vec2(count,0.):gl_VertexID%3==1?vec2(0.,count):vec2(0.);
    vec4 p=modelMatrix*vec4(position,1.);
    worldPos=p.xyz;faceNormal=normalize(mat3(modelMatrix)*normal);
    gl_Position=projectionMatrix*viewMatrix*p;
   }`,
  fragmentShader:`uniform sampler2D stoneImage,skyImage;
   uniform float dusk;
   varying vec3 worldPos,faceNormal;
   varying vec2 pane;
   void main(){
    vec3 v=normalize(cameraPosition-worldPos);
    vec3 n=normalize(faceNormal);
    vec3 ray=reflect(-v,n);
    float fresnel=pow(max(0.,1.-abs(dot(v,n))),3.);
    float a=atan(ray.x,ray.z)*.159155+.5;
    float h=ray.y+.09;
    vec2 facade=vec2(.258+.492*fract(a*10.),clamp(.06+1.82*h,.07,.53));
    vec3 stone=texture2D(stoneImage,facade).rgb;
    vec3 cloud=texture2D(skyImage,vec2(.30+.43*abs(2.*fract(a*3.)-1.),.66+.32*clamp(h,0.,1.))).rgb;
    vec3 env=mix(stone,cloud,smoothstep(.22,.31,h));
    vec3 day=env*vec3(.59,.63,.64)+vec3(.035,.05,.06);
    vec3 dark=mix(stone*vec3(1.65,.91,.35),cloud*vec3(.06,.125,.23),smoothstep(.20,.42,h));
    float glint=pow(max(0.,dot(ray,normalize(vec3(.48,.73,-.51)))),100.);
    vec3 tint=mix(day,dark+vec3(.07,.038,.015),dusk)+glint*vec3(1.,.86,.63);
    vec2 dist=abs(fract(pane+.5)-.5);
    vec2 px=max(fwidth(pane),vec2(.0001));
    vec2 bars=(1.-smoothstep(vec2(.0),max(vec2(.038),px*.85),dist))*min(vec2(1.),.07/px);
    float line=max(bars.x,bars.y);
    float spec=pow(max(0.,dot(ray,normalize(vec3(.12,.77,.62)))),9.);
    vec3 metal=mix(vec3(.055,.078,.09),vec3(.69,.75,.73),spec)+dusk*vec3(.44,.25,.075);
    float alpha=gl_FrontFacing?.22+.46*fresnel+.13*dusk:.105;
    line*=gl_FrontFacing?.95:.36;
    gl_FragColor=vec4(mix(tint,metal,line),mix(alpha,.98,line));
    #include <colorspace_fragment>
   }`
 })
}

function reflectingPool(Shader,atlas,sky,night){
 return new Shader({side:2,uniforms:{stoneImage:{value:atlas},skyImage:{value:sky},dusk:{value:night?1:0}},
 vertexShader:`varying vec3 pointOnWater;
 void main(){pointOnWater=(modelMatrix*vec4(position,1.)).xyz;
 gl_Position=projectionMatrix*viewMatrix*vec4(pointOnWater,1.);}`,
 fragmentShader:`varying vec3 pointOnWater;
 uniform sampler2D stoneImage,skyImage;
 uniform float dusk;
 void main(){
  vec2 p=pointOnWater.xz;
  float waves=.008*sin(12.*p.x+sin(7.*p.y))+.006*sin(22.*p.y+sin(5.*p.x));
  vec3 r=reflect(normalize(pointOnWater-cameraPosition),normalize(vec3(waves,1.,waves*.65)));
  float a=atan(r.x,r.z)*.159155+.5;
  vec3 clouds=texture2D(skyImage,vec2(.31+.42*fract(a*2.),.68+.26*r.y)).rgb;
  vec3 palace=texture2D(stoneImage,vec2(.26+.49*fract(a*9.),clamp(.06+r.y, .07,.53))).rgb;
  vec3 env=mix(palace,clouds,smoothstep(.24,.34,r.y));
  vec3 day=mix(vec3(.155,.29,.28),env,.26+.5*pow(1.-r.y,3.));
  vec3 night=mix(palace*vec3(.84,.5,.21),vec3(.012,.036,.059),smoothstep(.07,.38,r.y));
  gl_FragColor=vec4(mix(day,night,dusk)*(1.+waves*6.),1.);
  #include <colorspace_fragment>
 }`})
}

// Break up the baked light in the repeated paving photograph. Ground the
// palace wings and basins with soft contact shading in courtyard coordinates.
function courtyardPaving(shader){
 shader.vertexShader='varying vec2 court;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n court=position.xz;')
 shader.fragmentShader='varying vec2 court;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
  #include <map_fragment>
  vec2 p=court;
  float edge=min(76.-abs(p.x),106.-p.y);
  float shade=smoothstep(0.,18.,edge);
  float pool=max(abs(p.x),abs(p.y));
  float border=smoothstep(31.5,33.,pool);
  float walk=1.-smoothstep(.0,.32,abs(pool-35.));
  float lane=1.-smoothstep(2.4,2.7,min(abs(p.x),abs(p.y)));
  vec3 rock=mix(vec3(.48,.425,.36),diffuseColor.rgb,.48);
  diffuseColor.rgb=rock*(.56+.44*shade)*(.69+.31*border+.1*lane-.38*walk);
 `)
}

// Light the circular concourse below the glass, leaving the corners dark.
function atriumLights(shader){
 shader.vertexShader='varying vec2 atrium;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n atrium=position.xz;')
 shader.fragmentShader='varying vec2 atrium;\n'+shader.fragmentShader.replace('#include <emissivemap_fragment>',`
  #include <emissivemap_fragment>
  float r=length(atrium);
  float aa=max(.12,fwidth(r));
  float ring=1.-smoothstep(.2,.2+aa,abs(r-10.7));
  float stair=1.-smoothstep(.1,.1+aa,abs(r-7.5));
  float edge=smoothstep(13.,17.,max(abs(atrium.x),abs(atrium.y)));
  float band=smoothstep(5.,8.,r)*(1.-smoothstep(10.,15.,r));
  totalEmissiveRadiance*=.045+.32*band+.16*edge+.7*ring+.65*stair;
  diffuseColor.rgb*=.32+.38*band;
 `)
}
