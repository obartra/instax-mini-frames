#!/usr/bin/env python3
# SPDX-License-Identifier: MIT
"""Give every download ZIP the same notes and the same layout. Standard library only.

Model bytes are never changed. Each ZIP gets its README.txt rewritten from
tools/pack_notes.py. Brutalist universal ZIPs also take the folder layout the other
collections use (Universal/ and STL/) and gain a PRINT-SETTINGS.json.

Usage: python3 tools/normalize_downloads.py [--check]

With --check nothing is written and the run fails if any ZIP is out of date.
"""
from io import BytesIO
from pathlib import Path
import hashlib, json, re, sys, zipfile
from pack_notes import notes, settings_notes
from package_brutalist_bambu import PROCESS, deterministic_zip

ROOT = Path(__file__).resolve().parents[1]
DL = ROOT / 'website/downloads'
sha = lambda b: hashlib.sha256(b).hexdigest()
slug = lambda s: re.sub('[^a-z0-9]+', '-', s.lower()).strip('-')
OLD_BRUTALIST = re.compile(r'^B\d\d-.*-(Front|Back)\.(3mf|stl)$')


def members(path):
    with zipfile.ZipFile(path) as z:
        return [(n, z.read(n)) for n in z.namelist() if not n.endswith('/')]


def main():
    catalog = json.loads((DL / 'catalog.json').read_text())
    manifest_path = ROOT / 'catalog/brutalist.json'; manifest = json.loads(manifest_path.read_text())
    loading = {}
    for family in ('kumiko', 'space-age', 'brutalist'):
        for frame in json.loads((ROOT / 'website' / family / 'frames.json').read_text()): loading[(family, frame['id'])] = frame.get('loading')
    changed = 0; check = '--check' in sys.argv; stale = []
    def put(path, data):
        # Compare contents, not ZIP bytes: compression output varies between zlib builds.
        nonlocal changed
        if path.exists() and members(path) == members(BytesIO(data)): return
        if check: stale.append(str(path.relative_to(ROOT)))
        else: path.write_bytes(data); changed += 1
    for row in catalog['designs']:
        family = row['family']
        # Prototype kits have scoped diagnostic notes, not recommended printer presets.
        # Their exact members and notes are checked by verify_grecoroman_assets.
        if row.get('prototype'): continue
        if family not in loading and not any(k[0] == family for k in loading): continue
        if row['portable'].startswith('https:'): continue
        entry = loading[(family, row['id'])]; shared = family == 'brutalist'
        universal = members(DL / row['portable'])
        if shared:  # same layout as the other collections
            renamed = []
            for name, data in universal:
                m = OLD_BRUTALIST.match(name)
                if m: name = ('Universal/' if m[2] == '3mf' else 'STL/') + f'{m[1]}.{m[2]}'
                if name != 'SHA256SUMS': renamed.append((name, data))
            order = ['Universal/Front.3mf', 'Universal/Back.3mf', 'STL/Front.stl', 'STL/Back.stl']
            models = dict(renamed); assert all(n in models for n in order)
            universal = [(n, models[n]) for n in order] + [('README.txt', b''), ('PRINT-SETTINGS.json', json.dumps(PROCESS, indent=2).encode())]
        names = [n for n, _ in universal]
        has_back = any(n.endswith('/Back.3mf') for n in names)
        colors = max(1, sum(1 for n in names if re.match(r'STL/Front-Color-\d+\.stl$', n)))
        packs = [('universal', DL / row['portable'], universal)]
        if row['bambu']: packs.append(('bambu', DL / row['bambu'], members(DL / row['bambu'])))
        for kind, path, content in packs:
            settings = json.loads(dict(content)['PRINT-SETTINGS.json'])
            text = notes(row['title'], family, kind, has_back, colors, settings, entry, shared, 'MATERIALS.json' in dict(content)).encode()
            content = [(n, text if n == 'README.txt' else d) for n, d in content]
            assert sum(n == 'README.txt' for n, _ in content) == 1
            data = deterministic_zip(content)
            put(path, data)
        for machine in catalog['models']:
            path = DL / row['settings'] / (slug(machine) + '.zip'); content = members(path)
            text = settings_notes(row['title'], family, machine, has_back).encode()
            put(path, deterministic_zip([(n, text if n == 'README.txt' else d) for n, d in content]))
        if shared and not check:
            record = next(r for r in manifest['designs'] if r['id'] == row['id'])
            packed = dict(universal)
            record['members'] = [{'name': n, 'sha256': sha(packed[n])} for n in ('Universal/Front.3mf', 'STL/Front.stl', 'Universal/Back.3mf', 'STL/Back.stl')]
            record['archive_sha256'] = sha((DL / row['portable']).read_bytes())
            record['bambu']['archive_sha256'] = sha((DL / row['bambu']).read_bytes())
    if check:
        if stale: raise SystemExit('Out of date, run tools/normalize_downloads.py:\n' + '\n'.join(stale[:20]))
        print('PASS: every local download has the current notes and layout'); return
    manifest_path.write_text(json.dumps(manifest, indent=2) + '\n')
    print(f'Checked the notes and layout of every local download; rewrote {changed} ZIPs')


if __name__ == '__main__':
    main()
