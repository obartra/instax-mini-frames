"""One consistent offer: registered3MF, STL, and model-specific printer settings."""
from pathlib import Path
import json,zipfile,hashlib,copy
P=Path(__file__).parent;RAM=Path('/Volumes/FrameFormatsRAM/exports');D=json.loads((P/'EXPORTS.json').read_text());M=json.loads((P/'PRINTER-MATRIX.json').read_text());rows=[];prior=json.loads((P/'DOWNLOADS.json').read_text())['designs']if (P/'DOWNLOADS.json').exists()else[];sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()
with zipfile.ZipFile(RAM/M['profile_archive'])as profiles:
 for row in D['designs']:
  old=RAM/row['archive']
  if not old.exists():
   match=next(x for x in prior if x['family']==row['family']and x['id']==row['id']);assert all((RAM/p['name']).is_file()and sha(RAM/p['name'])==p['sha256']for p in match['packages'].values());rows.append(match);continue
  base=old.name.removesuffix('-3MF-STL.zip');name=base.removeprefix(row['family']+'-');prefix=row['family']+'/'+name+'/';new={};selected=[n for n in profiles.namelist()if n.startswith(prefix)]
  assert len(selected)==len(row['parts'])*M['model_count']
  with zipfile.ZipFile(old)as source:
   for kind in ['3MF','STL','Printer-Settings']:
    q=RAM/(base+'-'+kind+'.zip')
    with zipfile.ZipFile(q,'w',zipfile.ZIP_DEFLATED,compresslevel=6)as z:
     for n in source.namelist():
      if n.endswith(('.txt','.json'))or(kind=='3MF'and n.endswith('.3mf'))or(kind=='STL'and n.endswith('.stl')):
       if n.endswith(('.txt','.json'))and kind=='Printer-Settings':continue
       with source.open(n)as src,z.open(n,'w')as dst:
        while data:=src.read(1024*1024):dst.write(data)
     if kind in ['3MF','Printer-Settings']:
      for n in selected:z.writestr('Bambu-Settings/'+Path(n).name,profiles.read(n))
     if kind=='Printer-Settings':z.writestr('README.txt',profiles.read('README.txt'))
     if row['family']=='rococo':z.writestr('COLORS.txt','For a two-color Rococo front, finish the mat/base through Z=0.36 mm, then change filament before the next layer at Z=0.44 mm. The separate back uses one color. Choose your own colors.\n')
    with zipfile.ZipFile(q)as z:assert z.testzip()is None
    new[kind]=dict(name=q.name,bytes=q.stat().st_size,sha256=sha(q))
  row['packages']=new;rows.append(row);old.unlink();print('SPLIT',row['id'],flush=True)
(P/'DOWNLOADS.json').write_text(json.dumps({'model_count':M['model_count'],'models':list(M['models']),'scope':'Standardized current 3MF, STL and Bambu process-preset downloads;19 matching pairs and6 current front-only models. No source geometry changes or printer dispatch.','designs':rows},indent=2)+'\n')
