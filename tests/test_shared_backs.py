# SPDX-License-Identifier: MIT
"""Regression controls for defects that can invalidate a reusable back export."""
from pathlib import Path
import json
import shutil
import struct
import sys
import tempfile
import unittest
import xml.etree.ElementTree as ET
import zipfile

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'tools'))
import verify_shared_backs as checker

VERTICES = [(0., 0., 0.), (1., 0., 0.), (0., 1., 0.), (0., 0., 1.)]
FACES = [(0, 2, 1), (0, 1, 3), (0, 3, 2), (1, 2, 3)]


class SurfaceTests(unittest.TestCase):
    def test_closed_tetrahedron_and_tiny_finite_faces(self):
        self.assertEqual(checker.surface_check(VERTICES, FACES)['surface_components'], 1)
        # A finite face is never discarded for being small, even below binary32 range.
        tiny = [*VERTICES[:3], (0., 0., 1e-50)]
        self.assertGreater(checker.surface_check(tiny, FACES)['signed_volume_mm3'], 0)

    def test_missing_face(self):
        with self.assertRaisesRegex(ValueError, 'open or nonmanifold edge'):
            checker.surface_check(VERTICES, FACES[:-1])

    def test_reversed_face(self):
        with self.assertRaisesRegex(ValueError, 'inconsistent edge winding'):
            checker.surface_check(VERTICES, [FACES[0][::-1], *FACES[1:]])

    def test_inward_surface(self):
        with self.assertRaisesRegex(ValueError, 'inward or invalid signed volume'):
            checker.surface_check(VERTICES, [f[::-1] for f in FACES])

    def test_duplicate_and_exact_degenerate_faces(self):
        with self.assertRaisesRegex(ValueError, 'duplicate face'):
            checker.surface_check(VERTICES, [*FACES, FACES[0]])
        with self.assertRaisesRegex(ValueError, 'exact zero-area face'):
            checker.surface_check([(0., 0., 0.), (1., 0., 0.), (2., 0., 0.)], [(0, 1, 2)])

    def test_disconnected_and_point_touching_solids(self):
        shifted = [tuple(x + (3 if k == 0 else 0) for k, x in enumerate(v))
                   for v in VERTICES]
        with self.assertRaisesRegex(ValueError, 'multiple disconnected surfaces'):
            checker.surface_check(VERTICES + shifted, FACES +
                                  [tuple(i + 4 for i in f) for f in FACES])
        # Sharing a single vertex is not an acceptable single-piece surface.
        point_touch = VERTICES + [(-1., 0., 0.), (0., -1., 0.), (0., 0., -1.)]
        mapping = [0, 4, 5, 6]
        with self.assertRaisesRegex(ValueError, 'multiple disconnected surfaces'):
            checker.surface_check(point_touch, FACES +
                                  [tuple(mapping[i] for i in f[::-1]) for f in FACES])

    def test_nonfinite_and_bad_indices(self):
        with self.assertRaisesRegex(ValueError, 'invalid mesh coordinates'):
            checker.surface_check([*VERTICES[:3], (0., 0., float('nan'))], FACES)
        with self.assertRaisesRegex(ValueError, 'invalid triangle index'):
            checker.surface_check(VERTICES, [(0, 1, 40)])


class ExportTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.temporary = tempfile.TemporaryDirectory()
        cls.root = Path(cls.temporary.name)
        shutil.copytree(checker.ROOT / 'development/shared-backs',
                        cls.root / 'development/shared-backs')

    @classmethod
    def tearDownClass(cls):
        cls.temporary.cleanup()

    def mutate_model(self, edit, member='3D/3dmodel.model'):
        """Change a 3MF and update its file hash, exercising checks below checksums."""
        base = self.root / 'development/shared-backs'
        path = base / 'standard/Back.3mf'
        original = path.read_bytes()
        manifest_path = base / 'interfaces.json'
        manifest_bytes = manifest_path.read_bytes()
        with zipfile.ZipFile(path) as archive:
            members = {n: archive.read(n) for n in archive.namelist()}
        model = ET.fromstring(members[member])
        edit(model)
        members[member] = ET.tostring(model)
        try:
            with zipfile.ZipFile(path, 'w', compression=zipfile.ZIP_DEFLATED) as archive:
                for name, data in members.items():
                    archive.writestr(name, data)
            manifest = json.loads(manifest_bytes)
            manifest['types'][0]['files']['3mf']['sha256'] = checker.sha(path.read_bytes())
            manifest_path.write_text(json.dumps(manifest))
            return checker.verify(self.root)
        finally:
            path.write_bytes(original)
            manifest_path.write_bytes(manifest_bytes)

    def test_actual_reference_assets(self):
        result = checker.verify(self.root)
        self.assertEqual(set(result), {'standard'})
        self.assertEqual(result['standard']['faces'], 10294)

    def test_canonical_operands_and_rehashed_coordinate_drift(self):
        result = checker.verify_profiles(self.root)
        self.assertEqual(result['Socket']['faces'], 44)
        self.assertEqual(result['Peg']['faces'], 224)
        base = self.root / 'development/shared-backs/canonical-snap'
        path, manifest_path = base / 'Socket.3mf', base / 'profiles.json'
        original, manifest_bytes = path.read_bytes(), manifest_path.read_bytes()
        with zipfile.ZipFile(path) as archive:
            members = {n: archive.read(n) for n in archive.namelist()}
        model = ET.fromstring(members['3D/3dmodel.model'])
        vertex = model.find('.//' + checker.CORE + 'vertex')
        vertex.set('x', repr(float(vertex.get('x')) + .01))
        members['3D/3dmodel.model'] = ET.tostring(model)
        try:
            with zipfile.ZipFile(path, 'w', compression=zipfile.ZIP_DEFLATED) as archive:
                for name, data in members.items():
                    archive.writestr(name, data)
            manifest = json.loads(manifest_bytes)
            manifest['profiles'][0]['file']['sha256'] = checker.sha(path.read_bytes())
            manifest_path.write_text(json.dumps(manifest))
            with self.assertRaisesRegex(ValueError, 'profile ordered geometry digest'):
                checker.verify_profiles(self.root)
        finally:
            path.write_bytes(original)
            manifest_path.write_bytes(manifest_bytes)

    def test_profile_metadata_cannot_move_or_reverse_the_interface(self):
        path = self.root / 'development/shared-backs/canonical-snap/profiles.json'
        original = path.read_bytes()
        edits = [
            ('socket_origin_installed_z_mm', -2.7, 'placement contract'),
            ('peg_full_height_mm', 7.9, 'placement contract'),
            ('socket_actual_translated_ceiling_float64', 1.9, 'actual ceiling'),
        ]
        try:
            for field, value, message in edits:
                with self.subTest(field=field):
                    data = json.loads(original)
                    data[field] = value
                    path.write_text(json.dumps(data))
                    with self.assertRaisesRegex(ValueError, message):
                        checker.verify_profiles(self.root)
            data = json.loads(original)
            data['profiles'][0]['role'] = 'positive-split-peg-reference'
            path.write_text(json.dumps(data))
            with self.assertRaisesRegex(ValueError, 'profile role'):
                checker.verify_profiles(self.root)
        finally:
            path.write_bytes(original)

    def test_wrong_units_and_build_transform(self):
        with self.assertRaisesRegex(ValueError, 'millimeters'):
            self.mutate_model(lambda m: m.set('unit', 'inch'))
        with self.assertRaisesRegex(ValueError, 'build transform'):
            self.mutate_model(lambda m: m.find('.//' + checker.CORE + 'item').set(
                'transform', '1 0 0 0 1 0 0 0 1 0 0 1'))

    def test_broken_opc_relationship_and_content_types(self):
        with self.assertRaisesRegex(ValueError, 'root model relationship'):
            self.mutate_model(lambda rels: rels[0].set('Target', '/3D/missing.model'),
                              '_rels/.rels')
        with self.assertRaisesRegex(ValueError, 'root model relationship'):
            self.mutate_model(lambda rels: rels[0].set('TargetMode', 'External'),
                              '_rels/.rels')
        with self.assertRaisesRegex(ValueError, 'content types'):
            self.mutate_model(lambda types: types[1].set('ContentType', 'text/plain'),
                              '[Content_Types].xml')

    def test_component_pose_and_extra_instance(self):
        with self.assertRaisesRegex(ValueError, 'component transform'):
            self.mutate_model(lambda m: m.find('.//' + checker.CORE + 'component').set(
                'transform', '1 0 0 0 1 0 0 0 1 0 0 1'))
        with self.assertRaisesRegex(ValueError, 'exactly once'):
            self.mutate_model(lambda m: ET.SubElement(
                m.find('.//' + checker.CORE + 'components'), checker.CORE + 'component',
                {'objectid': '2'}))

    def test_duplicate_containers_and_unknown_geometry(self):
        with self.assertRaisesRegex(ValueError, 'exactly one resources and build'):
            self.mutate_model(lambda m: ET.SubElement(m, checker.CORE + 'resources'))
        with self.assertRaisesRegex(ValueError, 'exactly one vertices and triangles'):
            self.mutate_model(lambda m: ET.SubElement(
                m.find('.//' + checker.CORE + 'mesh'), checker.CORE + 'vertices'))
        with self.assertRaisesRegex(ValueError, 'unsupported vertex structure'):
            self.mutate_model(lambda m: ET.SubElement(
                m.find('.//' + checker.CORE + 'vertices'), checker.CORE + 'unknown'))

    def test_invalid_resource_id_and_external_component(self):
        def invalid_id(model):
            model.find('.//' + checker.CORE + 'object').set('id', 'not-an-integer')
            model.find('.//' + checker.CORE + 'component').set('objectid', 'not-an-integer')
        with self.assertRaisesRegex(ValueError, 'resource IDs'):
            self.mutate_model(invalid_id)
        with self.assertRaisesRegex(ValueError, 'unsupported component attributes'):
            self.mutate_model(lambda m: m.find('.//' + checker.CORE + 'component').set(
                '{http://schemas.microsoft.com/3dmanufacturing/production/2015/06}path',
                '/3D/missing.model'))

    def test_binary32_rounding_is_not_a_lossless_export(self):
        def round_coordinates(model):
            for v in model.findall('.//' + checker.CORE + 'vertex'):
                for k in 'xyz':
                    v.set(k, repr(struct.unpack('<f', struct.pack('<f', float(v.get(k))))[0]))
        with self.assertRaisesRegex(ValueError, 'ordered geometry digest'):
            self.mutate_model(round_coordinates)

    def test_corrupted_file_and_stl_drift(self):
        base = self.root / 'development/shared-backs'
        path = base / 'standard/Back.stl'
        original = path.read_bytes()
        manifest_path = base / 'interfaces.json'
        manifest_bytes = manifest_path.read_bytes()
        try:
            # Keep valid ASCII syntax; the checksum must still catch the change.
            path.write_bytes(original.replace(b'facet normal', b'facet  normal', 1))
            with self.assertRaisesRegex(ValueError, 'checksum mismatch'):
                checker.verify(self.root)
            # A deliberately rehashed coordinate edit must fail literal mesh equality.
            data = original.decode('ascii')
            first = next(line for line in data.splitlines() if line.startswith('vertex '))
            fields = first.split()
            fields[1] = repr(float(fields[1]) + .01)
            path.write_text(data.replace(first, ' '.join(fields), 1), encoding='ascii')
            manifest = json.loads(manifest_bytes)
            manifest['types'][0]['files']['stl']['sha256'] = checker.sha(path.read_bytes())
            manifest_path.write_text(json.dumps(manifest))
            with self.assertRaisesRegex(ValueError, 'STL triangles differ'):
                checker.verify(self.root)
        finally:
            path.write_bytes(original)
            manifest_path.write_bytes(manifest_bytes)

    def test_truncated_stl(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / 'bad.stl'
            path.write_text('solid\nfacet normal 0 0 1\nouter loop\n')
            with self.assertRaisesRegex(ValueError, 'invalid STL vertex'):
                checker.read_ascii_stl(path)


if __name__ == '__main__':
    unittest.main()
