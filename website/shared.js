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
  replay.innerHTML='<svg viewBox="-1 -1 26 26" width="20" height="20" aria-hidden="true" focusable="false"><path d="M23 4v6h-6M20.49 15a9 9 0 1 1-2.12-9.36L23 10" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  scene.append(replay);
  loadingVideo.addEventListener('ended',()=>{replay.hidden=false;});
  loadingVideo.addEventListener('play',()=>{replay.hidden=true;});
  replay.addEventListener('click',()=>{
   replay.hidden=true;loadingVideo.currentTime=0;
   loadingVideo.play().catch(()=>{replay.hidden=false;});
  });
 }
}
