#!/usr/bin/env python3
"""Standard-library delivery checks for frozen monochrome two-part exports and their Bambu projects."""
from pathlib import Path
import hashlib, json, re, struct, zipfile
from io import BytesIO
import xml.etree.ElementTree as ET
import math
CORE='{http://schemas.microsoft.com/3dmanufacturing/core/2015/02}'
sha=lambda b:hashlib.sha256(b).hexdigest()
mesh_sha=lambda xml:sha(xml[xml.index(b'<mesh>'):xml.index(b'</mesh>')])

def stl_triangles(data):
    """Read literal triangles, accepting precision-preserving ASCII STL."""
    if len(data)>=84 and len(data)==84+struct.unpack_from('<I',data,80)[0]*50:
        count=struct.unpack_from('<I',data,80)[0];assert count>0
        return [tuple(struct.unpack_from('<9f',data,84+i*50+12))for i in range(count)]
    lines=iter(line for line in data.decode('ascii').splitlines()if line.strip());assert next(lines).startswith('solid ')
    triangles=[]
    for line in lines:
        if line.split()[:1]==['endsolid']:
            assert next(lines,None) is None;break
        normal=line.split();assert normal[:2]==['facet','normal'] and len(normal)==5
        assert all(math.isfinite(float(x))for x in normal[2:])
        assert next(lines).strip()=='outer loop';v=[]
        for _ in range(3):
            fields=next(lines).split();assert fields[0]=='vertex' and len(fields)==4
            v.extend(float(x)for x in fields[1:])
        assert all(math.isfinite(x)for x in v)
        assert next(lines).strip()=='endloop' and next(lines).strip()=='endfacet'
        triangles.append(tuple(v))
    else:raise AssertionError('Missing endsolid')
    assert triangles;return triangles

