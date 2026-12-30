import {spoolPlan} from './spools.mjs'
export const root='https://obartra.github.io/instax-mini-frames/'
export const kit=f=>root+'downloads/files/'+f.key+'-kit.zip'
export const isColor=v=>typeof v==='string'&&/^#[a-f\d]{6}$/i.test(v)
export function recipe(bands){
 const plan=spoolPlan(bands)
 return {...plan,changes:plan.steps.flatMap((slot,i)=>slot===plan.steps[i-1]?[]:[{slot,i,reused:plan.steps.indexOf(slot)<i}])}
}
export const pack=edits=>edits.map(p=>p?.join('').replaceAll('#','')||'').join('.').replace(/\.+$/,'')
export const unpack=(s,frames)=>frames.map((f,i)=>{
 const r=s.split('.')[i]
 return r?.length===f.palette.length*6&&/^[0-9a-f]+$/i.test(r)?r.match(/.{6}/g).map(v=>'#'+v.toLowerCase()):null
})
// Use the same OKLab transform as tools/filaments.html.
const rgb=v=>v.slice(1).match(/../g).map(x=>parseInt(x,16))
function lab(h){
 const [r,g,b]=rgb(h).map(v=>v<=10?v/3294.6:((v/255+.055)/1.055)**2.4);
 const l=Math.cbrt(.41222*r+.53633*g+.05145*b),m=Math.cbrt(.21190*r+.68070*g+.10740*b),s=Math.cbrt(.08830*r+.28172*g+.62998*b);
 return [.21045*l+.79362*m-.00407*s,1.97799*l-2.42859*m+.45059*s,.02590*l+.78277*m-.80868*s];
}
export function closest(hex,shelf){
 const target=lab(hex)
 const distance=v=>lab(v).reduce((n,x,k)=>n+(x-target[k])**2,0)
 return shelf.reduce((a,b)=>distance(a)<=distance(b)?a:b)
}
