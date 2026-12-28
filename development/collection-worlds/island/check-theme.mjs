import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
const theme=readFileSync('island/theme.html','utf8')
const storage=new Map()
function visit(name,search='',night=false,parent=null,blocked=false){
 const html=readFileSync('dist/'+name+'.html','utf8')
 assert.equal(html.split(theme).length,2,name)
 const listeners={},events=[]
 const os={matches:night,addEventListener:(k,fn)=>listeners.os=b=>{os.matches=b;fn()}}
 const w={document:{documentElement:{dataset:{}}},URLSearchParams,URL,location:new URL('https://fixture.test/'+name+'.html'+search+'#stations'),
 matchMedia:()=>os,history:{replaceState(a,b,url){w.location=url}},
 addEventListener:(k,f)=>listeners[k]=f,localStorage:{
 getItem:k=>{if(blocked)throw Error();return storage.get(k)},setItem:(k,v)=>{if(blocked)throw Error();storage.set(k,v)}}}
 w.window=w;w.parent=parent||w
 vm.runInNewContext(theme.split('<script>')[1].split('</script>')[0],w)
 const b={dataset:{},setAttribute(k,v){this[k]=v}}
 w.collectionTheme.bind(b,value=>events.push(value))
 return Object.assign(w,{b,events,listeners})
}
const space=visit('index','',true)
assert.equal(space.b['aria-label'],'Switch to light theme')
space.b.onclick()
assert.equal(storage.get('diner.sky'),'day')
const rococo=visit('rococo','',true,space)
assert(!rococo.collectionTheme.night)
const island=visit('island','?fly&day',false,rococo)
island.b.onclick()
for(const w of [island,rococo,space]){
 assert.equal(w.location.hash,'#stations')
 assert.equal(w.location.searchParams.get('sky'),'night')
 assert.equal(w.b['aria-pressed'],'true')
 assert.deepEqual(w.events,w===space?[false,true]:[true])
}
assert(visit('study').collectionTheme.night)
assert(!visit('rococo','?day').collectionTheme.night)
const locked=visit('island','',false,null,true)
locked.b.onclick();assert(locked.collectionTheme.night)
island.listeners.storage({key:'diner.sky',newValue:'day'})
assert(!island.collectionTheme.night)
console.log('Four shared pickers, system preference, parent chain, storage, blocked storage, links and reload passed')

storage.clear()
const automatic=visit('study')
automatic.listeners.os(true)
assert.equal(automatic.document.documentElement.dataset.appearance,'dark')
automatic.b.onclick()
assert.equal(automatic.b['aria-label'],'Switch to dark theme')
automatic.listeners.os(true)
assert.equal(automatic.document.documentElement.dataset.appearance,'light')
assert(visit('rococo','?theme=dark').collectionTheme.night)
assert(!visit('index','?theme=light',true).collectionTheme.night)
