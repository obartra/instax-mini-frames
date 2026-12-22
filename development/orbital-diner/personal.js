// Shared by collections on this origin. Never put photos or printer data in a route.
const key='workshop.v1'
export function preferences(){
 let saved={}
 try{saved=JSON.parse(localStorage.getItem(key))||{}}catch{}
 return {format:saved.format==='stl'?'stl':'3mf',mode:saved.mode,rolls:Array.isArray(saved.rolls)?saved.rolls:[]}
}
export function storePrefs(p){
 try{localStorage.setItem(key,JSON.stringify(p));return true}catch{return false}
}
export function album(op='getAll',value){
 return new Promise((resolve,reject)=>{
  const req=indexedDB.open('workshop.prints',1)
  req.onupgradeneeded=()=>req.result.createObjectStore('photos',{autoIncrement:true,keyPath:'id'})
  req.onerror=()=>reject(req.error)
  req.onsuccess=()=>{
   const db=req.result,tx=db.transaction('photos',op==='getAll'?'readonly':'readwrite')
   const store=tx.objectStore('photos'),task=op==='getAll'?store.getAll():store[op](value)
   tx.oncomplete=()=>{db.close();resolve(task.result)}
   tx.onabort=()=>{db.close();reject(tx.error)}
  }
 })
}
