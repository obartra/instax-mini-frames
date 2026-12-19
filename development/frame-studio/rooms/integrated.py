# SPDX-License-Identifier: MIT
"""Derive both interactive LODs from the downloadable two-colour front."""
from io import BytesIO
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZipFile
import os
import re
import subprocess
import manifold3d as md
import numpy as np

dest = Path(os.environ['DEST'])
for original in sorted(Path('out').glob('rococo-*.glb')):
    kit = dest.parent / 'downloads/files' / (original.stem + '-kit.zip')
    with ZipFile(kit) as archive, ZipFile(BytesIO(archive.read('Front.3mf'))) as model:
        raw = model.read('3D/3dmodel.model')
    vertices = np.array(re.findall(rb'<vertex x="([^"]+)" y="([^"]+)" z="([^"]+)"', raw), 'd')
    faces = np.array(re.findall(rb'<triangle v1="(\d+)" v2="(\d+)" v3="(\d+)"', raw), 'uint64')
    body = md.Manifold(md.Mesh64(vertices, faces))
    assert body.status() == md.Error.NoError and body.volume() > 0
    with TemporaryDirectory() as temp:
        for i, section in enumerate(body.split_by_plane((0,0,1), 2.68)):
            data = section.to_mesh64()
            points, indices = data.vert_properties, data.tri_verts
            # Discard internal caps. Preserve the common boundary in both LODs.
            keep = (abs(points[:,2][indices]-2.68) > 1e-7).any(axis=1)
            ((points-[0,0,2.30])/1000).astype('<f4').tofile(Path(temp)/f'{i}.pos')
            indices[keep].astype('<u4').tofile(Path(temp)/f'{i}.idx')
        subprocess.run(['node','rooms/integrated.mjs',original.name,temp],check=True)
