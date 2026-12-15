"""Tendal groc and Persiana de corda. Transverse profiles are drawn in (height, depth)."""

import math

import cadquery as cq
import numpy as np

from geometry import box, disc, move, placed, solid, turn, union

FACE = 3.4
FIT = 0.17
# A side profile lies on the XY bed and grows across the facade.
PROFILE = turn("z", 90) @ turn("x", 90)
# 0.20 mm plus 58 layers of 0.12 mm, so a nine-stripe stack
# does not accumulate half-layer errors across the frontage.
STRIPE = 7.16
CANVAS = 9 * STRIPE
ARM = 2.0
SIDE_SPACE = 0.55
BAR = 1.90
NOSE = (44.3, 21.25)


def _seat(x, y, width, height):
    return solid(box(x, y, 1.8, width + 2 * FIT, height + 2 * FIT, 2.1))


def _sleeve(width):
    # The square bar indexes the tilt of the canopy and both arm ends.
    hole = BAR + 2 * FIT
    return box(*NOSE, -1, hole, hole, width + 2).edges("|Z").fillet(0.25)


def _canopy(width):
    # The fabric bows slightly between the wall roller and the leading edge.
    # Its returned hem is continuous with the short hanging valance.
    panel = (
        cq.Workplane("XY")
        .moveTo(52.90, 4.6)
        .threePointArc((49.36, 13.05), (46.77, 21.43))
        .lineTo(45.31, 20.81)
        .threePointArc((47.99, 12.36), (51.45, 4.12))
        .close()
        .extrude(width)
    )
    back = box(51.45, 4.55, 0, 3.16, 2.30, width).edges("|Z").fillet(0.34)
    tongue = box(51.45, 3.12, 0, 2.2, 2.34, width)
    leading = disc(*NOSE, 2.64, width)
    skirt = (
        cq.Workplane("XY")
        .moveTo(44.50, 23.88)
        .threePointArc((41.2, 23.72), (38.78, 24.14))
        .lineTo(38.59, 22.62)
        .threePointArc((41.5, 22.23), (44.30, 22.34))
        .close()
        .extrude(width)
    )
    hem = disc(38.74, 23.39, 0.88, width)
    return (
        panel.union(back).union(tongue).union(leading).union(skirt).union(hem).cut(_sleeve(width))
    )


def _drop_arm():
    foot = (22.0, 5.26)
    tilt = math.degrees(math.atan2(NOSE[1] - foot[1], NOSE[0] - foot[0]))
    length = math.dist(foot, NOSE)
    link = (
        box(length / 2, 0, 0, length, 1.40, ARM)
        .edges("|X")
        .fillet(0.37)
        .rotate((0, 0, 0), (0, 0, 1), tilt)
        .translate((*foot, 0))
    )
    stay = box(22, 4.40, 0, 4.2, 2, ARM).edges("|Z").fillet(0.33)
    tongue = box(22, 3.0, 0, 2.64, 2.1, ARM)
    ankle = disc(*foot, 1.48, ARM)
    head = disc(*NOSE, 2.51, ARM)
    return link.union(stay).union(tongue).union(ankle).union(head).cut(_sleeve(ARM))


def _awning(kit):
    # The former nine stripes shared this cross-section. Extrude it
    # once along print Z so each stripe is a complete group of layers.
    recipe = []
    for i in range(9):
        color = "yellow" if i % 2 == 0 else "white"
        if i < 8:
            layer = round(((i + 1) * STRIPE - 0.20) / 0.12) + 1
            recipe.append(f"{color} to {0.20 + (layer - 1) * 0.12:.2f} mm")
        else:
            recipe.append(color)
    kit.add("Awning", ", then ".join(recipe), _canopy(CANVAS),
            move(x=-CANVAS / 2) @ PROFILE)
    bar = (
        box(0, 0, 0, CANVAS + 2 * (ARM + SIDE_SPACE) + 1.7, BAR, BAR)
        .edges("|X")
        .fillet(0.25)
        .faces("|X")
        .edges()
        .chamfer(0.15)
    )
    kit.add("Awning-bar", "white", bar, move(0, NOSE[0], NOSE[1] - BAR / 2))
    # One continuous channel captures the continuous rear tongue between end stops.
    seats = [_seat(0, 51.45, CANVAS + 0.48, 2.2)]
    arm = _drop_arm()
    for x in (-CANVAS / 2 - ARM - SIDE_SPACE, CANVAS / 2 + SIDE_SPACE):
        kit.add("Arm", "white", arm, move(x=x) @ PROFILE)
        seats.append(_seat(x + ARM / 2, 22, ARM, 2.64))
    return seats


# The rolled end of the blind is built out from a flat bedding face.
ROLL_HALF = 26.40
ROLL_R = 4.50
ROLL_Y = 42.40
ROLL_Z = 8.00
BED = 1.80
BLIND_BASE = 39.20
BLIND_TOP = 49.90
CORD_X = 31.70


