#!/usr/bin/env python3
# SPDX-License-Identifier: MIT
"""Verify the Brutalist and Greco-Roman casting mold packs; standard library only."""
import io
import json
import zipfile
from pathlib import Path

from verify_shared_backs import ROOT, read_model, require, sha, surface_check

EXPECTED_MEMBERS = {
    'Universal/Master-Front.3mf',
    'Universal/Mold-Box-Base.3mf',
    'Universal/Mold-Box-Wall.3mf',
    'Universal/Direct-Mold.3mf',
    'Universal/Back-Flat.3mf',
    'MOLD-SPECS.json',
    'CASTING-GUIDE.txt',
}


REVISED_GRECO = {'G03', 'G04', 'G06', 'G07', 'G08'}


def verify(root=ROOT, check_topology=False):
    root = Path(root)
    web = root / 'website'
    manifest = json.loads((root / 'catalog/casting-molds.json').read_text())
    require(manifest['schema'] == 1, 'unexpected casting mold schema')
    require(manifest['families'] == ['brutalist', 'greco-roman'], 'unexpected casting families')

    br = {d['id']: d for d in json.loads((root / 'catalog/brutalist.json').read_text())['designs']}
    gr = {d['id']: d for d in json.loads((root / 'catalog/greco-roman.json').read_text())['designs']}
    expected_ids = {f'brutalist-{k}' for k in br} | {f'greco-roman-{k}' for k in gr}

    catalog = json.loads((web / 'downloads/catalog.json').read_text())
    cat_by_key = {r['key']: r for r in catalog['designs']}

    records = manifest['designs']
    seen_keys = set()
    flat_back_hashes = {}

    for rec in records:
        fam = rec['family']
        fid = rec['id']
        key = f'{fam}-{fid}'
        require(key not in seen_keys, f'duplicate casting record {key}')
        seen_keys.add(key)

        # Verify source front binding matches current published Front.3mf!
        if fam == 'brutalist':
            source_front_sha = br[fid]['front_3mf_sha256']
        else:
            source_front_sha = next(m['sha256'] for m in gr[fid]['members'] if m['name'] == 'Universal/Front.3mf')
        expected_back_type = 'standard'
        expected_revised = (fam == 'greco-roman' and fid in REVISED_GRECO)
        require(rec['source_front_3mf_sha256'] == source_front_sha, f'{key} stale casting mold (source front changed)')
        require(rec['source_back_type'] == expected_back_type, f'{key} back type mismatch (expected standard)')
        require(rec.get('revised_standard_front') is expected_revised, f'{key} revised_standard_front flag mismatch')
        require(abs(rec['back_mating_z_mm'] - 7.8) < 1e-6, f'{key} unexpected solid flat back mating Z')

        # Verify catalog link
        cat_row = cat_by_key[key]
        expected_rel = rec['archive'].removeprefix('website/downloads/')
        require(cat_row.get('molds') == expected_rel, f'{key} catalog molds path mismatch')

        # Verify archive integrity and member hashes
        archive_path = root / rec['archive']
        raw_zip = archive_path.read_bytes()
        require(sha(raw_zip) == rec['archive_sha256'], f'{key} casting archive checksum mismatch')
        require(len(raw_zip) == rec['archive_bytes'], f'{key} casting archive byte count mismatch')

        with zipfile.ZipFile(io.BytesIO(raw_zip)) as z:
            names = z.namelist()
            require(len(names) == len(set(names)) and set(names) == EXPECTED_MEMBERS, f'{key} unexpected members')
            require(z.testzip() is None, f'{key} archive CRC error')

            for m in rec['members']:
                data = z.read(m['name'])
                require(sha(data) == m['sha256'], f'{key} member checksum mismatch: {m["name"]}')

            specs = json.loads(z.read('MOLD-SPECS.json'))
            require(specs['source_front_3mf_sha256'] == source_front_sha, f'{key} specs front binding drift')
            require(specs['silicone_volume_ml'] > 0 and specs['cast_volume_ml'] > 0, f'{key} invalid volumes')
            require(max(specs['mold_box_base_size_mm'][:2]) <= 180.0, f'{key} mold box exceeds 180 mm plate')
            require(max(specs['direct_mold_size_mm'][:2]) <= 180.0, f'{key} direct mold exceeds 180 mm plate')
            if fam == 'brutalist':
                require(specs['cast_front_depth_mm'] <= 14.5, f'{key} cast depth too deep: {specs["cast_front_depth_mm"]}')
                require(specs['estimated_weight_g']['lightweight_cement'] <= 130, f'{key} lightweight cement too heavy: {specs["estimated_weight_g"]["lightweight_cement"]}')
                require(specs['estimated_weight_g']['cement'] <= 190, f'{key} cement cast too heavy: {specs["estimated_weight_g"]["cement"]}')

            guide = z.read('CASTING-GUIDE.txt').decode('utf-8')
            require(rec['title'] in guide and 'Back-Flat' in guide, f'{key} incomplete casting guide')

            back_hash = sha(z.read('Universal/Back-Flat.3mf'))
            require(
                flat_back_hashes.setdefault(expected_back_type, back_hash) == back_hash,
                f'{key} inconsistent Back-Flat for {expected_back_type}',
            )

            if check_topology:
                for part in ('Master-Front', 'Mold-Box-Base', 'Mold-Box-Wall', 'Direct-Mold', 'Back-Flat'):
                    v, f = read_model(io.BytesIO(z.read(f'Universal/{part}.3mf')))
                    surface_check(v, f)
                    zs = [pt[2] for pt in v]
                    require(abs(min(zs)) < 1e-6, f'{key} {part} does not rest on Z=0')

    require(seen_keys == expected_ids, f'casting coverage mismatch: missing {expected_ids - seen_keys}')
    require(len(flat_back_hashes) == 1 and 'standard' in flat_back_hashes, 'all 18 packs must share one standard Back-Flat')
    standalone_back = web / 'casting/Back-Flat.3mf'
    require(standalone_back.is_file(), 'missing website/casting/Back-Flat.3mf')
    require(sha(standalone_back.read_bytes()) == flat_back_hashes['standard'], 'standalone Back-Flat.3mf drift')
    gravity_kit = web / 'casting/Gravity-Casting-Kit.zip'
    with zipfile.ZipFile(gravity_kit) as kz:
        require(kz.testzip() is None, 'Gravity-Casting-Kit.zip CRC error')
        for required_member in (
            'Solid-Flat/01-Solid-Cavity-Aligned.3mf',
            'Solid-Flat/01-Solid-Cavity-Flat.3mf',
            'Solid-Flat/02-Solid-Lid.3mf',
            'Solid-Flat/Back-Aligned-Printable.3mf',
            'Solid-Flat/Back-Flat-Printable.3mf',
            'P2S/Solid-Flat/01-Solid-Cavity-Aligned.3mf',
            'P2S/Solid-Flat/01-Solid-Cavity-Flat.3mf',
            'P2S/Solid-Flat/02-Solid-Lid.3mf',
            'Checks/S-Back-Solid-Aligned.3mf',
            'Checks/S-Back-Solid-Flat.3mf',
            'Checks/S-As-cast-Solid-Aligned.3mf',
            'Checks/S-As-cast-Solid-Flat.3mf',
        ):
            require(required_member in kz.namelist(), f'Gravity-Casting-Kit.zip missing {required_member}')
        require(sha(kz.read('Solid-Flat/Back-Flat-Printable.3mf')) == flat_back_hashes['standard'], 'kit Back-Flat-Printable drift')
    for fam in ('brutalist', 'greco-roman'):
        coll = catalog['collections'][fam]
        require(coll.get('molds') and (coll['molds'].get('url') or coll['molds'].get('bundle')), f'{fam} missing collection molds pack')
    print(f'PASS: {len(records)} casting mold packs (Brutalist + Greco-Roman), 1 unified 7.8 mm Easy-Cast Solid Back (glue-grooved), dual Aligned+Flat solid resin trays, exact source front bindings and 180 mm plate fits checked.')


if __name__ == '__main__':
    import sys
    verify(check_topology='--topology' in sys.argv)
