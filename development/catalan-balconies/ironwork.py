"""Flat iron with a pair of wound corner standards and a central leafy grille."""

import cadquery as cq
import manifold3d as mf
import numpy as np
from shapely import LineString, Polygon, orient_polygons, union_all

from architecture import FACE, FLOOR, FRONT, IRON, POST, RETURNS
from geometry import box, disc, move, placed, turn, union


def bezier(points):
    p = np.asarray(points)
    t = np.linspace(0, 1, 13)[:, None]
    return np.vstack(
        [
            (1 - t) ** 3 * a + 3 * t * (1 - t) ** 2 * b + 3 * t * t * (1 - t) * c + t**3 * d
            for a, b, c, d in (p[i : i + 4] for i in range(0, len(p) - 1, 3))
        ]
    )


def stroke(points, width=1.02):
    return LineString(bezier(points)).buffer(width / 2, quad_segs=5)


def leaf(a, b, w):
    # A lenticular leaf with a rounded tip.
    p, q = np.array(a), np.array(b)
    d = q - p
    n = np.array([-d[1], d[0]]) * w / np.linalg.norm(d)
    m = p + d * 0.65
    return Polygon(bezier([p, p + 0.25 * d + n, m + n, q, m - n, p + 0.25 * d - n, p])).buffer(
        0.45, quad_segs=4
    )


def relief(plan, depth):
    outlines = []
    for poly in getattr(plan, "geoms", [plan]):
        p = orient_polygons(poly)
        outlines.extend(np.asarray(ring.coords)[:-1] for ring in [p.exterior, *p.interiors])
    return mf.CrossSection(outlines).extrude(depth)


def grille():
    # Coordinates are millimetres from the central stem, halfway up the rail.
    from shapely.affinity import scale

    curls = [
        stroke(
            [
                (0, -10.5),
                (0.4, -6),
                (9, -5),
                (9, 2.4),
                (9, 9.6),
                (1.6, 10.0),
                (1.6, 5.6),
                (1.6, 2.5),
                (5.8, 2.8),
                (4.9, 5.3),
            ]
        ),
        stroke(
            [
                (13.5, 10.4),
                (8.2, 9.8),
                (11.9, 0),
                (6.1, -3.3),
                (2.6, -5.3),
                (4.0, -9.6),
                (7.7, -9.55),
                (12.6, -9.5),
                (12.1, -3.45),
                (9.0, -4.45),
                (7.9, -4.7),
                (7.7, -6.2),
                (8.8, -6.8),
            ]
        ),
        stroke([(0, -5.7), (1.2, -1), (4.8, -1.7), (6.6, 0.6)]),
        leaf((3.75, -0.86), (6.9, 1.25), 0.57),
        leaf((0.0, -4.4), (2.12, -0.2), 0.57),
        leaf((11.05, 3), (13.1, -0.9), 0.61),
    ]
    half = union_all(curls)
    scroll = union_all([half, scale(half, xfact=-1, origin=(0, 0))])
    # Round off tiny islands between the tendrils.
    scroll = scroll.buffer(0.30, quad_segs=3).buffer(-0.30, quad_segs=3).simplify(0.035)
    return placed(relief(scroll, 1.36), move(y=-14.75))


def cap_rail(x, y, w, h, d):
    return box(x, y, 0, w, h, d).faces(">Z").edges("|X").fillet(0.22)


def standard(x):
    # A flat spine carries the back of the helical facets on the bed.
    shaft = cq.Workplane("XZ", origin=(x, -5.7, 1.38)).rect(1.86, 1.86).twistExtrude(18.14, 360)
    items = [shaft, box(x, -14.75, 0, 1.78, 26.5, 1.45)]
    for y in (-24.1, -5.4, -2.62):
        items.append(cap_rail(x, y, 3.05, 1.18, 2.66))
    foot = disc(x, -0.45, 1.88, 1.1)
    dome = (
        cq.Workplane("XY")
        .sphere(1.88)
        .translate((x, -0.45, 1.02))
        .intersect(box(x, -0.45, 1, 4, 4, 2.2))
    )
    items.extend([foot, dome])
    return union(items)


def rail():
    pieces = [
        cap_rail(0, -4.50, 87.6, 1.70, 1.92),
        cap_rail(0, -25, 86.2, 1.34, 1.55),
        cap_rail(0, -27.9, 86.2, 1.20, 1.50),
        grille(),
        box(0, -15, 0, 1.15, 22, 1.46),
    ]
    for sign in (-1, 1):
        pieces.append(standard(sign * POST))
        for x in [13.5, 18.55, 23.60, 28.65, 33.70, 38.75]:
            pieces.append(box(sign * x, -15.9, 0, 1.04, 23.9, 1.40))
            if x in (13.5, 23.60, 33.70):
                for y in (-8.2, -21.3):
                    pieces.append(cap_rail(sign * x, y, 2.25, 1.36, 1.92))
        for x in [9, 34]:
            pieces.append(box(sign * x, FLOOR - 0.60, 0, 3.20, 1.8, 1.50))
    return union(pieces)


def side():
    center = (FACE + FRONT) / 2
    parts = [
        box(center, y, 0, FRONT - FACE, h, 1.40)
        for y, h in [(-4.5, 1.70), (-25, 1.34), (-27.9, 1.2)]
    ]
    for x in [5, 10, 15.5, 21, 26]:
        parts.append(box(x, -15.9, 0, 1.02, 23.9, 1.4))
    for x in (10, 21):
        parts.append(box(x, FLOOR - 0.60, 0, 3.20, 1.8, 1.4))
    for y in RETURNS:
        parts.append(box(2.68, y, 0, 1.70, 2.30, 1.40))
    return union(parts)


def railing(kit):
    kit.add("Ironwork", IRON, rail(), move(z=FRONT))
    for sign in (-1, 1):
        kit.add("Return", IRON, side(), move(sign * POST + 0.7, 0, 0) @ turn("y", -90))
