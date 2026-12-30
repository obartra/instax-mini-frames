"""Common 110 mm facade, in existing film and hinge coordinates."""

import manifold3d as md
import numpy as np
from consolidate import block as box, join as union

M = md.Manifold

SIDE = 110.0
BOTTOM = {1: -44.5, 7: -43.66}


def tile_bottom(number):
    return BOTTOM.get(number, -45.0 if number <= 8 else -55.0)


def square_wall(number, wall):
    bottom = tile_bottom(number)
    top = bottom + SIDE
    # Keep the rose, guides and pivot dimensions intact. Reprofile only the
    # uppermost moulding above the decor, leaving pin bores at their true XY.
    if number in (1, 2):
        seam = 62 if number == 1 else 61
        high, low = wall.split_by_plane((0, 1, 0), seam)
        scale = (top - seam) / (wall.bounding_box()[4] - seam)
        wall = low + high.translate((0, -seam, 0)).scale((1, scale, 1)).translate(
            (0, seam, 0)
        )
    outer = md.Manifold.cube((SIDE, SIDE, 3.4)).translate((-55, bottom, 0))
    half = {1: 51.5, 2: 49.7, 3: 39.5, 4: 51.5, 5: 49.7, 6: 39.5, 7: 39.5, 8: 51.5}.get(
        number, 50
    )
    # Overlap the perimeter chamfer, keeping the center and sockets untouched.
    inset = 0.32 if number <= 8 else 0
    inner_top = {8: 62, 1: 64, 2: 64}.get(number, 64 if number <= 8 else 50)
    inner_bottom = -45 if number <= 8 else -50
    inner = md.Manifold.cube(
        (2 * (half - inset), inner_top - inner_bottom - 2 * inset, 6)
    )
    inner = inner.translate((-half + inset, inner_bottom + inset, -1))
    body = wall.trim_by_plane((0, 1, 0), bottom) + (outer - inner)
    assert len(body.decompose()) == 1
    return extend_wall(number, body.simplify(1e-6))


def stretch(m, x0, old, new):
    p, q = m.split_by_plane((1, 0, 0), x0)
    q, r = q.split_by_plane((1, 0, 0), -x0)

    def grow(p, x):
        return (
            p.translate((-x, 0, 0))
            .scale(((new - x0) / (old - x0), 1, 1))
            .translate((x, 0, 0))
        )

    return grow(p, x0) + q + grow(r, -x0)


def widen_top(w, y, x0, old, new):
    part = w ^ box(0, y + 20, 17, 115, 40, 27.2)
    return (w - part) + stretch(part, x0, old, new)


def courses(w, heights):
    return w - union([box(0, y, 3.31, 112, 0.58, 0.38) for y in heights])


def add_blocks(w):
    # Rebuild the truncated end blocks to the bond of the original ashlar.
    items = []
    for j in range(11):
        y = -44.65 + j * 9.65
        h = min(8.91, 65 - y - 0.1)
        for s in (-1, 1):
            l = 36.35 if not j % 2 else 27.35
            for a in [l, l + 18]:
                b = min(55, a + 17.3)
                if b - a < 1.6:
                    continue
                a = max(a, 37.96)
                if a >= b:
                    continue
                z = 0.97 + 0.06 * np.sin(j + s)
                items.append(
                    M.hull_points(
                        [
                            (s * x, yy, zz)
                            for zz, k in [(3.31, 0), (3.4, 0), (3.4 + z, 0.48)]
                            for x in [a + (k if a > 39 else 0), b - k]
                            for yy in [y + 0.095 + k, y + 0.095 + h - k]
                        ]
                    )
                )
    for x in range(-54, 55, 18):
        a = max(-55, x - 8.65)
        b = min(55, x + 8.65)
        items.append(
            M.hull_points(
                [
                    (xx, y, z)
                    for z, k in [(3.3, 0), (3.4, 0), (4.34, 0.48)]
                    for xx in (a + k, b - k)
                    for y in (61.62 + k, 65 - k)
                ]
            )
        )
    # Recut the old boundary behind the block ends.
    for side in (-1, 1):
        w -= box(side * 47.0, 12, 4.0, 17.90, 78, 1.20)
    return w + union(items)


def extend_wall(i, w):
    if i == 1:
        w = widen_top(w, 46.1, 33, 52.65, 55)
    if i == 2:
        w = widen_top(w, 45.55, 45, 53.3, 55)
        for s in [-1, 1]:
            for y in [-39.8, -31.1, -21.8, -12.9, -4.1, 4.7, 13.6, 22.6, 33.4, 40.2]:
                w -= box(
                    s * 52,
                    y,
                    3.39 if -23.4 < y < 37.4 else 3.20,
                    6.6,
                    0.72,
                    0.38 if -23.4 < y < 37.4 else 0.70,
                )
    if i == 3:
        w = courses(w, [-39.5, -23.2, -7, 9, 25, 41, 57])
    if i == 4:
        w = courses(w, [44.8, -39.4])
    if i == 5:
        w = courses(w, [48.6, 51.3, -39.5])
    if i == 6:
        w = add_blocks(w)
    if i == 7:
        w = courses(w, [-40, -22, -4, 14, 32, 50])
    if i == 8:
        for s in [-1, 1]:
            for y in [-31.5, -14, 1, 15, 42.7]:
                w -= box(s * 53, y, 3.11, 4.6, 0.72, 0.75)
        sill = w ^ box(0, -43.65, 8, 110, 2.77, 9.20)
        w = (w - sill) + stretch(sill, 44, 51.1, 55)
    return w.simplify(0.001) if i == 6 else w


def extend_trim(i, n, m):
    """Extend the roof in frame coordinates, retaining the original print orientation."""
    if i == 7 and n == "Roof":
        m, brick = m.split_by_plane((0, 1, 0), 60.3)
        pitch = 80.6 / 12
        for s in [-1, 1]:
            chunk = m ^ box(s * (40.3 - pitch), 58, 8, 2 * pitch + 0.1, 25, 20)
            m += chunk.translate((s * 2 * pitch, 0, 0))
        m = m.scale((110 / (2 * m.bounding_box()[3]), 1, 1))
        return m + brick.scale((109.0 / 79.3, 1, 1))
    if n == "Roof":
        return m.scale((110 / (2 * m.bounding_box()[3]), 1, 1))
    if i == 8 and n == "Frieze":
        return m.scale((109.6 / 101.05, 1, 1))
    return m
