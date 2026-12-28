const fs=require('fs'),F=JSON.parse(fs.readFileSync('dist/frames.json'))
function mask(n){
 let b=fs.readFileSync('dist/'+n+'.bin'),k=b.readUInt32LE(),v=Array.from(new Int16Array(b.buffer,b.byteOffset+4,3*k),x=>x/20+500),t=new Uint16Array(b.buffer,b.byteOffset+4+6*k),m=new Uint8Array(1e6)
 for(let i=0;i<t.length;i+=3){
 let a=t[i]*3,d=t[i+1]*3,e=t[i+2]*3,X=v[a],Y=v[a+1],A=v[d]-X,B=v[d+1]-Y,C=v[e]-X,D=v[e+1]-Y,r=A*D-B*C
 if(!r)continue
 for(let y=Math.ceil(Math.min(Y,v[d+1],v[e+1]));y<=Math.max(Y,v[d+1],v[e+1]);y++)
 for(let x=Math.ceil(Math.min(X,v[d],v[e]));x<=Math.max(X,v[d],v[e]);x++){
 let u=((x-X)*D-(y-Y)*C)/r,w=((y-Y)*A-(x-X)*B)/r
 if(u>=0&&w>=0&&u+w<=1)m[y*1000+x]=1
 }}
 return m
}
let B=mask('back')
// Project the triangles at 0.2 mm intervals. Only count the backing
// outside the emulsion, which sits between the window and the magnets.
const assert=require('node:assert/strict')
F.forEach((f,i)=>{
 const M=mask(('0'+(i+1)).slice(-2)),side=f.loading==='left'
 assert(side||!f.wideRight)
 const shift=(f.wideRight?8:-8)*5
 for(let y=-155;y<=155;y++)for(let x=-220;x<=220;x++){
  const a=x+shift
  if(Math.abs(a)<=155&&Math.abs(y)<=115)continue
  if(B[500500+x+1000*y]||Math.abs(x)<=215&&Math.abs(y)<=135){
   assert(M[500500+(side?a+1000*y:-y+1000*a)],f.title+' exposed at '+[a/5,y/5])
  }
 }
})
console.log('All 15 backs and borders concealed in frontal projection')
