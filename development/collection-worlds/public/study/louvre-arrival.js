// Cour Napoleon in metres. +Z points toward the Pavillon de l'Horloge.
function palace(){
 const groups={},palette={stone:0xe1cba7,light:0xffe7c4,shade:0xb8a17e,slate:0x435268,lead:0x72828c,mullion:0x536670,brace:0x8c9da1,joint:0xb8c6c8,foyer:0x546570,iron:0x536670,window:0x394550,lit:0x53626b,glass:0x8ab9c5,pool:0x76a6aa,ground:0xc9bdab,pave:0xd9cfbf,leaf:0x4a6846,brass:0x493729,room:0x85745f,wood:0x926340,foam:0xdfeef1}
 let name='Parvis',origin=[0,0],dx=1,dz=0
 function local(x,z,a=0){origin=[x,z];dx=Math.round(Math.cos(a));dz=Math.round(Math.sin(a))}
 function point([x,y,z]){return [origin[0]+x*dx-z*dz,y,origin[1]+x*dz+z*dx]}
 function tri(c,a,b,d){const set=groups[name]??={};(set[c]??=[]).push(...point(a),...point(b),...point(d))}
 function face(c,a,b,d,e){tri(c,a,b,d);tri(c,a,d,e)}
 function block(c,x,y,z,w,h,d,W=w,D=d){
  let ring=(w,y,d)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([i,j])=>[x+w*i/2,y,z+d*j/2])
  let a=ring(w,y,d),b=ring(W,y+h,D)
  face(c,...b);face(c,...a.slice().reverse())
  for(let i=0;i<4;i++){let j=(i+1)%4;face(c,a[i],a[j],b[j],b[i])}
 }
 block('ground',0,-.55,0,750,.46,750)
 block('pave',0,0,0,118,.015,206)
 for(let i=-5;i<=5;i++)block('ground',i*10,.015,0,.13,.01,206)
 for(let i=-10;i<=10;i++)block('ground',0,.015,i*10,118,.01,.11)
 function beam(c,a,b,r){
  let [x,y,z]=b.map((v,i)=>v-a[i]),len=Math.hypot(x,y,z),k=Math.hypot(x,z)||1
  let u=[z/k*r,0,-x/k*r],v=[-x*y/k/len*r,k/len*r,-z*y/k/len*r]
  if(!x&&!z){u=[r,0,0];v=[0,0,r]}
  let ring=p=>[u,v,u.map(n=>-n),v.map(n=>-n)].map(m=>p.map((q,i)=>q+m[i]))
  let A=ring(a),B=ring(b)
  for(let i=0;i<4;i++){let j=(i+1)%4;face(c,A[i],A[j],B[j],B[i])}
 }
 for(let [x,z,w,h,n] of [[0,0,35,21,18],[0,38,7.4,4.5,5],[42,0,7.4,4.5,5],[-42,0,7.4,4.5,5]]){
  name=x>0?'Richelieu glass':x<0?'Denon glass':z?'Sully glass':'Grande Pyramide'
  local(x,z);if(w<10){dx=dz=Math.SQRT1_2}block('iron',0,.03,0,w+.32,.23,w+.32)
  block('foyer',0,.26,0,w-.26,.04,w-.26)
  if(w>10)for(let k=0;k<36;k++){
   let edge=(t,r)=>[Math.cos(t*Math.PI/18)*r,.35,Math.sin(t*Math.PI/18)*r]
   for(let r of [7,8,11])beam('joint',edge(k,r),edge(k+1,r),.115)
   if(k%3===0)beam('brace',edge(k,7),edge(k,11),.06)
  }
  for(let i=0;i<4;i++){
   local(x,z,i*Math.PI/2);if(w<10){let a=i*Math.PI/2+Math.PI/4;dx=Math.cos(a);dz=Math.sin(a)}
   let a=[-w/2,.3,w/2],b=[w/2,.3,w/2],t=[0,h,0]
   tri('glass',a,b,t);beam('brace',a,t,w*.0038);beam('iron',a,b,.1)
   let mix=(a,b,f)=>a.map((v,j)=>v+(b[j]-v)*f)
   for(let j=1;j<n;j++){
    for(let [p,q] of [[a,b],[b,a]]){
     const f=mix(p,q,j/n),g=mix(p,t,j/n)
     beam('mullion',f,g,w*.00125)
     if(w>10&&j%3===0)beam('brace',[f[0]*.97,.31,f[2]-.5],[g[0]*.97,g[1]-.23,g[2]-.42],.053)
    }
    if(w>10)for(let k=1;k<n-j;k++){
     const px=w*(j-k)/(2*n),py=.3+(h-.3)*(1-(k+j)/n),pz=w*(j+k)/(2*n)
     beam('joint',[px-.085,py,pz+.03],[px+.085,py,pz+.03],.071)
    }
   }
  }
 }
 name='Bassins'
 for(let i=0;i<4;i++){
  local(0,0,i*Math.PI/2)
  for(let s of [-1,1]){
   let a=[s*18.4,.31,18.4],b=[s*.6,.31,32],c=[s*32,.31,32]
   for(let poly of [[a,b,c],[a,[s*.7,.31,18.4],b]]){
    tri('pool',...poly)
    for(let j=0;j<3;j++)beam('lead',poly[j],poly[(j+1)%3],.22)
   }
   if(s===1)for(let j=0;j<12;j++){let t=j*Math.PI/6;beam('foam',[s*25+Math.sin(t),.32,27+Math.cos(t)],[s*25+Math.sin(t)*.5,1.8+.55*Math.sin(j*7),27+Math.cos(t)*.5],.09)}
  }
 }
 // Atlas coordinates in the 840 x 450 reference of Wilfredor's Cour Napoléon.
 const uv={},textures={jamb:'palais',facade:'palais',consoleWall:'salon2',foliage:'louvre',salon:'salon0',door:'salon1',frame:'salon3',floor:'salon0',skyline:'louvre',paving:'louvre'}
 for(let k in textures)palette[k]=0xffffff
 function skin(c,a,b,d,e,[u,v,U,V],w=840,h=450){
  face(c,a,b,d,e)
  const set=uv[name]??={}
  ;(set[c]??=[]).push(u/w,1-V/h,U/w,1-V/h,U/w,1-v/h,u/w,1-V/h,U/w,1-v/h,u/w,1-v/h)
 }
 function wall(x,X,y,Y,z,rect,c='facade',w,h){
  skin(c,[x,y,z],[X,y,z],[X,Y,z],[x,Y,z],rect,w,h)
 }
 name='Parvis';local(0,0)
 for(let i=-9;i<9;i++)for(let j=-15;j<9;j++){
  let x=i*20,z=j*20
  skin('paving',[x,.052,z+20],[x+20,.052,z+20],[x+20,.052,z],[x,.052,z],[i%2?163:10,j%2?793:665,i%2?10:163,j%2?665:793],1200,800)
 }
 name='Horizon'
 for(let i=0;i<32;i++){
  const p=(j,y)=>[Math.cos(j*Math.PI/16)*390,y,Math.sin(j*Math.PI/16)*390]
  let a=(i%8)*67,b=a+67
  if(i%16>=8){a=536-a;b=536-b}
  skin('skyline',p(i,-16),p(i+1,-16),p(i+1,620),p(i,620),[357+a,3,357+b,276],1200,800)
 }
 function wing(label,X,Z,angle,count,centers,main=false){
  name=label;local(X,Z,angle)
  let width=count*4
  if(main){
   for(let s of [-1,1])block('stone',s*(width/4+3.1),0,-10,width/2-6.2,23,20)
   block('stone',0,0,-10,12.4,19,20)
   block('stone',0,19,-16,12.4,6,8)
  }else block('stone',0,0,-10,width,23,20)
  // The salon occupies the centre up to 24.5 m. The pitched backing
  // stays behind the textured slope from the eaves to the ridge.
  block('slate',0,main?25.5:23,main?-11.6:-10.65,width,7,20,width-4,9)
  block('lead',0,main?32.5:30,-10,width-4,.45,9)
  const bays=[216,269,319,368,416,463,509,554,597,639]
  for(let i=0;i<count;i++){
   let x=(i-(count-1)/2)*4
   if(centers.some(q=>Math.abs(x-q)<10))continue
   let j=i%9,a=bays[j],b=bays[j+1]
   wall(x-2,x+2,0,23.2,.12,[a,204,b,424-j*.85])
   skin('facade',[x-2,23.2,.07],[x+2,23.2,.07],[x+2,main?32.52:30.02,-5.34],[x-2,main?32.52:30.02,-5.34],[55,83,73,110])
   for(let [y,h,r,u,v] of [[8.9,.4,.27,323,330],[17.7,.24,.18,249,253],[22.3,.55,.42,208,215]]){
    block('shade',x,y,r/2,4,h,r);wall(x-2,x+2,y,y+h,r+.07,[a,u,b,v])
   }
   if(i%2===0){
    block('shade',x,23.1,-.6,1.72,2.4,2)
    wall(x-.88,x+.88,23.1,25.55,.50,[218,218,234,250])
    block('light',x,25.5,-.6,1.9,.18,2.1)
   }
  }
  for(let x of centers){
   const hero=main&&x===0
   if(!hero)block('shade',x,0,1.5,20,25,3)
   else{
    block('stone',0,0,2.65,20,19.5,.7)
    for(let s of [-1,1])block('stone',s*5.84,19.5,2.65,8.32,5.4,.7)
   }
   wall(x-10,x+10,0,19.5,3.11,[12,249,204,426])
   if(hero){
    wall(-10,-1.68,19.5,24.5,3.11,[12,204,95,249])
    wall(1.68,10,19.5,24.5,3.11,[124,204,204,249])
   }else wall(x-10,x+10,19.5,24.5,3.11,[12,204,204,249])
   for(let k of [-1,1]){
    let l=x+k*4.05
    for(const sign of [-1,1]){
     const side=l+sign*.9,u=(k<0?69.5:148.5)+sign*9.5
     skin('facade',[side,0,3.1],[side,0,3.5],[side,19.5,3.5],[side,19.5,3.1],[u-sign*3,249,u,426])
    }
    wall(l-.9,l+.9,0,19.5,3.5,k<0?[60,249,79,426]:[139,249,158,426])
    skin('facade',[x+10*k,0,0],[x+10*k,0,3.1],[x+10*k,24.5,3.1],[x+10*k,24.5,0],[14,204,34,425])
   }
   // The gallery ceiling is at 24.50. Keep the cornice outside the room.
   if(hero)block('shade',x,24.48,2.75,20,1,.9)
   else block('shade',x,24.48,-8,20,1,22.4)
   wall(x-10.2,x+10.2,24.46,25.5,3.32,[12,190,204,204])
   block('slate',x,25.48,-8,20,12,22,10,13)
   // Map only slate to the mansard. Interpolate each course in world
   // space so the shrinking roof never shears a window across a triangle.
   const edge=t=>10-5*t,front=t=>3.16-4.5*t
   const tile=(u,t)=>[x+u*edge(t),25.48+12*t,front(t)]
   for(let j=0;j<4;j++)for(let i=0;i<8;i++){
    const u=i/4-1,v=u+.25,t=j/4,T=t+.25
    skin('facade',tile(u,t),tile(v,t),tile(v,T),tile(u,T),
      [i%2?72:56,j%2?109:84,i%2?56:72,j%2?84:109])
   }
   for(const k of [-1,1]){
    beam('lead',tile(k,0),tile(k,1),.115)
    beam('slate',tile(.72*k,0),tile(.72*k,1),.046)
   }
   block('lead',x,37.48,-8,10.5,.6,13.4)
   wall(x-5.22,x+5.22,37.43,38.09,-1.23,[51,60,134,73])
   // Project the arched opening once, on a vertical dormer. Follow the
   // silhouette of the carved crown with contiguous, photo-aligned UVs.
   const px=u=>x+(u-108)*.107,py=v=>25.5+(195-v)*.093
   block('shade',x,25.5,.8,8.05,py(137)-25.5,4.8)
   wall(px(70),px(146),25.5,py(137),3.34,[70,137,146,195])
   function course(u,U,v,V,lo,hi){
    const a=[px(u),py(lo),3.35],b=[px(U),py(lo),3.35]
    const c=[px(V),py(hi),3.35],d=[px(v),py(hi),3.35]
    face('facade',a,b,c,d)
    uv[name].facade.push(u/840,1-lo/450,U/840,1-lo/450,V/840,1-hi/450,
      u/840,1-lo/450,V/840,1-hi/450,v/840,1-hi/450)
    for(const [p,q] of [[a,d],[b,c]])face('shade',p,q,[q[0],q[1],-.9],[p[0],p[1],-.9])
   }
   course(59,157,56,159,137,130)
   course(56,159,73,145,130,124)
   course(73,145,89,129,124,111)
   course(89,129,97,120,111,105)
   course(97,120,104,113,105,94)
   block('shade',x,py(94),1.2,.96,.04,4.3)
   for(const k of [-1,1]){
    const center=x+k*5.58
    block('shade',center,25.5,1.9,3,1.45,2.7)
    wall(center-1.54,center+1.54,25.5,26.98,3.32,k<0?[33,177,62,195]:[155,177,184,195])
    beam('shade',[x+k*4.03,25.5,3.31],[x+k*4.03,py(137),3.31],.055)
   }
  }
 }
 wing('Sully · Pavillon de l’Horloge',0,110,Math.PI,43,[-72,0,72],true)
 wing('Richelieu',79,-16,Math.PI/2,63,[-108,-28,52])
 wing('Denon',-79,-16,-Math.PI/2,63,[-108,-28,52])
 name='Salon · proposed bay';local(0,0)
 // Wrap the returns as well as the front with limestone sampled beside
 // the central bay. Keep the existing depth of the moulded courses.
 function dressed(x,y,z,w,h,d){
  const X=x+w/2,L=x-w/2,F=z-d/2,B=z+d/2,Y=y+h
  const side=[15,219,24,248],course=[86,253,130,259]
  skin('jamb',[L,y,F],[X,y,F],[X,Y,F],[L,Y,F],w>h?course:side)
  for(const a of [L,X])skin('jamb',[a,y,F],[a,y,B],[a,Y,B],[a,Y,F],side)
  for(const b of [y,Y])skin('jamb',[L,b,F],[X,b,F],[X,b,B],[L,b,B],course)
  skin('jamb',[X,y,B],[L,y,B],[L,Y,B],[X,Y,B],w>h?course:side)
 }
 // Recessed timber casement, stepped limestone architrave and a 70 cm return from Z=107 to Z=107.7.
 for(let s of [-1,1]){
  block('room',s*1.63,19.5,107.35,.16,5,.7)
  skin('frame',[s*1.54,19.96,107],[s*1.54,19.96,107.7],[s*1.54,24,107.7],[s*1.54,24,107],[97,42,110,153],300,200)
  for(let [x,z,w,c] of [[1.82,106.81,.38,'shade'],[1.94,106.69,.09,'stone'],[1.67,106.67,.11,'light'],[1.55,106.87,.12,'brass']]){
   if(c==='brass')block(c,s*x,19.84,z,w,4.32,.22)
   else dressed(s*x,19.84,z,w,4.32,.22)
  }
  // Projecting imposts and rustication catch light outside the clear opening.
  for(let y of [20.12,20.76,21.4,22.04,22.68,23.32,23.96]){
   block('shade',s*1.81,y,106.588,.25,.018,.034)
   block('light',s*1.81,y+.018,106.583,.25,.012,.026)
  }
  for(let y of [19.99,23.85]){
   block('stone',s*1.82,y,106.64,.53,.13,.38)
   block('light',s*1.82,y+.13,106.62,.59,.045,.42)
   block('shade',s*1.82,y-.04,106.65,.50,.04,.34)
  }
  // Open leaves folded back into the recess, outside the flight envelope.
  for(let z of [107.08,107.62])block('brass',s*1.445,19.98,z,.065,4,.075)
  for(let y of [20.02,21.32,22.64,23.91])block('brass',s*1.445,y,107.35,.065,.065,.56)
  for(let z of [107.06,107.64])block('brass',s*1.52,19.94,z,.095,4.1,.105)
  for(let j=0;j<3;j++)block('iron',s*1.46,20.36+j*1.56,107.06,.045,.18,.065)
 }
 for(let y of [19.5,24])block('room',0,y,107.35,3.4,.48,.7)
 for(let y of [19.97,24])block('brass',0,y,106.88,3.18,.09,.22)
 for(let [y,w,h,z,c] of [[19.51,3.85,.21,106.87,'shade'],[19.72,4.26,.19,106.64,'stone'],[19.91,4.42,.07,106.58,'light'],[24.09,4,.18,106.79,'shade'],[24.27,4.25,.13,106.69,'stone'],[24.4,4.48,.08,106.58,'light']])dressed(0,y,z,w,h,.58)
 for(let y of [19.99,23.99])skin('frame',[-1.55,y,107.7],[1.55,y,107.7],[1.55,y,107],[-1.55,y,107],[97,42,110,153],300,200)
 // Salon shell. The same wall plates as the Rococo room, split at the opening.
 wall(-6.2,-1.56,19,25.5,107.735,[0,0,110,175],'frame',300,200)
 wall(1.56,6.2,19,25.5,107.735,[186,0,300,175],'frame',300,200)
 wall(-1.56,1.56,19,19.96,107.735,[110,155,186,175],'frame',300,200)
 wall(-1.56,1.56,24,25.5,107.735,[110,0,186,39],'frame',300,200)
 wall(-6.2,6.2,19,25.5,119.65,[300,0,0,175],'door',300,200)
 for(let s of [-1,1]){
  local(s*6.17,113.7,Math.PI/2*s)
  wall(-6.04,6.04,19,25.5,0,[0,0,300,175],s===1?'consoleWall':'salon',300,200)
 }
 local(0,0)
 for(let y of [19.02,25.47])skin('floor',[-6.2,y,119.7],[6.2,y,119.7],[6.2,y,107.7],[-6.2,y,107.7],y<20?[0,176,300,200]:[0,0,300,20],300,200)
 name='Jardin';local(0,0)
 for(let s of [-1,1])for(let i=0;i<14;i++)for(let j=0;j<10;j++){
  let x=s*(23+i*8),z=-150-j*10
  let top=9+.7*Math.sin(i+j),u=360+(i%3)*43
  block('wood',x,0,z,1,4,1);block('leaf',x,3,z,7.95,top-3,9)
  for(let d of [-1,1])wall(x-4,x+4,3,top,z+d*4.55,[u,341,u+42,377],'foliage',1200,800)
  skin('foliage',[x-4,top+.05,z+4.5],[x+4,top+.05,z+4.5],[x+4,top+.05,z-4.5],[x-4,top+.05,z-4.5],[u,350,u+42,369],1200,800)
 }
 for(let i of [-9,-3,3,9])block('stone',i,0,-174,3,11,6)
 block('light',0,11,-174,22,3,7);block('lead',0,14,-174,14,1.5,5)
 name='Paris'
 for(let i=0;i<84;i++){
  const a=i*Math.PI/42
  local(Math.sin(a)*322,-Math.cos(a)*322,a)
  let h=7+8*Math.sin(i*37)**2
  block('stone',0,0,-8,24,h,16)
  wall(-12,12,0,h,.08,[221,214,508,419])
  block('slate',0,h,-8,24,5,16,22,10)
 }
 local(0,0)
 return {groups,palette,uv,textures}
}

