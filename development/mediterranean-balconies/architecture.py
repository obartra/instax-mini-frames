"""Masonry and projecting slabs, in portrait coordinates (millimetres)."""

import json
import math

import cadquery as cq
import numpy as np

from geometry import (
    SHARED,
    box,
    mesh3mf,
    move,
    placed,
    solid,
    turn,
    union,
)

DATA = json.loads((SHARED / "interfaces.json").read_text())
STANDARD = next(row for row in DATA["types"] if row["id"] == "standard")
PORTRAIT = turn("z", 90)
FACE = 3.4
FLOOR = -29.0
TILE = 104.0
TOP = (0,) + (7 + TILE / 2,) * 8
COLOR = ("", "white", "yellow", "stone", "white", "white", "yellow", "stone", "yellow")
RIM = ("", "white", "yellow", "stone", "white", "white", "yellow", "stone", "stone")
WINDOW = 22.7


def dimensions(n):
    if n in (1, 4, 8):
        return 48.0, 33.0
    if n in (2, 5):
        # A straight pair must also miss the return at 160 degrees.
        return 47.0, 33.0
    return 36.0, 15.0


def cutters():
    socket = mesh3mf(SHARED / "canonical-snap/Socket.3mf")
    z0 = DATA["common_interface"]["socket_origin_installed_z_mm"]
    for (x, y, _), angle in zip(
        STANDARD["peg_sites_installed_mm"], STANDARD["peg_rotation_deg"], strict=True
    ):
        yield placed(socket, PORTRAIT @ move(x, y, z0) @ turn("z", angle))
    for name in ("GuidePocket", "FrontMark"):
        yield placed(
            mesh3mf(SHARED / f"brutalist-standard/source-patches/engineering/standard-{name}.3mf"),
            PORTRAIT,
        )


def window(n, pad=0):
    x = WINDOW + pad
    low = -23.7 - pad
    curve = cq.Workplane("XY", origin=(0, 0, -1)).moveTo(-x, low).lineTo(x, low)
    if n in (5, 8):
        spring = 33.7 if n == 5 else 15.0
        if n == 5 and pad:
            # Offset the circular segment radially, not just its chord and
            # apex. Preserve the original opening and the hinge datum.
            sagitta = 37.7 - 33.7
            radius = (WINDOW**2 + sagitta**2) / (2 * sagitta)
            center_y = 37.7 - radius
            spring = center_y + math.sqrt((radius + pad)**2 - x**2)
        curve = curve.lineTo(x, spring).threePointArc((0, 37.7 + pad), (-x, spring))
    else:
        curve = curve.lineTo(x, 37.7 + pad).lineTo(-x, 37.7 + pad)
    return curve.close().extrude(9)


def aperture(n):
    # The back of the opening masks the print at oblique angles. Two
    # 0.12 mm layers above the 0.20 mm first layer form the return.
    reveal = solid(window(n)).translate((0, 0, 1.44))
    return reveal + solid(window(n, -0.25))


def blank(n):
    # Center the image, not the asymmetrically bordered sheet.
    # The clay edge shows around a slightly inset, softly rolled face.
    body = box(0, 7, 0, TILE, TILE, 2.72).edges("|Z").fillet(2.15)
    glaze = box(0, 7, 2.55, TILE-1.6, TILE-1.6, FACE-2.55).edges("|Z").fillet(1.6)
    return union([body.faces(">Z").edges().fillet(0.22),
                  glaze.faces(">Z").edges().fillet(0.46)]) - aperture(n)


def ashlar():
    # Retain the curved, scored jambs of the brick-reveal design. The
    # recessed plane is now 3.1 above the back, with 1.2 over each socket.
    rebate = (
        cq.Workplane("XZ", origin=(0, 37.7, 0))
        .moveTo(-33.5, FACE)
        .threePointArc((-32.8, 3.18), (-31.5, 3.10))
        .lineTo(-22, 3.1)
        .lineTo(-22, 3.88)
        .lineTo(-33.5, 3.88)
        .close()
        .extrude(61.4)
    )
    yield rebate
    yield rebate.mirror("YZ")
    ys = (-45, -39.8, -31.1, -21.8, -12.9, -4.1, 4.7, 13.6, 22.6, 33.7, 40.2, 46.2)
    for y in ys[1:-1]:
        # A fixed width on both planes with a radiused transition in depth.
        if -23.7 < y < 37.7:
            for sign in (-1, 1):
                section = (
                    cq.Workplane("XZ", origin=(0, y + 0.36, 0))
                    .moveTo(22, 2.90)
                    .lineTo(31.5, 2.90)
                    .threePointArc((32.8, 2.98), (33.5, 3.20))
                    .lineTo(53, 3.20)
                    .lineTo(53, 3.8)
                    .lineTo(22, 3.8)
                    .close()
                    .extrude(0.72)
                )
                yield section if sign == 1 else section.mirror("YZ")
        else:
            yield box(0, y, 3.20, 106, 0.72, 0.7)
    for i, (lo, hi) in enumerate(zip(ys, ys[1:])):
        for x in [-36, -11, 11, 36] if i % 2 else [-22, 0, 22]:
            if abs(x) == 22 and hi > -23.7 and lo < 37.7:
                continue
            yield box(x, (lo + hi) / 2, 3.20, 0.72, hi - lo + 0.05, 0.65)
        if i % 2 and hi > -23.7 and lo < 37.7:
            for x in (-26.5, 26.5):
                a, b = max(lo, -23.7), min(hi, 37.7)
                yield box(x, (a + b) / 2, 2.90, 0.72, b - a, 0.85)


