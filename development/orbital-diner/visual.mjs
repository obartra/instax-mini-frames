// Exercise the real room with fixed meter readings in a test-only bundle.
import {chromium} from 'playwright-core'
import {build} from 'esbuild'
import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
const {outputFiles}=await build({
 entryPoints:['study-counter.js'],bundle:true,format:'esm',write:false,
 define:{HALO:'true',ULTRA:'true'},
 plugins:[{name:'fixed-meter',setup(builder){
  builder.onLoad({filter:/[/]meter\.js$/},({path})=>({
   contents:fs.readFileSync(path,'utf8').replace('screen.setProgress(0)',`
    const draw=screen.setProgress
    screen.setProgress=()=>draw(Number(new URLSearchParams(location.search).get('reading')))
    screen.setProgress()
    window.testScreen=screen
   `)
  }))
 }}]
})
const root=path.resolve('dist')
fs.mkdirSync('.diner/screens',{recursive:true})
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
try{
 for(const [width,height] of [[402,671],[1440,900]]){
  for(const sky of ['day','night']){
   for(const reading of [0,50,100]){
    const label=width+'-'+sky+'-'+reading
    const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'})
    const errors=[]
    page.on('pageerror',e=>errors.push(e.message))
    await page.route('**/*',route=>{
     const url=new URL(route.request().url())
     if(url.origin!=='http://localhost')return route.abort()
     const file=path.resolve(root,'.'+url.pathname)
     if(!file.startsWith(root+path.sep)||!fs.existsSync(file))return route.fulfill({status:404})
     if(url.pathname==='/study/counter.js')return route.fulfill({body:outputFiles[0].contents,contentType:'text/javascript'})
     return route.fulfill({path:file})
    })
    const start=Date.now()
    await page.goto('http://localhost/study.html?view=printer&sky='+sky+'&reading='+reading+'#stations',{waitUntil:'domcontentloaded'})
    await page.waitForFunction(()=>window.testScreen&&window.dinerState?.().ready&&!document.querySelector('#guide').hidden,null,{timeout:60000})
    const startup=Date.now()-start
    const info=await page.evaluate(async()=>{
     const frames=[]
     for(let i=0;i<12;i++)frames.push(await new Promise(requestAnimationFrame))
     const rect=document.querySelector('#guide').getBoundingClientRect()
     const screen=window.testScreen,canvas=screen.material.map.image
     const g=canvas.getContext('2d'),w=canvas.width,h=canvas.height
     const bar=g.getImageData(40,h-37,w-80,1).data
     const ink=g.getImageData(0,0,w,h-50).data
     let count=0,left=w,right=0
     for(let i=0;i<bar.length;i+=4)if(bar[i+1]>170)count++
     for(let i=0;i<ink.length;i+=4)if(ink[i]>190){
      const x=i/4%w
      left=Math.min(left,x);right=Math.max(right,x)
     }
     return {inView:rect.left>=-1&&rect.top>=-1&&rect.right<=innerWidth+1&&rect.bottom<=innerHeight+1,
      coverage:100*count/(w-80),center:(left+right)/2/w,ink:right-left,
      light:screen.material.color.r,state:window.dinerState(),dialog:document.querySelector('#report').open,
      frameMs:(frames.at(-1)-frames[0])/(frames.length-1)}
    })
    await page.screenshot({path:'.diner/screens/'+label+'.png'})
    assert.deepEqual(errors,[])
    assert(info.inView&&!info.dialog&&info.state.sky===sky&&info.state.renderer==='WebGL',JSON.stringify(info))
    assert(Math.abs(info.coverage-reading)<1&&info.ink>70&&Math.abs(info.center-.5)<.04,JSON.stringify(info))
    assert(sky==='day'?info.light>.9:info.light<.6)
    console.log(label,startup+'ms to guide',info.frameMs.toFixed(1)+'ms/frame')
    await page.close()
   }
  }
 }
}finally{await browser.close()}
