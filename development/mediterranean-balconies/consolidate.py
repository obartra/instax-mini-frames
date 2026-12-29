"""Consolidate Sitges subassemblies in installed coordinates before export."""

import manifold3d as md
import numpy as np

M = md.Manifold


def block(x, y, z, w, h, d):
    return M.cube([w, h, d], True).translate((x, y, z))


def join(parts):
    return M.batch_boolean(list(parts), md.OpType.Add)


def solid_deck(m):
    # The rail now has one continuous bonding land. Close only the former
    # rectangular foot mortises, keeping the terracotta joints at the edge.
    fills = []
    for p in m.slice(0.1).to_polygons():
        lo = p.min(0)
        hi = p.max(0)
        if max(hi - lo) < 4:
            fills.append(block(*((lo + hi) / 2), 0.96, *(hi - lo + 0.05), 1.92))
    assert len(fills) in (6, 8, 15), len(fills)
    return join([m, *fills])


def rail(i, parts):
    x = [48, 47, 36, 48, 47, 36, 36][i - 1]
    z = [33, 33, 15, 33, 33, 12, 15][i - 1]
    top = [-4.8, -6.2, -4.4, -4.5, -8, -5.4, -5.2][i - 1]
    pieces = list(parts)
    pieces.append(block(0, -28.3, z + 0.72, 2 * x + 1.4, 1.42, 1.44))
    for sign in (-1, 1):
        pieces.append(block(sign * x, -28.3, (3.4 + z) / 2, 1.4, 1.42, z - 3.4))
        # Rear upright carries the upper mounting tongue.
        pieces.append(block(sign * x, (top - 28) / 2, 3.98, 1.38, top + 28, 1.12))
        pieces.append(block(sign * x, top - 0.63, 3.09, 1.36, 0.77, 2.14))
    # Recessed forged ties carry isolated downward-facing scroll ends.
    ties = {
        1: [(3.2, 14.54, 1.4), (2.3, 16.46, 2.8)],
        2: [(2.4, 4.58, 2.8), (4.2, 10.22, 4.3), (3.55, 15.5, 1.8)],
        7: [(0.1, 4.1, 1.6), (-0.98, 9.02, 1.9), (0.1, 14.3, 1.6), (-0.98, 19.22, 1.9)],
    }
    for cx, h, drop in ties.get(i, []):
        for s in [1] if i == 7 else [-1, 1]:
            pieces.append(
                block(
                    cx * s, -29 + h - drop / 2 + 0.24, z + 0.53, 0.92, drop + 0.65, 1.01
                )
            )
    if i in (1, 2, 3, 5, 7):
        # A chamfer under the round handrail starts on the narrower uprights.
        pieces.append(
            M.hull_points(
                np.array(
                    [
                        [t, top + y, z + v]
                        for t in (-x - 0.59, x + 0.59)
                        for y, v in [
                            (-1.39, 0.06),
                            (-1.39, 1.22),
                            (-0.67, 1.82),
                            (-0.67, 0.04),
                        ]
                    ]
                )
            )
        )
    if i == 6:
        pieces.append(block(0, -28, 14, 73.64, 2, 4))
        for t in np.linspace(-36, 36, 13):
            # Land each cross rail on the back of the twisted shaft.
            for level in (-9.45, -5.4):
                pieces.append(
                    M.hull_points(
                        np.array(
                            [
                                [t + u, y, v]
                                for u in (-0.66, 0.66)
                                for y, v in [
                                    (level - 4.45, 15.5 if level < -7 else 14.45),
                                    (level - 4.45, 16.75 if level < -7 else 15.15),
                                    (level - 1.44, 12.02),
                                    (level + 0.2, 12.02),
                                    (level + 0.2, 14.99),
                                ]
                            ]
                        )
                    )
                )
            pieces.append(block(t, -5.36, 13, 1.68, 2.16, 1.7))
            pieces.append(
                M.hull_points(
                    np.array(
                        [
                            [t + u, y, v]
                            for u in (-0.68, 0.68)
                            for y, v in [
                                (-26.9, 14.4),
                                (-26.9, 15.78),
                                (-22.68, 20.86),
                                (-22.68, 19.65),
                            ]
                        ]
                    )
                )
            )
            pieces.append(block(t, -5.54, 15.98, 1.32, 1.70, 2.73))
    return join(pieces) ^ block(0, 0, 0, 150, 58, 100)


