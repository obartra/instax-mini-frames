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

def verify_project_pose(model_xml, source_xml):
    """Only the declared plate centering may differ from the universal model."""
    model=ET.fromstring(model_xml);source=ET.fromstring(source_xml)
    assert model.attrib==source.attrib, 'Bambu model attributes changed'
    assert [c.tag for c in model]==[CORE+'metadata',CORE+'metadata',CORE+'resources',CORE+'build'], 'Bambu model graph changed'
    metadata=model.findall(CORE+'metadata')
    assert [(m.attrib,m.text) for m in metadata]==[
        ({'name':'Application'},'BambuStudio-02.09.02.65'),
        ({'name':'BambuStudio:3mfVersion'},'1')], 'Bambu model metadata changed'
    assert ET.tostring(model.find(CORE+'resources'))==ET.tostring(source.find(CORE+'resources')), 'Bambu resource graph changed'
    build=model.find(CORE+'build');source_build=source.find(CORE+'build')
    assert build.attrib==source_build.attrib and len(build)==len(source_build)==1, 'Bambu build graph changed'
    item=build[0];original=source_build[0]
    assert item.tag==original.tag==CORE+'item' and item.get('objectid')==original.get('objectid'), 'Bambu instance changed'
    assert set(item.attrib)=={'objectid','transform','printable'} and item.get('printable')=='1', 'Bambu instance flags changed'
    vertices=source.findall('.//'+CORE+'vertex')
    xs=[float(v.get('x')) for v in vertices];ys=[float(v.get('y')) for v in vertices]
    expected=[1.,0.,0.,0.,1.,0.,0.,0.,1.,round(128-(min(xs)+max(xs))/2,6),round(128-(min(ys)+max(ys))/2,6),0.]
    assert list(map(float,item.get('transform').split()))==expected, 'Bambu plate placement changed'


def verify_machine_presets(embedded, external, title, machine, parent):
    from package_brutalist_bambu import process_preset, short
    model=short(machine).replace(' ','-')
    names={f'{part}-{model}.json' for part in ('Front','Back')}
    assert set(external)==names|{'README.txt'}, 'printer settings members changed'
    for part in ('Front','Back'):
        name=f'{part}-{model}.json'
        expected=process_preset(title,part,machine,parent)
        assert json.loads(embedded['Bambu-Settings/'+name])==expected, 'embedded printer preset changed'
        assert external[name]==embedded['Bambu-Settings/'+name], 'external printer preset differs from project pack'


