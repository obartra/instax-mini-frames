#!/usr/bin/env python3
# SPDX-License-Identifier: MIT
"""Verify frozen prototype kits and camera-registered views; no CAD dependency."""
from pathlib import Path
import hashlib
import io
import json
import math
import zipfile
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
BACKS = {'G01': 'B2', 'G02': 'B2', 'G03': 'G03-existing-fitted',
         'G04': 'G04-existing-fitted', 'G05': 'B2', 'G06': 'Thin-Shared',
         'G07': 'Thin-Shared', 'G08': 'Thin-Shared'}
VIEWS = {'Front', 'Oblique', 'Opposed', 'Low', 'Rear'}
sha = lambda data: hashlib.sha256(data).hexdigest()


def indexed_mesh(path):
    """Literal indexed arrays; packaging, material labels and ZIP order may differ."""
    ns = '{http://schemas.microsoft.com/3dmanufacturing/core/2015/02}'
    with zipfile.ZipFile(path) as z:
        model = ET.fromstring(z.read('3D/3dmodel.model'))
    assert model.get('unit') == 'millimeter'
    vertices = [tuple(float(v.get(k)) for k in ('x','y','z')) for v in model.findall('.//'+ns+'vertex')]
    faces = [tuple(int(f.get(k)) for k in ('v1','v2','v3')) for f in model.findall('.//'+ns+'triangle')]
    return vertices, faces


def verify(root=ROOT):
    web = root / 'website'
    manifest = json.loads((root / 'catalog/greco-roman.json').read_text())
    frames = json.loads((web / 'greco-roman/frames.json').read_text())
    catalog = json.loads((web / 'downloads/catalog.json').read_text())
    rows = {r['id']: r for r in catalog['designs'] if r['family'] == 'greco-roman'}
    records = {r['id']: r for r in manifest['designs']}
    assert len(frames) == len(records) == len(rows) == 8
    assert {f['id'] for f in frames} == set(BACKS) == set(records) == set(rows)
    assert manifest['status'] == 'development-prototype'
    assert not manifest['physical_fit_accepted'] and not manifest['native_print_profile']
    assert manifest['new_custom_backs'] == 0
    back_hashes = {}
    canonical_b2 = indexed_mesh(root / "development/shared-backs/B2/Back.3mf")
    for frame in frames:
        id = frame['id']; record = records[id]; row = rows[id]
        assert frame['back_type'] == record['back_type'] == row['back_type'] == BACKS[id], id
        assert row['prototype'] and row['complete'] and not row['bambu'] and not row['settings'], id
        assert 'untested' in row['format_note'], id
        path = root / record['archive']
        assert path == web / 'downloads' / row['portable'], id
        assert sha(path.read_bytes()) == record['archive_sha256'], id
        with zipfile.ZipFile(path) as z:
            assert len(z.namelist()) == len(set(z.namelist())) == 7, id
            assert z.testzip() is None, id
            assert set(z.namelist()) == {m['name'] for m in record['members']}, id
            for member in record['members']:
                assert sha(z.read(member['name'])) == member['sha256'], (id, member['name'])
            assembly = json.loads(z.read('Assembly.json'))
            assert assembly == record['assembly'], id
            assert assembly['scale_percent'] == 100 and assembly['units'] == 'millimeter', id
            assert not assembly['native_print_profile'] and not assembly['physical_fit_accepted'], id
            if BACKS[id] == 'B2':
                assert indexed_mesh(io.BytesIO(z.read('Universal/Back.3mf'))) == canonical_b2, id
            assert assembly['back_type'] == BACKS[id] and assembly['entry'] == frame['loading'], id
            assert assembly['wide_white_border'] == frame['wide_white_border'], id
            assert assembly['Front_file'] == 'Universal/Front.3mf' and assembly['Back_file'] == 'Universal/Back.3mf', id
            for suffix in ('stl', '3mf'):
                folder = 'STL' if suffix == 'stl' else 'Universal'
                digest = sha(z.read(f'{folder}/Back.{suffix}'))
                key = (BACKS[id], suffix)
                if key in back_hashes: assert back_hashes[key] == digest, (id, key)
                back_hashes[key] = digest
            assert b'Physical fit and print finish are untested' in z.read('README.txt'), id
        assert set(frame['views']) == VIEWS, id
        for view in frame['views'].values():
            assert sha((web / 'greco-roman' / view['src']).read_bytes()) == view['sha256'], id
            c = view['camera']; overlay = view['overlay']; width, height = overlay['raster_size']
            assert (width, height) == (800, 800), id
            # Independently project the declared film and image coordinates. This
            # catches stale camera bounds, reversed axes and mismatched outlines.
            fw, fh = assembly['film_dimensions_mm']; cx, cy = assembly['film_center_xy_mm']
            image = assembly['film_image_bounds_mm']
            if image is None:
                image = [-23, -38, 23, 24] if frame['wide_white_border'] == 'top' else [-23, -24, 23, 38]
            for key, bounds in [('sheet', [cx-fw/2, cy-fh/2, cx+fw/2, cy+fh/2]), ('image', image)]:
                x0, y0, x1, y1 = bounds
                world = [(x0,y0),(x1,y0),(x1,y1),(x0,y1),(x0,y0)]
                assert len(overlay[key]) == len(world), id
                lo, hi = c['bounds_mm']; rotation = c['rotation']
                for (x,y), point in zip(world, overlay[key]):
                    xyz = [x,y,c['photo_plane_z_mm']]
                    u,v = [sum(a*b for a,b in zip(axis,xyz)) for axis in rotation[:2]]
                    expected = [(u-lo[0])/(hi[0]-lo[0])*width, (hi[1]-v)/(hi[1]-lo[1])*height]
                    assert all(math.isclose(a,b,abs_tol=0.00001) for a,b in zip(expected,point)), (id,key)
    assert len(back_hashes) == 8  # Four back geometries, in two file formats.
    for item in manifest['evidence']:
        assert sha((root/item['path']).read_bytes()) == item['sha256'], item['path']
    evidence = manifest['validation_archive']
    path = root / evidence['path']
    assert sha(path.read_bytes()) == evidence['sha256']
    with zipfile.ZipFile(path) as z:
        assert z.testzip() is None
        assert len(z.namelist()) == len(set(z.namelist())) == len(evidence['members'])
        assert set(z.namelist()) == {m['name'] for m in evidence['members']}
        for member in evidence['members']:
            assert sha(z.read(member['name'])) == member['sha256'], member['name']
    print('PASS: Greco-Roman eight prototype kits, four assigned backs, 40 views, camera overlays and frozen evidence.')


if __name__ == '__main__':
    verify()
