"""Opposite-face knuckles. The two leaves fold back-to-back, then open as a pair."""

import numpy as np

from geometry import HERE, ID, Kit, box, disc, move, placed, solid, turn, union

# Plan seen from above in the closed position, relative to the left jamb pin.
JAMB = 26.25
Z = 10.0
PITCH = 13.7
OFFSET = 1.95
R = 2.05
CAP = 6.2
EAR = 2.8
AIR = CAP - 2 * EAR
END = JAMB - 1.0
BORES = (1.95, 2.05, 2.15, 2.25)
B = (PITCH, -2 * OFFSET)
ANCHOR = (0, 0)
HALF = 30.65
MID = 7.0


def pivot(point, angle):
    x, z = point
    return move(x, 0, z) @ turn("y", -angle) @ move(-x, 0, -z)


def motion(group, angle):
    if group == "fixed":
        return ID
    left = move(-JAMB, 0, Z)
    m = pivot(ANCHOR, angle)
    if group.endswith("tip"):
        m = m @ pivot(B, -min(max(3 * (angle - 30), 0), 180))
    m = left @ m @ np.linalg.inv(left)
    flip = np.diag([-1, 1, 1, 1])
    return flip @ m @ flip if group.startswith("R") else m


def root(bore):
    # The foot and tab reach back to a recess in the facade.
    web = box(0, -3.76, 0, 4.1, 6.08, EAR).edges("|Z").fillet(0.34)
    tab = box(0, -7.40, 0, 2.3, 1.6, EAR)
    return web.union(tab).union(disc(0, 0, R, EAR)).cut(disc(0, 0, bore / 2, EAR + 2, -1))


def seat(inner):
    return PITCH + 6.25 if inner else 6.5


def cap(inner, bore):
    # Put the larger face on the bed. The two rails face opposite ways in the assembly.
    x0, x1 = (PITCH + 2.7, END) if inner else (1.5, PITCH - 2.7)
    body = box((x0 + x1) / 2, -OFFSET, 0, x1 - x0, 3.2, CAP).edges("|Z").fillet(0.24)
    direction = 1 if inner else -1
    arm = box(PITCH + direction * 2, -2.34, 0, 4.1, 2.62, EAR)
    body = body.union(arm).union(disc(*B, R, EAR)).cut(disc(*B, bore / 2, EAR + 2, -1))
    if not inner:
        body = body.union(box(1.47, -1.11, 0, 3, 2.82, CAP))
        body = body.union(disc(0, 0, R, CAP)).cut(disc(0, 0, bore / 2, CAP + 2, -1))
    # An open-backed dado locates the tongue on the louver panel.
    return body.cut(box(seat(inner), -3.40, -1, 4.5, 2.40, CAP + 2))


def position(inner):
    # Local XY is the hinge plan, print Z is the pin direction.
    return (
        move(0, -CAP, 0)
        @ np.array([[1.0, 0, 0, 0], [0, 0, 1.0, 0], [0, 1.0, 0, 0], [0, 0, 0, 1.0]])
        if inner
        else turn("x", 90)
    )


def sample():
    kit = Kit(HERE / "hinge")
    samples = []
    for i, d in enumerate(BORES):
        key = str(round(d * 100))
        y = 16 * i
        add_pins(kit, -JAMB, y, 1, "L", key)
        items = (
            ("Foot", root(d), move(0, AIR + EAR, 0) @ turn("x", 90), "fixed"),
            ("Outer", cap(False, d), position(False), "L-root"),
            ("Inner", cap(True, d), position(True), "L-tip"),
        )
        for label, obj, pose, group in items:
            # Edge notches identify the bore after the plate is separated.
            x = PITCH + 3.44 if label == "Inner" else 3.35
            for j in range(i + 1):
                if label == "Foot":
                    cut = box(-2.04, -5.91 + j * 1.35, -1, 1.05, 0.80, 10)
                else:
                    cut = box(x + j * 1.42, -0.35, -1, 0.84, 1.05, 10)
                obj = obj.cut(cut)
            name = f"{label}-{key}"
            # A mirrored copy is physically printed the other way up for the inner knuckle.
            if label == "Inner":
                obj = obj.mirror("XZ")
                pose = pose @ np.diag([1, -1, 1, 1])
            kit.add(name, "black", obj, move(-JAMB, y, Z) @ pose, group)
            offset = {"Foot": 0, "Outer": 9, "Inner": 13}[label]
            samples.append(placed(kit.parts[name], move(offset, y, 0)))
    kit.save()
    export_test(kit, samples)


