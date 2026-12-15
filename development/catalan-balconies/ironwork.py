"""Ironwork and pierced railings. Dimensions are installed millimetres."""

from xml.etree import ElementTree as ET

import cadquery as cq
import manifold3d as mf
import numpy as np
from shapely import Polygon, orient_polygons
from shapely.affinity import scale, translate

from geometry import HERE, box, disc, move, placed, turn, union

FACE = 3.4
FLOOR = -29
BASE = FLOOR + 1.6
FIT = 0.17


def relief(plan, depth):
    outlines = []
    for poly in getattr(plan, "geoms", [plan]):
        p = orient_polygons(poly)
        outlines.extend(np.asarray(ring.coords)[:-1] for ring in [p.exterior, *p.interiors])
    return mf.CrossSection(outlines).extrude(depth)


def trace(index, height, mid):
    """Scale the ink contour and round off hairlines at the nozzle scale."""
    path = ET.parse(HERE / "scrolls.svg").getroot()[index]
    rings = [
        np.fromstring(chunk.replace(",", " "), sep=" ").reshape(-1, 2)
        for chunk in path.get("d").replace("M", "").split("Z")
        if chunk.strip()
    ]
    ink = Polygon(rings[0], rings[1:])
    x1, y1, x2, y2 = ink.bounds
    size = height / (y2 - y1)
    plan = translate(ink, -(x1 + x2) / 2, -(y1 + y2) / 2)
    plan = scale(plan, size, -size, origin=(0, 0))
    width = 0.060 if index == 0 else max(0.03, (1.01 - 10 * size) / 2)
    plan = plan.buffer(width).buffer(-0.45).buffer(0.45)
    plan = plan.buffer(0.31).buffer(-0.31).simplify(0.022)
    if plan.geom_type != "Polygon":
        raise ValueError(f"Disconnected ironwork in panel {index}")
    return translate(plan, 0, mid)


def rail_cap(x, y, w, h, d):
    return box(x, y, 0, w, h, d).faces(">Z").edges("|X").fillet(0.22)


def ball(x, y, r):
    cap = (
        cq.Workplane("XY")
        .sphere(r)
        .translate((x, y, 0.98))
        .intersect(box(x, y, 0.96, 2 * r + 0.2, 2 * r + 0.2, r + 0.15))
    )
    return union([disc(x, y, r, 1.02), cap])


def standard(x, top):
    # The rear spine carries both sides of the helical square on the bed.
    shaft = (
        cq.Workplane("XZ", origin=(x, top - 0.70, 1.32))
        .rect(1.74, 1.74)
        .twistExtrude(top - BASE - 1.40, 540)
    )
    h = top - FLOOR + 2.1
    items = [shaft, box(x, FLOOR + h / 2, 0, 1.76, h, 1.4)]
    for y in (BASE + 0.34, top - 0.4):
        items.append(rail_cap(x, y, 2.54, 1.52, 2.54))
    items.append(ball(x, top + 1.97, 1.43))
    return union(items)


def spindle(top):
    # The two tapered lobes and collar are surfaces of revolution. A flat rear
    # rib follows the same silhouette so that every bead starts on the bed.
    half = (top - BASE) / 2
    lower = [
        (0.86, 0),
        (0.84, 2),
        (1.16, 2.23),
        (1.18, 2.60),
        (0.76, 2.86),
        (0.75, 3.20),
        (1.19, half - 3.2),
        (1.21, half - 2.5),
        (1.13, half - 2.12),
        (0.76, half - 1.21),
        (0.77, half - 0.89),
        (1.11, half - 0.58),
        (1.21, half - 0.25),
    ]
    profile = lower + [(r, 2 * half - y) for r, y in reversed(lower)]
    section = mf.CrossSection([np.array([(0, 0), *profile, (0, 2 * half)])])
    round_face = placed(section.revolve(24, -180), move(y=BASE, z=0.94) @ turn("x", -90))
    outline = Polygon(profile + [(-r, y) for r, y in reversed(profile)])
    return union([round_face, placed(relief(outline, 0.94), move(y=BASE))])


def ring_panel(post, top):
    # Two rows of forged rings with a twelve o'clock and six o'clock tang.
    pitch = 4.12
    low, high = BASE + pitch, top - pitch
    mid = (low + high) / 2
    h = high - low
    for y in (low, high):
        yield rail_cap(0, y, 2 * post, 1.10, 1.45)
    ring = cq.Workplane("XY").circle(1.96).circle(1.05).extrude(1.28)
    ring_shape = union([ring])
    for y in (BASE + pitch / 2, top - pitch / 2):
        for x in np.linspace(-post + 4, post - 4, 9):
            yield placed(ring_shape, move(x, y, 0))

    # Explicit nested outlines keep the short-axis stroke a full millimetre.
    def oval(rx, ry):
        theta = np.linspace(0, np.pi * 2, 57)[:-1]
        return Polygon(np.column_stack([rx * np.cos(theta), ry * np.sin(theta) + mid]))

    yield relief(oval(5.78, h / 2 + 0.05) - oval(4.78, h / 2 - 0.95), 1.48)
    yield relief(oval(2.92, 3.31) - oval(1.92, 2.31), 1.48)
    for sign in (-1, 1):
        yield box(sign * 4, mid, 0, 2.9, 1, 1.48)
        yield box(0, mid + sign * (h / 4 + 1.45), 0, 0.97, h / 2 - 2.84, 1.48)
        for x in np.linspace(7.56, post, 7)[:-1]:
            yield box(sign * x, mid, 0, 1.00, h, 1.36)