def _roller():
    def face(y):
        return ROLL_Z + math.sqrt(max(0, ROLL_R**2 - (y - ROLL_Y) ** 2))

    # Each thin shadow line is an open mitre in the front of a continuous
    # curved skin. Slopes on the rear start from the part's own bedding face.
    bottom = ROLL_Y - ROLL_R
    top = ROLL_Y + ROLL_R
    section = (
        cq.Workplane("YZ", origin=(-ROLL_HALF, 0, 0))
        .moveTo(BLIND_BASE, BED)
        .lineTo(BLIND_BASE, FACE)
        .lineTo(bottom, 4.92)
        .lineTo(bottom, ROLL_Z)
    )
    edge = bottom
    for center in [ROLL_Y + i * 1.43 for i in (-2, -1, 0, 1, 2)]:
        a, b = center - 0.32, center + 0.32
        mid = (edge + a) / 2
        section = (
            section.threePointArc((mid, face(mid)), (a, face(a)))
            .lineTo(center, face(center) - 0.47)
            .lineTo(b, face(b))
        )
        edge = b
    mid = (edge + top) / 2
    section = (
        section.threePointArc((mid, face(mid)), (top, ROLL_Z))
        .lineTo(top, 5.34)
        .lineTo(BLIND_TOP, 5.34)
        .lineTo(BLIND_TOP, BED)
        .close()
        .extrude(2 * ROLL_HALF)
    )
    # The wall fixing doubles as a shallow pelmet, with a visible slat
    # between the head and the first wrap of the roll.
    items = [
        section,
        box(0, 49.39, 4.95, 2 * ROLL_HALF, 1.02, 2.22).edges("|X").fillet(0.23),
        box(0, 47.89, 5.25, 2 * ROLL_HALF, 0.90, 1.0).edges("|X").fillet(0.15),
    ]
    for x in (-23.65, -11.82, 0, 11.82, 23.65):
        width = 1.39 if x == 0 else 0.92
        strap = disc(ROLL_Y, ROLL_Z, ROLL_R + (0.47 if x == 0 else 0.29), width)
        strap = strap.intersect(box(ROLL_Y, ROLL_Z + 2.45, -1, 8.96, 5.30, width + 2))
        items.append(placed(strap, move(x=x - width / 2) @ PROFILE))
    # A square trunnion grows from a 45 degree ramp. Each end scroll seats
    # around this key with its unmarked face against the end of the roll.
    for s in (-1, 1):
        x0 = ROLL_HALF - 0.25
        xe = ROLL_HALF + 1.30
        lug = (
            cq.Workplane("XZ", origin=(0, ROLL_Y + 1.37, 0))
            .polyline(
                [
                    (s * x0, ROLL_Z - 1.37),
                    (s * ROLL_HALF, ROLL_Z - 1.37),
                    (s * xe, ROLL_Z - 0.07),
                    (s * xe, ROLL_Z + 1.37),
                    (s * x0, ROLL_Z + 1.37),
                ]
            )
            .close()
            .extrude(2.74)
        )
        items.append(lug)
    return placed(union(items), move(z=-BED))


def _scroll():
    import manifold3d as mf
    from shapely import LineString, orient_polygons

    plate = disc(0, 0, 4.48, 2.48).faces(">Z").edges().fillet(0.18)
    pocket = 2.74 + 2 * FIT
    plate = plate.cut(box(0, 0, -1, pocket, pocket, 2.47))
    t = np.linspace(0, 3.80 * math.pi, 128)
    r = np.linspace(0.32, 3.75, len(t))
    winding = orient_polygons(
        LineString(np.column_stack((r * np.cos(t), r * np.sin(t)))).buffer(0.46, quad_segs=6)
    )
    raised = mf.CrossSection([np.array(winding.exterior.coords)[:-1]]).extrude(1.04)
    return union([plate, placed(raised, move(z=2.36))])


def _cord():
    # The cord prints on its side. The upper cleat and the lower pull each
    # have a tongue that enters a separate keyway beside the blind.
    pull = (
        cq.Workplane("XY")
        .moveTo(2.28, 5.56)
        .threePointArc((3.04, 4.55), (4.6, 4.82))
        .lineTo(6.4, 5.52)
        .lineTo(6.4, 6.57)
        .lineTo(4.6, 7.35)
        .threePointArc((2.75, 7.27), (2.28, 5.56))
        .close()
        .extrude(1.32)
    )
    cable = box(24.65, 6.07, 0, 43.08, 1.12, 1.32).edges("|X").fillet(0.26)
    body = union(
        [
            cable,
            pull,
            box(4.0, 3.68, 0, 1.92, 3.46, 1.32),
            box(46.8, 3.68, 0, 1.92, 3.46, 1.32),
            disc(47.10, 5.72, 1.59, 1.32),
            # The short return touches the end grain of the upper slat.
            box(47.89, 5.65, 1.18, 0.90, 1.0, CORD_X + 0.66 - ROLL_HALF - 1.18),
        ]
    )
    return body.mirror((0, 1, 0))


def _blind(kit):
    kit.add("Blind", "pine", _roller(), move(z=BED))
    scroll = _scroll()
    for sign in (-1, 1):
        end = turn("z", 180 if sign < 0 else 0) @ PROFILE
        kit.add("Blind-scroll", "pine", scroll, move(sign * ROLL_HALF, ROLL_Y, ROLL_Z) @ end)
    kit.add("Cord", "black", _cord(), move(x=CORD_X + 0.66) @ turn("y", 180) @ PROFILE)
    return [
        _seat(0, (BLIND_BASE + BLIND_TOP) / 2, 2 * ROLL_HALF, BLIND_TOP - BLIND_BASE),
        _seat(CORD_X, 46.8, 1.32, 1.92),
        _seat(CORD_X, 4.0, 1.32, 1.92),
    ]


def add_shade(kit, number):
    if number == 3:
        return _awning(kit)
    if number == 7:
        return _blind(kit)
    raise ValueError(number)
