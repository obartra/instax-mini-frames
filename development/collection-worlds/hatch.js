import * as T from 'three'

// A recessed opening on the filmed tabletop. Its back lip sits behind the
// models. The near lip and the invisible steel beneath it write foreground depth.
export function hatch(scene){
 const quad=new T.PlaneGeometry(2,2)
 const uniforms={heat:{value:0}}
 const vertexShader='varying vec2 v;void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}'
 function part(front){
  const material=new T.ShaderMaterial({uniforms,vertexShader,transparent:false,
   fragmentShader:`varying vec2 v;uniform float heat;
    void main(){
     float r=length(v);
     if(r>1.||${front?'v.y>0.||r<.74':'false'}) discard;
     float highlight=pow(.5+.5*sin(11.*v.x+v.y),6.);
     vec3 gold=vec3(1.,.55,.19), shine=vec3(1.,.91,.67);
     vec3 color=vec3(.012,.004,.002)+gold*pow(r,7.)*(.18+heat*.35);
     if(r>.74)color=mix(gold,shine,highlight)*(.28+heat*.68);
     if(r>.8)color=mix(vec3(.09,.024,.006),shine,highlight*.74+.19)*(.6+.4*v.y);
     if(r>.91)color=gold*(.53+highlight*.46);
     if(r>.96)color=vec3(.064,.018,.005);
     gl_FragColor=vec4(color,1.);
     #include <colorspace_fragment>
    }`})
  const mesh=new T.Mesh(quad,material);scene.add(mesh);mesh.renderOrder=-104
  return mesh
 }
 const back=part(false),lip=part(true)
 const steel=new T.Mesh(quad,new T.ShaderMaterial({vertexShader,colorWrite:false,fragmentShader:`varying vec2 v;
 void main(){if(v.y>0.||length(v)<.79)discard;gl_FragColor=vec4(0.);}`}))
 steel.renderOrder=-103;scene.add(steel)
 const below=new T.Mesh(quad,new T.MeshBasicMaterial({colorWrite:false}))
 below.renderOrder=-103;scene.add(below)
 return (x,y,r,w,h,unit,shift,fade,heat)=>{
  uniforms.heat.value=heat
  for(const mesh of [back,lip,steel,below]){
   mesh.visible=fade>.02
   const z=mesh===back?-4:3.8,k=unit*(6.4-z)
   const height=r*.18*fade
   mesh.position.set((x-w*(.5+shift))*k,(h*.5-y-(mesh===below?height+h:0))*k,z)
   mesh.scale.set(r*k*fade,(mesh===below?h:height)*k,1)
  }
 }
}
