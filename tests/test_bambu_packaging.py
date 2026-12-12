# SPDX-License-Identifier: MIT
"""Regression coverage for the native CLI's preset-to-filament indexing."""
from io import BytesIO
from pathlib import Path
import copy
import json
import sys
import unittest
import zipfile

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'tools'))
import package_brutalist_bambu as packaging


class PresetInheritanceTests(unittest.TestCase):
    def test_remove_unused_filament_without_losing_printer_parent(self):
        cfg = {'filament_settings_id': ['active PLA'],
               'inherits_group': ['process parent', 'PLA parent', 'unused PETG', 'printer parent'],
               'layer_height': '0.16'}
        packaging.align_template_inheritance(cfg)
        self.assertEqual(cfg, {'filament_settings_id': ['active PLA'],
                              'inherits_group': ['process parent', 'PLA parent', 'printer parent'],
                              'layer_height': '0.16'})

    def test_two_filament_ancestry_is_already_valid(self):
        cfg = {'filament_settings_id': ['PLA', 'PETG'],
               'inherits_group': ['process parent', 'PLA parent', 'PETG parent', 'printer parent']}
        original = copy.deepcopy(cfg)
        packaging.align_template_inheritance(cfg)
        self.assertEqual(cfg, original)

    def test_missing_ancestry_is_rejected(self):
        for filaments, groups in (([], ['', '']), (['PLA'], ['', '']),
                                  (['PLA', 'PETG'], ['', '', ''])):
            with self.subTest(filaments=filaments, groups=groups):
                with self.assertRaises(ValueError):
                    packaging.align_template_inheritance(
                        {'filament_settings_id': filaments, 'inherits_group': groups})

    def test_real_template_project_has_one_filament_and_unchanged_mesh(self):
        archive, member = packaging.TEMPLATE
        with zipfile.ZipFile(ROOT / 'website/downloads' / archive) as outer:
            with zipfile.ZipFile(BytesIO(outer.read(member))) as inner:
                template = json.loads(inner.read('Metadata/project_settings.config'))
        original_template = copy.deepcopy(template)
        source = (ROOT / 'development/shared-backs/B2/Back.3mf').read_bytes()
        project, _ = packaging.project(source, 'Ancestry regression', 'Back', template,
                                       ['Bambu Lab P2S 0.4 nozzle'])
        with zipfile.ZipFile(BytesIO(source)) as z:
            original_mesh = packaging.mesh_identity(z.read('3D/3dmodel.model'))
        with zipfile.ZipFile(BytesIO(project)) as z:
            cfg = json.loads(z.read('Metadata/project_settings.config'))
            self.assertEqual(packaging.mesh_identity(z.read('3D/3dmodel.model')), original_mesh)
        self.assertEqual(len(cfg['inherits_group']), len(cfg['filament_settings_id']) + 2)
        self.assertEqual(cfg['inherits_group'][-1], template['inherits_group'][-1])
        self.assertEqual(cfg['layer_height'], packaging.PROCESS['Back']['layer_height'])
        self.assertEqual(template, original_template)


if __name__ == '__main__':
    unittest.main()
