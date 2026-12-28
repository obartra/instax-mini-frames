import {expose} from '../dist/study/film.mjs'
import assert from 'node:assert/strict'
import {readFileSync as file} from 'node:fs'
const raw=new Uint8ClampedArray([0,0,0,128,121,83,60,255,255,255,255,0])
const a=raw.slice(),b=raw.slice()
for(const x of [a,b])expose(x,3,1)
assert.deepEqual(a,b)
assert(a[2]>a[0]&&a[0]>0&&a[4]>a[5]&&a[5]>a[6]&&a[8]>a[10])
for(let i=3;i<12;i+=4)assert.equal(a[i],raw[i])
for(const f of ['study/counter.js','study/atelier.js','kumiko.js','cast/world.mjs','study/instant.mjs'])assert(file('dist/'+f,'utf8').includes('film.mjs'),f)
