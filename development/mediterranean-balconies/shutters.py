"""Jamb and folding shutters. Each leaf prints flat on its outside face.

A short steel shaft is captured at each end. The two anchor shoes seat in
the wall. Two keyed end caps close the bores at the fold. No pin is glued.
"""

from functools import lru_cache

import cadquery as cq
import numpy as np

from geometry import (
    HERE,
    ID,
    Kit,
    M,
    box,
    disc,
    export,
    move,
    placed,
    polygon,
    solid,
    turn,
    union,
)

JAMB, Z = 23.60, 8.75
PITCH, OFFSET = 12.0, 2.05
HALF, END = 1.60, 22.75
BOTTOM, TOP = -24.1, 38.1
BORES = (1.10, 1.20, 1.30, 1.40)
COLORS = {1: "walnut", 2: "black", 4: "pine", 5: "ochre", 8: "walnut"}
FOLDING = (2, 5)
SHOE_COLORS = {1: "white", 2: "yellow", 4: "stone", 5: "cobalt", 8: "stone"}
FLIP = np.diag([-1.0, 1.0, 1.0, 1.0])
ROD = 0.90
AIR = 0.68
BASE = 3.4


def pivot(x, z, angle):
    return move(x, 0, z) @ turn("y", -angle) @ move(-x, 0, -z)


def motion(group, angle, fold=None):
    if group == "fixed":
        return ID
    if fold is None:
        fold = np.clip((angle - 34) * 180 / 56, 0, 180)
    a = pivot(-JAMB, Z, angle)
    if group.endswith("tip"):
        a = a @ pivot(-JAMB + PITCH, Z - OFFSET, -fold)
    return FLIP @ a @ FLIP if group.startswith("R") else a


def rod(kit, stem, group, x, y, z, sign, length):
    pose = move(x, y, z) @ turn("x", -90 * sign)
    kit.stock.append(
        dict(
            part=stem,
            group=group,
            color="steel",
            diameter=ROD,
            length=length,
            end_to_frame=pose.round(9).tolist(),
        )
    )


def rect(x0, x1, y0, y1, z0, z1):
    return M.cube((x1 - x0, y1 - y0, z1 - z0)).translate((x0, y0, z0))


def run(x, z, r, lo, hi):
    return placed(disc(x, z, r, hi - lo), move(0, hi, 0) @ turn("x", 90))


def cover_profile(x, y, bore):
    # Two 45-degree tangent facets on the horizontal bore terminate
    # across a 0.42 mm flat on the print-up side for a short bridge.
    r = bore / 2
    c = r / np.sqrt(2)
    return polygon(
        [
            (x - c, y - c),
            (x - 0.21, y - r * np.sqrt(2) + 0.21),
            (x + 0.21, y - r * np.sqrt(2) + 0.21),
            (x + c, y - c),
        ],
        1,
    )


def bore_tool(x, z, bore, lo, hi):
    roof = solid(cover_profile(x, z, bore)).scale((1, 1, hi - lo))
    return union([run(x, z, bore / 2, lo, hi), placed(roof, move(0, hi, 0) @ turn("x", 90))])


def shoe(bore):
    # Printed from the blind end. The offset tang runs right to the bed.
    foot = box(0, (Z + BASE) / 2, 0, 3.4, Z - BASE, 3.5).edges("|Z").fillet(0.40)
    key = box(0, BASE - 0.61, 0, 2.1, 1.8, 3.5)
    return union([foot, key, disc(0, Z, 1.65, 3.5)]) - solid(disc(0, Z, bore / 2, 3, 1))


def seat(x, y):
    return union(
        [
            rect(x - 1.22, x + 1.22, y - 1.92, y + 1.92, 1.70, 4.6),
            rect(x - 1.91, x + 1.91, y - 1.97, y + 1.97, BASE, 4.6),
        ]
    )


def knuckle(sign, lo, hi):
    # Wing section referenced to the fold axis. The exposed facet grows
    # toward the free edge by less than one extrusion width per layer.
    body = polygon(
        [
            (PITCH + sign * x, z)
            for x, z in [
                (0.43, 1.6),
                (3.6, 1.6),
                (3.6, -1.5),
                (2.09, -1.59),
                (0.94, -3.25),
                (-1.22, -3.01),
                (-1.53, -1.72),
            ]
        ],
        hi - lo,
    )
    return union([run(PITCH, -OFFSET, 1.6, lo, hi), placed(body, move(0, hi, 0) @ turn("x", 90))])


