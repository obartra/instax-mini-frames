// Offline light transport approximations for the fixed Brutalist room. Run from repo root.
import {readFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {Geometry,Attribute} from '../dist/island-engine.js?v=222'
import {impression} from '../dist/cast/foundry.mjs'
const dir='dist/cast/',bin=readFileSync(dir+'frames.bin')
let seed=33
const noise=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296-.5)
const gauss=x=>Math.exp(-x*x)
function bake(name,w,h,fn,channels='rgb'){
 const bytes=new Uint8ClampedArray(w*h*channels.length)
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)bytes.set(fn((x+.5)/w,(y+.5)/h,x,y),(y*w+x)*channels.length)
 execFileSync('convert',['-size',w+'x'+h,'-depth','8',channels+':-','-quality','86',dir+name+'.webp'],{input:bytes})
}
// Trace slopes above the actual front surface in eight directions. Stronger
// overhead occlusion in a deep recess, with slight lightening on exposed ridges.
const solo=process.argv.includes('--detail'),tile=solo?896:192,heights=[]
let off=0
for(const entry of JSON.parse(readFileSync(dir+'catalogue.json'))){
 for(const front of [true,false]){
  const n=bin.readUInt32LE(off),k=bin.readUInt32LE(off+4),start=bin.byteOffset+off+8
  off+=8+n*6+k*2
  if(!front)continue
  const g=new Geometry()
  g.setAttribute('position',new Attribute(Float32Array.from(new Int16Array(bin.buffer,start,n*3),x=>x/250000),3))
  g.setIndex(new Attribute(new Uint16Array(bin.buffer,start+n*6,k),1));g.computeBoundingBox()
  heights.push(impression(g,tile))
 }
}
if(off!==bin.length||heights.length!==10)throw Error('Recheck the relief atlas layout')
const dirs=[[0,1,2.5],[1,1,1.3],[-1,1,2],[1,0,.85],[-1,0,1],[1,-1,.43],[0,-1,.3],[-1,-1,.43]]
function shadeAt(_,__,x,y){
 const {depth,span}=heights[Math.floor(y/tile)*5+Math.floor(x/tile)]
 const i=x%tile,j=tile-1-y%tile,q=tile+1,z=depth[i+j*q]
 let shade=0,rim=0
 if(z>0)for(const [u,v,weight] of dirs){
  let high=0
  for(const d of solo?[1,3,6,11,20,34,56,94]:[1,2,4,7,12,20]){
   const a=i+d*u,b=j+d*v
   if(a<0||b<0||a>tile||b>tile)break
   const slope=(depth[a+b*q]-z)*tile/(span*d)
   high=Math.max(slope,high)
   if(d===1&&slope<-.45)rim+=weight
  }
  shade+=weight*high/(1+high)
 }
 const grain=noise()*25+(noise()>.487?-35:0)
 const l=z?234-19*shade+rim*7+grain:211
 return [l,l-1,l-3]
}
if(solo){
 for(let i=0;i<10;i++)bake('detail-'+i,tile,tile,(u,v,x,y)=>shadeAt(u,v,x+(i%5)*tile,y+Math.floor(i/5)*tile))
 process.exit(0)
}
bake('relief',5*tile,2*tile,shadeAt)
// One padded alpha footprint replaces the hard rectangle and radial halo.
bake('contact',128,128,(x,y)=>{
 const edge=(u,v)=>Math.max(Math.abs(u)-.36,Math.abs(v)-.36)
 const a=Math.max(0,edge(x-.5,y-.496)),b=Math.max(0,edge(x-.512,y-.54))
 return [24,13,6,147*gauss(a/.029)+113*gauss(b/.069)]
},'rgba')
// Each row is a different receiving surface. Keep reflections in local space.
// The horizontal breakup in the highlight is the aggregate in honed concrete.
for(const night of [false,true]){
 bake('finish-'+(night?'night':'day'),512,512,(u,v,i,j)=>{
  const row=j>>7,x=2*u-1,z=(j%128+.5)/128
  const grain=noise()*19+noise()*11+4*Math.sin(i*.077+Math.sin(j*.05))
  const streak=1+.17*Math.sin(3*j)+.40*noise()
  let base=0,glow=0
  if(row===0){
   // Floor strip under a bank of fixtures.
   base=(night?34:145)*(1-.54*gauss(z/.084))*(1-.35*x*x)
   for(const p of [-.53,0,.53]){
    const r=(x-p+.014*noise())/(.099+.052*z)
    glow+=(gauss(r)+.58*gauss(3*r))*gauss((z-.16)/.75)*streak
   }
   glow+=.82*gauss((z-.1)/.038)
  }else if(row===1){
   // Raised floor tile, one per plinth. Reflect the dark toe and its lit edge.
   const r=x+noise()*.087
   base=(night?41:149)*(1-.68*gauss((r/.61)**4)*gauss((z-.23)/.35))
   glow=(gauss(r/.17)+.37*gauss(r/.48))*streak*gauss((z-.42)/.59)
   glow+=gauss((z-.32)/.025)*gauss((x/.65)**4)
   base*=1-.64*gauss((z-.29)/.044)
  }else if(row===2){
   // Fixed printer feet and the workbench rear lip.
   const d=Math.max(Math.abs((x+.4)/.34)-1,Math.abs((z-.5)/.28)-1,0)
   base=(night?92:176)*(1-.3*gauss(d/.135)-.49*gauss(d/.04))*(1-.39*gauss(z/.09))
   glow=.29*gauss((x+.4)/.26)*gauss((z-.82)/.16)
  }else{
   base=(night?36:131)*(1-.42*gauss(z/.06)-.49*gauss((1-z)/.13))
   glow=1.52*gauss(x/.63)*gauss((z-.14)/.31)
  }
  const fade=row===0?Math.min(1,(1-Math.abs(x))*4,(1-z)*3):1
  glow*=fade
  const tone=base*fade+(night?18:83)*(1-fade)+grain*(night?.45:1)
  return (night?[.95,.88,.88]:[1,.91,.83]).map((c,k)=>tone*c+glow*(night?[137,62,18]:[82,68,47])[k])
 })
}
