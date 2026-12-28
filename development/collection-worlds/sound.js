// Short damped impacts and motor noise generated locally, on request.
export function mechanismSound(button){
 let audio,noise,on=false
 function tone(a,b,ms,level,delay=0,rough=false){
  if(!on)return
  const t=audio.currentTime+delay,end=t+ms/1000
  const gain=audio.createGain(),source=rough?audio.createBufferSource():audio.createOscillator()
  const part=rough?audio.createBiquadFilter():source
  if(rough){source.buffer=noise;part.type='bandpass';part.Q.value=3;source.connect(part)}
  else source.type='triangle'
  part.frequency.setValueAtTime(a,t);part.frequency.exponentialRampToValueAtTime(b,end)
  gain.gain.setValueAtTime(.00001,t);gain.gain.exponentialRampToValueAtTime(level,t+Math.min(.018,ms/9000))
  gain.gain.exponentialRampToValueAtTime(.00001,end);part.connect(gain);gain.connect(audio.destination)
  source.start(t);source.stop(end)
 }
 function click(delay=0){
  tone(290,96,105,.127,delay);tone(4300,1600,56,.22,delay,true)
  tone(1270,1100,75,.024,delay+.009)
 }
 button.onclick=()=>{
  if(!audio){
   audio=new AudioContext()
   noise=audio.createBuffer(1,audio.sampleRate,audio.sampleRate)
   const a=noise.getChannelData(0)
   for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1
  }
  on=!on;if(on)audio.resume()
  button.setAttribute('aria-pressed',on);click()
 }
 return {click,run(id,duration,mechanical=false,jump=false){
  if(!on)return
  const d=duration/1000
  if(jump){
   tone(540,1740,duration*.55,.037,.04)
   tone(900,5100,duration*.52,.085,.06,true)
   tone(1640,410,duration*.51,.044,d*.48)
   tone(4200,740,duration*.49,.073,d*.49,true)
   tone(820,821,350,.018,d*.72)
   click(.89*d);return
  }
  if(mechanical){
   const reel=id===2
   tone(290,97,90,.073,.035)
   tone(reel?420:210,reel?1150:565,duration*.81,.096,d*.09,true)
   tone(reel?198:132,reel?310:92,duration*.73,.022,d*.1)
   const teeth=reel?10:8
   for(let i=0;i<=teeth;i++){
    const at=d*(.13+.69*Math.acos(1-2*i/teeth)/Math.PI)
    tone(reel?3100:1640,760,51,reel?.042:.081,at,true)
    if(!reel)tone(376,193,68,.046,at)
   }
   click(.82*d);tone(620,540,142,.025,.89*d);return
  }
  tone(780,415,90,.054,.03)
  tone(id===2?640:220,id===2?2800:980,duration,.12,.045,true)
  if(id===2){tone(340,720,duration,.034,.07);tone(880,880,300,.017,.76*d)}
  else for(let j=0;j<6;j++)tone(1800,880,47,.07,.13*d+.55*d*(.5+Math.asin(j/3-1)/Math.PI),true)
  click(.82*d)
 }}
}
