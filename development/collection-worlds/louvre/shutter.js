// Reproject each visible surface into the previous camera. Sample this
// frame only, so no frame history can bleed into the still photograph.
function createShutter(renderer,{Ai,Qe,tn,xn,ss,un}){
 if(!renderer.setRenderTarget || !renderer.capabilities.isWebGL2)return null
 const scene=new Ai(),geometry=new tn(2,2)
 const uniforms={samples:{value:14},beauty:{value:null},depthMap:{value:null},previousFromClip:{value:null},exposure:{value:0},aspect:{value:1}}
 const mat=new xn({uniforms,depthTest:false,depthWrite:false,toneMapped:false,
  vertexShader:`varying vec2 coord;
    void main(){coord=uv; gl_Position=vec4(position.xy,0.,1.);}`,
  fragmentShader:`varying vec2 coord;
    uniform sampler2D beauty,depthMap;
    uniform mat4 previousFromClip;
    uniform float exposure,aspect,samples;
    void main(){
      float z=texture2D(depthMap,coord).r;
      vec4 last=previousFromClip*vec4(vec3(coord,z)*2.-1.,1.);
      vec2 stroke=(last.xy/max(.001,last.w)*.5+.5-coord)*exposure;
      float extent=length(stroke*vec2(aspect,1.));
      stroke*=min(1.,.078/max(extent,.00001));
      vec3 sum=texture2D(beauty,coord).rgb;
      float weight=1.;
      if(last.w>0. && extent>.00045){
        // Stratify long strokes to break up duplicate silhouettes on the lattice.
        float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
        for(int i=0;i<14;i++){
          if(float(i)>=samples)break;
          float t=(float(i)+jitter)/samples;
          vec2 pos=coord+stroke*(t-.37);
          if(any(lessThan(pos,vec2(0.)))||any(greaterThan(pos,vec2(1.))))continue;
          float sampleZ=texture2D(depthMap,pos).r;
          float edge=abs(sampleZ-z)/max(.00001,1.-z);
          float w=(1.-.45*t)*(1.-smoothstep(.15,.65,edge));
          sum+=texture2D(beauty,pos).rgb*w;
          weight+=w;
        }
      }
      gl_FragColor=vec4(sum/weight,1.);
      #include <colorspace_fragment>
    }`})
 const quad=new Qe(geometry,mat);quad.frustumCulled=false;scene.add(quad)
 let target,prev,stamp=-1
 function dispose(){target?.dispose();target=null;prev=null;stamp=-1}
 function render(cam,time,amount,draw,level=0){
  uniforms.samples.value=[14,8,4][level]
  if(amount<=0){if(target)dispose();draw();return}
  const {width:w,height:h}=renderer.domElement
  const factor=Math.min(level===2?.86:1,Math.sqrt(1450000/(w*h)))
  const width=Math.max(1,Math.round(w*factor)),height=Math.max(1,Math.round(h*factor))
  if(!target||target.width!==width||target.height!==height){
   dispose()
   target=new un(width,height,{samples:Math.min(level||w*h<500000?0:2,renderer.capabilities.maxSamples||0),depthTexture:new ss(width,height)})
   uniforms.beauty.value=target.texture
   uniforms.depthMap.value=target.depthTexture
   uniforms.aspect.value=width/height
  }
  cam.updateMatrixWorld()
  const vp=cam.projectionMatrix.clone().multiply(cam.matrixWorldInverse)
  const dt=time-stamp
  // Render the opening pose through the same targets and shader as the
  // next frame. Compile under the miniature with zero initial exposure.
  if(!prev||dt<0||dt>.105){
   uniforms.previousFromClip.value=vp.clone().identity()
   uniforms.exposure.value=0
   prev=vp;stamp=time
  }else if(dt>0){
   uniforms.previousFromClip.value=prev.clone().multiply(vp.clone().invert())
   uniforms.exposure.value=amount*Math.min(7,1/(20*dt))
   prev=vp;stamp=time
  }
  if(!uniforms.previousFromClip.value){draw();return}
  const saved=renderer.getRenderTarget()
  renderer.setRenderTarget(target)
  try{draw()}finally{renderer.setRenderTarget(saved)}
  renderer.render(scene,cam)
 }
 return {render,dispose(){dispose();geometry.dispose();mat.dispose()}}
}
