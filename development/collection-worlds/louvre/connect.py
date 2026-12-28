from pathlib import Path
from workshop import link,feed
from geometry import pack,pack_station
import hashlib,re,json,base64
dist=Path('dist')
opening=Path('louvre/veil.js').read_text().replace('/*GILT*/','data:image/webp;base64,'+base64.b64encode(Path('louvre/entrance.webp').read_bytes()).decode())
def digest(p):return hashlib.sha256((dist/p).read_bytes()).hexdigest()
(dist/'study/station187.bin').write_bytes(pack_station((dist/'study/station.bin').read_bytes()))
models=json.loads((dist/'study/salon/7377ac0271db5f04.json').read_text())
hero='rococo-acanthus-gallery'
for key,parts in [('first177',{hero:models.pop(hero)}),('remaining177',models)]:
 (dist/('study/salon/'+key+'.json')).write_text(json.dumps(parts,separators=(',',':')))
 (dist/('study/salon/'+key[:-3]+'187.bin')).write_bytes(pack(parts))
gild=Path('louvre/gilding.js').read_text()
(dist/'study/frame-worker.js').write_text(gild[gild.index('function tapeBoundary'):gild.index('function matTape')]+Path('louvre/frame-worker.js').read_text())
# The house and diner use the same geometry, glass shader and poster fallback.
(dist/'study/miniature.mjs').write_text("""
import {Geometry as Tt,Attribute as It,Basic as Xt,Mesh as Ze,Texture} from '../island-engine.js?v=222'
const Pt='srgb',salonYards='./study/salon-glass.webp'
const qe={smoothstep(x,a,b){const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)}}
class Wn{
 load(src,done,fail){
  const image=new Image(),texture=new Texture(image)
  image.onload=()=>{texture.needsUpdate=true;done(texture)};image.onerror=fail;image.src=src
  return texture
 }
 loadAsync(src){return new Promise((ok,fail)=>this.load(src,ok,fail))}
}
export """+Path('louvre/salon-orb.js').read_text())
(dist/'study/salon-glass.webp').write_bytes(Path('louvre/glass.webp').read_bytes())
view=Path('louvre/view.html').read_text()
(dist/'study/louvre-arrival.js').write_text(Path('louvre/world.js').read_text()+'\n'+view[view.index('function path(f)'):view.index('function draw()')]+'\n'+Path('louvre/glass.js').read_text()+'\n'+Path('louvre/shutter.js').read_text()+'\n'+Path('louvre/arrival.js').read_text())
# Inline the same pre-paint preference and control in every entry.
for route in ('index','study','rococo','island','brutalist'):
 page=dist/(route+'.html')
 html=re.sub(r'<!-- Begin shared theme -->.*?<!-- End shared theme -->\n?', '', page.read_text(),flags=re.S)
 pos=html.index('<meta name="viewport"')
 pos=html.index('>',pos)+1
 page.write_text(html[:pos]+Path('island/theme.html').read_text()+html[pos:])