def lid():
    # The rear key sits beyond the pin bore so adhesive cannot enter the joint.
    top = knuckle(1, -1.1, 0)
    key = rect(PITCH + 2.0, PITCH + 3.22, -2.15, -1, -0.56, 0.70)
    return union([top, key])


def end_tools(inner, bore):
    p = PITCH
    if inner:
        rib = knuckle(1, -4.3, -1.1)
        recess = rect(p - 3, p + 3.8, -1.1, 4, -5, 2)
        key = rect(p + 1.84, p + 3.38, -2.35, 1, -0.72, 0.86)
        notch = rect(p - 3, p + 2.4, -9.65, -4.30, -5, 2)
        return rib, union([notch, recess, key, bore_tool(p, -OFFSET, bore, -4.6, 1)])
    rib = knuckle(-1, -8.95, -5)
    notch = rect(p - 2.40, p + 3, -5, 4, -5, 2)
    return rib, union([notch, bore_tool(p, -OFFSET, bore, -7.9, -4.7)])


def upper(number):
    # Crown spring at the jamb and local end of the folding rail.
    return {5: (34.88, 36.75), 8: (24.92, None)}.get(number, (TOP, TOP))


def arch(number, low, high):
    if number == 5:
        # A segmental arch with a flat landing under the jamb pin.
        r = 69.65
        c = 38.18 - r
        disk = solid(disc(JAMB, c, r, 9, -5))
        return union(
            [rect(-3, 26, low - 1, 34.88, -5, 4), disk ^ rect(0.85, 26, low - 1, high + 1, -5, 4)]
        )
    if number == 8:
        disk = solid(disc(JAMB, 15, 23.11, 9, -5))
        return union([rect(-3, 26, low - 1, 24.92, -5, 4), disk])
    return None


def grid(number, inner, short):
    # Keep a heavier shoulder beside each hinge without widening the stile
    # through the centre panel. Raked slats grow from their own flat edge.
    folded = number in FOLDING
    left = PITCH + 1.91 if inner else 1.78
    right = PITCH - 1.91 if folded and not inner else END - 1.97
    y_top = upper(number)[0]
    bottom = TOP - 15 if short else BOTTOM
    y0 = bottom + 2.28
    y1 = y_top - 2.58
    span = (y1 - y0 - 3.6) / 3
    if short:
        span = 10.5
    cuts = []
    slats = []
    for j in range(1 if short else 3):
        a = y0 + j * (span + 1.80)
        b = a + span
        rows = 4 if short else (6 if number == 8 else 8)
        pitch = (b - a - 0.9) / rows
        cut = rect(left, right, a, b, -3.8, 1.9)
        if folded:
            xl, xh = (PITCH + 3.80, right) if inner else (left, PITCH - 3.80)
            main = (
                rect(left, right, max(a, BOTTOM + 9.93), min(b, upper(number)[1] - 9.93), -4, 3)
                if min(b, upper(number)[1] - 9.93) > max(a, BOTTOM + 9.93)
                else None
            )
            narrow = rect(xl, xh, a, b, -4, 3)
            cut = narrow if main is None else union([main, narrow])
        cuts.append(cut)
        width = 1.08
        rake = pitch - width - 0.16
        for n in range(rows):
            y = a + 0.53 + n * pitch
            profile = [(y, HALF), (y + width, HALF), (y + width + rake, -1.38), (y + rake, -1.38)]
            blade = (
                cq.Workplane("YZ", origin=(left - 0.25, 0, 0))
                .polyline(profile)
                .close()
                .extrude(right - left + 0.50)
                .faces("<Z")
                .edges("|X")
                .fillet(0.16)
            )
            slats.append(blade)
    if number == 8:
        # Leave a continuous curved rail around five successively shorter
        # blades. The first bar clears the jamb pivot by over 2 mm.
        fan = solid(disc(JAMB, 15.0, 21.0, 5, -2.5)) ^ rect(left, right, 24.3, 37, -2, 2)
        cuts.append(fan)
        outer = solid(disc(JAMB, 15.0, 21.32, 5, -2.5))
        for j in range(5):
            y = 24.86 + 2.11 * j
            profile = [(y, HALF), (y + 1.08, HALF), (y + 1.95, -1.38), (y + 0.87, -1.38)]
            blade = (
                cq.Workplane("YZ", origin=(left - 0.25, 0, 0))
                .polyline(profile)
                .close()
                .extrude(right - left + 0.50)
                .faces("<Z")
                .edges("|X")
                .fillet(0.16)
            )
            slats.append(solid(blade) ^ outer)
    if number in (1, 2, 4, 8):
        slats.append(
            box((left + right) / 2, (y0 + y1) / 2, -1.60, 1.0, y1 - y0 + 0.5, 3.2)
            .faces("<Z")
            .edges("|Y")
            .fillet(0.28)
        )
    return union(cuts), union(slats)