function path(f){
 // seconds, x y z, bearing from +Z, pitch, roll, lens. Continuous Hermite tangents.
 const keys=[
 [0,53,55,-207,-13,-10,0,44],
 [1.4,38,35,-137,-15,-10,-3,47],
 [2.65,26,18,-78,-23,-7,-9,54],
 [3.45,3,8.4,-40,-36,-1,-6,68],
 [3.95,-18,6,-23,-16,5,11,70],
 [4.42,-27,6.6,-4,9,10,22,67],
 [4.96,-23,10,20,20,8,7,60],
 [5.9,-8,17,63,12,6,-3,54],
 [6.8,-1.4,21.1,91,5,3,-1,50],
 [7.48,0,22,104,0,0,0,56],
 [7.76,0,22,108,2,0,.4,63],
 [8.22,-.38,22.12,111.26,33,1,2.4,64],
 [8.82,-.22,22.37,112.66,79,0,.6,59],
 [9.2,0,22.42,112.7,90,0,0,54]
 ]
 let s=Math.max(-.4,Math.min(9.2,f*9.2)),i=0
 while(i<keys.length-2&&s>keys[i+1][0])i++
 let a=keys[i],b=keys[i+1],h=b[0]-a[0],u=(s-a[0])/h
 function slope(j,k){
  if(j===0){
   // Leave the photographed pane along its optical axis, already in flight.
   const yaw=keys[0][4]*Math.PI/180,pitch=keys[0][5]*Math.PI/180
   const speed=60,forward=speed*Math.cos(pitch)
   return [1,forward*Math.sin(yaw),speed*Math.sin(pitch),forward*Math.cos(yaw),-1,0,-2,0][k]
  }
  if(j===keys.length-1)return 0
  let l=keys[j-1],m=keys[j],r=keys[j+1],v=(m[k]-l[k])/(m[0]-l[0]),w=(r[k]-m[k])/(r[0]-m[0])
  return v*w<=0?0:2*v*w/(v+w)
 }
 let [,x,y,z,heading,tilt,roll,lens]=a.map((v,k)=>s<0?v+s*slope(0,k):v+(b[k]-v)*u*u*(3-2*u)+h*u*(1-u)*((1-u)*slope(i,k)-u*slope(i+1,k)))
 let rad=Math.PI/180
 return [[x,y,z],[x+Math.sin(heading*rad),y+Math.tan(tilt*rad),z+Math.cos(heading*rad)],roll*rad,lens]
}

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

