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


def greco_settings(row):
    """Layer and wall settings for a Greco-Roman pair, by the back it uses."""
    common = {'initial_layer_print_height': '0.20', 'sparse_infill_density': '100%', 'sparse_infill_pattern': 'zig-zag',
              'enable_support': '0', 'enable_prime_tower': '0', 'raft_layers': '0', 'brim_type': 'no_brim',
              'elefant_foot_compensation': '0'}
    front = {'layer_height': '0.08', **common}
    if row['id'] == 'G06': front.update(wall_generator='arachne', minimum_sparse_infill_area='0')
    back = {'layer_height': '0.20' if row['back_type'] == 'standard' else '0.10', **common}
    if row['back_type'] == 'G04-existing-fitted': back.update(layer_height='0.08', wall_generator='arachne', enable_arc_fitting='0')
    return {'Front': front, 'Back': back}


def main():
    from back_registry import verify as verify_pairs
    pairs = verify_pairs()['pairs']
    catalog = json.loads((DL / 'catalog.json').read_text())
    manifest_path = ROOT / 'catalog/brutalist.json'; manifest = json.loads(manifest_path.read_text())
    greco_path = ROOT / 'catalog/greco-roman.json'; greco = json.loads(greco_path.read_text())
    changed = 0; check = '--check' in sys.argv; stale = []
    def put(path, data):
        # Compare contents, not ZIP bytes: compression output varies between zlib builds.
        nonlocal changed
        if path.exists() and members(path) == members(BytesIO(data)): return
        if check: stale.append(str(path.relative_to(ROOT)))
        else: path.write_bytes(data); changed += 1
    for row in catalog['designs']:
        family = row['family']
        if family == 'mediterranean-balconies':
            # The registry already verifies the entire kit, including assembly,
            # BOM and its family-specific notes. Never collapse it to Front/Back.
            continue
        if not row['portable'] or row['portable'].startswith('https:'): continue
        entry = pairs[row['key']]['entry']; shared = family == 'brutalist' and pairs[row['key']]['back'] == 'standard'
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
        if family == 'greco-roman':  # four models, notes and settings, like every other pack
            # The STL copies are large and add nothing the 3MF lacks, so the site build
            # writes them into the published ZIP (tools/stl_from_3mf.py) and Git stores only the 3MF.
            models = dict(universal); order = ['Universal/Front.3mf', 'Universal/Back.3mf']
            universal = [(n, models[n]) for n in order] + [('README.txt', b''), ('PRINT-SETTINGS.json', json.dumps(greco_settings(row), indent=2).encode())]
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
        for machine in catalog['models'] if row['settings'] else []:
            path = DL / row['settings'] / (slug(machine) + '.zip'); content = members(path)
            text = settings_notes(row['title'], family, machine, has_back).encode()
            put(path, deterministic_zip([(n, text if n == 'README.txt' else d) for n, d in content]))
        if family == 'greco-roman' and not check:
            record = next(r for r in greco['designs'] if r['id'] == row['id']); packed = dict(universal)
            record['members'] = [{'name': n, 'sha256': sha(packed[n])} for n in ('Universal/Front.3mf', 'Universal/Back.3mf')]
            record['archive_sha256'] = sha((DL / row['portable']).read_bytes())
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
    greco_path.write_text(json.dumps(greco, indent=2) + '\n')
    print(f'Checked the notes and layout of every local download; rewrote {changed} ZIPs')


if __name__ == '__main__':
    main()
