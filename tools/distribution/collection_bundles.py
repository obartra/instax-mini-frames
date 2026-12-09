"""Bundle existing, hash-verified exports; never rebuild or alter model geometry."""
from pathlib import Path
import hashlib, json, shutil, subprocess, urllib.request, zipfile
ROOT=Path(__file__).resolve().parents[1]
DL=ROOT/'dist/downloads'
SCRATCH=Path('/Volumes/FrameDownloadBundles')
CAT=json.loads((DL/'catalog.json').read_text())
KNOWN={x['name']:x['sha256'] for x in json.loads(Path('/Users/os/Documents/Codex/2026-11-18/new-realtime-voice-chat/output/frame-format-exports-2026-12-09/PUBLISHED-ASSETS.json').read_text())['assets']}
def digest(p):
    h=hashlib.sha256()
    with p.open('rb') as f:
        for b in iter(lambda:f.read(1024*1024),b''): h.update(b)
    return h.hexdigest()
manifest={}
for family in ('rococo','kumiko','space-age'):
    rows=[r for r in CAT['designs'] if r['family']==family]
    result={'family':family,'count':len(rows),'complete_pairs':sum(r['complete'] for r in rows)}
    for kind,label in [('bambu','Bambu-3MF'),('portable','Universal-3MF-STL')]:
        name=f'{family}-Collection-{label}.zip'
        out=(SCRATCH/name) if family=='rococo' else DL/'collections'/name
        out.parent.mkdir(parents=True,exist_ok=True)
        entries=[]
        with zipfile.ZipFile(out,'w',zipfile.ZIP_DEFLATED,compresslevel=6,allowZip64=True) as dst:
            note=f'{family.replace("-"," ").title()} frame collection\n\n'
            note+='Bambu Studio projects and printer process settings. Select your official printer, PLA and plate, then arrange and re-slice.\n' if kind=='bambu' else 'For Bambu and other 3D printers: universal 3MF and STL model components. Use millimeters and keep front components at their shared origin when assigning colors.\n'
            note+='\nContents:\n'+''.join(f'- {r["title"]}: '+('front + matching back' if r['complete'] else 'front only; matching back not included')+'\n' for r in rows)
            dst.writestr('READ-ME.txt',note)
            for row in rows:
                url=row[kind]
                temporary=url.startswith('https:')
                src=SCRATCH/Path(url).name if temporary else DL/url
                if temporary:
                    print('Download',src.name,flush=True)
                    with urllib.request.urlopen(url) as inp,src.open('wb') as f: shutil.copyfileobj(inp,f,1024*1024)
                    assert digest(src)==KNOWN[src.name],src.name
                with zipfile.ZipFile(src) as z:
                    for info in z.infolist():
                        assert not info.filename.startswith('/') and '..' not in Path(info.filename).parts
                        if info.is_dir(): continue
                        target=row['key']+'/'+info.filename
                        h=hashlib.sha256()
                        with z.open(info) as inp,dst.open(target,'w',force_zip64=True) as dest:
                            for block in iter(lambda:inp.read(1024*1024),b''):
                                h.update(block); dest.write(block)
                        entries.append({'path':target,'bytes':info.file_size,'sha256':h.hexdigest()})
                if temporary: src.unlink()
                print('Bundled',row['key'],kind,flush=True)
        with zipfile.ZipFile(out) as z:
            assert len(z.namelist())==len(entries)+1
            for e in entries:
                h=hashlib.sha256()
                with z.open(e['path']) as f:
                    for b in iter(lambda:f.read(1024*1024),b''): h.update(b)
                assert h.hexdigest()==e['sha256']
        rec={'url':('https://github.com/obartra/baroque-instax-frames/releases/download/v0.4.0-rc.2/'+name) if family=='rococo' else 'collections/'+name,'bytes':out.stat().st_size,'sha256':digest(out),'entries':entries}
        if family=='rococo':
            subprocess.run(['gh','release','upload','v0.4.0-rc.2','--repo','obartra/baroque-instax-frames',str(out)],check=True)
            out.unlink()
        result[kind]=rec
        manifest[family]=result
        (ROOT/'distribution-tools/COLLECTION-BUNDLES.json').write_text(json.dumps(manifest,indent=2)+'\n')
        print('Completed',name,rec['bytes'],flush=True)
CAT['collections']={k:{'family':k,'count':v['count'],'complete_pairs':v['complete_pairs'],**{kind:{key:v[kind][key] for key in ('url','bytes')} for kind in ('bambu','portable')}} for k,v in manifest.items()}
(DL/'catalog.json').write_text(json.dumps(CAT,separators=(',',':'))+'\n')
print('PASS: all six archives contain byte-identical exported members.',flush=True)
