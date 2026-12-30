#!/usr/bin/env python3
"""Validate and copy the frozen multi-collection static site. No CAD or image generation."""
from pathlib import Path
import unicodedata
from html.parser import HTMLParser
from urllib.parse import urlsplit,unquote
import json,os,re,shutil,zipfile
ROOT=Path(__file__).resolve().parents[1]; WEB=ROOT/'website'; OUT=ROOT/'dist'
BASE='https://obartra.github.io/instax-mini-frames/'
class Page(HTMLParser):
 def __init__(self):super().__init__();self.refs=[];self.ids=set();self.canonical=[];self.meta=[]
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if 'id' in a:self.ids.add(a['id'])
  if tag=='a' and 'name' in a:self.ids.add(a['name'])
  for k in ('href','src','poster'):
   if a.get(k):self.refs.append(a[k])
  if a.get('srcset'):
   self.refs.extend(v.strip().split()[0] for v in a['srcset'].split(',') if v.strip())
  if tag=='link' and a.get('rel')=='canonical':self.canonical.append(a['href'])
  if tag=='meta':self.meta.append(a)
from back_registry import verify as verify_pairs
verify_pairs()
pages={}
for p in WEB.rglob('*.html'):
 parser=Page();parser.feed(p.read_text());pages[p.resolve()]=parser
errors=[]
for p,doc in pages.items():
 if len(doc.canonical)!=1:errors.append(f'{p.relative_to(WEB)}: canonical missing/duplicated')
 for value in doc.refs:
  u=urlsplit(value)
  if u.scheme or u.netloc:continue
  target=(p.parent/unquote(u.path)).resolve() if u.path else p
  if target.is_dir():target=target/'index.html'
  if not target.is_file():errors.append(f'{p.relative_to(WEB)}: missing {value}')
  elif u.fragment and target in pages and unquote(u.fragment) not in pages[target].ids:
   # Gallery headings and frame/download targets may be constructed after catalog fetch.
   dynamic=target.name=='index.html' and target.parent.name in ('downloads','kumiko','space-age','rococo','brutalist','greco-roman')
   if not dynamic:errors.append(f'{p.relative_to(WEB)}: missing anchor {value}')
 for m in doc.meta:
  if m.get('property')=='og:image' or m.get('name')=='twitter:image':
   v=m.get('content','')
   if v.startswith(BASE) and not (WEB/unquote(urlsplit(v).path).removeprefix('/instax-mini-frames/')).is_file():errors.append(f'{p.relative_to(WEB)}: invalid sharing image {v}')
cat=json.loads((WEB/'downloads/catalog.json').read_text())
assert len(cat['models'])==16
assert len(cat['designs'])==sum(c['count'] for c in cat['collections'].values())
assert len({r['key'] for r in cat['designs']})==len(cat['designs'])
assert sum(r['complete'] for r in cat['designs'])==sum(c['complete_pairs'] for c in cat['collections'].values())
families={'rococo','kumiko','space-age','brutalist','greco-roman'}
if (ROOT/'catalog/mediterranean-balconies.json').is_file(): families.add('mediterranean-balconies')
assert {r['family'] for r in cat['designs']}==families
assert cat==json.loads((ROOT/'catalog/collections.json').read_text()),'Repository and website download catalogs differ'
archives=set()
for row in cat['designs']:
 for key in ('bambu','portable','molds'):
  if row.get(key) and not row[key].startswith('https:'):archives.add((WEB/'downloads'/row[key]).resolve())
 if row.get('availability', 'available') == 'pending':
  assert not any(row[k] for k in ('bambu','portable','settings'))
  assert row['status_note'].strip()
 else:
  assert row.get('availability', 'available') == 'available'
  assert row['portable'] and bool(row['bambu'])==bool(row['settings'])
  assert row['complete']
 for machine in cat['models'] if row['settings'] else []:
  slug=re.sub('[^a-z0-9]+','-',machine.lower()).strip('-')
  archives.add((WEB/'downloads'/row['settings']/(slug+'.zip')).resolve())
for family,v in cat['collections'].items():
 rows=[r for r in cat['designs'] if r['family']==family]
 assert v['count']==len(rows) and v['complete_pairs']==sum(r['complete'] for r in rows)
 for k in ('bambu','portable','molds'):
  f=v.get(k)
  # Local collection ZIPs are assembled below from the per-design ZIPs, not stored.
  assert not f or f.get('bundle') or f['url'].startswith('https:') or 'bytes' not in f
for p in archives:
 if not p.is_file():errors.append(f'missing archive {p}')
 else:
  with zipfile.ZipFile(p) as z:
   bad=z.testzip()
   if bad:errors.append(f'archive CRC failed {p}: {bad}')
