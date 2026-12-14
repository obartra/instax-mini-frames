# SPDX-License-Identifier: MIT
"""Kinematic B2 loading screen. Mechanism coordinates are installed millimeters."""
import numpy as np
from manifold3d import Manifold
from kumiko_trials import SHARED, solid, read_model, require


def loading():
    vertices, faces = read_model(SHARED/'B2/Back.3mf')
    points = np.array(vertices) - [0, 0, 6.4]
    back = solid(points, faces)
    # Union of all 86.3 x 54.3 x 1.2 room positions through the left entrance.
    sweep = Manifold.cube((193.15,54.3,1.2)).translate((-150,-27.15,-1.2))
    magnets = [Manifold.cylinder(3,3,quality=128).translate((x,y,-6.4))
               for x,y in ((-36,-18),(-36,18),(36,0))]
    for magnet in magnets:
        require((back ^ magnet).is_empty() and (sweep ^ magnet).is_empty(), 'magnet')
    hits = (back ^ sweep).decompose()
    require(len(hits)==4 and all(h.volume()>.37 for h in hits), 'rest control')
    # Retain all faces. Translate each bulb, linearly interpolating along the
    # existing long arm triangles to the fixed anchor, without scaling the fork.
    x,y = abs(points[:,0]),abs(points[:,1])
    tips = (x>10.3)&(x<12.7)&(y>26)&(y<28.5)
    require(set(np.round(points[tips,2],6)) == {-6.4,-.2}, 'spring height')
    for travel in (0.15,0.25,0.35):
        flex = points.copy()
        flex[tips,1] += travel*np.sign(points[tips,1])
        moved = solid(flex,faces)
        intrusion = (moved ^ sweep).volume()
        require((intrusion > 1e-7) == (travel<.3), 'spring travel')
        print(travel, 'mm outward, swept interference mm3', intrusion)
    return sweep


if __name__ == '__main__':
    loading()