def consolidate(i, kit):
    def group(names, name, fn, pose=None, color=None):
        rows = [r for r in kit.instances if r["part"] in names]
        assert {r["part"] for r in rows} == set(names)
        index = kit.instances.index(rows[0])
        if pose is None:
            pose = np.array(rows[0]["print_to_frame"])
        material = color or rows[0]["color"]
        models = [
            kit.parts[r["part"]].transform(np.array(r["print_to_frame"])[:3])
            for r in rows
        ]
        m = (
            fn(models)
            .transform(np.linalg.inv(pose)[:3])
            .simplify(0.001 if i == 6 and name == "Wall" else 1e-6)
        )
        assert len(m.decompose()) == 1 and abs(m.bounding_box()[2]) < 1e-5, (
            name,
            m.bounding_box(),
            len(m.decompose()),
        )
        kit.instances = [r for r in kit.instances if r["part"] not in names]
        for key in names:
            del kit.parts[key]
        kit.add(name, material, m, pose)
        kit.instances.insert(index, kit.instances.pop())

    def front(z):
        a = np.eye(4)
        a[2, 3] = z
        return a

    if i != 8:
        pose = np.array([[1.0, 0, 0, 0], [0, 0, 1, -29], [0, -1, 0, 0], [0, 0, 0, 1]])
        group(
            [n for n in kit.parts if n.startswith("Rail-") and n != "Rail-flowers"],
            "Balcony-rail",
            lambda p: rail(i, p),
            pose,
        )
        deck_pose = np.array(
            next(r["print_to_frame"] for r in kit.instances if r["part"] == "Slab")
        )
        deck = solid_deck(kit.parts["Slab"])
        group(["Slab"], "Slab", lambda p: deck.transform(deck_pose[:3]))
    if i == 1:
        group(
            ["Cornice-upper", "Cornice-lower"],
            "Cornice",
            lambda p: p[0] + (p[1] ^ block(0, 54, 13.4, 120, 30, 20)),
            color="white to 3.08 mm, then terracotta to 6.68 mm, then white to 9.80 mm, then terracotta",
        )
    if i == 2:
        group(["Wall", "String", "Corbel"], "Wall", join)
        group(
            ["Rosette-back", "Rosette"],
            "Rosette",
            join,
            color="black to 1.04 mm, then yellow",
        )
    if i == 6:
        # Offset the lintel by less than a micron to avoid a flipped float32 facet.
        group(["Wall", "Lintel"], "Wall", lambda p: p[0] + p[1].translate((0, 4e-7, 0)))
    if i in (7, 8):
        trim = (
            ["Eaves", "Cornice-upper", "Cornice-lower"]
            if i == 7
            else ["Eaves", "Cornice"]
        )

        def roof(p):
            if i == 7:
                p.append(block(0, 55.67, 4.08, 77, 2.2, 1.36))
            return join(p) ^ block(0, 58, 13.4, 120, 30, 20)

        group(trim, "Roof", roof, front(3.4), "terracotta")
    if i == 7:
        group(["Blind", "Blind-scroll"], "Blind", join)
    if i == 8:
        group(
            ["Frieze-" + str(j) for j in range(1, 8)],
            "Frieze",
            lambda p: (
                join(p + [block(0, -36, 3.87, 96, 10.8, 0.94)])
                ^ block(0, -35.93, 5.4, 110, 12.38, 5)
            ),
        )
    if i in (6, 7):

        def integral(p):
            beds = [block(x, -30.625, 2.56, 6.91, 3.64, 1.68) for x in (-18, 18)]
            return join([*p, *beds])

        group(["Wall", "Slab"], "Wall", integral)

    if i == 2:
        group(["Wall", "Cornice"], "Wall", crown)
    if i == 6:
        group(["Balcony-rail", "Rail-flowers"], "Balcony-rail", floral_rail)

    if i == 1:
        group(
            ["Wall", "Cornice", "Eaves", "Slab"],
            "Wall",
            lambda p: faced_wall(i, p),
            color="white to 3.44 mm, then walnut",
        )
        for r in kit.instances:
            if r["part"] == "Balcony-rail":
                r["color"] = "walnut"
    if i == 2:
        group(["Wall", "Rosette", "Slab"], "Wall", lambda p: faced_wall(i, p))
    if i == 3:
        group(["Wall", "Slab"], "Wall", tendal)
        peg_arms(kit.parts, kit.instances)
    if i == 4:
        group(["Wall", "Plaque-frame"], "Wall", join)
    if i == 8:
        group(["Wall", "Frieze-sill"], "Wall", lambda p: faced_wall(i, p))


