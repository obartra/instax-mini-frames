#!/usr/bin/env python3
# SPDX-License-Identifier: MIT
"""Check frozen development backs without a CAD kernel or mesh repair.

This verifies file integrity, literal precision and indexed surface topology.
It does not prove a front fits, a mesh has no self-intersections, or a print works.
"""
from collections import defaultdict
from fractions import Fraction
from pathlib import Path
import hashlib
import json
import math
import struct
import sys
import xml.etree.ElementTree as ET
import zipfile

CORE = '{http://schemas.microsoft.com/3dmanufacturing/core/2015/02}'
OPC = '{http://schemas.openxmlformats.org/package/2006/relationships}'
CONTENT = '{http://schemas.openxmlformats.org/package/2006/content-types}'
ROOT = Path(__file__).resolve().parents[1]


def require(condition, message):
    if not condition:
        raise ValueError(message)


def sha(data):
    return hashlib.sha256(data).hexdigest()


def read_model(path):
    """Accept only the reference format: one mm mesh and an identity build."""
    with zipfile.ZipFile(path) as archive:
        names = archive.namelist()
        require(len(names) == len(set(names)), 'duplicate ZIP members')
        require(set(names) == {'[Content_Types].xml', '_rels/.rels',
                               '3D/3dmodel.model'}, 'unexpected 3MF members')
        require(archive.testzip() is None, '3MF CRC failure')
        relationships = ET.fromstring(archive.read('_rels/.rels'))
        require(relationships.tag == OPC + 'Relationships' and len(relationships) == 1,
                'expected one root model relationship')
        relationship = relationships[0]
        require(relationship.tag == OPC + 'Relationship' and
                relationship.get('Type') == 'http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel' and
                relationship.get('Target') in ('/3D/3dmodel.model', '3D/3dmodel.model') and
                relationship.get('TargetMode', 'Internal') == 'Internal' and
                bool(relationship.get('Id')), 'invalid root model relationship')
        content = ET.fromstring(archive.read('[Content_Types].xml'))
        require(content.tag == CONTENT + 'Types' and len(content) == 2,
                'unexpected content type declarations')
        defaults = {v.get('Extension'): v.get('ContentType') for v in content
                    if v.tag == CONTENT + 'Default'}
        require(defaults == {
            'rels': 'application/vnd.openxmlformats-package.relationships+xml',
            'model': 'application/vnd.ms-package.3dmanufacturing-3dmodel+xml'},
            'invalid 3MF content types')
        model = ET.fromstring(archive.read('3D/3dmodel.model'))
    require(model.tag == CORE + 'model' and model.get('unit') == 'millimeter',
            '3MF must use millimeters')
    require(set(model.attrib) == {'unit'}, 'unsupported model attributes')
    require([child.tag for child in model] == [CORE + 'resources', CORE + 'build'],
            'expected exactly one resources and build container')
    resources = model.find(CORE + 'resources')
    require(resources is not None, 'missing resources')
    objects = resources.findall(CORE + 'object')
    materials = resources.findall(CORE + 'basematerials')
    require(len(materials) == 1 and len(resources) == len(objects) + 1 and
            len(materials[0]) == 1 and materials[0][0].tag == CORE + 'base',
            'unsupported resources or material structure')
    ids = [r.get('id') for r in resources]
    require(all(i and i.isascii() and i.isdecimal() and int(i) > 0 and
                i == str(int(i)) for i in ids) and
            len(set(ids)) == len(ids), 'invalid or duplicate resource IDs')
    require(set(materials[0].attrib) == {'id'} and
            set(materials[0][0].attrib) == {'name', 'displaycolor'} and
            len(materials[0][0]) == 0, 'unsupported material attributes')
    require(len(objects) in (1, 2), 'expected a mesh with an optional assembly wrapper')
    require(len({o.get('id') for o in objects}) == len(objects), 'duplicate object IDs')
    require(all(o.get('type') == 'model' for o in objects), 'object is not a printable model')
    require(all(set(o.attrib) <= {'id', 'type', 'name', 'pid', 'pindex'} for o in objects),
            'unsupported object attributes')
    meshes = [o for o in objects if o.find(CORE + 'mesh') is not None]
    require(len(meshes) == 1 and len(model.findall('.//' + CORE + 'mesh')) == 1,
            'expected one mesh')
    obj = meshes[0]
    require([c.tag for c in obj] == [CORE + 'mesh'] and
            obj.get('pid') == materials[0].get('id') and obj.get('pindex') == '0',
            'unsupported mesh object structure or material')
    require(obj.find(CORE + 'components') is None, 'mesh object also contains components')
    build_id = obj.get('id')
    components = model.findall('.//' + CORE + 'component')
    if len(objects) == 2:
        wrapper = next(o for o in objects if o is not obj)
        require([c.tag for c in wrapper] == [CORE + 'components'] and
                all(c.tag == CORE + 'component' for c in wrapper[0]),
                'unsupported assembly structure')
        own = wrapper.findall('./' + CORE + 'components/' + CORE + 'component')
        require(len(own) == len(components) == 1 and own[0].get('objectid') == obj.get('id'),
                'assembly must contain the mesh exactly once')
        require(set(own[0].attrib) <= {'objectid', 'transform'} and len(own[0]) == 0,
                'unsupported component attributes')
        require(own[0].get('transform') in (None, '1 0 0 0 1 0 0 0 1 0 0 0'),
                'component transform would change the reference pose')
        build_id = wrapper.get('id')
    else:
        require(not components, 'unexpected components')
    items = model.findall('./' + CORE + 'build/' + CORE + 'item')
    require(not model.find(CORE + 'build').attrib, 'unsupported build attributes')
    require(len(items) == len(model.find(CORE + 'build')) == 1 and
            len(items[0]) == 0 and items[0].get('objectid') == build_id,
            'build must reference the mesh')
    require(set(items[0].attrib) <= {'objectid', 'transform', 'printable'},
            'unsupported build item attributes')
    require(items[0].get('transform') in (None, '1 0 0 0 1 0 0 0 1 0 0 0'),
            'build transform would change the reference pose')
    require(items[0].get('printable', '1') == '1', 'build item is not printable')
    mesh = obj.find(CORE + 'mesh')
    require([c.tag for c in mesh] == [CORE + 'vertices', CORE + 'triangles'],
            'expected exactly one vertices and triangles container')
    require(not mesh.attrib and not mesh[0].attrib and not mesh[1].attrib,
            'unsupported mesh container attributes')
    require(all(v.tag == CORE + 'vertex' and set(v.attrib) == set('xyz') and len(v) == 0
                for v in mesh[0]), 'unsupported vertex structure')
    require(all(t.tag == CORE + 'triangle' and set(t.attrib) == {'v1', 'v2', 'v3'} and
                len(t) == 0 for t in mesh[1]), 'unsupported triangle structure')
    vertices = [tuple(float(v.attrib[k]) for k in 'xyz')
                for v in mesh.findall('./' + CORE + 'vertices/' + CORE + 'vertex')]
    faces = [tuple(int(t.attrib[k]) for k in ('v1', 'v2', 'v3'))
             for t in mesh.findall('./' + CORE + 'triangles/' + CORE + 'triangle')]
    return vertices, faces


