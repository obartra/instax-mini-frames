"""Review every compositor capture. Reconstruct playback on the source clock, never by frame number."""
import csv,sys,json,subprocess,math
from pathlib import Path
import numpy as np
from PIL import Image
for path in map(Path,sys.argv[1:]):
 data=json.loads((path/'trace.json').read_text())
 trace=data['events']
 start=next(e[0] for e in trace if e[1]=='tap')
 def when(event):
  return next((e[0]-start for e in trace if e[1]==event),None)
 end=when('gallery')
 assert end and not data['errors'],data['errors']
 stats=data.get('stats') or {}
 marks=stats.get('events',[])
 source=sorted((v-start,i) for i,v in enumerate(data['frames']))
 intervals=[];previous=None;changed=0;holds=[];imgs=[];keys=[]
 summary={'viewport':'402x671','DPR':2,'CPU':data['rate'],'Mbps':data['speed'],'latency_ms':80,'captureCount':len(source),'milestones_ms':{e[1]:round(e[0]-start) for e in trace if e[1] not in ('movie','render')},'player':stats}
 with (path/'frames.csv').open('w') as file:
  w=csv.writer(file);w.writerow(['source index','ms relative to tap','ms to next capture','mean absolute pixel change (0-255)','% pixels changing by >12','last event','flag'])
  phases=sorted([(e[0]-start,e[1]) for e in trace if e[1] not in ('movie','render')]+[(t,k) for k,t in marks])
  for j,(t,i) in enumerate(source):
   raw=Image.open(path/('%05d.jpg'%i)).convert('RGB')
   arr=np.array(raw.resize((160,267)),dtype='i2')
   d=np.abs(arr-previous) if previous is not None else np.zeros_like(arr)
   diff=d.mean();area=np.mean(d.max(axis=2)>12)*100
   previous=arr
   phase=next((k for at,k in phases[::-1] if at<=t),'pre-tap')
   ms=(source[j+1][0] if j+1<len(source) else t)-t
   flags=[]
   if ms>150:flags.append('gap')
   if diff<.6 and area<1:flags.append('little change')
   if diff>36:flags.append('large change')
   if t<=end and t+ms>0:
    intervals.append(min(end,t+ms)-max(0,t))
    if 'little change' not in flags:
     holds.append(max(0,t-changed));changed=max(0,t)
   w.writerow([i,round(t,2),round(ms,2),round(diff,3),round(area,3),phase,', '.join(flags)])
   if t<=end+2100:
    raw.thumbnail((85,142));imgs.append(raw);keys.append(i)
 holds.append(end-changed)
 sheet=Image.new('RGB',(85*12,142*math.ceil(len(imgs)/12)))
 for m,im in enumerate(imgs):sheet.paste(im,(85*(m%12),142*(m//12)))
 sheet.save(path/'sheet.jpg',quality=82)
 summary.update(tapToGallery=round(end),longestCaptureGap=round(max(intervals)),gapsOver150ms=sum(v>150 for v in intervals),medianCaptureGap=round(float(np.median(intervals))),p95CaptureGap=round(float(np.percentile(intervals,95))),longestLowChangeEstimate=round(max(holds)),movieCallbacks=sum(e[1]=='movie' for e in trace))
 print(path,summary,flush=True)
 (path/'review.json').write_text(json.dumps(summary,indent=2))
 # Reproduce each frame until its successor, including visible stalls.
 args=['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','pipe:0','-an','-vf','pad=ceil(iw/2)*2:ceil(ih/2)*2','-c:v','libx264','-threads','2','-crf','18','-preset','veryfast','-pix_fmt','yuv420p','-movflags','+faststart',str(path/'flight.mp4')]
 with subprocess.Popen(args,stdin=subprocess.PIPE) as movie:
  j=0;cache={}
  for n in range(math.ceil((end+2700)*.03)):
   while j+1<len(source) and source[j+1][0]<=n*1000/30-600:j+=1
   i=source[j][1]
   if i not in cache:cache[i]=(path/('%05d.jpg'%i)).read_bytes()
   movie.stdin.write(cache[i])
  movie.stdin.close()
  assert movie.wait()==0
 # Optional regression gate for repeated measurements on the same renderer.
 if __import__('os').environ.get('CHECK_FLIGHT'):
  markers=dict(marks)
  assert 'plate-removed' not in [e[1] for e in trace]
  if 'clip-playing' in markers:
   assert markers['renderer-ready']<=markers['clip-end']+100,'Waiting on final frame'
   assert summary['movieCallbacks']>0
  assert summary['longestCaptureGap']<500 and summary['p95CaptureGap']<150,summary
