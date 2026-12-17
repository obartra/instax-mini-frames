# SPDX-License-Identifier: MIT
"""Check the actual individual and bundled production downloads."""
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path
import re
from zipfile import ZipFile

root = Path('dist/downloads')
catalog = json.loads((root / 'catalog.json').read_text())
kits = [r for r in catalog['designs'] if r['family'] == 'rococo']
assert len(kits) == 8
colors = {'Front.3mf': b'#FFFFFFFF', 'Mat.3mf': b'#FFFFFFFF', 'Back.3mf': b'#202323FF'}
with ZipFile(root / catalog['collections']['rococo']['portable']['url']) as bundle:
    for row in kits:
        folder = re.sub('[^a-z0-9]+', '-', row['title'].lower()).strip('-')
        with ZipFile(root / row['portable']) as kit:
            for name in kit.namelist():
                assert kit.read(name) == bundle.read(folder + '/' + name), (folder, name)
            for name in ('README.txt', 'FILAMENTS.txt'):
                notes = kit.read(name)
                assert b'White' in notes and b'Antique gold' in notes and b'0.36 mm' in notes
                assert b'Keep White loaded' in notes and b'before layer 4' in notes
                assert b'ivory' not in notes.lower()
            for name, color in colors.items():
                raw = kit.read(name)
                if 'MODEL-SHA256.txt' in kit.namelist():
                    digest = sha256(raw).hexdigest() + '  ' + name
                    assert digest.encode() in kit.read('MODEL-SHA256.txt')
                with ZipFile(BytesIO(raw)) as model:
                    xml = model.read('3D/3dmodel.model')
                    assert set(re.findall(rb'displaycolor="([^"]+)"', xml)) == {color}, (folder, name)
        print(folder, 'verified')
