// One-color cuts sized to the solid transport arrows, including on narrow keys.
export const cameraCut='M2 6H6L8 3H16L18 6H22V21H2ZM7 13a5 5 0 1 0 10 0a5 5 0 1 0-10 0M9 13a3 3 0 1 1 6 0a3 3 0 1 1-6 0'
const cuts={
 camera:cameraCut,
 left:'M4 12L19 3V21Z',
 right:'M20 12L5 3V21Z',
 color:'M12 2C10 5 5 10 5 14A7 7 0 0 0 19 14C19 10 14 5 12 2Z',
 printer:'M6 3H18V7H6ZM2 9H22V18H19V14H5V18H2ZM7 16H17V21H7Z',
 download:'M9 2H15V10H21L12 18L3 10H9ZM3 20H21V23H3Z',
 jukebox:'M1 10L11 1V7H14Q23 7 23 16V22H18V16Q18 12 14 12H11V19Z'
}
export function engrave(o,icon,ink='#180c07'){
 if(o.userData.value===icon+ink)return
 o.userData.value=icon+ink
 o.paint((c,w,h)=>{
  const k=Math.min(w,h)/24
  c.translate(w/2,h/2);c.scale(k,k);c.translate(-12,-12)
  c.fillStyle=ink
  c.fill(new Path2D(cuts[icon]),'evenodd')
 })
}