def rustication():
    # Alternating rusticated blocks with a fine drafted edge. Preserve flat
    # bedding for the slab, the fixed rail and the shell above the doorway.
    for j, y in enumerate(
        (-44.65, -35.0, -25.35, -15.7, -6.05, 3.6, 13.25, 22.9, 32.55, 42.2, 51.85, 61.5)
    ):
        if y > 61:
            continue
        for x in range(-54 - (j % 2) * 9, 52, 18):
            left, right = max(-51.12, x + 0.35), min(x + 17.65, 51.12)
            height = min(8.91, 58.05 - y)
            if right - left < 2:
                continue
            block = (
                box(
                    (left + right) / 2,
                    y + height / 2,
                    3.29,
                    right - left,
                    height,
                    1.00 + 0.08 * math.sin(x + j),
                )
                .faces(">Z")
                .edges()
                .chamfer(0.52)
            )
            yield block


def joints():
    for y in (-31.5, -14.0, 1.0, 15.0, 42.7):
        yield box(0, y, 3.11, 105, 0.72, 0.75)
    for x in (-35.0, 35.0):
        yield box(x, -6.5, 3.11, 0.72, 15.2, 0.75)
    for x in (-42.0, 42.0):
        yield box(x, 8.0, 3.11, 0.72, 14.2, 0.75)
    # Radial voussoirs around the semicircle.
    for theta in (30, 55, 79, 101, 125, 150):
        a = math.radians(theta)
        reach = min(27.9 / math.sin(a), 52 / abs(math.cos(a)))
        yield placed(
            box((reach + 21) / 2, 0, 3.11, reach - 21, 0.72, 0.75), move(y=15) @ turn("z", theta)
        )


def moulding(n):
    if n == 2:
        # The jamb pivot shoes complete the profile at either end. Leave
        # the header outside the vertical reach of the upper hinge eyes.
        header = (
            cq.Workplane("YZ", origin=(-21.68, 0, 0))
            .moveTo(39.18, 3.22)
            .lineTo(39.18, 9.94)
            .threePointArc((39.30, 10.22), (39.66, 10.40))
            .lineTo(40.32, 10.4)
            .lineTo(40.60, 10.12)
            .lineTo(42.28, 10.12)
            .lineTo(42.28, 3.22)
            .close()
            .extrude(43.36)
        )
        return union(
            [
                header,
                box(0, 43.52, 3.22, 53.36, 1.24, 6.17).faces(">Z").edges().chamfer(0.25),
                box(0, 42.52, 3.22, 43.36, 1.18, 5.95),
                box(0, -26.73, 3.22, 43.36, 3.10, 6.92).faces(">Z").edges().fillet(0.42),
            ]
        )
    width = {3: 4.1, 4: 4.1, 5: 6.25, 6: 4.1, 8: 1.45}[n]
    z = 5.2 if n in (3, 6) else 4.35
    shape = window(n, width).intersect(box(0, 6.0, 3.26, 75, 96, z - 3.26))
    if n in (3, 4, 5, 6):
        shape = shape.intersect(box(0, 10, 3, 80, 74, 4))
    return solid(shape.faces(">Z").edges().chamfer(0.31)) - aperture(n)


