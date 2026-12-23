import {panel} from './machine.js'

// Housing-local units, before machine.scale.z. The bezel is centred left
// of the print bed. Seat the glass just above the recessed back wall.
export function mountMeter(machine){
 const screen=panel(machine,.643,.262,-.087,-.984,.921,()=>{},512)
 screen.name='printer-meter'
 screen.material.transparent=false
 screen.material.depthWrite=true
 screen.material.toneMapped=false
 let last=-1
 screen.setProgress=percent=>{
  const value=Math.max(0,Math.min(100,Math.floor(percent)))
  if(value===last)return
  last=value
  screen.paint((c,w,h)=>{
   const glass=c.createLinearGradient(0,0,0,h)
   glass.addColorStop(0,'#070f10')
   glass.addColorStop(.18,'#142827')
   glass.addColorStop(1,'#091917')
   c.fillStyle=glass;c.fillRect(0,0,w,h)
   const font=size=>'bold '+size+'px monospace'
   c.font=font(132)
   const digits=String(value),width=c.measureText(digits).width
   c.font=font(82)
   const x=(w-width-10-c.measureText('%').width)/2
   c.fillStyle='#ffda8e'
   c.shadowColor='#f6b75466';c.shadowBlur=7
   c.fillText('%',x+width+10,123)
   c.font=font(132);c.fillText(digits,x,140)
   c.shadowBlur=0
   c.fillStyle='#25413c';c.fillRect(40,h-41,w-80,9)
   c.fillStyle='#83ead3';c.fillRect(40,h-41,(w-80)*value/100,9)
   const sheen=c.createLinearGradient(0,0,w,h)
   sheen.addColorStop(0,'#ffffff16');sheen.addColorStop(.46,'#ffffff00')
   c.fillStyle=sheen;c.fillRect(0,0,w,h)
  })
 }
 screen.setProgress(0)
 return screen
}
