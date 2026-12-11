#!/usr/bin/env python3
"""Validate and copy the frozen multi-collection static site. No CAD or image generation."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit,unquote,urljoin
import json,shutil,hashlib,zipfile,xml.etree.ElementTree as ET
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
   dynamic=target.name=='index.html' and target.parent.name in ('downloads','kumiko','space-age','rococo','brutalist')
   if not dynamic:errors.append(f'{p.relative_to(WEB)}: missing anchor {value}')
 for m in doc.meta:
  if m.get('property')=='og:image' or m.get('name')=='twitter:image':
   v=m.get('content','')
   if v.startswith(BASE) and not (WEB/unquote(urlsplit(v).path).removeprefix('/instax-mini-frames/')).is_file():errors.append(f'{p.relative_to(WEB)}: invalid sharing image {v}')
cat=json.loads((WEB/'downloads/catalog.json').read_text())
assert len(cat['models'])==16 and len(cat['designs'])==33
assert len({r['key'] for r in cat['designs']})==len(cat['designs'])
assert sum(r['complete'] for r in cat['designs'])==27
assert {r['family'] for r in cat['designs']}=={'rococo','kumiko','space-age','brutalist'}
assert cat==json.loads((ROOT/'catalog/collections.json').read_text()),'Repository and website download catalogs differ'
archives=set()
for row in cat['designs']:
 for key in ('bambu','portable'):
  if row[key] and not row[key].startswith('https:'):archives.add((WEB/'downloads'/row[key]).resolve())
 assert row['portable'] and bool(row['bambu'])==bool(row['settings'])
 assert row['complete'] or row['family']=='space-age'
 for machine in cat['models'] if row['settings'] else []:
  import re
  slug=re.sub('[^a-z0-9]+','-',machine.lower()).strip('-')
  archives.add((WEB/'downloads'/row['settings']/(slug+'.zip')).resolve())
for family,v in cat['collections'].items():
 rows=[r for r in cat['designs'] if r['family']==family]
 assert v['count']==len(rows) and v['complete_pairs']==sum(r['complete'] for r in rows)
 for k in ('bambu','portable'):
  f=v[k]
  if f and not f['url'].startswith('https:'):
   path=WEB/'downloads'/f['url'];assert path.stat().st_size==f['bytes'];archives.add(path.resolve())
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
# The Brutalist import contains frozen, reviewed models rather than printer profiles.
from verify_brutalist_assets import verify as verify_brutalist
verify_brutalist(ROOT)
if OUT.exists():shutil.rmtree(OUT)
shutil.copytree(WEB,OUT,ignore=shutil.ignore_patterns('README.md'))
print(f'PASS: {len(pages)} pages, 33 designs, 27 matching pairs, 16 printer profiles, {len(archives)} local ZIP archives, canonical metadata and internal assets.')