@lru_cache(None)
def leaf(number, inner, bore, short=False):
    folded = number in FOLDING
    l = PITCH + 0.42 if inner else -1.60
    r = PITCH - 0.42 if folded and not inner else END
    y_top, foldtop = upper(number)
    y_bot = TOP - 15 if short else BOTTOM
    body = box((l + r) / 2, (TOP + y_bot) / 2, -HALF, r - l, TOP - y_bot, 2 * HALF)
    body = body.edges("|Y and >X").chamfer(0.28 if folded and not inner else 1.12)
    body = body.edges("|Y and <X").chamfer(0.30 if inner else 0.65)
    panel = solid(body)
    shape = arch(number, y_bot, TOP)
    if shape is not None:
        panel = panel ^ shape
    if not inner:
        panel = panel - bore_tool(0, 0, bore, y_top - 3.90, y_top + 1)
        if not short:
            panel = panel - bore_tool(0, 0, bore, y_bot - 1, y_bot + 3.90)
    cuts, slats = grid(number, inner, short)
    panel = (panel - cuts) + slats
    if short:
        # Count the notches on the cut edge to keep the rows together.
        stamp = PITCH + 2.25 if inner else 1.0
        for i in range(1 + BORES.index(bore)):
            x = stamp + i * 1.73
            panel = panel - rect(x, x + 0.81, y_bot - 0.2, y_bot + 0.76, -2, 2)
    if folded:
        ear, void = end_tools(inner, bore)
        for sign, y in [(1, foldtop)] if short else [(1, foldtop), (-1, y_bot)]:
            pose = move(0, y, 0) @ np.diag([1, sign, 1, 1])
            panel = (panel + placed(ear, pose)) - placed(void, pose)
    return panel


def _side(kit, number, bore, side, suffix="", shift=0, short=False):
    tint = COLORS[number]
    sx = 1 if side == "L" else -1
    panels = []
    slots = []
    x = -sx * JAMB
    pt = move(x, shift, Z)
    for inner in [False, True] if number in FOLDING else [False]:
        part = leaf(number, inner, bore, short)
        if sx < 0:
            part = part.mirror((1, 0, 0))
        # Flip about X so the opening side of the door lies on the bed.
        orientation = move(z=HALF) @ turn("x", 180)
        name = "Shutter-" + ("inner" if inner else "outer") + "-" + side + suffix
        kit.add(
            name,
            tint,
            placed(part, orientation),
            pt @ orientation,
            side + ("-tip" if inner else "-root"),
        )
        panels.append(name)
    y_top, foldtop = upper(number)
    for sy, end in [(1, "T")] if short else [(1, "T"), (-1, "B")]:
        ey = shift + (y_top if sy == 1 else BOTTOM)
        tail = side + "-" + end + suffix
        # Blind seats span 7.08 at the jamb and 6.80 at the fold. Axial
        # float adds to .43 mm, below the .68 mm clearance to the sill.
        rod(kit, "Pin-jamb-" + tail, "fixed", x, ey - sy * 3.785, Z, sy, 6.85)
        name = "Pivot-shoe" + suffix
        kit.add(
            name,
            SHOE_COLORS[number] if not short else "black",
            shoe(bore),
            move(x, ey + sy * (AIR + 3.5), 0) @ turn("z", 0 if sy > 0 else 180) @ turn("x", 90),
        )
        panels.append(name)
        slots.append(seat(x, ey + sy * (AIR + 1.75)))
        if number in FOLDING:
            ty = shift + (foldtop if sy == 1 else BOTTOM)
            rod(
                kit,
                "Pin-fold-" + tail,
                side + "-root",
                x + sx * PITCH,
                ty - sy * 7.8,
                Z - OFFSET,
                sy,
                6.60,
            )
            name = "Pivot-cap" + suffix
            printed = placed(lid(), turn("x", -90))
            pose = move(x, ty, Z) @ np.diag([sx, sy, 1, 1]) @ turn("x", 90)
            if sx != sy:
                name = "Pivot-cap-reverse" + suffix
                printed = printed.mirror((1, 0, 0))
                pose = pose @ FLIP
            kit.add(name, tint, printed, pose, side + "-tip")
            panels.append(name)
    return slots, panels


