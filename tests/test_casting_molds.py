# SPDX-License-Identifier: MIT
"""Verify Brutalist and Greco-Roman casting mold packs, flat backs, and B10 mat removal."""
from concurrent.futures import ProcessPoolExecutor
import io
import json
import os
import sys
import unittest
import zipfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'tools'))
from verify_casting_molds import verify as verify_casting_molds
from verify_shared_backs import ROOT, read_model, surface_check


def _check_pack_topology(archive_rel: str) -> list[tuple[str, int, bool, float]]:
    results = []
    parts = ('Master-Front', 'Mold-Box-Base', 'Mold-Box-Wall', 'Direct-Mold', 'Back-Flat')
    with zipfile.ZipFile(ROOT / archive_rel) as z:
        for part in parts:
            v, f = read_model(io.BytesIO(z.read(f'Universal/{part}.3mf')))
            stats = surface_check(v, f)
            results.append((part, stats['surface_components'], stats['closed_oriented_manifold'], min(pt[2] for pt in v)))
    return results


class CastingMoldsTest(unittest.TestCase):
    def test_casting_molds_manifest_and_archives(self):
        verify_casting_molds(ROOT, check_topology=False)

    def test_sample_mold_topologies_rest_flat_and_are_manifold(self):
        manifest = json.loads((ROOT / 'catalog/casting-molds.json').read_text())
        by_key = {f"{r['family']}-{r['id']}": r for r in manifest['designs']}
        # Check representative Brutalist (including updated B10 & lightened B07) and Greco-Roman (including revised G03/G04/G06) designs
        keys = ('brutalist-B01', 'brutalist-B07', 'brutalist-B10', 'greco-roman-G01', 'greco-roman-G04', 'greco-roman-G06')
        for key in keys:
            self.assertEqual(by_key[key]['source_back_type'], 'standard')
        workers = max(1, min(len(keys), os.cpu_count() or 2))
        with ProcessPoolExecutor(max_workers=workers) as pool:
            all_results = list(pool.map(_check_pack_topology, [by_key[k]['archive'] for k in keys]))
        for key, results in zip(keys, all_results, strict=True):
            for part, comps, manifold, z_min in results:
                self.assertEqual(comps, 1, (key, part))
                self.assertTrue(manifold, (key, part))
                self.assertAlmostEqual(z_min, 0.0, places=6, msg=f'{key}/{part}')
        # Verify shallow-cast Brutalist weights stay fridge-friendly (<= 130 g lightweight cement even for B07)
        b07 = by_key['brutalist-B07']
        self.assertLessEqual(b07['estimated_weight_g']['lightweight_cement'], 130)
        self.assertLessEqual(b07['estimated_weight_g']['cement'], 190)
        self.assertLessEqual(b07['cast_front_depth_mm'], 12.5)

    def test_b10_folded_monolith_has_no_flat_opening_mat(self):
        """B10 Folded Monolith must not have the old flat z=2.0 mat inside the triangular opening."""
        v, f = read_model(ROOT / 'development/shared-backs/brutalist-standard/B10-Front.3mf')
        # Compute total upward-facing horizontal area at z ~ 2.0 mm
        up_area = 0.0
        for i, j, k in f:
            a, b, c = v[i], v[j], v[k]
            if abs(a[2] - 2.0) < 0.05 and abs(b[2] - 2.0) < 0.05 and abs(c[2] - 2.0) < 0.05:
                nz = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])
                if nz > 0:
                    up_area += 0.5 * nz
        self.assertLess(up_area, 1.0, f'Unexpected flat z=2.0 opening mat remains ({up_area:.1f} mm^2)')

    def test_gravity_casting_kit_solid_back_trays_and_checksums(self):
        """Gravity-Casting-Kit.zip must include 7.8 mm Easy-Cast Solid Back trays with valid SHA256SUMS."""
        import hashlib, xml.etree.ElementTree as ET
        kit_path = ROOT / 'website/casting/Gravity-Casting-Kit.zip'
        with zipfile.ZipFile(kit_path) as z:
            self.assertIsNone(z.testzip())
            sums = z.read('SHA256SUMS.txt').decode('utf-8').splitlines()
            self.assertEqual(len(sums), len(z.namelist()) - 1)
            for line in sums:
                digest, member = line.split('  ', 1)
                self.assertEqual(hashlib.sha256(z.read(member)).hexdigest(), digest, member)
            for name in (
                'Solid-Flat/01-Solid-Cavity-Aligned.3mf',
                'Solid-Flat/01-Solid-Cavity-Flat.3mf',
                'Solid-Flat/02-Solid-Lid.3mf',
                'Solid-Flat/Back-Aligned-Printable.3mf',
                'Solid-Flat/Back-Flat-Printable.3mf',
                'Checks/S-Back-Solid-Aligned.3mf',
                'Checks/S-Back-Solid-Flat.3mf',
                'Checks/S-As-cast-Solid-Aligned.3mf',
                'Checks/S-As-cast-Solid-Flat.3mf',
            ):
                with zipfile.ZipFile(io.BytesIO(z.read(name))) as part:
                    root = ET.fromstring(part.read('3D/3dmodel.model'))
                v = [[float(p.get(k)) for k in 'xyz'] for p in root.iterfind('.//{*}vertex')]
                f = [[int(p.get(k)) for k in ('v1', 'v2', 'v3')] for p in root.iterfind('.//{*}triangle')]
                stats = surface_check(v, f)
                self.assertEqual(stats['surface_components'], 1, name)
                self.assertTrue(stats['closed_oriented_manifold'], name)
                if name in ('Checks/S-Back-Solid-Flat.3mf', 'Solid-Flat/Back-Flat-Printable.3mf'):
                    self.assertAlmostEqual(max(pt[2] for pt in v), 7.8, places=4)
                if name in ('Checks/S-Back-Solid-Aligned.3mf', 'Solid-Flat/Back-Aligned-Printable.3mf'):
                    self.assertAlmostEqual(max(pt[2] for pt in v), 9.3, places=4)
                if name.startswith('Solid-Flat/'):
                    self.assertAlmostEqual(min(pt[2] for pt in v), 0.0, places=6)


if __name__ == '__main__':
    unittest.main()
