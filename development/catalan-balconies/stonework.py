"""Carved heads and cornice mouldings in their printing coordinates."""

import math

import cadquery as cq
from shapely.geometry import LineString

from geometry import box, disc, move, placed, solid, turn, union

BED = 1.8
FACE = 3.4
CLEAR = 0.17


def cornice():
    """Upper face down. Run the cyma and fillets around both returns."""

    # Each step recedes from the layer below it. The vertical rear face stays
    # flat, so the ledge can be glued over its full height.
    def ledge(half, depth, start, end, radius, arris):
        length = depth - FACE
        p = box(0, FACE + length / 2, start, 2 * (half + 4.2), length, end - start)
        p = p.edges("|Z and >Y").fillet(radius)
        return p.faces(">Z").edges(">Y").fillet(arris)

    parts = [
        ledge(49.1, 14.5, 0, 1.34, 0.80, 0.25),
        ledge(48.35, 13.8, 1.15, 2.74, 1.84, 0.85),
        ledge(47.17, 12.54, 2.00, 3.60, 0.88, 0.25),
        ledge(46.6, 12.05, 3.24, 6.65, 0.68, 0.31),
        ledge(45.7, 11.22, 6.25, 8.00, 1.4, 0.84),
    ]
    for x in (-23, 23):
        parts.append(box(x, 2.78, 0, 8, 1.56, 3.28))
    return union(parts)


def string_course():
    return union(
        [
            box(0, 0, 0, 99.4, 2.48, 2.39),
            box(0, 0.41, 2, 99.4, 1.66, 2.05).faces(">Z").edges("|X").fillet(0.25),
            box(0, -0.72, 2.15, 99.4, 1.04, 1.29).faces(">Z").edges("|X").fillet(0.49),
        ]
    )


def corbel_section(x, depth):
    """Envelope of the rolled toe, ogee and capital seen in profile."""
    return (
        cq.Workplane("YZ", origin=(x, 0, 0))
        .moveTo(0, 0)
        .lineTo(0, 4.40 + depth)
        .threePointArc((0.97, 5.49 + depth), (2.09, 4.84 + depth))
        .bezier(
            [(3.78, 4.18 + depth), (5.38, 7.92 + depth), (7.23, 7.92 + depth)], includeCurrent=True
        )
        .threePointArc((8.94, 7.37 + depth), (9.91, 5.83 + depth))
        .lineTo(9.91, 0)
        .close()
        .val()
    )


def spiral_cut(sign):
    # A continuous scotia engraved into each cheek. The small depth keeps
    # bridges at the exit of the milling path shorter than one line width.
    path = []
    for i in range(65):
        t = i / 64
        radius = 0.46 + 1.94 * t
        a = -1.68 + 2.16 * math.pi * t
        path.append((7.23 + radius * math.cos(a), 4.97 + radius * math.sin(a)))
    ring = LineString(path).buffer(0.435, quad_segs=5)
    coords = list(ring.exterior.coords)[:-1]
    return (
        cq.Workplane("YZ", origin=(3.83 * sign, 0, 0)).polyline(coords).close().extrude(0.60 * sign)
    )


def corbel():
    # The fillets and recesses follow the same S section along the entire
    # front of the scroll. A single back surface seats the whole bracket.
    body = cq.Solid.extrudeLinear(corbel_section(-4.22, 0), [], cq.Vector(8.44, 0, 0))
    parts = [
        body,
        box(0, 10.00, 0, 8.92, 1.16, 7.04).faces(">Z").edges("|X").fillet(0.28),
        box(0, 11.01, 0, 9.57, 1.17, 7.58).faces(">Z").edges("|X").fillet(0.31),
        box(0, 11.96, 0, 10.33, 1.08, 8.14).faces(">Z").edges("|X").fillet(0.22),
    ]
    for x in (-2.93, -0.98, 0.98, 2.93):
        wires = [
            corbel_section(x + dx, d)
            for dx, d in [
                (-0.58, -0.12),
                (-0.54, 0.67),
                (-0.34, 1.02),
                (0.34, 1.02),
                (0.54, 0.67),
                (0.58, -0.12),
            ]
        ]
        parts.append(cq.Solid.makeLoft(wires, ruled=True))
    return union(parts) - union([spiral_cut(sign) for sign in (-1, 1)])


def rosette():
    """Eight pierced petals and eight round eyelets, with a turned outer rim."""
    base = disc(0, 0, 5.48, 1.59)
    ring = (
        cq.Workplane("XY", origin=(0, 0, 1.39))
        .circle(5.48)
        .circle(4.63)
        .extrude(1.00)
        .faces(">Z")
        .edges()
        .fillet(0.34)
    )
    button = disc(0, 0, 0.91, 1.15, 1.31).faces(">Z").edges().fillet(0.55)
    holes = []
    for j in range(8):
        a = j * 45
        slot = cq.Workplane("XY", origin=(0, 2.70, -1)).slot2D(1.82, 0.88, 90).extrude(4)
        holes.append(placed(slot, turn("z", a)))
        holes.append(placed(disc(0, 4.13, 0.42, 4, -1), turn("z", a + 22.5)))
    return union([base, ring, button]) - union(holes)


def classical(kit):
    cuts = []
    kit.add("Cornice", "yellow", cornice(), move(y=69) @ turn("x", 90))
    for x in (-23, 23):
        cuts.append(box(x, 67.60, BED, 8 + 2 * CLEAR, 4.10, 3))
    kit.add("String", "yellow", string_course(), move(0, 47.26, BED))
    cuts.append(box(0, 47.26, BED, 100, 2.48 + 2 * CLEAR, 3))
    relief = corbel()
    for x in (-38, 38):
        kit.add("Corbel", "yellow", relief, move(x, 48.50, BED))
        # Offset each change of width in the abacus so the flat back can
        # slide into the stepped seat from the front.
        for cy, w, h in [
            (4.955, 8.44, 9.91),
            (10.0, 8.92, 1.16),
            (11.01, 9.57, 1.17),
            (11.96, 10.33, 1.08),
        ]:
            cuts.append(box(x, 48.5 + cy, BED, w + 2 * CLEAR, h + 2 * CLEAR, 3))
    cuts.append(disc(0, 54.75, 5.48 + CLEAR, 3, BED))
    kit.add("Rosette-back", "black", disc(0, 0, 5.48, 1.0), move(0, 54.75, BED))
    kit.add("Rosette", "yellow", rosette(), move(0, 54.75, BED + 1.0))
    return list(map(solid, cuts))


def add_stonework(kit, number):
    if number == 2:
        return classical(kit)
    if number == 6:
        from acanthus import relief

        carved, seat = relief()
        kit.add("Lintel", "yellow", carved, move(z=BED))
        return [placed(seat, move(z=BED))]
    return []