for f in ['study/atelier.js','rococo.html','study/counter.js','study/view.js','index.html','study.html']:
 p=dist/f;s=p.read_text()
 if f in ('study/atelier.js','study/counter.js'):s=feed(link(s,f=='study/atelier.js'),f=='study/atelier.js')
 if f=='study/atelier.js' and 'arrival:{renderer:o' not in s:
  s=s.replace('async function fA(s,e,t,n){','async function fA(s,e,t,n){let flyPaint=null;')
  s=s.replace('function Ee(ue){O=ue,','function Ee(ue){O=ue,').replace('o.setSize(_,U,!1));let $=(ue%360','o.setSize(_,U,!1));let $=(ue%360')
  s=s.replace('o.render(a,l),V===0&&Ke','if(flyPaint){flyPaint();return}o.render(a,l),V===0&&Ke')
  s=s.replace('let de=12+(Math.max(U,_/1.5)*11.6/ee-12)*ke','let de=12+(7.55-12)*ke')
  s=s.replace('{mountOpening,unmountOpening,onArtwork','{arrival:{renderer:o,room:a,landing:l,photo:d,bars:u,orb:L,lock:fn=>{flyPaint=fn},Ai,Mn,Mt,_t,lt,nt,Qe,cs,Qn,Ze,rt},mountOpening,unmountOpening,onArtwork')
  assert 'if(flyPaint)' in s
 if f=='study/atelier.js':
  start=s.index('async function bf(')
  s=s[:start]+Path('louvre/wall-texture.js').read_text()+s[s.index('function Pi(',start):]
  start=s.index('function wm(')
  s=s[:start]+Path('louvre/press.js').read_text()+s[s.index('var jM=',start):]
  start=s.index('// Both photographs share') if '// Both photographs share' in s else s.index('function me(ue){K.forEach')
  s=s[:start]+Path('louvre/twilight.js').read_text()+Path('louvre/bench.js').read_text()+Path('louvre/approach.js').read_text()+s[s.index('const panel=document.createElement',start):]
  start=s.index('// Coordinates in metres') if '// Coordinates in metres' in s else s.index('async function Zw(')
  s=s[:start]+Path('louvre/gilding.js').read_text()+s[s.index('async function Zw(',start):]
 if f=='rococo.html':
  s=re.sub(r'(<img id="court"[^>]*? )data-day="[^"]+" data-night="[^"]+"',r'\1data-day="./study/courtyard-day.webp" data-night="./study/courtyard-night.webp"',s)
  assert 'data-day="./study/courtyard-day.webp"' in s
  s=re.sub(r'/\* Begin veil \*/.*?/\* End veil \*/',lambda _: '/* Begin veil */\n'+opening+'/* End veil */',s,flags=re.S)
  # Only refresh asset URLs. The page owns its launch conditions.
  s=re.sub(r'louvre-arrival.js\?v=\w+','louvre-arrival.js?v='+digest('study/louvre-arrival.js'),s)
  s=re.sub(r'atelier.js\?v=\w+','atelier.js?v='+digest('study/atelier.js'),s)
  links='<link rel="modulepreload" href="./study/atelier.js?v='+digest('study/atelier.js')+'">'
  # Only an orb handoff needs the exterior. Keep direct visits on room assets.
  flight='./study/louvre-arrival.js?v='+digest('study/louvre-arrival.js')
  links+='<script>if(window.frameElement?.revealCourtyard&&!matchMedia("(prefers-reduced-motion: reduce)").matches){'
  links+='for(const href of '+json.dumps([flight]+['./study/fly-'+name+'.webp' for name in ['palais','louvre','salon0','salon3']])+'){'
  links+='const link=document.createElement("link");if(href.endsWith(".webp")){link.rel="preload";link.as="image"}else link.rel="modulepreload";link.href=href;link.fetchPriority="high";document.head.append(link)}}</script>'
  links+='<link rel="preload" as="fetch" crossorigin="anonymous" fetchpriority="high" href="./study/salon/first187.bin">'
  s=re.sub(r'<!-- Louvre warm -->.*?<!-- End warm -->','',s)
  s=s.replace('<title>Rococo','<!-- Louvre warm -->'+links+'<!-- End warm --><title>Rococo')
 if f=='study/counter.js':
  start=s.index('// A connected iframe')
  pair='const salonYards="data:image/webp;base64,'+base64.b64encode(Path('louvre/glass.webp').read_bytes()).decode()+'"\n'
  s=s[:start]+Path('louvre/orb.js').read_text()+'\n'+pair+Path('louvre/salon-orb.js').read_text()+'\n'+s[s.index('var us=new Map',start):]
 s=s.replace('v=205','v=207').replace('v=206','v=207').replace('build:206','build:207').replace('v=207','v=208').replace('build:207','build:208').replace('v=208','v=209').replace('build:208','build:209').replace('v=209','v=210').replace('build:209','build:210').replace('v=210','v=211').replace('build:210','build:211').replace('v=211','v=212').replace('build:211','build:212').replace('v=212','v=213').replace('build:212','build:213').replace('v=213','v=214').replace('build:213','build:214').replace('v=214','v=215').replace('build:214','build:215').replace('v=215','v=216').replace('build:215','build:216').replace('v=216','v=217').replace('build:216','build:217').replace('v=217','v=218').replace('build:217','build:218').replace('v=218','v=219').replace('build:218','build:219').replace('v=219','v=220').replace('build:219','build:220').replace('v=220','v=221').replace('build:220','build:221').replace('v=221','v=222').replace('build:221','build:222')
 if f=='study/counter.js':
  s=re.sub(r'rococo(?:\.html)?\?v=[0-9a-f]{64}','rococo.html?v='+digest('rococo.html'),s)
 p.write_text(s)

# Pin the page and its imports to the same module bytes even in webviews
# that retain older responses for a URL with a different query string.
# Retain the plain paths for existing tabs and older deep links.
def pin(module):
 src=dist/('study/'+module+'.js')
 name=module+'-'+digest('study/'+module+'.js')[:16]+'.js'
 (src.parent/name).write_bytes(src.read_bytes())
 return name
def use(s,module,name):
 return re.sub(r'(?<=/)'+module+r'(?:-[a-f0-9]+)?\.js(?:\?v=\w+)?',name,s)
counter=pin('counter')
entry=dist/'study/view.js'
entry.write_text(use(entry.read_text(),'counter',counter))
viewName=pin('view')
for f in ['index.html','study.html']:
 p=dist/f
 page=use(use(p.read_text(),'view',viewName),'counter',counter)
 rev=re.search(r'projection\.css\?v=(\d+)',page)[1]
 p.write_text(re.sub(r'build:\d+,initial','build:'+rev+',initial',page))