def crown(parts):
    m = join(parts)
    for sign in (-1, 1):
        # Close the former mortises and carry the outer corners up from the bed.
        m += block(23 * sign, 67.26, 2.58, 8.48, 3.48, 1.68)
        m += M.hull_points(
            np.array(
                [
                    [sign * x, y, z]
                    for x, z in [(49.4, 0), (49.74, 0), (53.3, 3.43), (49.4, 3.43)]
                    for y in [61.05, 68.95]
                ]
            )
        )
        bore = (
            M.cylinder(16, 1.12, quality=48)
            .rotate((-90, 0, 0))
            .translate((sign * 23.6, 58, 8.75))
        )
        m -= bore
    return m


def floral_rail(parts):
    rail, flowers = parts
    # Keep the six-lobed front outline. Rake the lower petals back onto
    # a taper rising from each shaft, eliminating 26 midair starts.
    r = rail + flowers.warp(lambda p: (p[0], p[1], p[2] - max(0, -21.6 - p[1]) * 1.15))
    for x in range(-36, 37, 6):
        r += M.hull_points(
            np.array(
                [
                    [x + v, y, z]
                    for y, z0, z1, w in [
                        (-26.8, 14.4, 15.64, 0.58),
                        (-24, 18.75, 20.18, 1.02),
                        (-21.7, 19.5, 21.98, 0.93),
                    ]
                    for z in [z0, z1]
                    for v in [-w, w]
                ]
            )
        )
    return r


def faced_wall(i, pieces):
    """Fold fitted details into a bed-down façade while keeping the jamb bores accessible."""
    m = join(pieces)
    if i in (1, 2):
        for x in (-18, 18):
            m += block(x, -30.625, 2.56, 6.91, 3.64, 1.68)
    if i == 2:
        # Back the slab across horizontal mortar channels.
        support = m.slice(3.47) ^ md.CrossSection.square((99.4, 9), True).translate(
            (0, -33.5)
        )
        m += support.extrude(0.87).translate((0, 0, 2.61))
    if i == 1:
        for x in (-33, 33):
            for y in (60.3, 53.6):
                m += block(x, y - 1.05, 2.59, 5.62, 2.51, 1.66)
        # Carry the rear edge of each tile from the wall without filling its trough.
        seat = m.slice(3.43) ^ md.CrossSection.square((108, 18), True).translate(
            (0, 60)
        )
        m += seat.extrude(3.45)
    if i == 2:
        # Continue the pierced detail into the dark recess without penetrating the back.
        disk = md.CrossSection.circle(5.25, 96).translate((0, 54.75))
        holes = disk - m.slice(3.88)
        assert len(holes.decompose()) == 16
        m -= holes.extrude(2.27).translate((0, 0, 0.98))
    if i == 8:
        for x in (-20, 20):
            m += block(x, -43.04, 2.57, 5.62, 1.99, 1.66)
        # With the sill integral, the front-loaded tile strip needs no rear keys.
        for x in range(-3, 4):
            m += block(14.6 * x, -43.1, 4.2, 4.2, 1.67, 1.64)
    for sign in (-1, 1):
        for y, tilt in [(45, -90), (-28, 90)] if i == 1 else [(-28, 90)]:
            m -= (
                M.cylinder(32, 1.12, quality=48)
                .rotate((tilt, 0, 0))
                .translate((sign * 23.6, y, 8.75))
            )
    return m


def tendal(parts):
    # Fill the slab sockets only. The removable arms use the upper pockets.
    return join([*parts, block(0, 48.88, 4.12, 71.24, 1.90, 2.16), *[block(x, -30.625, 2.56, 6.91, 3.64, 1.68) for x in (-18, 18)]])


def peg_arms(parts, rows):
    # Both arms print outside face down. Short keys enter the existing roller.
    del parts["Awning-bar"]
    rows[:] = [r for r in rows if r["part"] != "Awning-bar"]
    arm = parts.pop("Arm")
    for row in rows:
        if row["part"] != "Arm":
            continue
        right = row["print_to_frame"][0][3] > 0
        name = "Arm-R" if right else "Arm-L"
        # Fill the old through-eye before adding the 1.80 mm square tenon.
        solid = arm + block(44.3, 21.25, 1, 2.6, 2.6, 2)
        solid += block(44.3, 21.25, 3.2, 1.8, 1.8, 2.8)
        if right:
            solid = solid.mirror((1, 0, 0))
            row["print_to_frame"] = [[0, 0, -1, 34.77], [-1, 0, 0, 0],
                                     [0, 1, 0, 0], [0, 0, 0, 1]]
        row["part"] = name
        parts[name] = solid.simplify(1e-6)
