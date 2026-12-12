#!/usr/bin/env python3
# SPDX-License-Identifier: MIT
"""Verify/replay reviewed Kumiko B2 fronts and export lossless matched pairs.

Standard library only. Does not perform new CAD, slicing, repair or publication.
Public collection downloads are unchanged by this development exporter.
"""
import argparse
import copy
from fractions import Fraction
from io import BytesIO
import json
import math
from pathlib import Path
import struct
import xml.etree.ElementTree as ET
import zipfile

from export_shared_fronts import write_stl
from verify_shared_backs import CORE, ROOT, read_model, require, sha, surface_check

IDENTITY = '1 0 0 0 1 0 0 0 1 0 0 0'


def finite_matrix(values, size):
    return (isinstance(values, list) and len(values) == size and all(
        isinstance(row, list) and len(row) == size and all(
            type(v) in (int, float) and math.isfinite(v) for v in row)
        for row in values))


def nonsingular_matrix(values):
    if not finite_matrix(values, 3):
        return False
    a, b, c = [[Fraction(v) for v in row] for row in values]
    return (a[0]*(b[1]*c[2]-b[2]*c[1]) -
            a[1]*(b[0]*c[2]-b[2]*c[0]) +
            a[2]*(b[0]*c[1]-b[1]*c[0])) != 0


def read_parts(payload, build_transform=None):
    """Strict two-part assembly reader; never bake plate pose into raw vertices."""
    with zipfile.ZipFile(BytesIO(payload)) as archive:
        names = archive.namelist()
        require(len(names) == len(set(names)) and archive.testzip() is None,
                'duplicate member or CRC failure')
        require(set(names) == {'[Content_Types].xml', '_rels/.rels',
                               '3D/3dmodel.model'}, 'unexpected model members')
        members = {n: archive.read(n) for n in names}
    root = ET.fromstring(members['3D/3dmodel.model'])
    language = '{http://www.w3.org/XML/1998/namespace}lang'
    require(root.tag == CORE + 'model' and root.get('unit') == 'millimeter' and
            set(root.attrib) <= {'unit', language} and
            root.get(language, 'en-US') == 'en-US', 'unsupported model attributes')
    metadata = root.findall(CORE + 'metadata')
    require(len(metadata) <= 1 and all(q.attrib == {'name': 'Title'} and len(q) == 0
                                      for q in metadata), 'unsupported model metadata')
    require([q.tag for q in root if q.tag != CORE + 'metadata'] ==
            [CORE + 'resources', CORE + 'build'], 'unsupported model containers')
    resources = root.find(CORE + 'resources')
    require(resources is not None, 'missing resources')
    materials = resources.findall(CORE + 'basematerials')
    objects = resources.findall(CORE + 'object')
    require(len(materials) == 1 and len(materials[0]) == 2 and
            len(objects) == 3 and len(resources) == 4,
            'expected two material meshes and one assembly')
    material = materials[0]
    require(all(b.tag == CORE + 'base' and
                set(b.attrib) == {'name', 'displaycolor'} and len(b) == 0
                for b in material), 'unsupported material')
    ids = [r.get('id') for r in resources]
    require(all(i and i.isascii() and i.isdecimal() and int(i) > 0 and
                i == str(int(i)) for i in ids) and len(ids) == len(set(ids)),
            'invalid or duplicate resource ID')
    meshes = [q for q in objects if q.find(CORE + 'mesh') is not None]
    wrappers = [q for q in objects if q.find(CORE + 'components') is not None]
    require(len(meshes) == 2 and len(wrappers) == 1 and
            not set(map(id, meshes)) & set(map(id, wrappers)), 'invalid assembly')
    wrapper = wrappers[0]
    components = wrapper.findall(CORE + 'components/' + CORE + 'component')
    require(len(components) == len(root.findall('.//' + CORE + 'component')) == 2,
            'unexpected component instances')
    require([q.get('objectid') for q in components] == [q.get('id') for q in meshes],
            'mesh instances changed or reordered')
    require(all(set(q.attrib) <= {'objectid', 'transform'} and len(q) == 0 and
                q.get('transform') in (None, IDENTITY) for q in components),
            'component pose changed')
    items = root.findall(CORE + 'build/' + CORE + 'item')
    require(len(items) == 1 and items[0].get('objectid') == wrapper.get('id'),
            'unexpected build instance')
    require(items[0].get('transform') == build_transform,
            'undeclared source plate placement')
    if build_transform is not None:
        placement = [float(q) for q in build_transform.split()]
        require(len(placement) == 12 and all(math.isfinite(q) for q in placement) and
                placement[:9] == [1,0,0,0,1,0,0,0,1],
                'invalid source plate placement; expected a finite translation')
    results = []
    for i, mesh in enumerate(meshes):
        require(mesh.get('pid') == material.get('id') and mesh.get('pindex') == str(i),
                'material assignment changed')
        # Delegate every mesh, relationship, container and vertex/face check to
        # the existing strict single-mesh parser after selecting ONE material.
        selected = copy.deepcopy(root)
        selected.attrib.pop(language, None)
        for title in selected.findall(CORE + 'metadata'): selected.remove(title)
        res = selected.find(CORE + 'resources')
        mat = res.find(CORE + 'basematerials')
        for j in reversed(range(len(mat))):
            if j != i: mat.remove(mat[j])
        for obj in list(res.findall(CORE + 'object')):
            if obj.get('id') != mesh.get('id'): res.remove(obj)
        target = res.find(CORE + 'object')
        target.set('pindex', '0')
        item = selected.find(CORE + 'build/' + CORE + 'item')
        item.set('objectid', target.get('id'))
        item.attrib.pop('transform', None)
        # Validate wrapper structure too; it must not smuggle in other children.
        require(set(wrapper.attrib) <= {'id', 'type', 'name'} and
                wrapper.get('type') == 'model' and
                [q.tag for q in wrapper] == [CORE + 'components'] and
                not wrapper[0].attrib and len(wrapper[0]) == 2 and
                all(q.tag == CORE + 'component' for q in wrapper[0]),
                'unsupported assembly wrapper')
        out = BytesIO()
        with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED) as z:
            for name, body in members.items():
                z.writestr(name, ET.tostring(selected) if name == '3D/3dmodel.model' else body)
        vertices, faces = read_model(BytesIO(out.getvalue()))
        results.append(dict(vertices=vertices, faces=faces,
                            color=material[i].get('displaycolor'),
                            name=mesh.get('name')))
    return results


