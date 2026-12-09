'use strict';
// One replay affordance, shown only after the once-in-view animation ends.
const loadingVideo=document.querySelector('#insertion-demo');
if(loadingVideo){
 const scene=loadingVideo.closest('.insertion-scene');
 if(scene){
  scene.setAttribute('role','group');
  if(!scene.hasAttribute('aria-label'))scene.setAttribute('aria-label','Photo loading animation');
  const replay=document.createElement('button');
  replay.type='button';replay.className='animation-replay';replay.hidden=true;
  replay.setAttribute('aria-label','Replay photo loading animation');replay.title='Replay animation';
  replay.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M20 7v5h-5M20 12a8 8 0 1 0-2.34 5.66" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  scene.append(replay);
  loadingVideo.addEventListener('ended',()=>{replay.hidden=false;});
  loadingVideo.addEventListener('play',()=>{replay.hidden=true;});
  replay.addEventListener('click',()=>{
   replay.hidden=true;loadingVideo.currentTime=0;
   loadingVideo.play().catch(()=>{replay.hidden=false;});
  });
 }
}
