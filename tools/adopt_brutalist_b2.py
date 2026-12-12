#!/usr/bin/env python3
# SPDX-License-Identifier: MIT
"""Install the ten reviewed B2 pairs in the existing public portable downloads.

Replays no CAD and changes no model geometry. Run the Bambu packager and download
normalizer afterwards, then rebuild the site to assemble collection ZIPs.
"""
import json
from pathlib import Path
import tempfile

from export_shared_fronts import verify, write_stl
from package_brutalist_bambu import PROCESS, deterministic_zip
from pack_notes import notes
from verify_shared_backs import ROOT, read_model, sha


def adopt(root=ROOT):
    root = Path(root)
    data, _ = verify(root)
    base = root / 'development/shared-backs'
    library = base / 'brutalist-B2'
    catalog_path = root / 'catalog/brutalist.json'
    catalog = json.loads(catalog_path.read_text())
    if [r['id'] for r in catalog['designs']] != [r['id'] for r in data['fronts']]:
        raise ValueError('catalog must contain exactly the ten reviewed integrations in order')
    frames = {f['id']: f for f in json.loads(
        (root / 'website/brutalist/frames.json').read_text())}
    back = (base / 'B2/Back.3mf').read_bytes()
    back_stl = (base / 'B2/Back.stl').read_bytes()
    interfaces_path = base / 'interfaces.json'
    interfaces = json.loads(interfaces_path.read_text())
    frozen_back = next(t for t in interfaces['types'] if t['id'] == 'B2')
    if sha(back_stl) != frozen_back['files']['stl']['sha256']:
        raise ValueError('reviewed B2 STL changed')
    pending = []
    with tempfile.TemporaryDirectory(prefix='brutalist-b2-adoption-') as folder:
        for row, record in zip(data['fronts'], catalog['designs']):
            if row['id'] != record['id']:
                raise ValueError('catalog order differs from reviewed integrations')
            model = library / row['file']
            front = model.read_bytes()
            if sha(front) != row['sha256'] or sha(back) != data['back_3mf_sha256']:
                raise ValueError('reviewed models changed after verification')
            vertices, faces = read_model(model)
            stl = Path(folder) / (row['id'] + '.stl')
            write_stl(stl, vertices, faces, row['id'] + '-Front')
            members = [('Universal/Front.3mf', front), ('Universal/Back.3mf', back),
                       ('STL/Front.stl', stl.read_bytes()), ('STL/Back.stl', back_stl)]
            content = members + [('README.txt', notes(record['name'], 'brutalist',
                'universal', True, 1, PROCESS, frames[row['id']]['loading'], True).encode()),
                ('PRINT-SETTINGS.json', json.dumps(PROCESS, indent=2).encode())]
            archive = deterministic_zip(content)
            pending.append((root / record['archive'], archive))
            record.update(archive_sha256=sha(archive),
                members=[{'name': n, 'sha256': sha(b)} for n, b in members],
                shared_back='B2', shared_back_geometry_sha256=sha(back_stl),
                reviewed_front_3mf_sha256=row['sha256'])
            if 'source_pair_sha256' in record:
                record['legacy_source_pair_sha256'] = record.pop('source_pair_sha256')
    catalog.update(revision='shared-B2-r01', shared_back={
        'name': 'B2', 'symbol': 'triangle', 'stl_sha256': sha(back_stl),
        'portable_3mf_sha256': sha(back)})
    # Prepare the complete cohort before replacing any existing download.
    for path, payload in pending:
        path.write_bytes(payload)
    catalog_path.write_text(json.dumps(catalog, indent=2) + '\n')
    data.update(status='collection-integrations', public_adoption=True)
    (library / 'fronts.json').write_text(json.dumps(data, indent=2) + '\n')
    interfaces.update(status='shared-reference', public_assignments={
        'brutalist-' + row['id']: 'B2' for row in data['fronts']})
    interfaces_path.write_text(json.dumps(interfaces, indent=2) + '\n')
    print('Installed all ten exact reviewed Fronts and the unchanged B2 Back in portable downloads.')


if __name__ == '__main__':
    adopt()