def tile_marks(n):
    # Recessed details keep the changes of filament on the original layers.
    def line(x,y,w,h):
        return box(x,y,3.04,w,h,0.8)
    if n in (1,2,3,4,5,7):
        yield line(0,-41.2,105,0.84)
    if n == 3:
        # Low, stepped reveals on the sunlit sides of the awning.
        for sign in (-1,1):
            for y in (-34, -17, 0, 17, 34, 51):
                yield line(sign*46,y,13,0.88)
            yield line(sign*39.6,8.5,0.96,85.82)
            yield line(sign*41.7,8.5,0.7,85.82)
        yield line(0,54.5,105,0.92)
    if n == 4:
        for sign in (-1,1):
            for y in (47.2,52.2):
                yield line(sign*31.5,y,42.2,0.84)
    if n == 5:
        # Shallow rolled line echoes the blue segmental arch.
        for pad in (9.4,11.4):
            yield (solid(window(5,pad)) - solid(window(5,pad-0.8))) ^ solid(box(0,47.2,3.04,90,11.6,0.8))
        for sign in (-1,1):
            yield line(sign*42.1,41.8,20.8,0.8)
    if n == 7:
        for sign in (-1,1):
            for x in (40.8,48.0):
                yield line(sign*x,7,0.88,84.88)
            for y in (-35,49):
                yield line(sign*44.4,y,7.5,0.88)
            for y in (-26,40):
                yield placed(box(0,0,2.98,3.5,3.5,0.82),move(sign*44.4,y) @ turn("z",45))


def wall(n, seats):
    body = blank(n)
    if n == 2:
        body = body - union(ashlar())
    if n == 8:
        body = body - union(joints())
    if n == 6:
        from acanthus import rustication_mask

        exclusion = union(
            [
                box(0, 7, 3, 53.8, 69.8, 3),
                rustication_mask(),
                box(0, -32.4, 3, 81, 7.2, 5),
                *[box(x, -14, 3, 5.7, 30, 4) for x in (-36, 36)],
            ]
        )
        body = body + (union(rustication()) - exclusion)
    if n in (2, 3, 4, 5, 6, 8):
        body = body + moulding(n)
    if n == 8:
        body = body + solid(box(0, -27.88, 3.2, 54, 2.1, 1.15).edges("|X").fillet(0.28))
    return body - union([*cutters(), *seats, *tile_marks(n)])


def course(width, depth, start, height, radius, fillet, rear=FACE):
    a = box(0, (rear + depth) / 2, start, width, depth - rear, height).edges("|Z").fillet(radius)
    return a.faces(">Z").edges().fillet(fillet)


def profile(n, w, d):
    # Profiles run from the floor towards the underside, in print Z.
    if n == 1:
        yield course(w, d, 0, 3.52, 0.95, 0.27)
        yield (
            box(0, (FACE + d - 1) / 2, 3.20, w - 2, d - 1 - FACE, 3.35)
            .faces(">Z")
            .edges()
            .chamfer(2.46)
        )
    elif n == 3:
        yield course(w, d, 0, 4.12, 0.72, 0.36)
    elif n == 5:
        yield course(w, d, 0, 3.5, 0.7, 0.26)
        yield course(w - 2, d - 0.8, 3.2, 1.26, 1.1, 0.42)
    else:
        yield course(w, d, 0, 2.12, 1.2, 0.20)
        yield course(w - 0.46, d - 0.23, 1.84, 1.62, 1.40, 0.53)
        if n == 4:
            yield course(w - 2.2, d - 1.1, 3.15, 3.65, 2.7, 2.73)
            # Inset the foot at the wall as well as at the front. The large
            # roundover below it recedes on all four sides.
            yield course(w - 8, d - 4, 6.52, 1.12, 1.40, 0.29, rear=FACE + 2.5)
        elif n == 7:
            for j in range(3):
                yield course(w - 2.3 * (j + 1), d - 1.15 * (j + 1), 3.18 + 1.38 * j, 1.6, 1, 0.26)
        else:
            yield course(w - 2.3, d - 1.14, 3.08, 1.55 if n == 6 else 2.14, 1.64, 0.91)
            yield course(w - 5.2, d - 2.65, 4.31 if n == 6 else 4.97, 1.04, 1.20, 0.31)
            if n == 2:
                yield course(w - 6.8, d - 3.4, 5.71, 1.64, 1.25, 0.63)


def add_deck(kit, n, floor_cuts):
    post, front = dimensions(n)
    depth = front + 3.5
    width = 2 * post + 6.4
    orient = move(y=FLOOR) @ turn("x", 90)
    parts = list(profile(n, width, depth))
    parts.extend(box(i, 2.91, 0, 6.5, 1.82, 3.25) for i in (-18, 18))
    cuts = [placed(c, np.linalg.inv(orient)) for c in floor_cuts]
    color = RIM[n]
    if n in (1, 2, 4, 5):
        tile = "umber" if n == 5 else "terracotta"
        color = f"{tile} to 1.40 mm, then {color}"
        cuts.extend(
            box(x, depth, 0, 0.7, 1.35, 1.4) for x in np.arange(-width / 2 + 6, width / 2 - 2, 7.6)
        )
    slab = union(parts)
    if cuts:
        slab = slab - union(cuts)
    kit.add("Slab", color, slab, orient)
    return [box(x, FLOOR - 1.625, 1.8, 6.84, 3.59, 2.8) for x in (-18, 18)]
