import * as T from 'three'
export function jewelCase({solo,housing,base,body,well,box,circle,group,ring,glow,batch}){
 housing.clear();base.clear()
 const metal=(color,m,r)=>new T.MeshStandardMaterial({color,metalness:m,roughness:r})
 const nickel=metal(0xfff6ec,.98,.132),gold=metal(0xe59a47,.94,.18),copper=metal(0x863005,.82,.236)
 const black=metal(0x180702,.34,.25),ink=metal(0x100604,.35,.36)
 const lacquer=new T.MeshPhysicalMaterial({color:0xd02c06,metalness:.26,roughness:.21,clearcoat:1,clearcoatRoughness:.1})
 const tube=new T.MeshBasicMaterial({color:0xffeca7})
 // A deep fluted shell with a continuous curved neon channel.
 const sea=new T.MeshPhysicalMaterial({color:0x087d81,clearcoat:1,clearcoatRoughness:.12,metalness:.24,roughness:.22})
 const ivory=metal(0xffdfa2,.22,.25)
 function outline(w,h,r){
  const a=w/2,b=h/2,c=new T.Shape()
  c.moveTo(-a+r,-b);c.lineTo(a-r,-b)
  c.absarc(a-r,-b+r,r,-Math.PI/2,0)
  c.lineTo(a,b-r);c.absarc(a-r,b-r,r,0,Math.PI/2)
  c.lineTo(-a+r,b);c.absarc(-a+r,b-r,r,Math.PI/2,Math.PI)
  c.lineTo(-a,-b+r);c.absarc(-a+r,-b+r,r,Math.PI,Math.PI*1.5)
  return c
 }
 function shell(m,w,h,r,start,end,b){
  const g=new T.ExtrudeGeometry(outline(w-2*b,h-2*b,r-b),{depth:end-start-2*b,bevelSegments:5,bevelSize:b,bevelThickness:b,curveSegments:14})
  const o=new T.Mesh(g,m);o.position.set(0,.038,start+b);housing.add(o)
 }
 function trim(m,w,h,r,z,d){
  const pts=outline(w,h,r).getPoints(18).slice(0,-1).map(v=>new T.Vector3(v.x,v.y+.038,z))
  const o=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts,true),232,d,12,true),m)
  housing.add(o)
 }
 shell(black,2.71,3.18,.51,-1.045,-.43,.139)
 shell(sea,2.79,3.26,.52,-.94,.325,.154)
 for(const z of [-.83,-.77,-.705,-.638,-.573,-.508,-.443,-.378,-.313])trim(sea,2.78,3.24,.52,z,.025)
 trim(nickel,2.776,3.242,.51,-.176,.027)
 trim(ivory,2.78,3.244,.51,-.105,.044)
 trim(nickel,2.785,3.249,.51,-.038,.024)
 shell(nickel,2.803,3.282,.525,.043,.387,.145)
 shell(lacquer,2.67,3.19,.465,.184,.463,.116)
 trim(gold,2.595,3.11,.417,.417,.037)
 trim(tube,2.497,3.032,.376,.47,.031)
 shell(ink,2.372,2.941,.29,.33,.517,.069)
 trim(gold,2.327,2.865,.266,.497,.019)
 box(housing,black,2.18,2.062,.081,.037,0,.113,.483)
 for(const sign of [-1,1]){
  const gl=glow(housing,.356,3.64,sign*1.248,0,.535,'#ff5703')
  gl.material.blending=T.AdditiveBlending;gl.material.opacity=.83
  for(const y of [-.823,1.055]){
   circle(housing,gold,.042,.032,sign*1.014,y,.521)
   circle(housing,nickel,.029,.025,sign*1.014,y,.54)
   box(housing,ink,.042,.008,.006,.002,sign*1.014,y,.554).rotation.z=sign*.7
  }
  for(let j=0;j<3;j++)box(housing,gold,.16,.012,.013,.005,sign*.939,1.33+.036*(j-1),.52)
 }
 for(const [m,y,h,w,z] of [[black,-1.69,.093,2.66,1.16],[gold,-1.646,.067,2.75,1.19],[nickel,-1.59,.092,2.84,1.27],[copper,-1.535,.033,2.77,1.25]]){
  box(base,m,w,h,z,h*.47,0,y,0)
 }
 if(!solo){
  box(housing,gold,2.26,.53,.228,.093,0,-1.19,.422)
  box(housing,black,2.22,.485,.211,.088,0,-1.19,.442)
 }
 const inners=group(well,0,0,-.024)
 circle(inners,copper,.944,.015,0,0,0)
 circle(inners,ink,.919,.016,0,0,.01)
 for(let j=0;j<20;j++)ring(inners,j%5?black:copper,.165+j*.032,.006,0,0,.023)
 circle(inners,gold,.187,.023,0,0,.028)
 circle(inners,black,.164,.022,0,0,.044)
 circle(inners,nickel,.044,.073,0,0,.078)
 for(const [r,d,z,m] of [[.935,.031,.022,gold],[.92,.011,.05,nickel],[.90,.013,.036,copper],[.81,.02,.049,copper],[.79,.009,.066,gold]]){
  ring(inners,m,r,d,0,0,z)
 }
 const pin=new T.MeshBasicMaterial({color:0xffdd84})
 for(let j=0;j<15;j++){
  const a=j*Math.PI*2/15,x=.85*Math.sin(a),y=.85*Math.cos(a)
  circle(inners,pin,.017,.014,x,y,.07)
  const lit=glow(inners,.112,.112,x,y,.084,'#ff8015')
  lit.material.blending=T.AdditiveBlending
 }
 batch(base)
 return {tube,pin}
}
