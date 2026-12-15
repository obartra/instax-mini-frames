#!/usr/bin/env python3
# SPDX-License-Identifier: MIT
"""Rebuild each staged standard Front from its frozen public source and patch recipe."""
import importlib.util
import argparse
import json
from pathlib import Path
import struct
import tempfile
import zipfile
import xml.etree.ElementTree as ET

from verify_shared_backs import ROOT, read_model, require, sha


def read_generated(path):
    # The patch writer emits a valid minimal 3MF without the basematerial
    # required by our stricter reference-back reader. Decode it independently.
    ns = '{http://schemas.microsoft.com/3dmanufacturing/core/2015/02}'
    with zipfile.ZipFile(path) as archive:
        tree = ET.fromstring(archive.read('3D/3dmodel.model'))
    require(tree.get('unit') == 'millimeter', 'regenerated units changed')
    objects = tree.findall(ns + 'resources/' + ns + 'object')
    items = tree.findall(ns + 'build/' + ns + 'item')
    require(len(objects) == len(items) == 1 and
            items[0].get('objectid') == objects[0].get('id') and
            'transform' not in items[0].attrib and
            not objects[0].findall(ns + 'components'), 'regenerated instance changed')
    meshes = objects[0].findall(ns + 'mesh')
    require(len(meshes) == 1, 'regenerated mesh count changed')
    vertices = [tuple(float(v.get(k)) for k in 'xyz')
                for v in meshes[0].findall(ns + 'vertices/' + ns + 'vertex')]
    faces = [tuple(int(f.get(k)) for k in ('v1', 'v2', 'v3'))
             for f in meshes[0].findall(ns + 'triangles/' + ns + 'triangle')]
    return vertices, faces


def verify(root=ROOT, source_root=None):
    root = Path(root)
    source_root = Path(source_root) if source_root is not None else root
    base = root / 'development/shared-backs/brutalist-standard'
    bundle = base / 'source-patches'
    spec = importlib.util.spec_from_file_location('standard_source_patches', bundle / 'regenerate.py')
    helper = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(helper)
    fronts = json.loads((base / 'fronts.json').read_text())
    patches = json.loads((bundle / 'manifest.json').read_text())
    require(patches['baseline_geometry_commit'] == fronts['baseline_commit'],
            'patch baseline differs from staged Fronts')
    require([r['id'] for r in patches['frames']] == [r['id'] for r in fronts['fronts']],
            'patch set differs from staged Fronts')
    results = []
    with tempfile.TemporaryDirectory(prefix='standard-source-regeneration-') as folder:
        out = Path(folder)
        for row in fronts['fronts']:
            source = base / row['file']
            require(sha(source.read_bytes()) == row['sha256'], 'staged Front changed')
            report = helper.regenerate(source_root, bundle, row['id'], out)
            generated = out / (row['id'] + '-Front.3mf')
            for path in (source, generated):
                vertices, faces = read_model(path) if path == source else read_generated(path)
                require(sha(b''.join(struct.pack('<3d', *v) for v in vertices)) ==
                        row['vertices_float64_le_sha256'], 'regenerated vertex drift')
                require(sha(b''.join(struct.pack('<3q', *f) for f in faces)) ==
                        row['faces_int64_le_sha256'], 'regenerated face drift')
            results.append({'id': row['id'], 'ordered_geometry_matches_staged': True,
                            'regenerated_3mf_sha256': report['saved_3mf_sha256']})
    return results


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--source-repo', type=Path,
                        help='checkout containing the immutable baseline public archives')
    args = parser.parse_args()
    print(json.dumps({'scope': 'source-specific geometry regeneration; no fit requalification',
                      'results': verify(source_root=args.source_repo)}, indent=2))