// The real gallery is 12 × 10 m. Its open window at local +5 corresponds
// to courtyard Z=107.7. Both scenes use the same camera and depth buffer.
export async function prepareArrival(night){
 const world=palace()
 const photos={}
 await Promise.all(['palais','louvre','salon3','salon0'].map(async key=>{
  const im=new Image()
  im.fetchPriority='high'
  im.src=new URL('fly-'+key+'.webp',import.meta.url)
  await im.decode()
  photos[key]=im
 }))
 return async function visit(gallery,reveal,reduced,hangFrames){
  const {renderer,lock,Ai,Mn,Mt,_t,lt,nt,Qe,cs,Qn,Ze,rt}=gallery.arrival
  const scene=new Ai(),root=new rt(),camera=gallery.arrival.landing.clone(),maps={},materials={}
  const {palette,groups,uv,textures}=world
  let {room,landing,photo,bars,orb}=gallery.arrival
  let keep,preview,releaseRoom
  const clear=renderer.autoClear
  function mount(interior){
   ;({room,landing,photo,bars,orb}=interior)
   keep=orb.visible;photo.visible=false
  }
  // A continuous decorated back wall behind the real room also covers
  // the distant approach while the interactive gallery is decoding.
  world.groups.Backing={salon:[-6.2,19,119.3,6.2,19,119.3,6.2,25.5,119.3,-6.2,19,119.3,6.2,25.5,119.3,-6.2,25.5,119.3]}
  world.uv.Backing={salon:[0,.13,1,.13,1,1,0,.13,1,1,0,1]}
  const shutter=createShutter(renderer,gallery.arrival)
  let skipped=false,skipButton
  const abort=new AbortController()
  const skip=e=>{if(e.key==='Escape'){skipped=true;e.preventDefault()}}
  try{
   // Network and decoding continue in parallel. Keep room GPU work out
   // of the few frames where both worlds are on screen.
   if(gallery.arrival.fromOrb)gallery.arrival.crossed=new Promise(resolve=>{releaseRoom=resolve})
   scene.background=new Ze(night?0x101d38:0xbad8ed)
   const sun=new Qn(night?0xa9c6ff:0xfff0d7,night?.56:2.08)
   sun.position.set(80,110,55)
   scene.add(root,sun,new cs(night?0x8fa8f8:0xfffaff,0xb6a889,night?.64:1.65))
   root.rotation.y=Math.PI
   root.position.set(0,-19.5,112.7)
   for(const [key,image] of Object.entries(photos)){
    const map=maps[key]=new Mn(image)
    map.colorSpace='srgb';map.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy())
   }
   for(const [name,sets] of Object.entries(groups))for(const [key,points] of Object.entries(sets)){
    // Only the 70 cm window return remains from the study's provisional salon.
    if(name==='Jardin'||key==='mullion')continue
    let coords=uv[name]?.[key],vertices=points
    if(name.startsWith('Salon')){
     vertices=[]
     const keepUV=[]
     for(let i=0;i<points.length;i+=9){
      if(Math.max(points[i+2],points[i+5],points[i+8])>107.72)continue
      vertices.push(...points.slice(i,i+9))
      if(coords)keepUV.push(...coords.slice(i/3*2,i/3*2+6))
     }
     if(!vertices.length)continue
     if(coords)coords=keepUV
    }
    const geo=new lt()
    geo.setAttribute('position',new nt(new Float32Array(vertices),3))
    if(coords)geo.setAttribute('uv',new nt(new Float32Array(coords),2))
    geo.computeVertexNormals()
    if(!materials[key]){
     const map=maps[textures[key]]||null
     const glass=key==='glass'
     const emit={jamb:0x83512c,foyer:0xf9ad50,brace:0x996126,joint:0xffdb94,glass:0x9b6a36,room:0x533922,brass:0x251807,light:0x584022,pool:0x173451,stone:0x362319,facade:0x986633,frame:0x735844,floor:0xe5ae75}
     if(key==='facade'){
      const color=new Ze(palette[key])
      if(night)color.multiply(new Ze(key==='facade'?0xb38362:0x485674))
      else color.multiplyScalar(key==='facade'?.88:.88)
      materials[key]=new _t({side:2,map,color,transparent:glass,opacity:glass?.55:1})
     }else materials[key]=key==='pool'?reflectingPool(gallery.arrival.xn,maps.palais,maps.louvre,night):glass?pyramidGlass(gallery.arrival.xn,maps.palais,maps.louvre,night):key==='skyline'?new _t({side:2,map,color:night?0x152546:0xffffff}):
      new Mt({side:2,map,color:palette[key],roughness:.72,transparent:glass,opacity:glass?.47:1,depthWrite:!glass,
       emissive:night?(emit[key]||0):key==='facade'?0x56514a:key==='jamb'?0x49453f:0,emissiveMap:map})
    }
    if(key==='facade')Object.assign(materials[key],{polygonOffset:true,polygonOffsetFactor:-.45,polygonOffsetUnits:-2})
    if(key==='facade')materials[key].onBeforeCompile=shader=>{
     // Recover local edge contrast only within a few metres of the photographed wall.
     shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      float nearWall=1.-smoothstep(9.,36.,(1./gl_FragCoord.w));
      if(nearWall>0.){
       vec2 texel=1./vec2(textureSize(map,0));
       vec3 mean=.25*(texture2D(map,vMapUv+vec2(texel.x,0.)).rgb+texture2D(map,vMapUv-vec2(texel.x,0.)).rgb+
        texture2D(map,vMapUv+vec2(0.,texel.y)).rgb+texture2D(map,vMapUv-vec2(0.,texel.y)).rgb);
       diffuseColor.rgb+=clamp((diffuseColor.rgb-diffuse*mean)*.68,vec3(-.045),vec3(.045))*nearWall;
       diffuseColor.rgb=max(diffuseColor.rgb,vec3(0.));
      }`)
    }
    if(key==='paving')materials[key].onBeforeCompile=courtyardPaving
    if(key==='foyer')materials[key].onBeforeCompile=atriumLights
    const mesh=new Qe(geo,materials[key])
    // Once the camera has cleared the pools only the east wing and sky
    // are in the approach frustum. The large batched bounds span the court.
    mesh.userData.approach=/^(Sully ·|Salon|Horizon|Backing|Parvis)/.test(name)
    mesh.userData.close=/^(Sully ·|Salon|Backing)/.test(name)
    mesh.name=name
    root.add(mesh)
   }
   if(room)mount(gallery.arrival)
   // During the long approach draw the actual first frame on the backing
   // wall. Both instances use identical room coordinates and geometry.
   let hero
   function showHero(){
    if(!hero&&gallery.arrival.hero){
     const first=gallery.arrival.hero
     hero=first.group.clone()
     hero.position.set(-2.35,2.55,-4.76)
     hero.scale.setScalar(2.86/first.span)
     scene.add(hero)
    }
    if(!room&&!hero&&!preview&&gallery.arrival.poster){
     const map=new Mn(gallery.arrival.poster)
     map.colorSpace='srgb';map.needsUpdate=true
     preview=new Qe(new gallery.arrival.tn(2.86,2.86),new _t({map,transparent:true,depthWrite:false,color:night?0xafa7a1:0xffffff}))
     preview.position.set(-2.35,2.55,-4.76)
     scene.add(preview)
    }
    if(preview)preview.visible=!room&&!hero
    if(hero)hero.visible=!room&&time>4.5
   }
   const smooth=(x,a,b)=>{const u=Math.max(0,Math.min(1,(x-a)/(b-a)));return u*u*(3-2*u)}
   const end=9.2,clearWindow=7.9
   const pane=gallery.arrival.paneMs||0
   let time=-pane/1000,clock=0,level=0,waiting=0,paceFactor=1,ready=!!room,watching=false
   // If the room is late, bank around the courtyard before committing
   // to the window. Keep distance to the facade and keep the clock live.
   function paint(){
    gallery.arrival.lastDraw=performance.now()
    showHero()
    const [p,q,bank,lens]=path(time/end)
    const a=innerWidth/innerHeight
    const settle=smooth(time,8.55,end)
    camera.aspect=a
    camera.near=1.6-1.42*smooth(time,1.9,3.4)-.145*smooth(time,6.6,7.53)
    camera.far=850
    // Spread the portrait lens change across the descent so it never cancels forward motion.
    camera.fov=(lens+Math.max(0,1-a)*22*smooth(time,.8,3.55))*(1-settle)+landing.fov*settle
    camera.position.set(-p[0],p[1]-19.5,112.7-p[2])
    camera.position.lerp(landing.position,settle)
    const dir=camera.position.clone().set(p[0]-q[0],q[1]-p[1],p[2]-q[2])
    const target=dir.multiplyScalar(55).add(camera.position)
    if(waiting>.001){
     const weight=smooth(waiting,0,1.3)*(1-smooth(time,5.25,6.6))
     camera.position.x+=6.2*weight*Math.sin(waiting*.72)
     camera.position.y+=1.25*weight*(1-Math.cos(waiting*.92))
     camera.position.z+=3.8*weight*(1-Math.cos(waiting*.72))
    }
    camera.lookAt(target)
    camera.rotateZ(bank)
    camera.quaternion.slerp(landing.quaternion,smooth(time,8.98,end))
    camera.updateProjectionMatrix()
    if(settle){
     camera.projectionMatrix.elements[9]=landing.projectionMatrix.elements[9]*settle
     camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
    }
    if(time>=end)camera.copy(landing)
    if(room){
     // The courtyard switches to the photograph behind the camera.
     for(const bar of bars)bar.visible=time>=clearWindow
     photo.visible=time>=clearWindow
     orb.visible=false
    }
    if(time>=5.96&&time<clearWindow){
     for(const mesh of root.children)mesh.visible=time>7.12?mesh.userData.close:mesh.userData.approach
    }
    const draw=()=>{
     if(time<clearWindow)renderer.render(scene,camera)
     if(room&&time>=5.65){
      renderer.autoClear=time>=clearWindow
      try{renderer.render(room,camera)}finally{renderer.autoClear=clear}
     }
    }
    // Keep the bank streaked, then resolve the stonework before crossing the window.
    const amount=(.75+.25*smooth(time,0,.24))*(1-.84*smooth(time,4.65,5.85))*(1-smooth(time,8.3,8.82))
    if(shutter)shutter.render(camera,clock+Math.min(0,time),amount,draw,level)
    else draw()
   }
   // Gallery initialisation and texture decodes also request draws.
   // Only the flight clock should submit a frame during the approach.
   lock(()=>{})
   paint()
   // Cross the photographed pose at the first transparent pane sample.
   // Track the compositor through the dissolve, then resume bounded steps.
   let covered=!gallery.arrival.fromOrb
   let transport=covered?null:await reveal()
   if(typeof transport!=='function'){time=0;transport=null}
   window.addEventListener('keydown',skip,{capture:true,signal:abort.signal})
   // The button lives outside the inert gallery. Use the same exit path
   // as Escape, and let the host complete the opening before exposing it.
   if(window.document?.body){
    skipButton=document.createElement('button')
    skipButton.type='button';skipButton.textContent='Skip flight'
    skipButton.style.cssText='position:fixed;right:16px;bottom:max(16px,env(safe-area-inset-bottom));min-height:44px;padding:0 18px;border:1px solid #fff7;border-radius:24px;background:#21180fdb;color:#fff7e5;font:15px Georgia;z-index:50'
    skipButton.onclick=()=>{skipped=true;skipButton.remove()}
    document.body.append(skipButton)
   }
   let last=performance.now(),slow=0,pace=0,lastPaneMs=-1
   while(time<end&&!skipped&&!reduced.matches){
    const now=await new Promise(requestAnimationFrame)
    const delta=Math.max(0,now-last)
    if(!delta)continue
    if(transport){
     const ms=transport()
     if(ms!=null&&ms<900){
      // A stalled parent still owns this pose. Reuse its last draw.
      if(ms===lastPaneMs){last=now;continue}
      lastPaneMs=ms
      time=(ms-pane)/1000
      clock=Math.max(0,time)
      if(releaseRoom&&clock>=.33){releaseRoom();releaseRoom=null}
      last=now
      paint()
      continue
     }
     transport=null
     // If the compositor finished while the renderer was busy, enter
     // at the pane and advance by one bounded step, never rewind.
     time=clock
    }
    slow=delta>58?slow+1:Math.max(0,slow-1)
    if((slow>=3||delta>300&&slow>=2)&&level<2){
     level++;slow=0
     if(renderer.setPixelRatio)renderer.setPixelRatio(renderer.getPixelRatio()*(level===1?.8:.76))
     if(level===2)gallery.arrival.lowPower=true
    }
    // Slow devices keep every part of the path. Reduce fill and blur cost.
    // A shader compile is not camera travel. Smooth irregular intervals,
    // tapering the step bound as the window approaches.
    const turn=smooth(time,2.7,3.55)*(1-smooth(time,4.7,5.45))
    const limit=(level===2?.095:.064)*(1-.32*turn-.42*smooth(time,6.55,7.42))
    const sample=Math.min(limit,delta/1000)
    if(sample>0){
     pace=pace?pace+.32*(sample-pace):Math.min(sample,1/30)
     if(!watching&&gallery.arrival.ready){
      watching=true
      gallery.arrival.ready.then(()=>{ready=true},()=>{ready=true})
     }
     const step=Math.min(limit,pace)
     const cruising=ready?1:1-smooth(time,4.52,5.28)
     paceFactor+=(cruising-paceFactor)*(1-Math.exp(-step*6))
     // Keep the original camera spline. Spend time on the bank and
     // threshold, compress straight flight when the room is available.
     clock+=step
     const runway=smooth(time,.12,1.35)*(1-smooth(time,6.45,7.63))
     const speed=1+runway*(.24*smooth(1-camera.aspect,0,.4)+1.16*smooth(time,1.93,3.25)-.72*turn)
     const travel=Math.min(limit,step*speed*paceFactor)
     const advance=ready?travel:Math.min(travel,Math.max(0,5.38-time))
     if(!ready||waiting>0)waiting+=step*(1-paceFactor)
     time=Math.min(end,time+advance)
    }
    last=now
    if(releaseRoom&&clock>=.33){releaseRoom();releaseRoom=null}
    if(time>=5.65&&!room){
     const interior=await gallery.arrival.ready
     if(!interior)return true
     mount(interior)
     last=Math.max(last,performance.now())
    }
    if(time>=8.19&&hangFrames)hangFrames(time-8.19)
    paint()
    if(covered&&time>=.65){
     covered=false
     await reveal()
     last=Math.max(last,performance.now())
    }
   }
   return skipped||reduced.matches
  }finally{
   releaseRoom?.()
   skipButton?.remove()
   abort.abort()
   if(preview){preview.geometry.dispose();preview.material.map.dispose();preview.material.dispose()}
   shutter?.dispose()
   lock(null)
   renderer.autoClear=clear
   if(keep!==undefined){
   photo.visible=true
   for(const bar of bars)bar.visible=true
   orb.visible=keep
   }
   for(const mesh of root.children)mesh.geometry.dispose()
   for(const m of Object.values(materials))m.dispose()
   for(const tex of Object.values(maps))tex.dispose()
  }
 }
}