def add_shutters(kit, number, bore):
    if number not in COLORS:
        return []
    assert bore in BORES
    return [slot for side in ["L", "R"] for slot in _side(kit, number, bore, side)[0]]


def sample():
    kit = Kit(HERE / "hinge")
    plate = []
    for i, bore in enumerate(BORES):
        _, panels = _side(kit, 2, bore, "L", f"-{round(100 * bore)}", i * 26, True)
        for x, key in zip([0, 20, 40, 49], panels, strict=True):
            p = kit.parts[key]
            xmin, ymin, *_ = p.bounding_box()
            plate.append(placed(p, move(x - xmin, 22 * i - ymin, 0)))
    kit.save()
    export(kit.path / "Hinge-test", union(plate))
    for ext in ("*.3mf", "*.stl"):
        for p in kit.path.glob(ext):
            if p.stem not in kit.parts and p.stem != "Hinge-test":
                p.unlink()


if __name__ == "__main__":
    sample()


def axial_entry(kit, bore):
    """Use the original shoe and keeper locations as features of the printed solids."""
    def pad(x, y, z, width, height, depth):
        return M.cube([width, height, depth], True).translate((x, y, z))

    def channel(x, y, z, sign, length, radius):
        return M.cylinder(length, radius, quality=48).rotate(
            (-90 * sign, 0, 0)).translate((x, y, z))

    wall = kit.parts["Wall"]
    changed = {"Wall"}
    for row in kit.instances:
        name = row["part"]
        if not name.startswith("Pivot-"):
            continue
        pose = np.asarray(row["print_to_frame"])
        fitting = placed(kit.parts[name], pose)
        x, y, _ = pose[:3, 3]
        sign = np.sign(y)
        if name == "Pivot-shoe":
            center = y - sign * 1.75
            # Close the former tongue mortise and open the blind seat.
            wall += pad(x, center, 2.7, 2.46, 3.862, 2.12)
            wall += fitting
            wall += pad(x, center, 3.58, 3.30, 3.46, 0.65)
            wall -= channel(x, y - 3.54 * sign, Z, sign, 4.0, bore / 2)
            wall -= channel(x, y + 0.06 * sign, Z, sign, 40, 1.05)
            wall -= pad(x, y - sign * 1.10, 10, 1.24, 1.24, 2.65)
        else:
            mate = next(item for item in kit.instances if item["group"] == row["group"]
                        and not item["part"].startswith("Pivot-"))
            transform = np.asarray(mate["print_to_frame"])
            tip = placed(kit.parts[mate["part"]], transform)
            inward = -np.sign(x)
            tip += fitting
            tip += pad(x + inward * 14.5, y - sign * 1.76, 8.98, 1.76, 2.54, 1.88)
            tip -= channel(x + inward * PITCH, y + sign * 0.2, Z - OFFSET,
                           -sign, 4.6, bore / 2)
            kit.parts[mate["part"]] = placed(tip, np.linalg.inv(transform))
            changed.add(mate["part"])
    kit.parts["Wall"] = wall
    for name in changed:
        kit.parts[name] = kit.parts[name].simplify(1e-6)
        export(kit.path / name, kit.parts[name])
    kit.instances[:] = [row for row in kit.instances if not row["part"].startswith("Pivot-")]
    for name in list(kit.parts):
        if name.startswith("Pivot-"):
            del kit.parts[name]
            for ext in (".3mf", ".stl"):
                (kit.path / (name + ext)).unlink(missing_ok=True)
