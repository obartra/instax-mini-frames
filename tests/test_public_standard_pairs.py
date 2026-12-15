# SPDX-License-Identifier: MIT
"""A current ZIP checksum must not hide a substituted Front or wrong back type."""
from io import BytesIO
import json
from pathlib import Path
import shutil
import sys
import tempfile
import unittest
import zipfile
import xml.etree.ElementTree as ET

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'tools'))
from verify_brutalist_assets import verify, sha, verify_project_pose, verify_machine_presets, CORE

ROOT = Path(__file__).resolve().parents[1]


class PublicStandardPairTests(unittest.TestCase):
    def test_external_and_embedded_machine_presets_cannot_silently_diverge(self):
        row=json.loads((ROOT/'catalog/brutalist.json').read_text())['designs'][0]
        machine='Bambu Lab P2S 0.4 nozzle'
        parent=json.loads((ROOT/'catalog/printer-matrix.json').read_text())['models'][machine]['Back']
        with zipfile.ZipFile(ROOT/row['bambu']['archive']) as z:
            embedded={n:z.read(n) for n in z.namelist() if n.startswith('Bambu-Settings/')}
        with zipfile.ZipFile(ROOT/row['bambu']['printer_settings']/'bambu-lab-p2s-0-4-nozzle.zip') as z:
            external={n:z.read(n) for n in z.namelist()}
        verify_machine_presets(embedded,external,row['name'],machine,parent)
        target='Front-P2S.json'
        changed=json.loads(external[target]);changed['sparse_infill_density']='5%'
        bad=dict(external);bad[target]=json.dumps(changed).encode()
        with self.assertRaisesRegex(AssertionError,'external printer preset differs'):
            verify_machine_presets(embedded,bad,row['name'],machine,parent)
        for field,value in [('inherits','wrong printer parent'),('sparse_infill_density','5%'),
                            ('compatible_printers',['Bambu Lab A1 0.4 nozzle'])]:
            changed=json.loads(external[target]);changed[field]=value
            bad=dict(external);bad[target]=json.dumps(changed).encode()
            matched=dict(embedded);matched['Bambu-Settings/'+target]=bad[target]
            with self.subTest(field=field), self.assertRaisesRegex(AssertionError,'embedded printer preset changed'):
                verify_machine_presets(matched,bad,row['name'],machine,parent)

    def test_unchanged_mesh_cannot_hide_moved_or_duplicated_bambu_instances(self):
        manifest=json.loads((ROOT/'catalog/brutalist.json').read_text())
        row=manifest['designs'][0]
        with zipfile.ZipFile(ROOT/row['archive']) as z, zipfile.ZipFile(BytesIO(z.read('Universal/Back.3mf'))) as q:
            source=q.read('3D/3dmodel.model')
        with zipfile.ZipFile(ROOT/row['bambu']['archive']) as z, zipfile.ZipFile(BytesIO(z.read('Back.3mf'))) as q:
            project=q.read('3D/3dmodel.model')
        verify_project_pose(project,source)
        model=ET.fromstring(project)
        item=model.find(CORE+'build/'+CORE+'item')
        values=item.get('transform').split();values[9]=str(float(values[9])+1)
        item.set('transform',' '.join(values))
        with self.assertRaisesRegex(AssertionError,'plate placement changed'):
            verify_project_pose(ET.tostring(model),source)
        model=ET.fromstring(project)
        build=model.find(CORE+'build');build.append(ET.fromstring(ET.tostring(build[0])))
        with self.assertRaisesRegex(AssertionError,'build graph changed'):
            verify_project_pose(ET.tostring(model),source)

    def test_substituted_model_rejected_even_with_fresh_archive_checksum(self):
        for part in ('Front', 'Back'):
            with self.subTest(part=part), tempfile.TemporaryDirectory() as folder:
                root = Path(folder)
                for name in ('catalog/brutalist.json', 'website/brutalist/frames.json',
                             'website/downloads/catalog.json',
                             'development/shared-backs/brutalist-standard/fronts.json'):
                    target = root / name
                    target.parent.mkdir(parents=True, exist_ok=True)
                    shutil.copyfile(ROOT / name, target)
                path = root / 'catalog/brutalist.json'
                manifest = json.loads(path.read_text())
                row = manifest['designs'][0]
                with zipfile.ZipFile(ROOT / row['archive']) as archive:
                    members = {n: archive.read(n) for n in archive.namelist()}
                members['Universal/' + part + '.3mf'] = (
                    ROOT / 'development/shared-backs/canonical-snap/Peg.3mf').read_bytes()
                out = BytesIO()
                with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED) as archive:
                    for name, payload in members.items():
                        archive.writestr(name, payload)
                payload = out.getvalue()
                target = root / row['archive']
                target.parent.mkdir(parents=True, exist_ok=True)
                target.write_bytes(payload)
                row['archive_sha256'] = sha(payload)
                for member in row['members']:
                    member['sha256'] = sha(members[member['name']])
                path.write_text(json.dumps(manifest))
                with self.assertRaisesRegex(AssertionError,
                        'wrong Front' if part == 'Front' else 'wrong Back'):
                    verify(root)


if __name__ == '__main__':
    unittest.main()
