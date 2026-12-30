"""Link the existing bundled scenes to a single renderer-neutral workshop module."""
import re
def replace_span(s,start,end,value):
 i=s.index(start)
 return s[:i]+value+s[s.index(end,i):]

def link(s,rococo):
 if 'SharedBench.toolhead(' in s:return motion(s,rococo)
 module="import * as SharedBench from './workshop.mjs?v=259';"
 if rococo:
  s=module+s
  s=replace_span(s,'function Bh(','function PM(','''function Bh(root,rail=false){
 return SharedBench.applicator(root,{Group:rt,Mesh:Qe,Standard:Mt,Physical:Wt,Color:Ze,FloatAttribute:ut,Sphere:Si,Capsule:ko,Lathe:Fi,Vec2:ve},rail?{z:-2.34}:null)
}
''')
  s=replace_span(s,'for(let Q of[.102,.253])sn(M','let oe=Oh(y',"""const [P,O,q]=SharedBench.toolhead(
 {rail:M,head:T,rotor:w,compact:o,steel:f,accent:u,brass:h,dark:d},
 {box:Et,disk:sn,ring:Kr,mesh:Pn,group:Bt,Shape:Pr,Extrude:Ko,Cylinder:gn,metal:hi,light:Ic})
""")
  s=s.replace('k.position.y=le,T.position.x=P.position.x=J,O.position.z=-.145,O.scale.z=.326,w.rotation.z=De*182','T.position.x=J,SharedBench.drive(M,k,T,P,O,w,De*182)')
  s=replace_span(s,'k.position.y=M.position.y,P.position.x=T.position.x',',q.color.set(Z)','SharedBench.drive(M,k,T,P,O,w,kt?.printing?le*.009:dn*183+cn*74)')
 else:
  s+='\n'+module+'\n'
  s=replace_span(s,'function S1(','function _p(','''function S1(root){
 return SharedBench.applicator(root,{Group:bt,Mesh:Ze,Standard:yt,Physical:Hn,Color:et,FloatAttribute:dt,Sphere:ri,Capsule:Fa,Lathe:Un,Vec2:De})
}
''')
  s=replace_span(s,'for(let ee of[.102,.253])cn(x','let te=Uu(b',"""const [D,P,Y]=SharedBench.toolhead(
 {rail:x,head:M,rotor:S,compact:a,steel:f,accent:h,brass:u,dark:d},
 {box:Lt,disk:cn,ring:ta,mesh:Bn,group:Yt,Shape:Fi,Extrude:$i,Cylinder:Yn,metal:gi,light:Lc})
""")
  s=s.replace('L.position.y=oe,M.position.x=D.position.x=j,P.position.z=-.145,P.scale.z=.326,S.rotation.z=Se*182','M.position.x=j,SharedBench.drive(x,L,M,D,P,S,Se*182)')
  s=replace_span(s,'L.position.y=x.position.y,D.position.x=M.position.x',',Y.color.set(Q)','SharedBench.drive(x,L,M,D,P,S,xt?.printing?oe*.009:Qt*183+Wt*74)')
  s=replace_span(s,'a("Join the halves",',',n}function em(','''a(...SharedBench.standardSteps.join.slice(0,2),4.55,5,8),a(...SharedBench.standardSteps.insert.slice(0,2),5,7,10)''')
 s=re.sub(r'var (?:Ph|Nu)=\[4,5,5,5,[\d,]+\];','',s)
 assert s.count('SharedBench.drive(')==2
 return motion(s,rococo)

def motion(s,rococo):
 # Keep the bundled scenes on the same layer clock when rebuilding from legacy inputs.
 s=s.replace('workshop.mjs?v=225','workshop.mjs?v=259')
 if rococo:
  if 'SharedBench.contourDriver(' in s:return s
  s=replace_span(s,'me=new WeakMap;function Oe(I,Pe)','let xe,Ke,Ee,ue=1','follow=SharedBench.contourDriver(N);')
  s=s.replace('Xe=dt.lerp(Se.min.z,Se.max.z,Pe)','pass=We?follow(We.geometry,Se.min.z,Se.max.z,Pe):null,Xe=pass?.z??Se.max.z')
  s=replace_span(s,'We&&Pe<1&&Ae(We,Xe,Pe)',':H.move(-.88','pass?.tip?H.move((pass.tip.x-C.x)*S,H.bedY+.003+(Xe-ee.min.z)*S,H.bedCenter-(pass.tip.y-C.y)*S,Be)')
 else:
  if 'SharedBench.printSample(' in s:return s
  s=replace_span(s,'let b=Math.min(g,m*$p)','return{p:f+','let {layer:A,fraction:x,ratio:M}=SharedBench.printSample(m*$p/g,y.length,y);')
  s=s.replace('let R=!1,F,k=Yt(b);k.visible=!!t.housing,t.casework','let R=!1,F;t.casework').replace('if(k.visible=!1,ee){if(a){','if(ee){if(a){')
  s=replace_span(s,'else k.visible=!0;R=!0,s()}),Lt(k,p,2.81','Uc(b,new is(16766364',"else{console.warn('Space Age printer unavailable');return}R=!0,s()}),")
 return s

def feed(s,rococo):
 s=s.replace('workshop.mjs?v=259','workshop.mjs?v=263')
 if rococo:
  if 'y.userData.outlet' in s:return s
  return replace_span(s,'let ge=At(0,.595,-.17),mt=At(J,le+.45,Re)','};return Q(-.88',"""let ge=y.userData.outlet||At(0,.595,-.17),mt=At(J,le+.45,Re),Tt=At(J,Math.min(.57,le+.66),Re)
 oe.pipe.material=q
 pe.pipe.visible=false
 y.userData.tintFeed?.(q)
 oe(ge,At(.05,.47,ge.z-.04),Tt,mt)""")
 if 'SharedBench.feedAngle(' in s:return s
 s=replace_span(s,'let Cm=Zt.steps.reduce','pt.thread.color.set',"""let Cm=SharedBench.feedAngle([...Zt.steps,Zt.steps[0]],$t+1,Bt?Kt.length+Qt:Qt*Kt.length)
 a&&(nt.rotation.z=0),pt.rotation.y=Cm+$t*.71,""")
 s=s.replace('let oe=Yt(m);cn(oe,d,.086',"""for(const dir of [-1,1])cn(j,u,.04,.015,.378,.37*dir,0)
 let oe=Yt(m);cn(oe,d,.086""")
 s=s.replace('ei.visible=Fs&&Qt>0&&Qt<1&&!Me','ei.visible=Fs&&Qt>0&&Qt<1')
 s=s.replace('(Qt*19+Pe*1.5)%1','(Cm*1.2)%1')
 s=replace_span(s,'let bi=At(0,.595,-.17),xi=At(M.position.x',';let qn=de.geometry',"""let bi=At(0,.92,-.17),xi=At(M.position.x,x.position.y+.45,un),Et=At(.09,.51,-.17),rn=xi.clone().add(At(0,.18,0))
 a&&(rn.y=Math.min(.51,rn.y))
 te.pipe.material=Y
 he.pipe.visible=false
 te(bi,Et,rn,xi)""")
 return s
