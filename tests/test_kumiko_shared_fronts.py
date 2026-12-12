import io
import json
from pathlib import Path
import struct
import sys
import tempfile
import unittest
from unittest import mock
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

    def test_nonfinite_or_nontranslation_declared_plate_pose_rejected(self):
        for placement in ('1 0 0 0 1 0 0 0 1 nan 0 0',
                          '1 0 0 0 1 0 0 0 1 0 inf 0',
                          '1 0 0 0 1 0 0 0 1 0 0',
                          '2 0 0 0 1 0 0 0 1 0 0 0'):
            with self.subTest(placement=placement):
                payload = self.changed(lambda r: r.find(k.CORE+'build/'+k.CORE+'item').set(
                    'transform', placement))
                with self.assertRaisesRegex(ValueError, 'invalid source plate placement'):
                    k.read_parts(payload, placement)

    def test_matched_export_is_literal_and_non_overwriting(self):
        with tempfile.TemporaryDirectory() as temp:
            dest = Path(temp) / 'pair'
            k.export(dest)
            back = k.ROOT / 'development/shared-backs/B2/Back.3mf'
            v, f = read_model(back)
            for ident in ['K1', 'K2']:
                original = k.ROOT / f'development/shared-backs/kumiko-B2/{ident}-Front.3mf'
                self.assertEqual((dest/ident/'Front.3mf').read_bytes(), original.read_bytes())
                expected = k.read_parts(original.read_bytes())
                for i, part in enumerate(expected):
                    triangles = read_ascii_stl(dest / ident / f'Front-Color-{i+1:02}.stl')
                    actual = b''.join(struct.pack('<3d', *v) for t in triangles for v in t)
                    wanted = b''.join(struct.pack('<3d', *part['vertices'][j])
                                      for f in part['faces'] for j in f)
                    self.assertEqual(actual, wanted)
                self.assertEqual((dest/ident/'Back.3mf').read_bytes(), back.read_bytes())
                actual = read_ascii_stl(dest/ident/'Back.stl')
                self.assertEqual(actual, [tuple(v[j] for j in face) for face in f])
                assembly = json.loads((dest/ident/'Assembly.json').read_text())
                x = 0 if ident == 'K1' else .375
                self.assertEqual(assembly['id'], ident)
                self.assertEqual(assembly['units'], 'millimeter')
                self.assertEqual(assembly['back_type'], 'B2')
                self.assertEqual(assembly['Front'],
                                 [[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1]])
                self.assertEqual(assembly['Back'],
                                 [[1,0,0,x],[0,1,0,0],[0,0,1,-6.4],[0,0,0,1]])
                self.assertEqual(assembly['film_bounds_mm'], [-43+x,-27,43+x,27])
                self.assertEqual(assembly['image_bounds_mm'], [-24+x,-23,38+x,23])
                self.assertEqual(assembly['photo_room_bounds_mm'], [-43.15+x,-27.15,43.15+x,27.15])
            with self.assertRaisesRegex(ValueError, 'choose a new output folder'):
                k.export(dest)

    def test_quarter_turn_registration_is_exact(self):
        source = [{'vertices': [(1.25, -2.5, .5)]}]
        part = dict(source_part=0, source_rotation=[[0,1,0],[-1,0,0],[0,0,1]],
                    source_translation_mm=[7,0,1.1], vertices=[{'source': 0}],
                    faces=[], color='#fff', name='registration')
        self.assertEqual(k.replay({'parts': [part]}, source)[0]['vertices'],
                         [(4.5, -1.25, 1.6)])
        part['source_rotation'] = [[0,2,0],[-1,0,0],[0,0,1]]
        with self.assertRaisesRegex(ValueError, 'unsupported source registration'):
            k.replay({'parts': [part]}, source)

    def altered_manifest_root(self, root, mutate):
        original = k.ROOT / 'development/shared-backs'
        target = root / 'development/shared-backs'; target.mkdir(parents=True)
        for item in original.iterdir():
            if item.name != 'kumiko-B2': (target / item.name).symlink_to(item)
        folder = target/'kumiko-B2'; folder.mkdir()
        for item in (original/'kumiko-B2').iterdir():
            if item.name != 'fronts.json': (folder/item.name).symlink_to(item)
        data = json.loads((original/'kumiko-B2/fronts.json').read_text())
        mutate(data)
        (folder/'fronts.json').write_text(json.dumps(data))
        (root/'website').symlink_to(k.ROOT/'website')

    def test_wrong_public_name_rejected(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            self.altered_manifest_root(root, lambda d: d['fronts'][1].update(name='Izutsu Diamond Crossings'))
            with self.assertRaisesRegex(ValueError, 'public design identity'):
                k.verify(root)

    def test_other_front_review_cannot_approve_pair(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            self.altered_manifest_root(root, lambda d: d['fronts'][1].update(compact_review=d['fronts'][0]['compact_review']))
            with self.assertRaisesRegex(ValueError, 'review subjects changed'):
                k.verify(root)

    def test_preview_metadata_integrity_and_schema(self):
        changes = [({'actual_mesh_triangles': False}, 'actual-mesh preview provenance'),
                   ({'renderer_provenance': []}, 'actual-mesh preview provenance'),
                   ({'renderer_provenance': 'not a record'}, 'actual-mesh preview provenance'),
                   ({'renderer_provenance': [{}]}, 'actual-mesh preview provenance'),
                   ({'renderer_provenance': [{'path':'renderer.py', 'sha256':'bad'}]},
                    'actual-mesh preview provenance'),
                   ({'camera': 'not a matrix'}, 'invalid preview matrix'),
                   ({'camera': [[0,0,0],[0,0,0],[0,0,0]]}, 'invalid preview matrix'),
                   ({'rotation': None}, 'invalid preview matrix'),
                   ({'rotation': [[1,0,0],[1,0,0],[0,0,1]]}, 'invalid preview matrix'),
                   ({'width': -800}, 'invalid preview dimensions'),
                   ({'bounds': None}, 'invalid preview bounds'),
                   ({'bounds': [[0,0],[0,1]]}, 'invalid preview bounds')]
        for change, message in changes:
            for rehash in (False, True):
                with self.subTest(change=change, rehash=rehash), tempfile.TemporaryDirectory() as temp:
                    root = Path(temp)
                    self.altered_manifest_root(root, lambda d: None)
                    folder = root/'development/shared-backs/kumiko-B2'
                    path = folder/'K2-views.json'
                    data = json.loads(path.read_text())
                    if set(change) & {'actual_mesh_triangles', 'renderer_provenance'}:
                        data.update(change)
                    else:
                        data['views'][0].update(change)
                    path.unlink()  # Replace the fixture symlink, never its source.
                    path.write_text(json.dumps(data))
                    if rehash:
                        manifest = folder/'fronts.json'
                        record = json.loads(manifest.read_text())
                        record['fronts'][1]['views_sha256'] = k.sha(path.read_bytes())
                        manifest.write_text(json.dumps(record))
                    with self.assertRaisesRegex(ValueError, message if rehash else 'preview record changed'):
                        k.verify(root)

    def test_source_change_after_verification_cannot_be_exported(self):
        for subject in ('Front', 'Back'):
            with self.subTest(subject=subject), tempfile.TemporaryDirectory() as temp:
                root = Path(temp)/'repo'
                self.altered_manifest_root(root, lambda d: None)
                base = root/'development/shared-backs'
                if subject == 'Back':
                    original = (base/'B2/Back.3mf').read_bytes()
                    (base/'B2').unlink()
                    (base/'B2').mkdir()
                    path = base/'B2/Back.3mf'; path.write_bytes(original)
                else:
                    path = base/'kumiko-B2/K1-Front.3mf'
                    original = path.read_bytes(); path.unlink(); path.write_bytes(original)
                verified = k.verify

                def verify_then_change(repo):
                    result = verified(repo)
                    with zipfile.ZipFile(path) as z:
                        members = {n: z.read(n) for n in z.namelist()}
                    model = ET.fromstring(members['3D/3dmodel.model'])
                    vertex = model.find('.//'+k.CORE+'vertex')
                    vertex.set('x', repr(float(vertex.get('x')) + .01))
                    members['3D/3dmodel.model'] = ET.tostring(model)
                    with zipfile.ZipFile(path, 'w') as z:
                        for n, body in members.items(): z.writestr(n, body)
                    return result

                destination = Path(temp)/'export'
                with mock.patch.object(k, 'verify', side_effect=verify_then_change):
                    with self.assertRaisesRegex(ValueError, 'changed after verification'):
                        k.export(destination, root)
                self.assertFalse((destination/'K1'/f'{subject}.3mf').exists())


if __name__ == '__main__': unittest.main()
