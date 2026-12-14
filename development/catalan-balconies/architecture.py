"""Portrait front and the cast stonework of Llibret negre."""

import json
from itertools import product

import cadquery as cq

from geometry import SHARED, box, disc, mesh3mf, move, placed, solid, turn, union
from shutters import AIR, EAR, HALF, JAMB, MID

DATA = json.loads((SHARED / "interfaces.json").read_text())
B2 = next(row for row in DATA["types"] if row["id"] == "B2")
PORTRAIT = turn("z", 90)
FACE = 3.2
FLOOR = -28.5
HALF_WIDTH = 45
POST = 42.35
FRONT = 27.65
DECK = 30.50
STONE = "ivory"
IRON = "black"
EAVES = 52.3
RETURNS = (-25.0, -4.5)


def cutters():
    socket = mesh3mf(SHARED / "canonical-snap/Socket.3mf")
    z0 = DATA["common_interface"]["socket_origin_installed_z_mm"]
    for (x, y, _), angle in zip(B2["peg_sites_installed_mm"], B2["peg_rotation_deg"], strict=True):
        yield placed(socket, PORTRAIT @ move(x, y, z0) @ turn("z", angle))
    for name in ("GuidePocket", "FrontMark"):
        p = SHARED / f"brutalist-B2/source-patches/engineering/B2-{name}.3mf"
        yield placed(mesh3mf(p), PORTRAIT)


def blank():
    panel = (
        box(0, 6, 0, 2 * HALF_WIDTH, 102, FACE)
        .edges("|Z")
        .fillet(1.0)
        .faces(">Z")
        .edges()
        .chamfer(0.32)
    )
    return solid(panel) - solid(box(0, MID, -1, 44, 60, 8))


def ring(w, h, width, z, depth, bevel):
    outside = box(0, MID, z, w, h, depth)
    frame = outside.cut(box(0, MID, z - 1, w - 2 * width, h - 2 * width, depth + 2))
    return frame.faces(">Z").edges().chamfer(bevel)


def ashlar():
    # Mortar is cut only through the top skin. Leave an unbroken band at the
    # opening and at the two mounting faces for the slab and cornice.
    def score(x, y, w, h):
        return box(x, y, FACE - 0.34, w, h, 1)

    for i, y in enumerate(range(-45, 56, 9)):
        if y > -45:
            yield score(0, y, 92, 0.68)
        for x in range(-39 + 10 * (i % 2), 45, 20):
            yield score(x, y + 4.5, 0.68, 9.3)


def niches():
    for x, y in product((-JAMB, JAMB), (-1, 1)):
        yield box(x, MID + y * (HALF + AIR + EAR / 2), 1.6, 2.64, EAR + 0.34, 3)
    for sign in (-1, 1):
        for y in RETURNS:
            yield box(sign * POST, y, 1.65, 1.76, 2.64, 3)
        yield box(sign * 18, FLOOR - 1.65, 1.6, 6.34, 3.64, 3)
        yield box(sign * 19, EAVES + 3.68, 1.60, 6.34, 5.0, 3)
        yield box(sign * 28, 47.14, 1.65, 7.84, 10.12, 3).edges("|Z").fillet(0.84)
    yield disc(0, 46.65, 5.03, 3, 1.65)


def wall():
    slab = blank() - union(ashlar())
    frame = [ring(47.2, 65.8, 1.6, 2.76, 1.53, 0.34), ring(46.2, 64.8, 0.93, 3.92, 0.98, 0.25)]
    return union([slab, *frame]) - union([*cutters(), *niches()])


def course(width, depth, start, height, radius, roundover):
    # The upper face of a ledge is its print bed.
    a = box(0, (FACE + depth) / 2, start, width, depth - FACE, height).edges("|Z").fillet(radius)
    return a.faces(">Z").edges().fillet(roundover)


def ledge(rows):
    return union(course(*row) for row in rows)


