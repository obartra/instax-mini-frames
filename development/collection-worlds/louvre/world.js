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
