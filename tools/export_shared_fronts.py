#!/usr/bin/env python3
# SPDX-License-Identifier: MIT
"""Verify reviewed B2 integrations, optionally export lossless paired STL/3MF files.

This checks frozen files and topology, not CAD fit or native toolpaths. It never
changes collection downloads. No third-party packages are required.
"""
import argparse
import json
from pathlib import Path
import struct
import zipfile

from verify_shared_backs import ROOT, read_model, require, sha, surface_check


def verify(root=ROOT):
    root = Path(root)
    base = root / 'development/shared-backs/brutalist-B2'
    data = json.loads((base / 'fronts.json').read_text())
    adopted = data['public_adoption']
    require(data['schema_version'] == 1 and type(adopted) is bool and
            data['status'] == ('collection-integrations' if adopted else
                               'development-integrations'), 'unexpected integration scope')
    require(data['back_type'] == 'B2', 'unexpected back type')
    back = base.parent / 'B2/Back.3mf'
    interfaces = json.loads((base.parent / 'interfaces.json').read_text())
    frozen_back = next(row for row in interfaces['types'] if row['id'] == 'B2')
    require(sha(back.read_bytes()) == data['back_3mf_sha256'] ==
            frozen_back['files']['3mf']['sha256'], 'shared B2 back changed')
    require(data['photo_room_mm'] == interfaces['common_interface']['photo_room_mm'],
            'photo-room contract changed')
    ids = [row['id'] for row in data['fronts']]
    require(ids == [f'B{i:02}' for i in range(1, 11)], 'unexpected integration set')
    require(data['excluded'] == {}, 'unexpected excluded integration')
    require({p.name for p in base.glob('*-Front.3mf')} ==
            {r['file'] for r in data['fronts']}, 'unindexed Front model')
    review_record = data['compact_review']
    require(review_record['path'] == 'review.json', 'unexpected review path')
    review_path = base / review_record['path']
    require(sha(review_path.read_bytes()) == review_record['sha256'],
            'compact review checksum mismatch')
    review = json.loads(review_path.read_text())
    require(review['baseline_commit'] == data['baseline_commit'] and
            review['back_3mf_sha256'] == data['back_3mf_sha256'] and
            review['public_assignments_changed'] is False,
            'compact review scope mismatch')
    require(review['completed_integrations'] == [
        {'id': r['id'], 'front_3mf_sha256': r['sha256'],
         'native_paths_sha256': r['native_paths_sha256']} for r in data['fronts']],
        'compact review model bindings mismatch')
    preview = json.loads((base / 'views.json').read_text())
    require([r['id'] for r in preview['records']] == ids, 'preview set mismatch')
    for model, images in zip(data['fronts'], preview['records']):
        require(images['Front_3mf_sha256'] == model['sha256'] and
                images['Back_3mf_sha256'] == data['back_3mf_sha256'],
                'preview model binding mismatch')
        require([v['name'] for v in images['views']] == ['Oblique', 'Rear', 'Exploded'],
                'preview view set mismatch')
        for image in images['views']:
            require(image['path'] == f"views/{model['id']}-{image['name']}.webp" and
                    sha((base / image['path']).read_bytes()) == image['sha256'],
                    'preview image changed')
    public = {row['id']: row for row in json.loads(
        (root / 'catalog/brutalist.json').read_text())['designs']}
    results = {}
    for row in data['fronts']:
        require(row['file'] == row['id'] + '-Front.3mf', 'unexpected Front path')
        path = base / row['file']
        require(sha(path.read_bytes()) == row['sha256'], 'Front checksum mismatch')
        vertices, faces = read_model(path)
        require(len(vertices) == row['vertices'] and len(faces) == row['faces'],
                'Front mesh count mismatch')
        for values, fmt, field in ((vertices, '<3d', 'vertices_float64_le_sha256'),
                                    (faces, '<3q', 'faces_int64_le_sha256')):
            require(sha(b''.join(struct.pack(fmt, *v) for v in values)) == row[field],
                    'Front ordered geometry changed')
        record = public[row['id']]
        require(row['baseline_archive'] == record['archive'], 'baseline archive changed')
        with zipfile.ZipFile(root / record['archive']) as archive:
            if adopted:
                require(sha(archive.read('Universal/Front.3mf')) == row['sha256'] and
                        sha(archive.read('Universal/Back.3mf')) == data['back_3mf_sha256'],
                        'public download differs from its reviewed B2 pair')
                require(record['shared_back'] == 'B2', 'public back assignment changed')
            else:
                require(sha(archive.read('Universal/Front.3mf')) ==
                        row['baseline_front_sha256'], 'published baseline Front changed')
        require(row['print_to_installed_transforms'] ==
                record['print_to_installed_transforms'], 'assembly pose changed')
        front_pose = row['print_to_installed_transforms']['Front']
        back_pose = row['print_to_installed_transforms']['Back']
        expected = [r[:] for r in front_pose]
        expected[2][3] -= 6.4
        require(back_pose == expected, 'Front/Back relative pose changed')
        results[row['id']] = surface_check(vertices, faces)
    return data, results