def balcony():
    top = ledge(
        [
            (91, DECK, 0, 1.8, 1, 0.20),
            (90.2, 30.1, 1.44, 1.5, 1.4, 0.56),
            (88, 29, 2.50, 1.82, 1.75, 0.87),
            (85.6, 27.8, 4.0, 1.12, 1.18, 0.34),
            (84, 27, 4.76, 1.36, 1.6, 0.38),
        ]
    )
    seams = [box(i, DECK, 0.0, 0.68, 1.24, 1.80) for i in range(-40, 41, 8)]
    keys = [box(i, 2.66, 0, 6, 1.7, 3.3) for i in (-18, 18)]
    sockets = [box(x, FRONT + 0.75, -1, 3.54, 1.84, 2.8) for x in (-34, -9, 9, 34)]
    sockets.extend(box(x, z, -1, 1.74, 3.54, 2.8) for x, z in product((-POST, POST), (10, 21)))
    return union([top, *keys]) - union([*seams, *sockets])


def cornice():
    top = ledge(
        [
            (91.2, 15.2, 0, 1.22, 1, 0.30),
            (89.8, 14.4, 1.02, 1.38, 1.2, 0.60),
            (88.2, 13.6, 2.08, 1.13, 1.0, 0.38),
            (86, 12.5, 2.95, 1.45, 0.92, 0.28),
        ]
    )
    return union([top, *[box(i, 2.65, 0, 6, 1.7, 3.05) for i in (-19, 19)]])


def corbel():
    import numpy as np
    from shapely import LineString

    from ironwork import relief

    # The scroll and the flutes face the viewer, with a second roll at the heel.
    base = box(0, 0, 0, 7.5, 9.78, 2.50).edges("|Z").fillet(0.67)
    shaft = (
        cq.Workplane("XY", origin=(0, -1.23, 2.20))
        .rect(6.7, 6.65)
        .workplane(offset=1.86)
        .center(0, 0.42)
        .rect(5.96, 5.75)
        .loft()
    )
    items = [
        base,
        shaft,
        box(0, 4.57, 1.65, 8.34, 1.18, 5.35).edges("|Y").fillet(0.44),
        box(0, -4, 2.28, 6.74, 1.43, 1.84).edges("|X").fillet(0.56),
        box(0, 1.60, 2.36, 6.9, 5.54, 3.02).edges("|Z").fillet(2.61),
    ]
    for x in (-1.84, 0, 1.84):
        items.append(
            cq.Workplane("XY", origin=(x, -2.16, 4.04))
            .slot2D(3.43, 0.96, 90)
            .extrude(0.98)
            .faces(">Z")
            .edges()
            .fillet(0.40)
        )
    t = np.linspace(-np.pi / 2, 2.34 * np.pi, 75)
    r = np.linspace(0.52, 2.54, len(t))
    spiral = LineString(np.column_stack((r * np.cos(t), r * np.sin(t)))).buffer(0.47, quad_segs=5)
    items.append(placed(relief(spiral, 1.55), move(0, 1.67, 5.25)))
    for sign in (-1, 1):
        for r, reach in [(1.85, 3.67), (0.91, 4.12)]:
            items.append(placed(disc(0, 0, r, reach), move(0, 1.62, 4.16) @ turn("y", sign * 90)))
    return union(items)


def vent():
    # An eight-petal rosette cut through the face to a dark backing.
    import math

    blank = disc(0, 0, 4.86, 2.72).faces(">Z").edges().fillet(0.3)
    lip = (
        cq.Workplane("XY", origin=(0, 0, 2.48))
        .circle(4.62)
        .circle(3.80)
        .extrude(1.02)
        .faces(">Z")
        .edges()
        .fillet(0.34)
    )
    center = disc(0, 0, 0.92, 1.40, 2.5).faces(">Z").edges().fillet(0.45)
    cuts = []
    for j in range(8):
        theta = math.radians(j * 45)
        shape = cq.Workplane("XY", origin=(0, 0, 1.16)).slot2D(1.68, 0.92, 90).extrude(3)
        cuts.append(
            placed(
                shape, move(2.63 * math.cos(theta), 2.63 * math.sin(theta)) @ turn("z", j * 45 - 90)
            )
        )
    return union([blank, lip, center]) - union(cuts)


def stonework(kit):
    kit.add("Slab", "terracotta to 1.80 mm, then ivory", balcony(), move(y=FLOOR) @ turn("x", 90))
    kit.add("Cornice", STONE, cornice(), move(y=EAVES + 4.40) @ turn("x", 90))
    kit.add("Rosette", "black to 1.16 mm, then ivory", vent(), move(0, 46.65, 1.65))
    for sign in (-1, 1):
        kit.add("Corbel", STONE, corbel(), move(sign * 28, 47.14, 1.65))
