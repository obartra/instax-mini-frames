if(new URLSearchParams(location.search).has('stats')){
 const bar=document.createElement('output')
 bar.style.cssText='position:fixed;z-index:99;pointer-events:none;top:max(8px,env(safe-area-inset-top));left:8px;background:#160e09da;color:#ffe0ac;padding:6px;font:11px monospace;white-space:pre;border-radius:5px'
 document.body.append(bar)
 let first,last,samples=[],lastUI=0
 const reveal=window.landCabinet
 window.landCabinet=()=>{
  reveal()
  const now=performance.now(),cv=document.querySelector('#scene')
  if(!first)first=now
  if(last&&(now-last<500||now-first<10000))samples.push(now-last)
  else samples=[]
  if(samples.length>90)samples.shift()
  last=now
  if(now-lastUI<230)return
  lastUI=now
  const sorted=[...samples].sort((a,b)=>a-b)
  bar.textContent=cv.width+' × '+cv.height+' · first draw '+Math.round(first)+' ms\n'+(samples.length>2?Math.round(1000*samples.length/samples.reduce((a,b)=>a+b))+' fps · p95 '+Math.round(sorted[Math.ceil(samples.length*.95)-1])+' ms · '+samples.length+' intervals':'Warming up')
 }
}
