"""Repack the published millimeter mesh at 1 micron resolution, with its rim at z=0."""
from pathlib import Path
from zipfile import ZipFile
from xml.etree import ElementTree
from struct import pack
from base64 import b64encode
import sys

root=Path(__file__).resolve().parents[1]
with ZipFile(root.parents[1]/'website/casting/Back-Flat.3mf') as archive:
    model=ElementTree.fromstring(archive.read('3D/3dmodel.model'))
assert model.get('unit')=='millimeter'
assert len(model.findall('.//{*}mesh'))==1 and model.find('.//{*}item').get('transform') is None
points=[tuple(round(float(v.get(k))*1000) for k in 'xyz') for v in model.iterfind('.//{*}vertex')]
assert max(z for x,y,z in points)==7800
faces=[tuple(int(t.get(k)) for k in ('v1','v2','v3')) for t in model.iterfind('.//{*}triangle')]
data=b''.join(pack('<iih',x,y,z-7800) for x,y,z in points)+b''.join(pack('<3H',*f) for f in faces)
target=root/'public/cast/flat-back.mjs'
source="""// Generated from website/casting/Back-Flat.3mf by review/pack-back.py
export const count=%d
export const payload='%s'
"""%(len(points),b64encode(data).decode())
if '--check' in sys.argv:
    assert target.read_text()==source
else:
    target.write_text(source)
