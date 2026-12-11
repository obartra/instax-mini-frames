#!/usr/bin/env python3
"""Update a reviewed collection without rewriting shared artwork or animation.

python tools/update_brutalist_collection.py --source REVIEWED_ROOT --renders WEB_RENDERS
Frozen source pairs and triangle renders are input artifacts; no CAD is modified.
"""
from pathlib import Path
import argparse,hashlib,json,re
from package_brutalist_bambu import package,deterministic_zip
ROOT=Path(__file__).resolve().parents[1];WEB=ROOT/'website'
sha=lambda p:hashlib.sha256(Path(p).read_bytes()).hexdigest()
slug=lambda s:re.sub('[^a-z0-9]+','-',s.lower()).strip('-')
def write(p,data):p.write_text(json.dumps(data,indent=2)+'\n')
def main():
 a=argparse.ArgumentParser();a.add_argument('--source',type=Path,required=True);a.add_argument('--renders',type=Path,required=True);args=a.parse_args();source=args.source.resolve();rev=source/'square-and-vista-r03';renders=args.renders.resolve()
 pairs=json.loads((rev/'CURRENT-PAIRS.json').read_text());gallery=json.loads((source/'GALLERY-DATA.json').read_text());exports=json.loads((rev/'models-3d/DOWNLOADS.json').read_text())
 rows=json.loads((renders/'RENDERS.json').read_text());assert len(gallery)==len(pairs)==10 and len(rows)==18
 old=json.loads((ROOT/'catalog/brutalist.json').read_text());frames=json.loads((WEB/'brutalist/frames.json').read_text());catalog=json.loads((WEB/'downloads/catalog.json').read_text());changed={q['id']for q in rows};assert changed=={'B01','B09','B10'}
 records={r['id']:r for r in old['designs']};frames={r['id']:r for r in frames};downloads={r['id']:r for r in catalog['designs']if r['family']=='brutalist'}
 for row in gallery:
  sid=row['id'];pp=Path(pairs[sid]);p=json.loads(pp.read_text());assert p['back_part_count']==1 and not p['separate_rails'] and len(p['palette'])==1
  if sid not in changed:
   assert records[sid]['source_pair_sha256']==sha(pp);continue
  ident=slug(row['name']);views={}
  for q in [q for q in rows if q['id']==sid]:
   assert q['source_pair']['sha256']==sha(pp) and sha(q['path'])==q['sha256'];assert q['inputs']=={k:v['sha256']for k,v in p['files'].items()}
   dest=WEB/'brutalist/media'/f"{ident}-{q['view'].lower()}-{q['sha256'][:12]}.webp";dest.write_bytes(Path(q['path']).read_bytes())
   # Use the exact bounds of this raster, not an inferred crop of a screenshot.
   def project(poly):
    points=[];r=q['display_rotation'];z=q['photo_plane_installed_z_mm']
    for text in poly.split():
     x,y=map(float,text.split(','));points.append([x,y])
    # Reviewed gallery loops have exactly the same numeric cameras/bounds.
    oldq=next(x for x in json.loads((rev/'models-3d/RENDERS.json').read_text())if x['id']==sid and x['view']==q['view'])
    assert q['world_bounds']==oldq['world_bounds'] and r==oldq['display_rotation'] and z==oldq['photo_plane_installed_z_mm']
    return points
   views[q['view']]={'src':'media/'+dest.name,'sha256':sha(dest),'overlay':{'raster_size':[760,760],'sheet':project(row['views'][q['view']]['film']),'image':project(row['views'][q['view']]['image'])},'camera':{'rotation':q['display_rotation'],'bounds_mm':q['world_bounds'],'photo_plane_z_mm':q['photo_plane_installed_z_mm']}}
  assert len(views)==6;dims=[float(x.strip())for x in row['size'].removesuffix(' mm').split('×')]
  frames[sid]=dict(id=sid,slug=ident,title=row['name'],orientation='square'if dims[0]==dims[1]else'landscape'if dims[0]>dims[1]else'portrait',size=dims[:2],depth=dims[2],loading=row['entry'].split()[0].lower(),about=row['description'],views=views)
  export=next(x for x in exports['models']if x['id']==sid);assert export['source_pair']['sha256']==sha(pp)
  members=[];content=[]
  for m in export['members']:
   assert sha(m['path'])==m['sha256'];members.append(dict(name=m['member'],sha256=m['sha256']));content.append((m['member'],Path(m['path']).read_bytes()))
  readme=f'''{row['name']} — Instax Mini Frames

Print one Front and its matching one-piece Back in one filament color.
The Back includes mounting rails, split pegs and flexible retainers.
STL and universal 3MF contain the same two models. Use either at 100% scale.
Choose your printer, nozzle and filament in your slicer. Units are millimeters.

Assembled size: {row['size']}
Photo entry viewed from the front: {row['entry'].lower()}.
Whole photograph: 86 x 54 mm Instax Mini. Leave it uncut.
Three 6 x 3 mm disc magnets fit the rear pockets.

Assemble empty. Fit the magnets with adhesive. Bond only the matching lands;
keep glue clear of the photo channel, entry, peg slots and flexible retainers.
Let the adhesive cure before sliding in the photograph.

Website: https://obartra.github.io/instax-mini-frames/brutalist/
'''
  content += [('README.txt',readme.encode()),('SHA256SUMS',('\n'.join(m['sha256']+'  '+m['name']for m in members)+'\n').encode())]
  dest=WEB/'downloads/files'/f'brutalist-{ident}-Universal-3MF-STL.zip';dest.write_bytes(deterministic_zip(content))
  records[sid]=dict(id=sid,name=row['name'],source_pair_sha256=sha(pp),printed_parts=['Front','Back'],back_connected_components=1,filament_colors=1,archive=str(dest.relative_to(ROOT)),archive_sha256=sha(dest),members=members)
  downloads[sid]=dict(family='brutalist',id=sid,key='brutalist-'+sid,title=row['name'],complete=True,image='../brutalist/'+views['Front']['src'],bambu=f'files/brutalist-{ident}-Bambu-3MF.zip',portable='files/'+dest.name,settings=f'settings/brutalist-{sid}/')
 frames=[frames[sid]for sid in pairs];old.update(revision='square-and-vista-r03',designs=[records[sid]for sid in pairs],review_scope='Independent current digital fit and appearance review for the three changed pairs; exact unchanged evidence for seven retained pairs. Native and physical qualification are separate.',review_sha256={'appearance':sha(rev/'FINAL-DESIGN-REVIEW.json'),'digital_fit':sha(rev/'models-3d/INDEPENDENT-COLLECTION-FIT-REVIEW.json')},renderer_sha256=sha(renders/'render_web.py'))
 write(WEB/'brutalist/frames.json',frames);write(ROOT/'catalog/brutalist.json',old)
 catalog['designs']=[r for r in catalog['designs']if r['family']!='brutalist']+[downloads[sid]for sid in pairs];catalog['collections']['brutalist'].update(count=10,complete_pairs=10)
 for path in [WEB/'downloads/catalog.json',ROOT/'catalog/collections.json']:write(path,catalog)
 package(ROOT,design_ids=changed)
 # Replace only collection cards. The original hero loading video stays intact.
 cards=[]
 for f in frames:
  cards.append(f'''<article class="frame" data-id="{f['id']}" id="{f['slug']}"><button class="preview" type="button" data-open="{f['id']}" aria-label="Explore {f['title']}"><img src="{f['views']['Front']['src']}" width="760" height="760" loading="lazy" alt="{f['title']}, front view"><svg class="photo-outline" viewBox="0 0 760 760" aria-hidden="true"><path class="film-band" fill-rule="evenodd"></path><polygon class="film-edge"></polygon><polygon class="image-edge"></polygon></svg><span class="image-label">View details</span></button><div class="frame-copy"><p class="frame-id">{f['orientation'].title()}</p><h3><button type="button" data-open="{f['id']}">{f['title']}</button></h3><p class="dimensions">{' × '.join(str(x)for x in f['size'])} mm</p><a class="download" href="../downloads/#brutalist-{f['id']}">Download models</a></div></article>''')
 path=WEB/'brutalist/index.html';s=path.read_text();s,n=re.subn(r'<div class="catalog">.*?</div><p class="render-note">','<div class="catalog">'+''.join(cards)+'</div><p class="render-note">',s,flags=re.S);assert n==1;path.write_text(s)
 path=WEB/'downloads/index.html';s=path.read_text();s=re.sub(r'<article class="download-card" id="brutalist-.*?</article>','',s,flags=re.S)
 cards=''.join(f'''<article class="download-card" id="brutalist-{f['id']}" data-family="brutalist"><img src="../brutalist/{f['views']['Front']['src']}" width="140" height="140" loading="lazy" alt="{f['title']}"><div><p class="eyebrow">Brutalist</p><h2>{f['title']}</h2><div data-download-family="brutalist" data-download-id="{f['id']}"></div></div></article>'''for f in frames)
 marker='</div><section class="download-steps">';assert s.count(marker)==1;s=s.replace(marker,cards+marker);path.write_text(s)
 # Retire only superseded collection renders, leaving the animation media alone.
 used={q['src'].split('/')[-1]for f in frames for q in f['views'].values()}
 for path in (WEB/'brutalist/media').glob('receding-steps-*.webp'):
  if path.name not in used:path.unlink()
 print('Updated10 Brutalist pairs; changed B01/B09/B10 only, preserving shared artwork and loading animation.')
if __name__=='__main__':main()