def read_ascii_stl(path):
    """Read the precision-preserving format; binary32 STL is not interchangeable."""
    lines = iter(line.strip() for line in Path(path).read_text('ascii').splitlines()
                 if line.strip())
    require(next(lines, '').split()[:1] == ['solid'], 'expected ASCII STL')
    triangles = []
    for line in lines:
        if line.split()[:1] == ['endsolid']:
            require(next(lines, None) is None, 'trailing STL content')
            require(bool(triangles), 'empty STL')
            return triangles
        fields = line.split()
        require(fields[:2] == ['facet', 'normal'] and len(fields) == 5,
                'invalid STL facet')
        require(all(math.isfinite(float(x)) for x in fields[2:]), 'nonfinite normal')
        require(next(lines, '') == 'outer loop', 'missing STL loop')
        triangle = []
        for _ in range(3):
            fields = next(lines, '').split()
            require(len(fields) == 4 and fields[0] == 'vertex', 'invalid STL vertex')
            vertex = tuple(float(x) for x in fields[1:])
            require(all(math.isfinite(x) for x in vertex), 'nonfinite STL vertex')
            triangle.append(vertex)
        require(next(lines, '') == 'endloop' and next(lines, '') == 'endfacet',
                'incomplete STL facet')
        triangles.append(tuple(triangle))
    raise ValueError('missing STL endsolid')


