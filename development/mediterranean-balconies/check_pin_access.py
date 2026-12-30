"""Measure assembly clearances on the exported 3MFs, in millimetres."""

from pathlib import Path
import json
import sys

import manifold3d as md
import numpy as np

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[1] / "tools"))
from mesh_io import arrays


def check_approach(moving, stationary):
    # The gap can decrease by at most the translation distance. Walk the
    # installation path backwards until the two Z intervals are disjoint.
    z = 0.0
    while z < stationary.bounding_box()[5] - moving.bounding_box()[2] + 0.01:
        gap = moving.translate((0, 0, z)).min_gap(stationary, 0.24)
        assert gap > 0.01, ("blocked normal approach", z, gap)
        z += 0.86 * gap


def cylinder(start, sign, radius):
    # Circumscribe the wire or pusher. This volume covers the complete
    # insertion stroke from beyond the facade to the installed position.
    return md.Manifold.cylinder(90, radius / np.cos(np.pi / 48), quality=48).rotate(
        (-90 * sign, 0, 0)).translate(start)


def verify(path):
    kit = json.loads(path.read_text())
    pins = [p for p in kit["stock"] if p["part"].startswith("Pin-")]
    if not pins:
        return 0
    assert kit["hinge_revision"] == "axial-entry-v1"
    parts = {}
    for part in kit["parts"]:
        name = part["part"]
        if name != "Wall" and part["group"] == "fixed":
            continue  # These parts are installed after the hinges.
        vertices, faces = arrays(path.parent / (name + ".3mf"))
        mesh = md.Manifold(md.Mesh64(vertices, faces))
        assert not mesh.is_empty() and len(mesh.decompose()) == 1
        parts[part["group"]] = mesh.transform(np.array(part["print_to_frame"], float)[:3])
    wall = parts["fixed"]
    for side in ("L", "R"):
        leaf = parts[side + "-root"]
        tip = parts.get(side + "-tip")
        if tip is not None:
            check_approach(tip, leaf)
            leaf = leaf + tip
        check_approach(leaf, wall)

    gaps = []
    for pin in pins:
        transform = np.array(pin["end_to_frame"])
        start, direction = transform[:3, 3], transform[:3, 2]
        sign = direction[1]
        assert abs(sign) == 1 and pin["diameter"] == 0.9
        wire = cylinder(start, sign, pin["diameter"] / 2)
        tool = cylinder(start + direction * pin["length"], sign, 0.50)
        fold = pin["part"].startswith("Pin-fold")
        for group, mesh in parts.items():
            if fold and group == "fixed":
                continue  # Pin the two leaves together on the bench.
            gaps.append((wire.min_gap(mesh, 0.18), tool.min_gap(mesh, 0.18)))
            assert min(gaps[-1]) > 0.075, (pin, group, gaps[-1])
        if not fold:
            # Front access to the exposed end for retaining the pin.
            x, y, z = start
            probe = md.Manifold.cylinder(30, 0.45, quality=48).translate(
                (x, y + sign * (3.785 + 4.18 - 1.10), z + 0.60))
            assert probe.min_gap(wall, 0.25) > 0.06
    print(path.parent.name, len(pins), "pins, minimum wire and pusher gaps", np.min(gaps, axis=0))
    return len(pins)


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Run without -O so clearance assertions are enabled")
    assert sum(verify(p) for p in sorted(HERE.glob("[01][0-9]-*/assembly.json"))) == 52