def front_panel(number, post, top):
    h = top - BASE
    middle = BASE + h / 2
    pieces = [
        rail_cap(0, top, 2 * post + 2.76, 1.44, 1.96),
        rail_cap(0, BASE, 2 * post + 1.76, 1.20, 1.5),
    ]
    if number == 2:
        pieces.append(relief(trace(1, h - 2, middle), 1.44))
        pieces.append(box(0, middle, 0, 1.05, h, 1.46))
        for sign in (-1, 1):
            pieces.append(standard(sign * post, top))
            for x in np.linspace(8.35, post, 7)[:-1]:
                pieces.append(box(sign * x, middle, 0, 1.02, h, 1.4))
        return pieces
    if number == 4:
        turned = spindle(top)
        for x in np.linspace(-post, post, 11):
            pieces.append(placed(turned, move(x)))
        for x in (-post, post):
            pieces.extend(
                [box(x, middle + 0.32, 0, 1.72, h + 3.84, 1.54), ball(x, top + 2.25, 1.62)]
            )
        return pieces
    for x in (-post, post):
        pieces.append(box(x, (FLOOR + top) / 2, 0, 1.72, h + 1.6, 1.46))
    if number == 3:
        pieces.extend(ring_panel(post, top))
        return pieces
    if number == 5:
        for x in np.linspace(-post, post, 19)[1:-1]:
            pieces.append(box(x, middle, 0, 0.97, h, 1.30))
        return pieces
    if number == 1:
        ink = trace(0, h - 0.01, middle)
        pieces.append(relief(ink, 1.43))
        start, count = ink.bounds[2] + 1.75, 6
    elif number == 7:
        ink = trace(2, h, middle)
        pieces.append(relief(ink, 1.43))
        start, count = ink.bounds[2] + 5.2, 5
    for sign in (-1, 1):
        for x in np.linspace(start, post, count + 1)[:-1]:
            pieces.append(box(sign * x, middle, 0, 1.02, h, 1.40))
    return pieces


def add_railing(kit, number, post, front):
    """Return cutters in frame coordinates for the wall and the slab."""
    top = {1: -4.8, 2: -6.2, 3: -4.4, 4: -4.5, 5: -8, 6: -5.4, 7: -5.2}[number]
    color = "stone" if number == 4 else "black"
    if number == 6:
        walls, deck = modernista(kit, post)
        front = 12
    else:
        walls = []
        deck = []
        front_parts = front_panel(number, post, top)
        for x in [-post + 3, -post / 3, post / 3, post - 3]:
            front_parts.append(box(x, FLOOR + 0.15, 0, 3.2, 3.30, 1.50))
            deck.append(box(x, FLOOR - 0.75, front - FIT, 3.54, 1.5 + 2 * FIT, 1.5 + 2 * FIT))
        kit.add("Rail-front", color, union(front_parts), move(z=front))
    length = front - FACE
    midpoint = (front + FACE) / 2
    parts = [box(midpoint, top, 0, length, 1.44, 1.4), box(midpoint, BASE, 0, length, 1.20, 1.4)]
    if number == 6:
        parts.extend(
            [
                box(midpoint, -9.45, 0, length, 1.04, 1.4),
                box(5.10, (BASE + top) / 2, 0, 1.1, top - BASE, 1.4),
            ]
        )
    elif number == 4:
        turned = spindle(top)
        for z in np.linspace(FACE + 4.2, front - 5.7, 3):
            parts.append(placed(turned, move(z)))
    else:
        for z in np.linspace(FACE + 1.8, front - 3.5, max(2, round(length / 5.2))):
            parts.append(box(z, (BASE + top) / 2, 0, 1.02, top - BASE, 1.4))
    for y in (top, BASE):
        parts.append(box(FACE - 0.5, y, 0, 1.8, 2.1, 1.40))
        for x in [-post, post]:
            walls.append(box(x, y, FACE - 1.4 - FIT, 1.4 + 2 * FIT, 2.1 + 2 * FIT, 1.82))
    for z in [midpoint] if length < 15 else [midpoint - length / 6, midpoint + length / 6]:
        parts.append(box(z, FLOOR + 0.15, 0, 3.20, 3.30, 1.4))
        for x in [-post, post]:
            deck.append(
                box(x, FLOOR - 0.75, z - 1.6 - FIT, 1.4 + 2 * FIT, 1.5 + 2 * FIT, 3.2 + 2 * FIT)
            )
    side = union(parts)
    for x in [-post, post]:
        if number == 4 and x > 0:
            kit.add(
                "Rail-return-R",
                color,
                side.mirror((0, 1, 0)),
                move(x - 0.70, 0, 0) @ turn("y", -90) @ turn("x", 180),
            )
        else:
            kit.add("Rail-return", color, side, move(x + 0.70, 0, 0) @ turn("y", -90))
    return walls, deck


