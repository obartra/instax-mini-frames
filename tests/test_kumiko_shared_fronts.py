import io
from pathlib import Path
import struct
import sys
import tempfile
import unittest
import xml.etree.ElementTree as ET
import zipfile

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'tools'))
import export_kumiko_shared_fronts as k
from verify_shared_backs import read_ascii_stl, read_model


class KumikoSharedFrontTests(unittest.TestCase):
    def payload(self):
        return (k.ROOT / 'development/shared-backs/kumiko-B2/K1-Front.3mf').read_bytes()

    def changed(self, mutate):
        with zipfile.ZipFile(io.BytesIO(self.payload())) as z:
            members = {n: z.read(n) for n in z.namelist()}
        root = ET.fromstring(members['3D/3dmodel.model'])
        mutate(root)
        members['3D/3dmodel.model'] = ET.tostring(root)
        out = io.BytesIO()
        with zipfile.ZipFile(out, 'w') as z:
            for n, body in members.items(): z.writestr(n, body)
        return out.getvalue()

    def test_repeated_or_moved_part_rejected(self):
        for attribute, value in [('objectid', '2'), ('transform', '1 0 0 0 1 0 0 0 1 .01 0 0')]:
            with self.subTest(attribute=attribute):
                def mutate(root):
                    root.findall('.//' + k.CORE + 'component')[1].set(attribute, value)
                with self.assertRaises(ValueError):
                    k.read_parts(self.changed(mutate))

    def test_source_reference_out_of_range_rejected(self):
        source = [{'vertices': [(0., 0., 0.)]}]
        recipe = {'parts': [dict(source_part=0, source_translation_mm=[0,0,0],
                                 vertices=[{'source': 1}], faces=[], color='#fff', name='bad')]}
        with self.assertRaisesRegex(ValueError, 'source vertex outside range'):
            k.replay(recipe, source)

    def test_unknown_assembly_child_rejected(self):
        def mutate(root):
            parent = root.find('.//' + k.CORE + 'components')
            ET.SubElement(parent, k.CORE + 'unexpected')
        with self.assertRaisesRegex(ValueError, 'unsupported assembly wrapper'):
            k.read_parts(self.changed(mutate))

    def test_plate_pose_is_declared_and_not_baked(self):
        base = k.ROOT / 'website/downloads/files/kumiko-asanoha-faceted-wings-Universal-3MF-STL.zip'
        with zipfile.ZipFile(base) as z: raw = z.read('Universal/Front.3mf')
        with self.assertRaisesRegex(ValueError, 'undeclared source plate placement'):
            k.read_parts(raw)
        parts = k.read_parts(raw, '1 0 0 0 1 0 0 0 1 57 39 0')
        self.assertEqual(min(v[0] for v in parts[0]['vertices']), -52.)

    def test_matched_export_is_literal_and_non_overwriting(self):
        with tempfile.TemporaryDirectory() as temp:
            dest = Path(temp) / 'pair'
            k.export(dest)
            expected = k.read_parts(self.payload())
            for i, part in enumerate(expected):
                triangles = read_ascii_stl(dest / 'K1' / f'Front-Color-{i+1:02}.stl')
                actual = b''.join(struct.pack('<3d', *v) for t in triangles for v in t)
                wanted = b''.join(struct.pack('<3d', *part['vertices'][j])
                                  for f in part['faces'] for j in f)
                self.assertEqual(actual, wanted)
            back = k.ROOT / 'development/shared-backs/B2/Back.3mf'
            self.assertEqual((dest/'K1/Back.3mf').read_bytes(), back.read_bytes())
            v, f = read_model(back)
            actual = read_ascii_stl(dest/'K1/Back.stl')
            self.assertEqual(actual, [tuple(v[j] for j in face) for face in f])
            with self.assertRaisesRegex(ValueError, 'choose a new output folder'):
                k.export(dest)


if __name__ == '__main__': unittest.main()