def surface_check(vertices, faces):
    """Require one closed, oriented 2-manifold surface, including vertex links.

    Degeneracy uses exact rational values of the stored binary64 coordinates.
    No vertex welding, sliver threshold, facet removal or geometry repair occurs.
    """
    require(bool(vertices) and bool(faces), 'empty mesh')
    require(all(len(v) == 3 and all(math.isfinite(x) for x in v) for v in vertices),
            'invalid mesh coordinates')
    exact = [tuple(Fraction(x) for x in v) for v in vertices]
    edges = defaultdict(list)
    links = [defaultdict(list) for _ in vertices]
    unique_faces = set()
    volume_terms = []
    for index, face in enumerate(faces):
        require(len(face) == 3 and all(type(i) is int and 0 <= i < len(vertices)
                                      for i in face), 'invalid triangle index')
        require(len(set(face)) == 3, 'repeated triangle vertex')
        key = tuple(sorted(face))
        require(key not in unique_faces, 'duplicate face')
        unique_faces.add(key)
        a, b, c = (exact[i] for i in face)
        u, v = [b[k] - a[k] for k in range(3)], [c[k] - a[k] for k in range(3)]
        cross = (u[1]*v[2] - u[2]*v[1], u[2]*v[0] - u[0]*v[2],
                 u[0]*v[1] - u[1]*v[0])
        require(any(cross), 'exact zero-area face')
        af, bf, cf = (vertices[i] for i in face)
        volume_terms.append(af[0]*(bf[1]*cf[2]-bf[2]*cf[1]) +
                            af[1]*(bf[2]*cf[0]-bf[0]*cf[2]) +
                            af[2]*(bf[0]*cf[1]-bf[1]*cf[0]))
        for x, y in zip(face, face[1:] + face[:1]):
            edges[tuple(sorted((x, y)))].append((index, x, y))
        for center, x, y in ((face[0], face[1], face[2]),
                             (face[1], face[2], face[0]),
                             (face[2], face[0], face[1])):
            links[center][x].append(y)
            links[center][y].append(x)
    adjacent = [[] for _ in faces]
    for uses in edges.values():
        require(len(uses) == 2, 'open or nonmanifold edge')
        p, q = uses
        require(p[1:] == q[1:][::-1], 'inconsistent edge winding')
        adjacent[p[0]].append(q[0])
        adjacent[q[0]].append(p[0])

    def connected(graph, first):
        seen, pending = {first}, [first]
        while pending:
            for other in graph[pending.pop()]:
                if other not in seen:
                    seen.add(other)
                    pending.append(other)
        return len(seen) == len(graph)

    require(connected(adjacent, 0), 'multiple disconnected surfaces')
    for link in links:
        require(bool(link), 'unused vertex')
        require(all(len(neighbors) == 2 for neighbors in link.values()),
                'nonmanifold vertex link')
        require(connected(link, next(iter(link))), 'disconnected vertex link')
    volume = math.fsum(volume_terms) / 6
    require(math.isfinite(volume) and volume > 0, 'inward or invalid signed volume')
    return {'vertices': len(vertices), 'faces': len(faces), 'surface_components': 1,
            'closed_oriented_manifold': True, 'exact_zero_area_faces': 0,
            'signed_volume_mm3': volume}


def verify(root=ROOT):
    base = Path(root) / 'development/shared-backs'
    manifest = json.loads((base / 'interfaces.json').read_text())
    require(manifest['schema_version'] == 1 and manifest['units'] == 'millimeter',
            'unsupported manifest')
    require(manifest['status'] == 'shared-reference' and
            manifest['public_assignments'] == {
                f'brutalist-B{i:02}': 'B2' for i in range(1, 11)},
            'unexpected public assignments')
    require([row['id'] for row in manifest['types']] == ['A1', 'B2'],
            'expected A1 and B2 once each')
    results = {}
    for row in manifest['types']:
        paths = {}
        for ext in ('3mf', 'stl'):
            record = row['files'][ext]
            require(record['path'] == row['id'] + '/Back.' + ext, 'unexpected asset path')
            path = base / record['path']
            require(sha(path.read_bytes()) == record['sha256'], 'file checksum mismatch')
            paths[ext] = path
        vertices, faces = read_model(paths['3mf'])
        expected = row['mesh']
        require(len(vertices) == expected['vertices'] and len(faces) == expected['faces'],
                'mesh count mismatch')
        for values, fmt, field in ((vertices, '<3d', 'vertices_float64_le_sha256'),
                                   (faces, '<3q', 'faces_int64_le_sha256')):
            require(sha(b''.join(struct.pack(fmt, *v) for v in values)) == expected[field],
                    'ordered geometry digest mismatch')
        stats = surface_check(vertices, faces)
        bounds = [[op(v[k] for v in vertices) for k in range(3)] for op in (min, max)]
        require(bounds == expected['print_bounds_mm'] and bounds[0][2] == 0 and
                bounds[1][2] == 8, 'print bounds mismatch')
        triangles = read_ascii_stl(paths['stl'])
        require(triangles == [tuple(vertices[i] for i in face) for face in faces],
                'STL triangles differ from the literal 3MF source')
        views = json.loads((base / row['id'] / 'views.json').read_text())
        require(views['source'] == {'path': 'Back.3mf',
                                   'sha256': row['files']['3mf']['sha256']},
                'view source differs from the reference model')
        require([v['name'] for v in views['views']] == ['Inside', 'Rear'],
                'expected inside and rear views')
        for view in views['views']:
            require(view['path'] == view['name'] + '.jpg', 'unexpected view path')
            require(sha((base / row['id'] / view['path']).read_bytes()) == view['sha256'],
                    'view image checksum mismatch')
        results[row['id']] = stats
    return results


