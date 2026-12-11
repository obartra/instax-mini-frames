#!/usr/bin/env python3
"""Standard-library delivery checks for frozen monochrome two-part exports."""
from pathlib import Path
import hashlib, json, struct, zipfile
import xml.etree.ElementTree as ET
CORE='{http://schemas.microsoft.com/3dmanufacturing/core/2015/02}'
sha=lambda b:hashlib.sha256(b).hexdigest()

def verify(root):
    root=Path(root);web=root/'website'
    manifest=json.loads((root/'catalog/brutalist.json').read_text())
    frames=json.loads((web/'brutalist/frames.json').read_text())
    catalog=json.loads((web/'downloads/catalog.json').read_text())
    rows=[r for r in catalog['designs'] if r['family']=='brutalist']
    assert len(manifest['designs'])==len(frames)==len(rows)==8
    assert {f['id'] for f in frames}=={f'B{i:02}' for i in range(1,9)}
    assert len({f['slug'] for f in frames})==8
    for record in manifest['designs']:
        sid=record['id'];row=next(r for r in rows if r['id']==sid)
        assert row['complete'] and row['bambu'] is None and row['settings'] is None
        assert record['printed_parts']==['Front','Back'] and record['filament_colors']==1 and record['back_connected_components']==1
        archive=root/record['archive'];assert sha(archive.read_bytes())==record['archive_sha256']
        assert len(record['members'])==4
        with zipfile.ZipFile(archive) as z:
            assert len(z.namelist())==6 and z.testzip() is None
            assert not any('Rail' in name or 'Color' in name for name in z.namelist())
            for item in record['members']:
                data=z.read(item['name']);assert sha(data)==item['sha256']
                if item['name'].endswith('.stl'):
                    count=struct.unpack_from('<I',data,80)[0];assert count>0 and len(data)==84+count*50
                else:
                    from io import BytesIO
                    with zipfile.ZipFile(BytesIO(data)) as mf:
                        tree=ET.fromstring(mf.read('3D/3dmodel.model'))
                        assert tree.attrib['unit']=='millimeter'
                        assert len(tree.findall('.//'+CORE+'mesh'))==1
                        bases=tree.findall('.//'+CORE+'base');assert len(bases)==1 and bases[0].attrib['displaycolor'].upper()=='#B8B8ACFF'
        f=next(f for f in frames if f['id']==sid)
        assert set(f['views'])=={'Front','Oblique','Opposed','Low','Rear','Exploded'}
        for view in f['views'].values():
            image=web/'brutalist'/view['src'];assert sha(image.read_bytes())==view['sha256']
            overlay=view['overlay'];assert overlay['raster_size']==[760,760]
            for k in ['sheet','image']:
                p=overlay[k];assert len(p)==5 and p[0]==p[-1] and all(len(q)==2 for q in p)
                assert all(isinstance(x,(int,float)) and -2000<x<3000 for q in p for x in q)
    collection=manifest['collection'];archive=root/collection['path'];assert sha(archive.read_bytes())==collection['sha256']
    with zipfile.ZipFile(archive) as z:
        assert z.testzip() is None and len(z.namelist())==8*6
        for record in manifest['designs']:
            slug=next(f['slug'] for f in frames if f['id']==record['id'])
            for item in record['members']:assert sha(z.read(slug+'/'+item['name']))==item['sha256']
    print('PASS: 8 one-color pairs, 16 3MF + 16 STL model identities, 48 view hashes/registered outlines, and collection ZIP')

if __name__=='__main__':verify(Path(__file__).resolve().parents[1])
