import fs from 'node:fs'
import {spoolPlan} from './spools.mjs'
const frames=JSON.parse(fs.readFileSync('dist/frames.json'))
const cards=frames.map((f,i)=>{
 const {colors,steps}=spoolPlan(f.palette)
 const number=String(i+1).padStart(2,'0')
 return `<article id="frame-${i+1}"><img src="rack/${number}.webp" width="432" height="352" alt="${f.title}" loading="lazy"><div><small>${number} / 15 · ${colors.length} spools</small>
 <h2>${f.title}</h2>${f.mm.join(' × ')} mm · Load from the ${f.loading}
 <p>Print settings</p><p>PLA · 0.4 mm nozzle. First layer 0.18 mm, then 0.08 mm. Use the supplied orientation, three walls, 15% gyroid infill and automatic supports.${i===7?' Use 20 top shell layers.':''}</p>
 ${steps.map((n,j)=>`<p><i style="background:${colors[n-1]}"></i>${j?'After layer '+f.after[j-1]:'First layer'} · Spool ${n} · ${colors[n-1]}</p>`).join('')}
 <a href="https://obartra.github.io/instax-mini-frames/downloads/files/${f.key}-kit.zip">3MF kits ↗</a> · <a href="https://obartra.github.io/instax-mini-frames/guide/">Assembly ↗</a><a href="./?frame=${i+1}#bench">Workbench</a> · <a href="./?frame=${i+1}">Open in 3D →</a></div></article>`
}).join('')
fs.writeFileSync('dist/lite.html',`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Space Age · Still gallery</title>
<style>*{box-sizing:border-box}body{background:#180e0a;color:#ffe9c7;font:16px/1.45 system-ui;margin:auto;max-width:1070px;padding:24px}a,summary{display:inline-block;padding:11px 0;color:#ffb771;cursor:pointer}small{font:700 14px monospace;color:#f7b078}h1,h2{font:italic 900 30px/1 Arial;letter-spacing:-.05em;margin:8px 0}h1{font-size:44px}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,310px),1fr));gap:20px}img{width:100%;height:auto;background:radial-gradient(ellipse,#693b24,#2b140c 70%)}article{background:#2b140c;border-radius:18px;overflow:hidden;align-self:start}div{padding:0 18px 15px}i{display:inline-block;width:16px;height:16px;border:1px solid #efb894;border-radius:50%;margin-right:6px}p{font-size:15px}summary{display:list-item}</style>
<h1>Space Age</h1><small>15 designs · Instax Mini</small><br><a href="./#all">All 15</a> · <a href="./">3D gallery</a><main>${cards}</main></html>`)