def verify(root):
    from package_brutalist_bambu import PROCESS, TEMPLATE, project as expected_project
    root=Path(root);web=root/'website'
    manifest=json.loads((root/'catalog/brutalist.json').read_text())
    frames=json.loads((web/'brutalist/frames.json').read_text())
    catalog=json.loads((web/'downloads/catalog.json').read_text())
    rows=[r for r in catalog['designs'] if r['family']=='brutalist']
    template=None
    assert len(manifest['designs'])==len(frames)==len(rows)
    assert {f['id'] for f in frames}=={r['id'] for r in manifest['designs']}=={r['id'] for r in rows}
    assert len({f['slug'] for f in frames})==len(frames)
    shared=manifest['shared_back'];assert shared['name']=='B2' and shared['symbol']=='triangle'
    assert catalog['collections']['brutalist']['back_type']=='B2'
    assert catalog['collections']['brutalist']['revision']==manifest['revision']
    reviewed=json.loads((root/'development/shared-backs/brutalist-B2/fronts.json').read_text())
    assert reviewed['public_adoption'] is True and reviewed['status']=='collection-integrations'
    expected_fronts={r['id']:r['sha256'] for r in reviewed['fronts']}
    assert set(expected_fronts)=={r['id'] for r in manifest['designs']}
    assert shared['portable_3mf_sha256']==reviewed['back_3mf_sha256']
    back_stls=set();back_models=set()
    for record in manifest['designs']:
        sid=record['id'];row=next(r for r in rows if r['id']==sid)
        assert row['back_type']=='B2' and row['revision']==manifest['revision']
        assert row['complete'] and 'format_note' not in row
        bambu=record['bambu'];assert row['bambu']==bambu['archive'].removeprefix('website/downloads/')
        assert row['settings']==bambu['printer_settings'].removeprefix('website/downloads/') and bambu['sliced'] is False
        assert record['printed_parts']==['Front','Back'] and record['filament_colors']==1 and record['back_connected_components']==1
        assert record['shared_back']=='B2'
        assert record['reviewed_front_3mf_sha256']==expected_fronts[sid]
        assert record['shared_back_geometry_sha256']==shared['stl_sha256']
        archive=root/record['archive'];assert sha(archive.read_bytes())==record['archive_sha256']
        assert len(record['members'])==4
        with zipfile.ZipFile(archive) as z:
            assert len(z.namelist())==6 and z.testzip() is None
            assert json.loads(z.read('PRINT-SETTINGS.json'))==PROCESS, 'portable settings notes changed'
            assert not any('Rail' in name or 'Color' in name for name in z.namelist())
            assert sha(z.read('Universal/Front.3mf'))==expected_fronts[sid],(sid,'unreviewed Front')
            assert sha(z.read('Universal/Back.3mf'))==shared['portable_3mf_sha256'],(sid,'wrong Back')
            for item in record['members']:
                data=z.read(item['name']);assert sha(data)==item['sha256']
                if item['name'].endswith('.stl'):
                    triangles=stl_triangles(data)
                    # ASCII retains float64 source coordinates, including every
                    # small face. Compare ordered literal triangles to the 3MF.
                    with zipfile.ZipFile(BytesIO(z.read('Universal/'+Path(item['name']).stem+'.3mf')))as mf:
                        model=ET.fromstring(mf.read('3D/3dmodel.model'))
                    vertices=[tuple(float(v.attrib[k])for k in 'xyz')for v in model.findall('.//'+CORE+'vertex')]
                    expected=[sum((vertices[int(t.attrib[k])]for k in ('v1','v2','v3')),())for t in model.findall('.//'+CORE+'triangle')]
                    assert triangles==expected,(sid,item['name'],'literal STL drift')
                    if item['name']=='STL/Back.stl':back_stls.add(sha(data))
                else:
                    with zipfile.ZipFile(BytesIO(data)) as mf:
                        tree=ET.fromstring(mf.read('3D/3dmodel.model'))
                        assert tree.attrib['unit']=='millimeter'
                        assert len(tree.findall('.//'+CORE+'mesh'))==1
                        bases=tree.findall('.//'+CORE+'base');assert len(bases)==1
                    if item['name']=='Universal/Back.3mf':back_models.add(sha(data))
        # Bambu projects: same mesh bytes as the universal 3MF, one filament, nothing sliced.
        universal={};universal_files={}
        with zipfile.ZipFile(archive) as z:
            for item in record['members']:
                if item['name'].endswith('.3mf'):
                    part=Path(item['name']).stem;universal_files[part]=z.read(item['name'])
                    with zipfile.ZipFile(BytesIO(universal_files[part])) as mf:universal[part]=mf.read('3D/3dmodel.model')
        pack=root/bambu['archive'];assert sha(pack.read_bytes())==bambu['archive_sha256']
        if template is None:
            with zipfile.ZipFile(web/'downloads'/TEMPLATE[0]) as z, zipfile.ZipFile(BytesIO(z.read(TEMPLATE[1]))) as q:
                template=json.loads(q.read('Metadata/project_settings.config'))
        with zipfile.ZipFile(pack) as z:
            assert z.testzip() is None and len(z.namelist())==2+2*len(catalog['models'])+2
            assert json.loads(z.read('PRINT-SETTINGS.json'))==PROCESS, 'Bambu settings notes changed'
            for part in ('Front','Back'):
                data=z.read(part+'.3mf');assert sha(data)==bambu['projects'][part]['sha256']
                expected,_=expected_project(universal_files[part],record['name'],part,template,catalog['models'])
                with zipfile.ZipFile(BytesIO(data)) as project, zipfile.ZipFile(BytesIO(expected)) as reference:
                    names=project.namelist();assert not any(n.endswith(('.gcode','.gcode.md5')) or 'slice_info' in n for n in names)
                    assert len(names)==len(set(names)) and set(names)==set(reference.namelist()), 'Bambu project members changed'
                    assert all(project.read(n)==reference.read(n) for n in names), (sid,part,'Bambu project metadata or pose drift')
                    model=project.read('3D/3dmodel.model');assert mesh_sha(model)==mesh_sha(universal[part])==bambu['projects'][part]['mesh_sha256']
                    verify_project_pose(model,universal[part])
                    assert len(ET.fromstring(model).findall('.//'+CORE+'mesh'))==1
                    cfg=json.loads(project.read('Metadata/project_settings.config'))
                    assert len(cfg['filament_colour'])==1 and cfg['enable_support']=='0' and cfg['layer_height']==bambu['process_settings'][part]['layer_height']
                    assert bambu['process_settings'][part]==PROCESS[part]
                    assert all(cfg[k]==v for k,v in PROCESS[part].items()),(sid,part,'process drift')
                    assert all(b'/Users/' not in project.read(n) for n in names if not n.endswith('.model'))
            presets={n:z.read(n) for n in z.namelist() if n.startswith('Bambu-Settings/')};assert len(presets)==2*len(catalog['models'])
        parents=json.loads((root/'catalog/printer-matrix.json').read_text())['models']
        for machine in catalog['models']:
            slug=re.sub('[^a-z0-9]+','-',machine.lower()).strip('-')
            with zipfile.ZipFile(root/bambu['printer_settings']/(slug+'.zip')) as z:
                assert z.testzip() is None and len(z.namelist())==len(set(z.namelist()))==3
                verify_machine_presets(presets,{n:z.read(n) for n in z.namelist()},record['name'],machine,parents[machine]['Back'])
        f=next(f for f in frames if f['id']==sid)
        assert f['back']=='B2' and f['loading'] in ('left','right','top','bottom')
        assert f['model_sources']=={'Front_3mf_sha256':expected_fronts[sid],
                                   'Back_3mf_sha256':shared['portable_3mf_sha256']}
        if sid=='B06':
            animation=f['animation']
            assert animation['Front_3mf_sha256']==expected_fronts[sid] and animation['Back_3mf_sha256']==shared['portable_3mf_sha256']
            assert animation['photo_thickness_mm']==0.9 and animation['retainers']=='shown flexed for insertion'
            assert animation['renderer_sha256']==sha((root/'tools/render_brutalist_animation.py').read_bytes())
            for kind,filename in [('video','B06-photo-insertion.mp4'),('poster','B06-photo-insertion-poster.webp')]:
                assert animation[kind]['src']=='media/'+filename
                assert sha((web/'brutalist'/animation[kind]['src']).read_bytes())==animation[kind]['sha256'], 'animation asset changed'
        assert set(f['views'])=={'Front','Oblique','Opposed','Low','Rear','Exploded'}
        for view in f['views'].values():
            image=web/'brutalist'/view['src'];assert sha(image.read_bytes())==view['sha256']
            overlay=view['overlay'];assert overlay['raster_size']==[760,760]
            for k in ['sheet','image']:
                p=overlay[k];assert len(p)==5 and p[0]==p[-1] and all(len(q)==2 for q in p)
                assert all(isinstance(x,(int,float)) and -2000<x<3000 for q in p for x in q)
    print(f'PASS: {len(frames)} one-color pairs, {len(frames)*2} 3MF + {len(frames)*2} STL model identities, identical unsliced Bambu meshes, {len(frames)*len(catalog["models"])} printer settings packs and {len(frames)*6} registered views')
    assert back_stls=={shared['stl_sha256']} and back_models=={shared['portable_3mf_sha256']}
    print('PASS: every design uses its exact reviewed Front and one byte-identical B2 back; STL triangles equal their 3MF source at float64 precision')

if __name__=='__main__':verify(Path(__file__).resolve().parents[1])
