#!/usr/bin/env python3
"""Import frozen reviewed shared-back archives and six-view renders; no CAD changes."""
from pathlib import Path
import argparse,hashlib,json,re
from package_brutalist_bambu import package
ROOT=Path(__file__).resolve().parents[1];WEB=ROOT/'website'
sha=lambda p:hashlib.sha256(Path(p).read_bytes()).hexdigest()
def write(p,o):p.write_text(json.dumps(o,indent=2)+'\n')
def main():
    parser=argparse.ArgumentParser();parser.add_argument('--source',type=Path,required=True);a=parser.parse_args();source=a.source.resolve()
    index=json.loads((source/'PAIRS.json').read_text());assert index['revision']=='standard-back-r04' and len(index['designs'])==10
    frames=json.loads((WEB/'brutalist/frames.json').read_text());models=json.loads((ROOT/'catalog/brutalist.json').read_text());catalog=json.loads((WEB/'downloads/catalog.json').read_text());replacements={};compat=[]
    for entry in index['designs']:
        p=Path(entry['path']);assert sha(p)==entry['sha256'];pair=json.loads(p.read_text());sid=pair['id'];frame=next(f for f in frames if f['id']==sid);record=next(r for r in models['designs']if r['id']==sid)
        archive=Path(pair['archive']['path']);assert sha(archive)==pair['archive']['sha256']==record['archive_sha256']
        dest=ROOT/record['archive']
        if dest!=archive:dest.write_bytes(archive.read_bytes())
        rows=json.loads((source/(sid+'-RENDERS.json')).read_text());assert len(rows)==6
        views={}
        for row in rows:
            assert row['source_pair']['sha256']==entry['sha256'] and row['inputs']=={k:v['sha256']for k,v in pair['files'].items()}
            path=Path(row['path']);assert sha(path)==row['sha256'];view=row['view'];dest=WEB/'brutalist/media'/f"{frame['slug']}-{view.lower()}-{row['sha256'][:12]}.webp"
            dest.write_bytes(path.read_bytes());old=frame['views'][view]['src'].split('/')[-1];replacements[old]=dest.name
            overlay=json.loads(json.dumps(row['overlay']))
            for key in ['sheet','image']:overlay[key][-1]=overlay[key][0].copy()
            views[view]=dict(src='media/'+dest.name,sha256=sha(dest),camera=row['camera'],overlay=overlay)
        frame.update(views=views,depth=round(pair['depth_mm'],3),loading=pair['loading'],back='Standard')
        record['print_to_installed_transforms']=pair['print_to_installed_transforms']
        record['source_pair_sha256']=pair['source_pair']['sha256']
        row=next(d for d in catalog['designs']if d['family']=='brutalist' and d['id']==sid);row['image']='../brutalist/'+views['Front']['src']
        compat.append(dict(id=sid,back='Standard',source_pair_sha256=entry['sha256'],previous_front_sha256=pair['adaptation']['original_front']['sha256'],current_front_sha256=pair['files']['Front']['sha256'],back_3mf_sha256=pair['files']['Back']['sha256'],back_stl_sha256=pair['stl']['Back']['sha256'],print_to_installed_transforms=pair['print_to_installed_transforms'],loading=pair['loading'],depth_mm=pair['depth_mm']))
    # Update every existing reference, including homepage, assembly illustration,
    # social cards and download cards. Canvas dimensions and overlay registration stay paired.
    for p in WEB.rglob('*'):
        if p.suffix not in ['.html','.json','.css','.js']:continue
        original=p.read_text();text=original
        for old,new in replacements.items():text=text.replace(old,new)
        if text!=original:p.write_text(text)
    write(WEB/'brutalist/frames.json',frames);write(ROOT/'catalog/brutalist.json',models)
    for p in [WEB/'downloads/catalog.json',ROOT/'catalog/collections.json']:write(p,catalog)
    write(ROOT/'catalog/brutalist-compatibility.json',dict(revision=index['revision'],shared_back=models['shared_back'],designs=compat,compatibility='The ten updated fronts use the same unmodified Standard back. Earlier fronts retain their original matching backs.'))
    path=WEB/'brutalist/index.html';text=path.read_text().replace('through the right entry','through the left entry')
    text=text.replace('The mounting rails, pegs and flexible retainers are already part of that back, so there are no extra rail pieces to assemble.','All ten designs use the same Standard back, with rails, pegs and flexible retainers built in. There are no extra rail pieces to assemble.')
    text=text.replace('Each download has the front and its matching one-piece back.','Each download has the front and the shared Standard back. Use these updated parts together; earlier fronts need their original backs.')
    text=text.replace('Print this front with its matching back.','Print this front with the Standard back supplied in its download.')
    path.write_text(text)
    from PIL import Image
    for sid,name in [('B06','panel'),('B03','lintel')]:
        f=next(f for f in frames if f['id']==sid);image=Image.open(WEB/'brutalist'/f['views']['Front']['src']).convert('RGBA')
        bounds=image.getchannel('A').getbbox();assert bounds
        image.crop(bounds).save(WEB/f'media/cover-brutalist-{name}.webp',quality=92,method=6)
    path=WEB/'brutalist/gallery.js';text=path.read_text().replace("specification('Printed parts','Front + one-piece matching back')","specification('Printed parts','Front + Standard back')");path.write_text(text)
    text=(WEB/'brutalist/index.html').read_text();text=re.sub(r'gallery.js\?v=[a-f0-9]+','gallery.js?v='+sha(path)[:12],text);(WEB/'brutalist/index.html').write_text(text)
    # Remove superseded stills only after all references have moved together.
    for old,new in replacements.items():
        if old!=new:
            path=WEB/'brutalist/media'/old
            if path.exists():path.unlink()
    package(ROOT)
    print('Imported ten Standard-back pairs, sixty registered views and current entry/depth metadata.')
if __name__=='__main__':main()
