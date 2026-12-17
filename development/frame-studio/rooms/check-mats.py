"""Check the Rococo ledge and sightlines to the film border on both tiers."""
from pathlib import Path
import json
import numpy as np
from PIL import Image
from embreex import rtcore_scene
from embreex.mesh_construction import TriangleMesh

frames = sorted(Path('cache').glob('rococo-*.scene'))
assert len(frames) == 8
for frame in frames:
    meta = json.loads(frame.read_text())
    mat = meta['groups'].index('Warm ivory') + 1
    for angle in range(3):
        mask = np.asarray(Image.open(f'out/{frame.stem}{angle}.png'))[:, :, 0]
        assert not np.any(mask == 255), (frame, angle, 'paper')
        if angle == 0:
            # An insert-only assignment occupies under 2% of the frame.
            assert np.sum(mask == mat) > .05 * np.sum(mask > 0), frame

    x, y, z, w, h = meta['photo']
    _, _, sheet_z, width, height = meta['sheet']
    xx, yy = np.mgrid[-width/2:width/2:.2, -height/2:height/2:.2] + .1
    for tier in ('draco', 'mobile'):
        vertices = np.fromfile(frame.with_suffix('.'+tier), 'f').reshape(-1, 3, 3)
        scene = rtcore_scene.EmbreeScene()
        mesh = TriangleMesh(scene, vertices)
        # Shoot outward from the unprinted paper at 0.2 mm spacing.
        for a, b in [(0,0), (.48,-.42), (0,-3.03), (-.6,0), (.6,0), (0,.6), (0,-.6)]:
            border = (abs(xx+a*(z-sheet_z)-x)>w/2) | (abs(yy+b*(z-sheet_z)-y)>h/2)
            origins = np.c_[xx[border], yy[border], np.full(border.sum(), sheet_z)].astype('f')
            hits = scene.run(origins, np.tile([a,b,1], (len(origins),1)).astype('f'))
            assert (hits >= 0).all(), (frame, tier, a, b, int((hits<0).sum()))
    print(frame.stem, 'mat and film coverage passed', flush=True)
