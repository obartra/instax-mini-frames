#!/usr/bin/env python3
"""Standard-library delivery checks for frozen monochrome two-part exports and their Bambu projects."""
from pathlib import Path
import hashlib, json, re, struct, zipfile
from io import BytesIO
import xml.etree.ElementTree as ET
CORE='{http://schemas.microsoft.com/3dmanufacturing/core/2015/02}'
sha=lambda b:hashlib.sha256(b).hexdigest()
mesh_sha=lambda xml:sha(xml[xml.index(b'<mesh>'):xml.index(b'</mesh>')])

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
        assert row['complete'] and 'format_note' not in row
        bambu=record['bambu'];assert row['bambu']==bambu['archive'].removeprefix('website/downloads/')
        assert row['settings']==bambu['printer_settings'].removeprefix('website/downloads/') and bambu['sliced'] is False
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
                    with zipfile.ZipFile(BytesIO(data)) as mf:
                        tree=ET.fromstring(mf.read('3D/3dmodel.model'))
                        assert tree.attrib['unit']=='millimeter'
                        assert len(tree.findall('.//'+CORE+'mesh'))==1
                        bases=tree.findall('.//'+CORE+'base');assert len(bases)==1 and bases[0].attrib['displaycolor'].upper()=='#B8B8ACFF'
        # Bambu projects: same mesh bytes as the universal 3MF, one filament, nothing sliced.
        universal={}
        with zipfile.ZipFile(archive) as z:
            for item in record['members']:
                if item['name'].endswith('.3mf'):
                    with zipfile.ZipFile(BytesIO(z.read(item['name']))) as mf:universal[item['name'].rsplit('-',1)[1][:-4]]=mesh_sha(mf.read('3D/3dmodel.model'))
        pack=root/bambu['archive'];assert sha(pack.read_bytes())==bambu['archive_sha256']
        with zipfile.ZipFile(pack) as z:
            assert z.testzip() is None and len(z.namelist())==2+2*len(catalog['models'])+2
            for part in ('Front','Back'):
                data=z.read(part+'.3mf');assert sha(data)==bambu['projects'][part]['sha256']
                with zipfile.ZipFile(BytesIO(data)) as project:
                    names=project.namelist();assert not any(n.endswith(('.gcode','.gcode.md5')) or 'slice_info' in n for n in names)
                    model=project.read('3D/3dmodel.model');assert mesh_sha(model)==universal[part]==bambu['projects'][part]['mesh_sha256']
                    assert len(ET.fromstring(model).findall('.//'+CORE+'mesh'))==1
                    cfg=json.loads(project.read('Metadata/project_settings.config'))
                    assert len(cfg['filament_colour'])==1 and cfg['enable_support']=='0' and cfg['layer_height']==bambu['process_settings'][part]['layer_height']
                    assert all(b'/Users/' not in project.read(n) for n in names if not n.endswith('.model'))
            presets=[n for n in z.namelist() if n.startswith('Bambu-Settings/')];assert len(presets)==2*len(catalog['models'])
            for n in presets:
                preset=json.loads(z.read(n));assert preset['type']=='process' and len(preset['compatible_printers'])==1 and not any('gcode' in k for k in preset)
        for machine in catalog['models']:
            slug=re.sub('[^a-z0-9]+','-',machine.lower()).strip('-')
            with zipfile.ZipFile(root/bambu['printer_settings']/(slug+'.zip')) as z:assert z.testzip() is None and len(z.namelist())==3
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
    pack=manifest['bambu_collection'];archive=root/pack['path'];assert sha(archive.read_bytes())==pack['sha256']
    with zipfile.ZipFile(archive) as z:
        assert z.testzip() is None and len([n for n in z.namelist() if n.endswith('.3mf')])==16
        for record in manifest['designs']:
            slug=next(f['slug'] for f in frames if f['id']==record['id'])
            for part in ('Front','Back'):assert sha(z.read(f'{slug}/{part}.3mf'))==record['bambu']['projects'][part]['sha256']
    print('PASS: 8 one-color pairs, 16 3MF + 16 STL model identities, 16 unsliced Bambu projects with identical meshes, 128 printer settings packs, 48 view hashes/registered outlines, and both collection ZIPs')

if __name__=='__main__':verify(Path(__file__).resolve().parents[1])
