// Each score runs from the build plate up, one letter per original color band.
// The order is specific to the silhouette, not a global hue substitution.
export const inks={
 '#072f34':['Fir','Abeto','Avet'],'#bf2839':['Berry','Cereza','Cirera'],
 '#ffeed1':['Vanilla','Vainilla','Vainilla'],'#c89943':['Champagne','Champán','Xampany'],
 '#13101c':['Ink','Tinta','Tinta'],'#bce744':['Acid lime','Lima ácida','Llima àcida'],
 '#8055ae':['Violet','Violeta','Violeta'],'#1f3269':['Midnight','Medianoche','Mitjanit']
}
function theme(labels,hex,pattern){
 const colors=hex.split(' ').map(h=>'#'+h)
 return {labels,colors,rows:pattern.split(' ').map(code=>[...code].map(c=>colors[c]))}
}
export const themes=[
 {labels:['Space Age','Era espacial','Era espacial'],colors:['#f0eadb','#ed701c','#41a7ab','#24468f','#e43c83']},
 theme(['Lunar Pool','Piscina lunar','Piscina lunar'],'41a7ab f0eadb ed701c','012 120 0102 212 01 102 21 10 201 01 1201 020 012 10 201'),
 theme(['Christmas ’64','Navidad del 64','Nadal del 64'],'072f34 ffeed1 bf2839 c89943','013 123 0103 212 01 130 21 12 301 01 1231 030 213 10 021'),
 theme(['Haunted TV','Televisión fantasma','Televisió fantasma'],'13101c f0eadb bce744 8055ae','012 103 0102 303 20 102 01 32 201 10 0101 131 302 02 310'),
 theme(['Blue Hour','Hora azul','Hora blava'],'1f3269 ffeed1','010 101 0101 101 01 101 10 01 010 10 1010 010 101 10 010')
]
export const score=(f,i,k)=>themes[k].rows?.[i]||f.palette
export function remember(prev,next){
 return [...new Set([...next,...prev].map(x=>x.toLowerCase()))].slice(0,20)
}
export function ranked(frame,i,recent){
 const fit=k=>[...new Set(score(frame,i,k))].filter(c=>recent.includes(c)).length
 return themes.map((_,k)=>k).sort((a,b)=>fit(b)-fit(a)||a-b)
}
export function suggested(frame,i,recent,current,band){
 const anchors=new Set([...recent,...current.filter((_,n)=>n!==band)])
 const options=new Map()
 for(const k of ranked(frame,i,[...anchors])){
  const row=score(frame,i,k)
  const weight=row.reduce((s,v,j)=>s+(j!==band&&anchors.has(v)?1:0),0)
  for(const color of row){
   if(color===current[band])continue
   const priority=(color===row[band]?3:0)+weight*2+(recent.includes(color)?1:0)
   options.set(color,Math.max(priority,options.get(color)||0))
  }
 }
 return [...options.keys()].sort((a,b)=>options.get(b)-options.get(a))
}

// Some native pickers send a change event for every step along a drag.
// Always rebuild that one choice from the history at picker opening.
export function pickerHistory(history,original){
 const start=original.toLowerCase()
 return color=>color.toLowerCase()===start?history:remember(history,[color,start])
}

// Collapse only long runs of tiny consecutive steps in pre-session history.
export function compactLegacy(list){
 const adjacent=(a,b)=>[1,3,5].every(k=>Math.abs(parseInt(a.slice(k,k+2),16)-parseInt(b.slice(k,k+2),16))<=14)
 const result=[]
 for(let i=0;i<list.length;){
  let j=i+1
  while(j<list.length&&adjacent(list[j-1],list[j]))j++
  result.push(...list.slice(i,j-i>=5?i+1:j))
  i=j
 }
 return result
}
