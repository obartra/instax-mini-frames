# SPDX-License-Identifier: MIT
"""Check the actual individual and bundled production downloads."""
from hashlib import sha256
from io import BytesIO
import json
import re
from pathlib import Path
import subprocess
from tempfile import TemporaryDirectory
from zipfile import ZipFile

root = Path('dist/downloads')
catalog = json.loads((root / 'catalog.json').read_text())
kits = [r for r in catalog['designs'] if r['family'] == 'rococo']
assert len(kits) == 8
colors = {'Front.3mf': b'#FFFFFFFF', 'Mat.3mf': b'#FFFFFFFF', 'Back.3mf': b'#FFFFFFFF'}
for family, expected in (('rococo', 8), ('mediterranean-balconies', 13)):
    assert catalog['collections'][family]['bundle']
    family_kits = [r for r in catalog['designs'] if r['family'] == family]
    assert len(family_kits) == expected
    with TemporaryDirectory() as tmp:
        target = Path(tmp) / (family + '-kits.zip')
        subprocess.run(['node', Path(__file__).with_name('rococo_bundle.cjs').resolve(), target, family],
                       cwd=root, check=True)
        with ZipFile(target) as bundle:
            assert len(bundle.namelist()) == len(family_kits)
            for row in family_kits:
                assert bundle.read(row['key'] + '.zip') == (root / row['portable']).read_bytes()

for row in kits:
    folder = row['key']
    assert row['recipe'] == dict(Front='Antique gold', Mat='White', Back='White')
    assert set(row['spools']) == {'Antique gold', 'White'}
    with ZipFile(root / row['portable']) as kit:
        for name in ('README.txt', 'FILAMENTS.txt'):
            notes = kit.read(name)
            assert b'White' in notes and b'Antique gold' in notes and b'0.36 mm' in notes
            assert b'Keep White loaded' in notes and b'before layer 4' in notes
            assert b'ivory' not in notes.lower() and b'charcoal' not in notes.lower()
        for name, color in colors.items():
            raw = kit.read(name)
            if 'MODEL-SHA256.txt' in kit.namelist():
                digest = sha256(raw).hexdigest() + '  ' + name
                assert digest.encode() in kit.read('MODEL-SHA256.txt')
            with ZipFile(BytesIO(raw)) as model:
                xml = model.read('3D/3dmodel.model')
                assert set(re.findall(rb'displaycolor="([^"]+)"', xml)) == {color}, (folder, name)
    print(folder, 'verified')