def rope():
    """A twisted oval shaft. The bed forms one flat face of its cross-section."""
    from geometry import indexed

    rows = []
    for y in np.linspace(-27.66, -3.46, 165):
        # The lower return bends more abruptly than the upper shoulder.
        t = max(0.0, min(1.0, (y + 26.7) / 4, (-y - 11.1) / 9.4))
        z = 14.68 + 2.50 * (1 - np.cos(np.pi * t))
        slope = 2.50 * np.pi * np.sin(t * np.pi) / (4 if y < -21.6 else 9.4)
        width = (1 + slope * slope) ** 0.5
        phase = y * np.pi / 2.37
        theta = np.linspace(0, np.pi, 13)
        radii = 0.82 + 0.14 * np.cos(2 * (theta - phase))
        profile = [(z + 0.68 * width, y, 0)]
        for angle, r in zip(theta, radii):
            profile.append((z + r * np.cos(angle) * width, y, 0.78 + r * np.sin(angle)))
        profile.append((z - 0.68 * width, y, 0))
        rows.append(profile)
    n = len(rows[0])
    faces = []
    for j in range(len(rows) - 1):
        for i in range(n):
            a = j * n + i
            b = j * n + (i + 1) % n
            faces.extend([(a, a + n, b + n), (a, b + n, b)])
    last = n * (len(rows) - 1)
    for i in range(1, n - 1):
        faces.extend([(0, i, i + 1), (last, last + i + 1, last + i)])
    return indexed(np.vstack(rows), faces)


def hooked_bar():
    """Print on one side. Rear tenons locate in the comb, front tenon in the flower."""
    from shapely import LineString

    theta = np.linspace(np.pi, -1.21, 47)
    curl = LineString(np.column_stack((16.43 + 1.75 * np.cos(theta), -3.9 + 1.75 * np.sin(theta))))
    items = [
        rope(),
        relief(curl.buffer(0.67, quad_segs=5), 1.56),
        box(14.69, -27.6, 0, 2.58, 2.8, 1.64),
        box(14.69, FLOOR - 0.55, 0, 1.93, 1.9, 1.64),
        box(14.47, -5.25, 0, 2.14, 2.5, 1.64),
        box(14.45, -9.45, 0, 2.10, 1.36, 1.64),
        box(20.20, -21.6, 0, 1.50, 2.10, 1.64),
        box(21.20, -21.6, 0, 1.14, 1.10, 1.64),
    ]
    for level in (-27.40, -5.4):
        items.append(box(13.06, level + 0.49, 0, 1.72, 1.04, 1.64))
    return union(items)


def flowers(positions):
    from shapely import Point, union_all

    outline = [Point(0, 0).buffer(2.14, quad_segs=8)]
    for t in np.linspace(0, 2 * np.pi, 6, endpoint=False):
        outline.append(Point(1.84 * np.cos(t), 1.84 * np.sin(t)).buffer(0.85, quad_segs=5))
    petals = relief(union_all(outline).simplify(0.038), 1.92)
    boss = mf.CrossSection(
        [
            np.array(
                [
                    (0, 1.75),
                    (0.83, 1.75),
                    (0.83, 2.2),
                    (0.74, 2.46),
                    (0.52, 2.60),
                    (0.27, 2.68),
                    (0, 2.69),
                ]
            )
        ]
    ).revolve(16)
    slot = box(0, 0, -0.2, 1.98, 1.44, 1.19)
    strip = box(0, -21.6, 0, positions[-1] * 2, 1.22, 1.2)
    flower = union([petals, boss])
    return union([strip, *[placed(flower, move(x, -21.6)) for x in positions]]) - union(
        [placed(slot, move(x, -21.6)) for x in positions]
    )


def modernista(kit, post):
    # Assemble the two combs onto the bars before inserting the whole fence into the slab.
    positions = np.linspace(-post, post, 13)
    bar = hooked_bar()
    walls = []
    deck = []
    for x in positions:
        kit.add("Rail-hook", "black", bar, move(x + 0.82) @ turn("y", -90))
        deck.append(box(x, FLOOR - 0.75, 14.69 - 0.965 - FIT, 1.98, 1.84, 2.27))
    ties = [box(0, -9.45, 0, 2 * post, 1.04, 1.4)]
    notches = []
    for level in (-27.4, -5.4):
        ties.append(box(0, level, 0, 2 * post + 3.8, 2.30, 1.4))
        for x in positions:
            notches.append(box(x, level + 0.72, -0.2, 1.98, 1.84, 1.8))
    for x in (-post, post):
        ties.append(box(x, -16.4, 0, 3.80, 22, 1.40))
    kit.add("Rail-comb", "black", union(ties) - union(notches), move(z=12))
    kit.add("Rail-flowers", "black", flowers(positions), move(z=20.95))
    return walls, deck