def write_stl(path, vertices, faces, name):
    """ASCII round-trip float64; do not weld, simplify or binary32-round vertices."""
    with path.open('x', encoding='ascii', newline='\n') as stream:
        stream.write(f'solid {name}\n')
        for face in faces:
            # STL normals are advisory. A zero normal makes readers calculate it
            # from the retained winding rather than introducing rounded normals.
            stream.write('facet normal 0 0 0\nouter loop\n')
            for index in face:
                stream.write('vertex ' + ' '.join(repr(q) for q in vertices[index]) + '\n')
            stream.write('endloop\nendfacet\n')
        stream.write(f'endsolid {name}\n')


def export(destination, root=ROOT):
    data, results = verify(root)
    root = Path(root)
    base = root / 'development/shared-backs/brutalist-B2'
    destination = Path(destination).absolute()
    require(not destination.exists() and not destination.is_symlink(),
            'export destination must not already exist')
    destination = destination.resolve()
    destination.mkdir(parents=True)
    back = base.parent / 'B2/Back.3mf'
    exported = json.loads(json.dumps(data))
    exported['status'] = 'matched-pair-export'
    for row in exported['fronts']:
        row['source_file'] = row['file']
        row['file'] = row['id'] + '/Front.3mf'
        row['back_file'] = row['id'] + '/Back.3mf'
    for row in data['fronts']:
        folder = destination / row['id']
        folder.mkdir()
        for part, source in [('Front', base / row['file']), ('Back', back)]:
            expected = row['sha256'] if part == 'Front' else data['back_3mf_sha256']
            payload = source.read_bytes()
            require(sha(payload) == expected, 'source changed after verification')
            target = folder / (part + '.3mf')
            with target.open('xb') as stream:
                stream.write(payload)
            vertices, faces = read_model(target)
            write_stl(folder / (part + '.stl'), vertices, faces, row['id'] + '-' + part)
            require(sha(target.read_bytes()) == expected, 'exported model changed')
        with (folder / 'Assembly.json').open('x') as stream:
            stream.write(json.dumps({
            'id': row['id'], 'name': row['name'], 'back_type': 'B2',
            'units': 'millimeter',
            'print_to_installed_transforms': row['print_to_installed_transforms'],
            'scope': ('current collection B2 pair' if data['public_adoption'] else
                      'development integration; public downloads are unchanged'),
            }, indent=2) + '\n')
    with (destination / 'fronts.json').open('x') as stream:
        stream.write(json.dumps(exported, indent=2) + '\n')
    review = (base / data['compact_review']['path']).read_bytes()
    require(sha(review) == data['compact_review']['sha256'],
            'compact review changed after verification')
    with (destination / 'review.json').open('xb') as stream:
        stream.write(review)
    return data, results


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--export', type=Path, help='new output folder for paired STL/3MF files')
    args = parser.parse_args()
    if args.export:
        manifest, results = export(args.export)
    else:
        manifest, results = verify()
    print(json.dumps({'scope': 'reviewed Front file integrity and surface topology only',
                      'public_adoption': manifest['public_adoption'], 'results': results}, indent=2))