for p in WEB.rglob('*'):
 if p.is_file() and p.suffix in ('.html','.js','.css','.json'):
  s=p.read_text()
  if 'baroque-instax-frames' in s or 'chatgpt.site' in s:errors.append(f'{p.relative_to(WEB)}: stale project URL')
if errors:raise SystemExit('\n'.join(errors))
# Brutalist: frozen models, plus Bambu projects that must wrap the identical meshes.
from verify_brutalist_assets import verify as verify_brutalist
verify_brutalist(ROOT)
# Space Age renders, photo placements and back assignments.
from verify_space_age_assets import verify as verify_space_age
verify_space_age(ROOT)
from verify_grecoroman_assets import verify as verify_grecoroman
verify_grecoroman(ROOT)
from verify_casting_molds import verify as verify_casting_molds
verify_casting_molds(ROOT)
import sys
if '--check-only' in sys.argv:
 print(f'PASS: {len(pages)} pages and {len(cat["designs"])} designs; all links, model identities, outlines and ZIP contents checked.')
 raise SystemExit(0)
if OUT.exists():shutil.rmtree(OUT)
shutil.copytree(WEB,OUT,ignore=shutil.ignore_patterns('README.md'))
# Packs stored without STL copies get them here, written from their 3MF models.
from stl_from_3mf import stl_from_3mf
from pages_archive_cache import ArchiveCache
cache=ArchiveCache(os.environ.get('PAGES_ARCHIVE_CACHE'),
                   [Path(__file__), ROOT/'tools/stl_from_3mf.py', ROOT/'tools/pages_archive_cache.py'])
def expand_archive(source,target):
 with zipfile.ZipFile(source) as z:
  members=[(n,z.read(n)) for n in z.namelist()]
 models=[(n,d) for n,d in members if n.startswith('Universal/')];rest=[(n,d) for n,d in members if not n.startswith('Universal/')]
 stls=[('STL/'+Path(n).stem+'.stl',stl_from_3mf(d)) for n,d in models]
 with zipfile.ZipFile(target,'w',zipfile.ZIP_DEFLATED,compresslevel=6) as out:
  for n,d in models+stls+rest:
   info=zipfile.ZipInfo(n,date_time=(2026,1,1,0,0,0));info.external_attr=0o644<<16;out.writestr(info,d,zipfile.ZIP_DEFLATED,6)
expanded=0
for row in cat['designs']:
 if not row['portable'] or row['portable'].startswith('https:'):continue
 path=OUT/'downloads'/row['portable']
 with zipfile.ZipFile(path) as z:
  if any(n.startswith('STL/') for n in z.namelist()):continue
 cache.build(path,[path],['expand-stl'],lambda target,p=path:expand_archive(p,target))
 expanded+=1
def collection_zip(rows,kind,target):
 # One folder per design, holding exactly the files of that design's own ZIP.
 with zipfile.ZipFile(target,'w',zipfile.ZIP_DEFLATED,compresslevel=9) as out:
  for row in rows:
   folder=re.sub('[^a-z0-9]+','-',unicodedata.normalize('NFKD', row['title'].lower()).encode('ascii', 'ignore').decode()).strip('-')
   with zipfile.ZipFile(OUT/'downloads'/row[kind]) as z:
    for name in z.namelist():
     info=zipfile.ZipInfo(folder+'/'+name,date_time=(2026,1,1,0,0,0));info.external_attr=0o644<<16
     out.writestr(info,z.read(name),zipfile.ZIP_DEFLATED,9)
 with zipfile.ZipFile(target) as z:assert z.testzip() is None
built=json.loads(json.dumps(cat));packs=0
(OUT/'downloads/collections').mkdir(exist_ok=True)
for family,v in built['collections'].items():
 rows=[r for r in built['designs'] if r['family']==family]
 for kind in ('bambu','portable','molds'):
  f=v.get(kind)
  if not f or f.get('bundle') or f['url'].startswith('https:'):continue
  members=[r for r in rows if r.get(kind)];assert members and all(not r[kind].startswith('https:') for r in members)
  target=OUT/'downloads'/f['url']
  sources=[OUT/'downloads'/row[kind] for row in members]
  cache.build(target,sources,['collection',kind,[row['title'] for row in members]],
              lambda output,m=members,k=kind:collection_zip(m,k,output))
  f['bytes']=target.stat().st_size;packs+=1
cache.finish()
(OUT/'downloads/catalog.json').write_text(json.dumps(built,indent=2)+'\n')
print(f"PASS: {len(pages)} pages, {len(cat['designs'])} designs, {sum(r['complete'] for r in cat['designs'])} matching pairs, 16 printer profiles, {len(archives)} local ZIP archives, {packs} collection ZIPs assembled, {expanded} packs given STL copies, canonical metadata and internal assets.")