def digest(values, fmt):
    return sha(b''.join(struct.pack(fmt, *row) for row in values))


def replay(recipe, source):
    result = []
    for part in recipe['parts']:
        previous = source[part['source_part']]
        shift = part['source_translation_mm']
        rotation = part.get('source_rotation', [[1,0,0],[0,1,0],[0,0,1]])
        require(rotation in ([[1,0,0],[0,1,0],[0,0,1]],
                             [[0,1,0],[-1,0,0],[0,0,1]]),
                'unsupported source registration')
        vertices = []
        for op in part['vertices']:
            require(set(op) in ({'source'}, {'literal'}), 'invalid vertex operation')
            if 'source' in op:
                index = op['source']
                require(type(index) is int and 0 <= index < len(previous['vertices']),
                        'source vertex outside range')
                original = previous['vertices'][index]
                registered = (original if rotation == [[1,0,0],[0,1,0],[0,0,1]]
                              else (original[1], -original[0], original[2]))
                vertices.append(tuple(a+b for a,b in zip(registered, shift)))
            else:
                vertices.append(tuple(op['literal']))
        result.append(dict(vertices=vertices, faces=[tuple(f) for f in part['faces']],
                           color=part['color'], name=part['name']))
    return result


def verify(root=ROOT):
    root = Path(root); base = root / 'development/shared-backs/kumiko-B2'
    manifest = json.loads((base / 'fronts.json').read_text())
    require(manifest['schema_version'] == 2 and
            manifest['status'] == 'development-integrations' and
            manifest['public_adoption'] is False and manifest['back_type'] == 'B2',
            'unexpected release scope')
    require([r['id'] for r in manifest['fronts']] == ['K1', 'K2'], 'unexpected front set')
    back = base.parent / 'B2/Back.3mf'
    require(sha(back.read_bytes()) == manifest['back_3mf_sha256'], 'B2 changed')
    interfaces = json.loads((base.parent / 'interfaces.json').read_text())
    require(manifest['back_3mf_sha256'] == next(
        r for r in interfaces['types'] if r['id'] == 'B2')['files']['3mf']['sha256'],
        'back interface changed')
    require(manifest['photo_room_mm'] == interfaces['common_interface']['photo_room_mm'],
            'photo room changed')
    public = {q['id']: q for q in json.loads(
        (root / 'website/downloads/catalog.json').read_text())['designs']
        if q['family'] == 'kumiko'}
    titles = {q['id']: q['title'] for q in json.loads(
        (root / 'website/kumiko/frames.json').read_text())}
    results = {}
    for row in manifest['fronts']:
        require(row['name'] == public[row['id']]['title'] == titles[row['id']] and
                row['baseline_archive'] == 'website/downloads/' + public[row['id']]['portable'],
                'public design identity or source archive changed')
        check = row['compact_review']; review_bytes = (base / check['path']).read_bytes()
        require(sha(review_bytes) == check['sha256'], 'compact review changed')
        review = json.loads(review_bytes)
        require(review['Front_sha256'] == row['sha256'] and
                review['Back_sha256'] == manifest['back_3mf_sha256'], 'review subjects changed')
        require(review['status'] == 'DIGITALLY_REVIEWED_DEVELOPMENT_PAIR' and
                review['source_mechanics_pass'] is True and review['appearance_pass'] is True and
                review['native_pass'] is True and review['public_assignments_changed'] is False,
                'current digital pair review incomplete')
        views_bytes = (base / row['views']).read_bytes()
        require(sha(views_bytes) == row['views_sha256'], 'preview record changed')
        views = json.loads(views_bytes)
        require(views['Front_3mf_sha256'] == row['sha256'] and
                views['Back_3mf_sha256'] == manifest['back_3mf_sha256'] and
                [q['name'] for q in views['views']] == ['Front', 'Oblique', 'Rear'],
                'preview subjects changed')
        provenance = views['renderer_provenance']
        require(views['actual_mesh_triangles'] is True and
                isinstance(provenance, list) and bool(provenance) and all(
                    isinstance(r, dict) and isinstance(r.get('path'), str) and
                    bool(r['path']) and isinstance(r.get('sha256'), str) and
                    len(r['sha256']) == 64 and all(q in '0123456789abcdef' for q in r['sha256'])
                    for r in provenance), 'missing actual-mesh preview provenance')
        for view in views['views']:
            for field in ('camera', 'rotation'):
                require(nonsingular_matrix(view[field]), 'invalid preview matrix')
            require(all(type(view[k]) is int and view[k] > 0 for k in ('width', 'height')),
                    'invalid preview dimensions')
            require(finite_matrix(view['bounds'], 2) and all(
                view['bounds'][0][i] < view['bounds'][1][i] for i in range(2)),
                'invalid preview bounds')
            require(view['path'] == f"views/{row['id']}-{view['name']}.webp" and
                    sha((base / view['path']).read_bytes()) == view['sha256'],
                    'preview changed')
        require(row['file'] == row['id'] + '-Front.3mf', 'unexpected model path')
        payload = (base / row['file']).read_bytes()
        require(sha(payload) == row['sha256'], 'Front changed')
        parts = read_parts(payload)
        baseline = (root / row['baseline_archive']).read_bytes()
        require(sha(baseline) == row['baseline_archive_sha256'], 'public baseline archive changed')
        with zipfile.ZipFile(BytesIO(baseline)) as z:
            raw = z.read('Universal/Front.3mf')
        require(sha(raw) == row['baseline_front_sha256'], 'public source Front changed')
        source = read_parts(raw, row['baseline_build_transform'])
        recipe_bytes = (base / row['recipe']).read_bytes()
        require(sha(recipe_bytes) == row['recipe_sha256'], 'source patch changed')
        reconstructed = replay(json.loads(recipe_bytes), source)
        require(len(parts) == len(reconstructed) == len(row['parts']) == 2,
                'part count changed')
        checks = []
        for actual, expected, frozen in zip(parts, reconstructed, row['parts']):
            require(digest(actual['vertices'], '<3d') == digest(expected['vertices'], '<3d') ==
                    frozen['vertices_float64_le_sha256'], 'ordered vertices changed')
            require(digest(actual['faces'], '<3q') == digest(expected['faces'], '<3q') ==
                    frozen['faces_int64_le_sha256'], 'ordered faces changed')
            require(actual['color'] == expected['color'] == frozen['color'], 'material changed')
            require(len(actual['vertices']) == frozen['vertices'] and
                    len(actual['faces']) == frozen['faces'], 'mesh counts changed')
            checks.append(surface_check(actual['vertices'], actual['faces']))
        back_x = {'K1': 0, 'K2': .375}[row['id']]
        require(row['installed_Front_transform'] == [[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1]] and
                row['installed_Back_transform'] == [[1,0,0,back_x],[0,1,0,0],[0,0,1,-6.4],[0,0,0,1]],
                'paired registration changed')
        require(row['nominal_film_bounds_mm'] == [-43+back_x,-27,43+back_x,27] and
                row['nominal_image_bounds_mm'] == [-24+back_x,-23,38+back_x,23] and
                row['photo_room_bounds_mm'] == [-43.15+back_x,-27.15,43.15+back_x,27.15],
                'film and back registration differ')
        results[row['id']] = checks
    return manifest, results


