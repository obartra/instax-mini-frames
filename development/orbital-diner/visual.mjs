// Exercise the real room with fixed meter readings in a test-only bundle.
import {chromium} from 'playwright-core'
import {build} from 'esbuild'
import {execFileSync} from 'node:child_process'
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
    let value=0
    screen.setProgress=()=>draw(value)
    screen.setProgress()
    screen.onAfterRender=(renderer,scene,camera)=>{
     window.testReading=n=>{
      value=n
      draw(n)
      renderer.render(scene,camera)
     }
    }
    window.testScreen=screen
   `)
  }))
 }}]
})
// Playwright stringifies non-string bodies using Buffer.toString('base64').
// A Uint8Array would silently become a list of comma-separated integers.
const script={body:outputFiles[0].text,contentType:'text/javascript'}
assert.equal(typeof script.body,'string')
assert(script.body.includes('window.testScreen'), 'Meter test hook missing')
execFileSync(process.execPath,['--input-type=module','--check'],{input:script.body})
if(process.argv.includes('--preflight'))process.exit(0)
const root=path.resolve('dist')
fs.mkdirSync('.diner/screens',{recursive:true})
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
try{
 for(const [width,height] of [[402,671],[1440,900]]){
  for(const sky of ['day','night']){
    let label=width+'-'+sky+'-startup'
    const page=await browser.newPage({viewport:{width,height},hasTouch:width<700,reducedMotion:'reduce'})
    const errors=[]
    let capture='.diner/screens/'+label
    const messages=[]
    page.on('pageerror',e=>errors.push(e.message))
    page.on('console',msg=>{if(msg.type()==='error')messages.push(msg.text().slice(0,500))})
    page.on('response',r=>{if(r.status()>=400)messages.push(r.status()+' '+new URL(r.url()).pathname)})
    page.on('requestfailed',r=>messages.push(new URL(r.url()).pathname+' '+r.failure()?.errorText))
    let gallery=false
    try{
     await page.route('**/*',route=>{
      const url=new URL(route.request().url())
      if(url.origin!=='http://localhost')return route.abort()
      const file=path.resolve(root,'.'+url.pathname)
      if(!file.startsWith(root+path.sep)||!fs.existsSync(file))return route.fulfill({status:404})
      if(!gallery&&url.pathname==='/study/counter.js')return route.fulfill(script)
      return route.fulfill({path:file})
     })
     const start=Date.now()
     await page.goto('http://localhost/study.html?view=printer&sky='+sky +'#stations',{waitUntil:'domcontentloaded'})
     await page.waitForFunction(()=>document.querySelector('#report')?.open ||
       (window.testReading && window.dinerState?.().ready && !document.querySelector('#guide').hidden),
       null,{polling:100,timeout:60000})
     if(await page.locator('#report[open]').count())throw Error('Diner reported a startup failure')
     const startup=Date.now()-start
     console.log(width+'-'+sky,startup+'ms to guide')
     for(const reading of [0,50,100]){
      label=width+'-'+sky+'-'+reading
      capture='.diner/screens/'+label
      const info=await page.evaluate(async reading=>{
       window.testReading(reading)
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
       const exportsTop=document.querySelector('#exports').getBoundingClientRect().top
       if(innerHeight>innerWidth&&(rect.top<innerHeight*.47||rect.bottom>exportsTop-32))throw Error('Guide overlaps mobile stage')
       return {inView:rect.left>=-1&&rect.top>=-1&&rect.right<=innerWidth+1&&rect.bottom<=innerHeight+1,
        coverage:100*count/(w-80),center:(left+right)/2/w,ink:right-left,
        light:screen.material.color.r,state:window.dinerState(),dialog:document.querySelector('#report').open,
        frameMs:(frames.at(-1)-frames[0])/(frames.length-1)}
      },reading)
      await page.screenshot({path:'.diner/screens/'+label+'.png'})
      assert.deepEqual(errors,[])
      assert(info.inView&&!info.dialog&&info.state.sky===sky&&info.state.renderer==='WebGL',JSON.stringify(info))
      assert(Math.abs(info.coverage-reading)<1&&info.ink>70&&Math.abs(info.center-.5)<.04,JSON.stringify(info))
      assert(sky==='day'?info.light>.9:info.light<.6)
      if(process.env.V==='1')console.log(label,info.frameMs.toFixed(1)+'ms/frame')
     }
     console.log('  0%, 50%, 100% passed')
     if(sky==='night'){
      gallery=true
      label=width+'-night-gallery'
      capture='.diner/screens/'+label
      await page.goto('http://localhost/index.html?sky=night#room',{waitUntil:'domcontentloaded'})
      await page.waitForFunction(()=>document.querySelector('#report')?.open||
       (window.dinerState?.().ready&&!document.querySelector('#startup')),null,{timeout:60000})
      await page.screenshot({path:capture+'.png'})
      assert.deepEqual(errors,[])
      assert.equal(await page.locator('#report[open]').count(),0)
      assert.equal(await page.locator('#modes,#plan,#lights,header strong,header small').count(),0)
      assert.equal(await page.evaluate(()=>window.dinerState().mode),'stations')
      assert.equal(await page.locator('#sun button').count(),1)
      assert.equal(await page.locator('#sun button').getAttribute('aria-pressed'),'true')
      label=width+'-collection'
      capture='.diner/screens/'+label
      const mobile=width<700
      const tap=selector=>page.locator(selector).first()[mobile?'tap':'click']({timeout:18000})
      const ui=key=>'#collection [data-action="'+key+'"]'
      const snap=async name=>{
       await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))))
       await page.screenshot({path:capture+'-'+name+'.png'})
      }
      await page.emulateMedia({reducedMotion:'no-preference'})
      assert.equal(await page.locator('#worlds image').count(),1)
      if(mobile){
       // A first tap must change the rendered light, even when the host prevents URL edits.
       await page.evaluate(()=>{window.originalReplace=history.replaceState;history.replaceState=()=>{throw new DOMException('Denied','SecurityError')}})
       await tap('#sun button')
       await page.waitForFunction(()=>window.dinerState().blend<.95,null,{timeout:3500})
       await page.waitForFunction(()=>window.dinerState().blend===0)
       await snap('first-day')
       await page.evaluate(()=>history.replaceState=window.originalReplace)
       await tap('#sun button')
       await page.waitForFunction(()=>window.dinerState().blend===1)
      }
      await page.evaluate(()=>{
       window.flyby=[]
       requestAnimationFrame(function sample(){
        const panel=document.querySelector('#collection'),grid=document.querySelector('.collection-grid')
        if(panel)window.flyby.push([Number(panel.dataset.beam),Number(grid.style.opacity)])
        if(!window.endFlyby)requestAnimationFrame(sample)
       })
      })
      await tap('#worlds')
      await page.waitForFunction(()=>window.dinerState().camera[0]===180)
      await snap('worlds')
      await tap('#worlds')
      await page.waitForFunction(()=>window.dinerState().camera[0]>335&&window.dinerState().camera[0]<355)
      await page.waitForTimeout(300)
      const readings=await page.evaluate(()=>{window.endFlyby=true;return window.flyby})
      assert(readings.length>0&&readings.every(([beam,corners])=>!beam&&!corners),'Grid UI leaked into flyby')
      const point=(x,y)=>mobile?page.touchscreen.tap(x,y):page.mouse.click(x,y)
      await point(...(mobile?[269,390]:[850,640]))
      assert(!await page.locator('#instant').count())
      await point(...(mobile?[271,282]:[852,374]))
      await page.locator('#instant').waitFor({timeout:15000})
      await snap('empty-film')
      const [pick]=await Promise.all([
       page.waitForEvent('filechooser',{timeout:20000}),
       tap(mobile?'#instant .emulsion button:nth-of-type(2)':'#instant .emulsion button:first-of-type')
      ])
      if(mobile)assert.equal(await pick.element().getAttribute('capture'),'environment')
      await pick.setFiles(path.resolve(root,'riviera/03.webp'))
      await page.locator('#instant.exposed').waitFor({state:'attached',timeout:15000})
      await snap('developing')
      await page.locator('#instant').waitFor({state:'detached',timeout:5500})
      await snap('photo')
      await page.keyboard.press('ArrowLeft')
      await page.waitForFunction(()=>document.querySelector('#collection')?.style.getPropertyValue('--signal')==='1'&&
       Math.abs(window.dinerState().camera[0]-(innerWidth<700?305:324-Math.atan(.54*.52*innerWidth/innerHeight)*180/Math.PI))<.05)
      await page.emulateMedia({reducedMotion:'reduce'})
      assert.equal(await page.locator('#gallery,dialog[open]').count(),0)
      // Scroll through the editor, out into the aisle and back, without a reset.
      const yaw=()=>page.evaluate(()=>window.dinerState().camera[0])
      const center=await yaw(),degree=65/Math.min(width,height)
      let travel=0
      const sweep=async delta=>{
       const start=await yaw()
       travel+=delta
       await page.mouse.move(pane.x+pane.width*.5-travel/degree,pane.y+pane.height*.45)
       await page.waitForFunction(({start,delta})=>Math.abs(window.dinerState().camera[0]-start-delta)<.4,{start,delta},{timeout:7000})
      }
      const pane=await page.locator('#collection').boundingBox()
      await page.mouse.move(pane.x+pane.width*.5,pane.y+pane.height*.45)
      await page.mouse.down()
      for(const step of [-15,-40,-35,-31,72,49,18,4,3,-25]){
       await sweep(step)
       const offset=await yaw()-center
       if(Math.abs(offset-18)<1)await snap('arc')
       if(Math.abs(offset-22)<1)await snap('clearance')
       if(Math.abs(offset-25)<1)await snap('return')
       if(Math.abs(offset)>10)assert.equal(await page.locator('#collection').evaluateAll(es=>Number(es[0]?.style.opacity||es[0]?.style.getPropertyValue('--signal')||0)),0)
       if(Math.abs(offset+90)<1){
        const x=(await page.locator('.collection-grid').boundingBox()).x
        assert(x>=width,'Unexpected grid coverage at the booth '+x)
        await snap('aisle')
       }
      }
      await page.mouse.up()
      assert(Math.abs(await yaw()-center)<.4)
      await tap('[data-theme="Riviera"]')
      await snap('themes')
      if(mobile)assert(await page.locator('#collection .cc-scroll').evaluate(el=>el.clientHeight+1>=el.scrollHeight),'Mobile themes must fit')
      assert.equal(await page.locator('.collection-grid .affected').count(),15)
      await tap(ui('undo'))
      assert.equal(await page.locator('.collection-grid .affected').count(),0)
      await tap(ui('map'))
      await snap('map')
      await tap('[data-source="2"]')
      await tap('[data-stock="#ee7967"]')
      assert.equal(await page.locator('[data-action=keep]').count(),0)
      await snap('reels')
      assert.equal(await page.locator('.collection-grid .affected').count(),4)
      assert.equal(await page.locator(ui('apply')).innerText(),'Apply to 4')
      await tap(ui('back'))
      await tap(ui('back'))
      await tap(ui('apply'))
      assert.equal(await page.evaluate(()=>localStorage.getItem('diner.edits').split('.').filter(s=>s.includes('ee7967')).length),4)
      const grid=page.locator('.collection-grid')
      const bounds=await grid.boundingBox()
      const x=bounds.x+bounds.width*.5,y=bounds.y+bounds.height*.85
      const visible=await grid.evaluate(el=>{
       const r=el.getBoundingClientRect()
       return [...el.querySelectorAll('button')].filter(b=>{
        const a=b.getBoundingClientRect()
        return a.width>30&&a.left>=r.left&&a.right<=r.right&&a.top>=r.top&&a.bottom<=r.bottom
       }).length
      })
      assert.equal(visible,15)
      assert(await grid.evaluate(el=>el.scrollHeight<=el.clientHeight+1))
      if(!mobile)assert(bounds.x+bounds.width<(await page.locator('#collection').boundingBox()).x)
      await tap(ui('fold'))
      await tap('#sun button')
      await page.waitForFunction(()=>window.dinerState().sky==='day')
      await tap(ui('fold'))
      await snap('day')
      await tap('#exports [data-scope=collection]')
      await page.locator('#kits').waitFor({timeout:5000})
      await page.keyboard.press('Escape')
      await page.locator('#kits').waitFor({state:'hidden'})
      if(mobile){
       const session=await page.context().newCDPSession(page)
       const send=(type,px)=>session.send('Input.dispatchTouchEvent',{type,touchPoints:px?[{x:px,y}]:[]})
       await send('touchStart',x)
       for(let i=1;i<=7;i++)await send('touchMove',x-i*26)
       await send('touchEnd')
      }else{
       await page.mouse.move(x,y)
       await page.mouse.wheel(548,0)
      }
      await grid.waitFor({state:'detached',timeout:7000})
      await page.waitForFunction(()=>Math.abs(window.dinerState().camera[0]-(innerWidth<700?341:354-Math.min(12,Math.atan(.19*.59*innerWidth/innerHeight)*180/Math.PI)))<.1)
      await snap('orbit')
      if(mobile){
       const session=await page.context().newCDPSession(page)
       const send=(type,px)=>session.send('Input.dispatchTouchEvent',{type,touchPoints:px?[{x:px,y:552}]:[]})
       await send('touchStart',78)
       for(let i=1;i<=7;i++)await send('touchMove',78+i*26)
       await send('touchEnd')
      }else{
       await page.mouse.move(720,735)
       await page.mouse.wheel(-548,0)
      }
      await page.locator('#collection').waitFor({timeout:7000})
      await tap('[data-theme="After hours"]')
      const before=await page.evaluate(()=>localStorage.getItem('diner.edits'))
      await tap('.collection-grid button:nth-child(2)')
      await grid.waitFor({state:'detached',timeout:7000})
      assert.equal(await page.evaluate(()=>localStorage.getItem('diner.frame')),'2')
      assert.notEqual(await page.evaluate(()=>localStorage.getItem('diner.edits')),before)
      // Hold two points along the actual pan, including the last tilt above the bed.
      await page.mouse.move(width*.91,height*.74)
      await page.mouse.down()
      await page.mouse.move(width*.91-46/degree,height*.74)
      await snap('schematic')
      await page.mouse.move(width*.91-69/degree,height*.74)
      await snap('landing')
      await page.mouse.up()
      await page.waitForFunction(()=>window.dinerState().camera[0]>48&&window.dinerState().camera[0]<72)
      await page.waitForFunction(()=>getComputedStyle(document.querySelector('#guide')).opacity==='1')
      await snap('printer')
      const heading=page.locator('#guide h2')
      const initial=await heading.innerText()
      const printerAngle=await page.evaluate(()=>window.dinerState().camera[0])
      await page.keyboard.press('ArrowRight')
      await page.waitForFunction(()=>window.dinerState().camera[0]===180)
      await page.keyboard.press('ArrowLeft')
      await page.waitForFunction(()=>window.dinerState().camera[0]>48&&window.dinerState().camera[0]<72)
      assert.equal(await heading.innerText(),initial)
      await page.waitForFunction(()=>getComputedStyle(document.querySelector('#guide')).opacity==='1')
      await page.evaluate(()=>{
       window.guideGaps=0
       requestAnimationFrame(function check(){
        const guide=document.querySelector('#guide')
        if(guide.hidden||Number(getComputedStyle(guide).opacity)<.98)window.guideGaps++
        if(!window.endGuideCheck)requestAnimationFrame(check)
       })
      })
      for(let n=0;n<10&&await heading.innerText()!=='Fit the magnets';n++)await page.keyboard.press('ArrowDown')
      assert.equal(await heading.innerText(),'Fit the magnets')
      const atBench=()=>page.waitForFunction(angle=>Math.abs(window.dinerState().camera[0]-angle)<.002,mobile?132:132-Math.atan(.48*.69)*180/Math.PI)
      await atBench()
      await page.keyboard.press('ArrowUp')
      await page.waitForFunction(angle=>window.dinerState().camera[0]===angle,printerAngle)
      assert.equal(await heading.innerText(),'Print the back')
      await page.keyboard.press('ArrowDown')
      await atBench()
      assert.equal(await page.evaluate(()=>{window.endGuideCheck=true;return window.guideGaps}),0)
      await snap('magnets')
      await page.mouse.move(width*.93,height*.70)
      await page.mouse.down()
      await page.mouse.move(width*.93-14/degree,height*.70)
      await snap('loose-grid')
      await page.mouse.move(width*.93,height*.70)
      await page.mouse.up()
      await atBench()
      await page.keyboard.press('ArrowDown')
      await snap('assembly')
      await page.keyboard.press('ArrowDown')
      await snap('bond')
      await page.keyboard.press('ArrowDown')
      await snap('complete')
      await page.mouse.move(width*.93,height*.70)
      await page.mouse.down()
      for(const delta of [6,14]){
       await page.mouse.move(width*.93-delta/degree,height*.70)
       await snap('exit-'+delta)
      }
      await page.mouse.move(width*.93-(mobile?34:95)/degree,height*.70)
      await snap('home')
      await page.mouse.up()
      await page.waitForFunction(()=>window.dinerState().camera[0]===180)
      await snap('worlds-after-assembly')
      for(const size of (mobile?[[390,844],[768,1024]]:[[1920,1080],[844,390]])){
       await page.setViewportSize({width:size[0],height:size[1]})
       await snap('spheres-'+size[0])
      }
      await page.setViewportSize({width,height})
      await page.keyboard.press('ArrowRight')
      await page.waitForFunction(center=>Math.abs(window.dinerState().camera[0]-center)<.1,center,{timeout:7500})
      await page.locator('#collection').waitFor()
      await page.evaluate(()=>localStorage.removeItem("diner.edits"))
      await page.goto('http://localhost/index.html?frame=10&sky=day')
      await page.waitForFunction(()=>window.dinerState?.().ready&&!document.querySelector('#startup'))
      await snap('porthole')
      await page.goto('http://localhost/index.html?view=casting&phase=1&sky=day')
      await page.waitForFunction(()=>window.dinerState?.().ready&&!document.querySelector('#startup')&&document.querySelector('#guide h2')?.textContent.includes('Pour'),null,{timeout:20000})
      await snap('liquid')
      await tap('#sun button')
      await page.waitForFunction(()=>window.dinerState().blend===1)
      await snap('liquid-night')
      await page.goto('http://localhost/index.html?view=casting&phase=4&sky=night')
      await page.waitForFunction(()=>window.dinerState?.().ready&&!document.querySelector('#startup')&&document.querySelector('#guide h2')?.textContent.includes('Fill'),null,{timeout:20000})
      await snap('resin')
      await page.goto('http://localhost/index.html?view=casting&phase=3&sky=night')
      await page.waitForFunction(()=>window.dinerState?.().ready&&!document.querySelector('#startup')&&document.querySelector('#guide h2')?.textContent.includes('Release the silicone'),null,{timeout:20000})
      await snap('demold')
      for(const [phase,title,name] of [[6,'Clamp','plate'],[7,'Release and trim','cast']]){
       await page.goto('http://localhost/index.html?view=casting&phase='+phase+'&sky=day')
       await page.waitForFunction(title=>window.dinerState?.().ready&&!document.querySelector('#startup')&&document.querySelector('#guide h2')?.textContent.includes(title),title,{timeout:20000})
       await snap(name)
      }
      await page.goto('http://localhost/lab.html?sky=night#stations')
      await page.waitForFunction(()=>window.dinerState?.().ready&&!document.querySelector('#startup'))
      await tap('#modes button:nth-child(3)')
      await grid.waitFor({state:'detached'})
      await page.waitForFunction(()=>!document.querySelector('#plan').hidden)
      await tap('#modes button:first-child')
      assert.deepEqual(errors,[])
      assert.equal(await page.locator('#report[open]').count(),0)
      console.log('  Collection presets, swaps, scroll, downloads, navigation and return passed')
     }
    }catch(error){
     const diagnostics=await page.evaluate(()=>({
      meter:!!window.testScreen,ready:window.dinerState?.().ready??false,
      guideVisible:document.querySelector('#guide')?.hidden===false,
      state:window.dinerState?.(),report:document.querySelector('#report textarea')?.value
     })).catch(()=>null)
     const details={label,error:error.message,diagnostics,errors,messages}
     fs.writeFileSync(capture+'.json',JSON.stringify(details,null,2))
     await page.screenshot({path:capture+'-failed.png',timeout:5000}).catch(()=>{})
     console.error(JSON.stringify(details).slice(0,1200),'See '+capture+'.json')
     throw error
    }finally{await page.close()}
  }
 }
}finally{await browser.close()}
