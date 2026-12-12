# SPDX-License-Identifier: MIT
"""Qualified B2 process, geometry custody and native preset ancestry contracts."""
from io import BytesIO
from pathlib import Path
import copy
import json
import sys
import unittest
import zipfile
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'tools'))
import package_brutalist_bambu as packaging


# Complete explicit overrides read from the frozen qualified P2S projects,
# not inferred from the packager's defaults. Front sparse infill previously
# failed ordered starts, and 0.15 mm compensation erased its retaining lips.
QUALIFIED = {
    'Front': {'layer_height': '0.16', 'initial_layer_print_height': '0.20',
              'sparse_infill_density': '100%', 'sparse_infill_pattern': 'zig-zag',
              'detect_overhang_wall': '1', 'enable_support': '0', 'enable_prime_tower': '0',
              'raft_layers': '0', 'brim_type': 'no_brim', 'print_sequence': 'by layer',
              'elefant_foot_compensation': '0', 'wall_loops': '3', 'top_shell_layers': '6',
              'bottom_shell_layers': '4', 'top_shell_thickness': '1.0', 'bottom_shell_thickness': '0'},
    'Back': {'layer_height': '0.20', 'initial_layer_print_height': '0.20',
             'sparse_infill_density': '15%', 'sparse_infill_pattern': 'gyroid',
             'detect_overhang_wall': '1', 'enable_support': '0', 'enable_prime_tower': '0',
             'raft_layers': '0', 'brim_type': 'no_brim', 'print_sequence': 'by layer',
             'elefant_foot_compensation': '0.15', 'wall_loops': '2', 'top_shell_layers': '9',
             'bottom_shell_layers': '7', 'top_shell_thickness': '0.8', 'bottom_shell_thickness': '0'},
}


def real_template():
    archive, member = packaging.TEMPLATE
    with zipfile.ZipFile(ROOT / 'website/downloads' / archive) as outer:
        with zipfile.ZipFile(BytesIO(outer.read(member))) as inner:
            return json.loads(inner.read('Metadata/project_settings.config'))


class QualifiedProcessTests(unittest.TestCase):
    def test_complete_overrides_match_qualified_part_processes(self):
        self.assertEqual(packaging.PROCESS, QUALIFIED)

    def test_all_machine_presets_keep_correct_parent_and_part_process(self):
        machines = json.loads((ROOT / 'catalog/printer-matrix.json').read_text())['models']
        self.assertEqual(len(machines), 16)
        for machine, parents in machines.items():
            for part in ('Front', 'Back'):
                with self.subTest(machine=machine, part=part):
                    preset = packaging.process_preset('Pair regression', part, machine, parents['Back'])
                    self.assertEqual(preset['inherits'], parents['Back'])
                    self.assertEqual(preset['compatible_printers'], [machine])
                    self.assertEqual(preset['name'], f'Pair regression {part} @ {packaging.short(machine)}')
                    self.assertEqual({k: preset[k] for k in QUALIFIED[part]}, QUALIFIED[part])

    def test_full_effective_project_settings_mesh_and_default_placement(self):
        template = real_template()
        untouched = copy.deepcopy(template)
        record = next(d for d in json.loads((ROOT / 'catalog/brutalist.json').read_text())['designs']
                      if d['id'] == 'B01')
        with zipfile.ZipFile(ROOT / record['archive']) as archive:
            sources = {part: archive.read(f'Universal/{part}.3mf') for part in ('Front', 'Back')}
        machines = ['Bambu Lab P2S 0.4 nozzle']
        for part, source in sources.items():
            with self.subTest(part=part):
                output, _ = packaging.project(source, 'Qualified regression', part, template, machines)
                with zipfile.ZipFile(BytesIO(source)) as z:
                    source_xml = z.read('3D/3dmodel.model')
                with zipfile.ZipFile(BytesIO(output)) as z:
                    model_xml = z.read('3D/3dmodel.model')
                    cfg = json.loads(z.read('Metadata/project_settings.config'))
                    self.assertEqual(packaging.mesh_identity(model_xml), packaging.mesh_identity(source_xml))
                    self.assertEqual(z.read('Metadata/custom_gcode_per_layer.xml'),
                                     b'<?xml version="1.0"?><custom_gcodes/>')
                    meta = ET.fromstring(z.read('Metadata/model_settings.config'))
                    self.assertEqual([p.get('subtype') for p in meta.findall('object/part')], ['normal_part'])
                    self.assertEqual(meta.findall('.//layer_config_ranges'), [])
                expected = copy.deepcopy(template)
                expected.update(QUALIFIED[part])
                expected.update(filament_colour=[packaging.COLOR],
                                print_settings_id=f'Qualified regression {part}',
                                print_compatible_printers=machines)
                expected['inherits_group'] = [template['inherits_group'][0],
                                              template['inherits_group'][1], template['inherits_group'][-1]]
                self.assertEqual(cfg, expected)  # all effective settings, not just changed keys
                tree = ET.fromstring(model_xml)
                vertices = tree.findall('.//' + packaging.CORE + 'vertex')
                x = [float(v.get('x')) for v in vertices]
                y = [float(v.get('y')) for v in vertices]
                expected_transform = [1., 0., 0., 0., 1., 0., 0., 0., 1.,
                                      round(128 - (max(x) + min(x)) / 2, 6),
                                      round(128 - (max(y) + min(y)) / 2, 6), 0.]
                build = tree.find(packaging.CORE + 'build/' + packaging.CORE + 'item')
                self.assertEqual(list(map(float, build.get('transform').split())), expected_transform)
        self.assertEqual(template, untouched)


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
        template = real_template()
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