def verify(root):
    root=Path(root);web=root/'website'
    manifest=json.loads((root/'catalog/brutalist.json').read_text())
    frames=json.loads((web/'brutalist/frames.json').read_text())
    catalog=json.loads((web/'downloads/catalog.json').read_text())
    rows=[r for r in catalog['designs'] if r['family']=='brutalist']
    assert len(manifest['designs'])==len(frames)==len(rows)==10
    assert {f['id'] for f in frames}=={f'B{i:02}' for i in range(1,11)}
    assert len({f['slug'] for f in frames})==10
    assert next(f for f in frames if f['id']=='B01')['size']==[104.0,104.0]
    assert manifest['revision']=='standard-back-r04'
    qualification=json.loads((root/'catalog/brutalist-qualification.json').read_text())
    assert qualification['revision']==manifest['revision']
    assert qualification['review_sha256']==manifest['review_sha256']
    assert qualification['custom_backs_required']==qualification['alternative_shared_backs_required']==0
    for binding in qualification['reports'].values():
        assert sha((root/binding['path']).read_bytes())==binding['sha256']
    animation=json.loads((root/qualification['reports']['animation_provenance']['path']).read_text())
    assert animation['frames']==288 and animation['duration_s']==12 and animation['entry']=='left'
    for kind in ['video','poster']:
        asset=animation[kind]
        assert sha((web/'brutalist/media'/Path(asset['path']).name).read_bytes())==asset['sha256']
    assert 'animation_review' in qualification['reports']
    shared=manifest['shared_back'];assert shared['name']=='Standard'
    compatibility=json.loads((root/'catalog/brutalist-compatibility.json').read_text())
    assert compatibility['revision']==manifest['revision'] and compatibility['shared_back']==shared
    assert {c['id']for c in compatibility['designs']}=={f['id']for f in frames}
    back_stls=set();back_models=set()
    for record in manifest['designs']:
        sid=record['id'];row=next(r for r in rows if r['id']==sid)
        qualified=next(q for q in qualification['designs']if q['id']==sid)
        assert qualified['archive_sha256']==record['archive_sha256']
        assert qualified['model_members']==record['members']
        assert qualified['print_to_installed_transforms']==record['print_to_installed_transforms']
        assert row['complete'] and 'format_note' not in row
        bambu=record['bambu'];assert row['bambu']==bambu['archive'].removeprefix('website/downloads/')
        assert row['settings']==bambu['printer_settings'].removeprefix('website/downloads/') and bambu['sliced'] is False
        assert record['printed_parts']==['Front','Back'] and record['filament_colors']==1 and record['back_connected_components']==1
        assert record['shared_back']=='Standard'
        compatible=next(c for c in compatibility['designs']if c['id']==sid)
        assert compatible['back']=='Standard'
        assert compatible['print_to_installed_transforms']==record['print_to_installed_transforms']
        assert compatible['current_front_sha256']==next(m['sha256']for m in record['members']if m['name'].endswith('-Front.3mf'))
        assert compatible['back_3mf_sha256']==shared['portable_3mf_sha256']
        assert compatible['back_stl_sha256']==shared['stl_sha256']
        archive=root/record['archive'];assert sha(archive.read_bytes())==record['archive_sha256']
        assert len(record['members'])==4
        with zipfile.ZipFile(archive) as z:
            assert len(z.namelist())==6 and z.testzip() is None
            assert not any('Rail' in name or 'Color' in name for name in z.namelist())
            for item in record['members']:
                data=z.read(item['name']);assert sha(data)==item['sha256']
                if item['name'].endswith('.stl'):
                    triangles=stl_triangles(data)
                    # ASCII retains float64 source coordinates, including every
                    # small face. Compare ordered literal triangles to the 3MF.
                    with zipfile.ZipFile(BytesIO(z.read(item['name'][:-4]+'.3mf')))as mf:
                        model=ET.fromstring(mf.read('3D/3dmodel.model'))
                    vertices=[tuple(float(v.attrib[k])for k in 'xyz')for v in model.findall('.//'+CORE+'vertex')]
                    expected=[sum((vertices[int(t.attrib[k])]for k in ('v1','v2','v3')),())for t in model.findall('.//'+CORE+'triangle')]
                    assert triangles==expected,(sid,item['name'],'literal STL drift')
                    if item['name'].endswith('-Back.stl'):back_stls.add(sha(data))
                else:
                    with zipfile.ZipFile(BytesIO(data)) as mf:
                        tree=ET.fromstring(mf.read('3D/3dmodel.model'))
                        assert tree.attrib['unit']=='millimeter'
                        assert len(tree.findall('.//'+CORE+'mesh'))==1
                        bases=tree.findall('.//'+CORE+'base');assert len(bases)==1 and bases[0].attrib['displaycolor'].upper()=='#B8B8ACFF'
                    if item['name'].endswith('-Back.3mf'):back_models.add(sha(data))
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
        assert f['back']=='Standard' and f['loading']==compatible['loading'] and f['depth']==round(compatible['depth_mm'],3)
        assert set(f['views'])=={'Front','Oblique','Opposed','Low','Rear','Exploded'}
        for view in f['views'].values():
            image=web/'brutalist'/view['src'];assert sha(image.read_bytes())==view['sha256']
            overlay=view['overlay'];assert overlay['raster_size']==[760,760]
            for k in ['sheet','image']:
                p=overlay[k];assert len(p)==5 and p[0]==p[-1] and all(len(q)==2 for q in p)
                assert all(isinstance(x,(int,float)) and -2000<x<3000 for q in p for x in q)
    print(f'PASS: {len(frames)} one-color pairs, {len(frames)*2} 3MF + {len(frames)*2} STL model identities, identical unsliced Bambu meshes, {len(frames)*len(catalog["models"])} printer settings packs and {len(frames)*6} registered views')
    assert back_stls=={shared['stl_sha256']} and back_models=={shared['portable_3mf_sha256']}
    print('PASS: all ten designs use one byte-identical Standard back; STL triangles equal their 3MF source at float64 precision')

if __name__=='__main__':verify(Path(__file__).resolve().parents[1])
