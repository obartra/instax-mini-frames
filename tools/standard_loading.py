# SPDX-License-Identifier: MIT
"""Kinematic standard loading screen. Mechanism coordinates are installed millimeters."""

import numpy as np
from manifold3d import Manifold
from shapely.geometry import MultiPoint
from back_registry import SHARED, require
from verify_shared_backs import read_model


def contact_curve(points, faces, tips):
    """Bound the first-contact motion for both sides of the 54.3 mm room.

    For leading X=s, only bulb points with x<=s constrain entry. At every
    abscissa on the lower convex hull the necessary translation is
    max(0,27.15-y). The running maximum gives the continuous outward motion
    up to the innermost tip. Reversing s gives withdrawal. The hull is an
    outer bound including the connecting facets, not a force model.
    """
    f = np.array(faces)
    for side in (-1, 1):
        for rail in (-1, 1):
            active = tips & (points[:, 0] * side > 0) & (points[:, 1] * rail > 0)
            incident = f[active[f].any(axis=1)]
            fixed = points[incident[~active[incident]]]
            require(np.all(fixed[:, 1] * rail >= 27.15), "moving arm anchor")
            bulb = points[active, :2] * [1, rail]
            outline = np.asarray(MultiPoint(bulb).convex_hull.exterior.coords)
            # Solve each linear segment against the room boundary.
            starts = []
            for (x0, y0), (x1, y1) in zip(outline, outline[1:]):
                if (y0 < 27.15) != (y1 < 27.15):
                    starts.append(x0 + (x1 - x0) * (27.15 - y0) / (y1 - y0))
            require(len(starts) == 2, "bulb entrance")
            peak = bulb[bulb[:, 1].argmin()]
            require(
                min(starts) < peak[0] < max(starts)
                and abs(27.15 - peak[1] - 0.30) < 1e-8,
                "contact travel",
            )
            # All triangles crossing the room wall must move rigidly at
            # their inward edge. Other moving faces only retreat from it.
            cross = incident[(points[incident, 1] * rail < 27.15).any(axis=1)]
            require(active[cross].all(), "inward moving facets")
            print(
                "spring",
                side,
                rail,
                "leading X",
                round(min(starts), 4),
                "to",
                round(peak[0], 4),
                "mm, 0 to 0.30 mm deflection",
            )


def loading():
    from kumiko_trials import solid

    vertices, faces = read_model(SHARED / "standard/Back.3mf")
    points = np.array(vertices) - [0, 0, 6.4]
    back = solid(points, faces)
    # Union of all 86.3 x 54.3 x 1.2 room positions through the left entrance.
    sweep = Manifold.cube((193.15, 54.3, 1.2)).translate((-150, -27.15, -1.2))
    magnets = [
        Manifold.cylinder(3, 3, quality=128).translate((x, y, -6.4))
        for x, y in ((-36, -18), (-36, 18), (36, 0))
    ]
    for magnet in magnets:
        require((back ^ magnet).is_empty() and (sweep ^ magnet).is_empty(), "magnet")
    hits = (back ^ sweep).decompose()
    if not hits:
        # Simplified spring-free hollow PLA standard back: unobstructed photo channel.
        print("standard back photo channel clear: 0.0 mm3 swept interference")
        return sweep
    require(len(hits) == 4 and all(h.volume() > 0.37 for h in hits), "rest control")
    # Retain all faces. Translate each bulb, linearly interpolating along the
    # existing long arm triangles to the fixed anchor, without scaling the fork.
    x, y = abs(points[:, 0]), abs(points[:, 1])
    tips = (x > 10.3) & (x < 12.7) & (y > 26) & (y < 28.5)
    require(set(np.round(points[tips, 2], 6)) == {-6.4, -0.2}, "spring height")
    contact_curve(points, faces, tips)
    for travel in (0.15, 0.25, 0.30, 0.35):
        flex = points.copy()
        flex[tips, 1] += travel * np.sign(points[tips, 1])
        moved = solid(flex, faces)
        intrusion = (moved ^ sweep).volume()
        require((intrusion > 1e-7) == (travel < 0.3), "spring travel")
        print(travel, "mm outward, swept interference mm3", intrusion)
    return sweep


if __name__ == "__main__":
    loading()
