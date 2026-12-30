// Inputs are shared. Each renderer owns its pose and repaint.
window.RoomControls=Object.freeze({
 inspect(event,rotate,front){
  const {key,target}=event
  if(event.defaultPrevented||event.metaKey||event.altKey||event.ctrlKey||
     target?.isContentEditable||target?.matches?.('input,textarea,select'))return false
  if(key==='Home')front()
  else if(event.shiftKey&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(key)){
   rotate(.23*((key==='ArrowRight')-(key==='ArrowLeft')),.23*((key==='ArrowDown')-(key==='ArrowUp')))
  }else return false
  event.preventDefault()
  return true
 }
})
