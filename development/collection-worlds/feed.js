// One reading surface. Measure anchors in document coordinates so language,
// line wrapping and orientation changes preserve the same fabrication step.
export function feedControl(panel,api){
 let points=[],step=0,last=0,frame=0
 function map(value,axis){
  for(let n=1;n<points.length;n++){
   const a=points[n-1],b=points[n]
   if(value<=b[axis]){
    const f=Math.max(0,Math.min(1,(value-a[axis])/(b[axis]-a[axis]||1)))
    return a[1-axis]+f*(b[1-axis]-a[1-axis])
   }
  }
  return points.at(-1)?.[1-axis]||0
 }
 let title,original,active
 function syncHeading(){
  const current=points.findLast(([mark])=>mark<=step+.005)?.[2]
  if(current===active)return
  active?.removeAttribute('aria-current')
  active=current
  active?.setAttribute('aria-current','step')
  const heading=active?.closest('section')?.querySelector('h3')||active?.querySelector('h3')
  title.textContent=heading?heading.textContent.trim():original
 }
 let beats=[]
 function slide(){
  // Move adjacent paragraphs through the same short reading window.
  // Native scroll coordinates and tall paragraphs stay intact.
  for(const {el,top,height,space} of beats){
   const distance=top-last
   const gap=distance<0?Math.min(0,distance+height-panel.clientHeight):distance
   const t=Math.min(1,Math.abs(gap)/panel.clientHeight)
   const hold=Math.min(space,panel.clientHeight*.31)
   const offset=Math.min(Math.abs(gap),hold)*Math.min(1,(1-t)*2)
   el.style.transform='translateY('+(-Math.sign(gap)*offset)+'px)'
   el.style.opacity=String(Math.min(1,(1-t)*2.65))
  }
 }
 function measure(){
  const label=panel.querySelector('.rail span')
  if(label!==title){title=label;original=title.textContent;active=null}
  const files=api.page()==='files'
  const anchors=[...panel.querySelectorAll(files?'#front,#layers,#back,#assembly li,#care':'[data-stage]')]
  beats=[]
  if(files&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   for(const el of panel.querySelectorAll('.beat')){
    let top=0
    for(let n=el;n&&n!==panel;n=n.offsetParent)top+=n.offsetTop
    const height=el.offsetHeight
    const content=Array.from(el.children).reduce((sum,n)=>sum+n.offsetHeight,0)
    beats.push({el,top,height,space:Math.max(0,(height-content)/2-36)})
   }
  }
  const max=panel.scrollHeight-panel.clientHeight
  points=[[0,0]]
  if(files){const supplies=panel.querySelector('.supplies').parentElement;points.push([.5,supplies.offsetTop,supplies])}
  anchors.forEach((el,j)=>{
   // Layout coordinates stay stable as the text moves on its view timeline.
   let y=0
   for(let node=el;node&&node!==panel;node=node.offsetParent)y+=node.offsetTop
   if(!files)y-=panel.clientHeight*.4
   const target=files?[1,1.3,2.24,3.72,4.55,5.92,6.42][j]:j+1
   points.push([target,Math.max(points.at(-1)[1]+1,Math.min(max-anchors.length+j-1,y)),el])
  })
  points.push([files?7:anchors.length+1,Math.max(max,points.at(-1)[1]+1),anchors.at(-1)])
 }
 function seek(p){
  step=p;panel.scrollTop=map(p,0);last=panel.scrollTop
  slide();syncHeading();api.refresh()
 }
 function track(){
  if(Math.abs(last-panel.scrollTop)<.5)return
  last=panel.scrollTop;step=map(last,1);slide();syncHeading();api.refresh()
 }
 function layout(){
  if(panel.open){measure();seek(step)}
 }
 const observer=new ResizeObserver(()=>{
  cancelAnimationFrame(frame)
  if(panel.open)frame=requestAnimationFrame(()=>{if(panel.open)layout()})
 })
 observer.observe(panel)
 return {layout,track,seek,get step(){return step},get view(){return {amount:panel.open?.5:0}},
  start(p){step=p;layout();panel.onscroll=track},
  reset(){panel.inert=false;step=last=0;layout()}}
}
