"""Summarize paired renderer samples. Pass the directories in before / after pairs."""
from pathlib import Path
from statistics import median,mean
from math import ceil
import json,sys

def read(run,mode,light):
    count={'flight':12,'loop':16,'space':12,'rococo':12}[mode]
    frames=json.loads((Path(run)/f'{mode}-{light}.json').read_text())
    assert len(frames)>=count*2 and len(frames)%count==0
    step=30 if mode in ("rococo","space") else 1
    assert all(f[0]==step*(i%count) for i,f in enumerate(frames))
    return frames[count:] # omit the first pass, which compiles shaders

def summarize(rows):
    times=sorted(r[1] for r in rows)
    return (len(rows),median(times),times[ceil(.95*len(rows))-1],mean(r[2] for r in rows),
            mean(r[3] for r in rows),max(r[4] for r in rows))

runs=sys.argv[1:]
assert runs and len(runs)%2==0
print('mode theme version samples median_ms p95_ms calls triangles textures')
def available(run):
    return {(mode,light) for mode in ('rococo','space','flight','loop') for light in ('day','night')
            if (Path(run)/f'{mode}-{light}.json').exists()}
cases=available(runs[0])
assert cases and all(available(run)==cases for run in runs), 'Mismatched worlds or themes'
for mode in sorted({mode for mode,_ in cases}):
    for theme in ('day','night','both'):
        lights=('day','night') if theme=='both' else (theme,)
        if any((mode,light) not in cases for light in lights):continue
        for index,label in enumerate(('before','after')):
            rows=[f for run in runs[index::2] for light in lights for f in read(run,mode,light)]
            if not index:
                ref=[f[0] for f in rows]
            else:
                assert ref==[f[0] for f in rows]
            print(mode,theme,label,*(round(x,2) for x in summarize(rows)))