def verify_profiles(root=ROOT):
    """Check immutable tooling operands separately from printable back models."""
    base = Path(root) / 'development/shared-backs/canonical-snap'
    manifest = json.loads((base / 'profiles.json').read_text())
    require(manifest['schema_version'] == 1 and manifest['units'] == 'millimeter' and
            manifest['status'] == 'engineering-operands-not-print-models',
            'unsupported profile manifest')
    require([row['id'] for row in manifest['profiles']] == ['Socket', 'Peg'],
            'expected Socket and Peg once each')
    interface = json.loads((base.parent / 'interfaces.json').read_text())['common_interface']
    require(manifest['socket_origin_installed_z_mm'] ==
            interface['socket_origin_installed_z_mm'] == -2.8 and
            manifest['socket_ceiling_nominal_installed_z_mm'] ==
            interface['socket_ceiling_installed_z_mm'] == 1.9 and
            manifest['peg_origin_print_z_mm'] == 0 and
            manifest['peg_full_height_mm'] == interface['peg_full_height_mm'] == 8 and
            manifest['peg_print_to_installed_translation_mm'] ==
            interface['print_to_installed_translation_mm'] == [0, 0, -6.4],
            'canonical profile placement contract mismatch')
    results = {}
    for row in manifest['profiles']:
        require(row['role'] == {'Socket': 'negative-cavity-cutter',
                                'Peg': 'positive-split-peg-reference'}[row['id']],
                'canonical profile role mismatch')
        require(row['file']['path'] == row['id'] + '.3mf', 'unexpected profile path')
        path = base / row['file']['path']
        require(sha(path.read_bytes()) == row['file']['sha256'], 'profile checksum mismatch')
        vertices, faces = read_model(path)
        expected = row['mesh']
        require(len(vertices) == expected['vertices'] and len(faces) == expected['faces'],
                'profile mesh count mismatch')
        for values, fmt, field in ((vertices, '<3d', 'vertices_float64_le_sha256'),
                                   (faces, '<3q', 'faces_int64_le_sha256')):
            require(sha(b''.join(struct.pack(fmt, *v) for v in values)) == expected[field],
                    'profile ordered geometry digest mismatch')
        bounds = [[op(v[k] for v in vertices) for k in range(3)] for op in (min, max)]
        require(bounds == expected['bounds_mm'], 'profile bounds mismatch')
        if row['id'] == 'Socket':
            require(manifest['socket_actual_translated_ceiling_float64'] ==
                    bounds[1][2] + manifest['socket_origin_installed_z_mm'],
                    'canonical socket actual ceiling mismatch')
        else:
            require(bounds[0][2] == 0 and bounds[1][2] == manifest['peg_full_height_mm'],
                    'canonical full peg height mismatch')
        results[row['id']] = surface_check(vertices, faces)
    return results


if __name__ == '__main__':
    try:
        print(json.dumps({'scope': 'development-back-files-and-canonical-operands-only',
                          'results': verify(), 'profiles': verify_profiles()}, indent=2))
    except (ValueError, KeyError, ET.ParseError, zipfile.BadZipFile) as error:
        print(f'FAIL: {error}', file=sys.stderr)
        sys.exit(1)