def export_test(kit, samples):
    from geometry import export

    export(kit.path / "Hinge-test", union(samples))


def add_pins(kit, jamb, y, sign, side, suffix=""):
    # The filament is cut from stock. Its local origin is the centre of one end.
    fold = jamb + (PITCH if side == "L" else -PITCH)
    for name, u, depth, length, group in [
        ("Pin-jamb", jamb, Z, CAP + AIR + EAR - 0.1, "fixed"),
        ("Pin-fold", fold, Z - 2 * OFFSET, CAP - 0.1, side + "-root"),
    ]:
        pose = move(u, y + sign * (-CAP + 0.05), depth) @ turn("x", -90 * sign)
        kit.stock.append(
            dict(
                part=name + suffix,
                group=group,
                color="black",
                diameter=1.75,
                length=round(length, 3),
                end_to_frame=pose.round(9).tolist(),
            )
        )


def louver(inner):
    import cadquery as cq

    low, high = (PITCH + 0.30, END) if inner else (1.50, PITCH - 0.30)
    width = high - low
    mid = (high + low) / 2
    length = HALF - CAP - 0.60
    stile = 1.65
    pieces = []
    for x in (low + stile / 2, high - stile / 2):
        pieces.append(box(x, 0, 0, stile, length * 2, 3.2).faces(">Z").edges("|Y").fillet(0.23))
    pieces.append(box(mid, 0, 0, width - 1.6, 2.4, 3.2).faces(">Z").edges("|X").fillet(0.24))
    for sign in (-1, 1):
        pieces.append(
            box(mid, sign * (length - 0.85), 0, width - 1.6, 1.7, 3.2)
            .faces(">Z")
            .edges("|X")
            .fillet(0.18)
        )
        # Positive shoulders set the length. The datum is the inner end of the rail.
        pieces.append(box(seat(inner), sign * (length + 0.04), 0, 7.8, 1.12, 3.2))
        pieces.append(box(seat(inner), sign * (length + 3.0), 0, 4.14, 7.2, 1.20))
    # A raked blade grows inward from a flat trailing edge. The next blade
    # starts 2.50 mm higher. Both long edges have a real radius.
    for y0 in (-22.15, 1.20):
        for j in range(8):
            y = y0 + j * 2.50
            section = [(y + 0.58, 0), (y + 1.78, 0), (y + 2.83, 2.92), (y + 1.63, 2.92)]
            blade = (
                cq.Workplane("YZ", origin=(low + 1.25, 0, 0))
                .polyline(section)
                .close()
                .extrude(width - 2.50)
                .faces(">Z")
                .edges("|X")
                .fillet(0.18)
            )
            pieces.append(blade)
    return union(pieces)


def folding_kit(kit, bore):
    caps = [solid(cap(i, bore)) for i in [False, True]]
    panels = [louver(i) for i in [False, True]]
    foot = solid(root(bore))
    for sx, side in [(1, "L"), (-1, "R")]:
        base = move(-sx * JAMB, MID, Z)
        for i, leaf in enumerate(["Outer", "Inner"]):
            group = side + ("-tip" if i else "-root")
            # Mirror the stiles across the doorway without reversing the blade rake.
            panel = panels[i] if sx == 1 else panels[i].mirror((1, 0, 0))
            kit.add(leaf + "-panel-" + side, "black", panel, base @ move(z=-OFFSET - 1.6), group)
            for sy in (-1, 1):
                # Bottom caps reverse the pin direction. Mirror the printed plan
                # only where needed, keeping every installed transform rigid.
                flip = np.diag([sx, sy, 1, 1])
                origin = base @ move(y=sy * HALF) @ flip
                pose = origin @ position(i)
                reverse = np.linalg.det(pose) < 0
                obj = caps[i]
                if reverse:
                    obj = obj.mirror((1, 0, 0))
                    pose = pose @ np.diag([-1, 1, 1, 1])
                kit.add(leaf + ("-B" if reverse else "-A"), "black", obj, pose, group)
                if i == 0:
                    add_pins(kit, -sx * JAMB, MID + sy * HALF, sy, side)
                    foot_pose = origin @ move(y=AIR + EAR) @ turn("x", 90)
                    if sx != sy:
                        foot_pose = foot_pose @ np.diag([-1, 1, 1, 1])
                    kit.add("Anchor", "black", foot, foot_pose)


if __name__ == "__main__":
    sample()