def export(destination, root=ROOT):
    manifest, results = verify(root)
    root = Path(root); base = root / 'development/shared-backs/kumiko-B2'
    destination = Path(destination).absolute()
    require(not destination.exists() and not destination.is_symlink(), 'choose a new output folder')
    destination.mkdir(parents=True)
    for row in manifest['fronts']:
        folder = destination / row['id']; folder.mkdir()
        payload = (base / row['file']).read_bytes()
        require(sha(payload) == row['sha256'], 'Front changed after verification')
        (folder / 'Front.3mf').write_bytes(payload)
        for i, part in enumerate(read_parts(payload)):
            write_stl(folder / f'Front-Color-{i+1:02}.stl', part['vertices'], part['faces'], f"{row['id']}-Front-{i+1}")
        back = base.parent / 'B2/Back.3mf'
        back_payload = back.read_bytes()
        require(sha(back_payload) == manifest['back_3mf_sha256'], 'B2 changed after verification')
        (folder / 'Back.3mf').write_bytes(back_payload)
        v, f = read_model(BytesIO(back_payload))
        write_stl(folder / 'Back.stl', v, f, 'B2-Back')
        require(sha((folder / 'Front.3mf').read_bytes()) == row['sha256'] and
                sha((folder / 'Back.3mf').read_bytes()) == manifest['back_3mf_sha256'],
                'exported model changed')
        (folder / 'Assembly.json').write_text(json.dumps(dict(
            id=row['id'], name=row['name'], back_type='B2', units='millimeter',
            Front=row['installed_Front_transform'], Back=row['installed_Back_transform'],
            film_bounds_mm=row['nominal_film_bounds_mm'],
            image_bounds_mm=row['nominal_image_bounds_mm'],
            photo_room_bounds_mm=row['photo_room_bounds_mm'],
            scope='development integration; public downloads unchanged'), indent=2)+'\n')
    return manifest, results


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--export', type=Path)
    args = parser.parse_args()
    data, results = export(args.export) if args.export else verify()
    print(f"PASS: {len(results)} Kumiko B2 fronts; exact source replay and both material surfaces checked.")
