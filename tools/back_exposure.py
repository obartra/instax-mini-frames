# SPDX-License-Identifier: MIT
"""Compare projected backing and gate area with the original pairs at the same angles."""

import argparse
from pathlib import Path
from zipfile import ZipFile
import numpy as np
from visibility_atlas import ROWS, EDGE, assembly, load, member, mat, scene


def original(key, args):
    row = ROWS[key]
    if key.startswith("greco-roman"):
        a = row["assembly"]
        front, back = [
            load(member(row, role), a[role + "_print_to_assembly_matrix"])
            for role in ("Front", "Back")
        ]
        origin = [*a["film_center_xy_mm"], a["film_front_z_mm"]]
        size = a["film_dimensions_mm"]
    else:
        a = row["registration"]
        if key.startswith("rococo"):
            with ZipFile(args.releases / Path(row["downloads"][0]).name) as z:
                f, b = [
                    z.read("Universal/" + role + ".3mf") for role in ("Front", "Back")
                ]
        else:
            f, b = [member(row, role) for role in ("Front", "Back")]
        front = load(f, mat())
        back = load(b, mat(*a["back_translation"]))
        origin = [*a["sheet_center_xy"], 0]
        size = a["sheet_mm"]
    for part in front + back:
        part -= origin
    return front, [], back, [], np.array(size), None


def areas(front, extra, back, gate, size, _):
    # Sample on the film plane, project the area of each square onto the camera.
    # Only traces outside the sheet can see stock behind it.
    solids = front + extra + back + gate
    world, bindings = scene(solids)
    rear = np.array([[m.min((0, 1)), m.max((0, 1))] for m in back + gate])
    lo = rear[:, 0].min(0)
    hi = rear[:, 1].max(0)
    pitch = 0.1
    result = []
    for deg in (0, 6, 15):
        values = []
        for az in range(0, 360, 45 if deg else 360):
            t, p = np.deg2rad([deg, az])
            n = np.float32([np.sin(t) * np.cos(p), np.sin(t) * np.sin(p), np.cos(t)])
            shifts = (-0.30 - np.array([lo[2], hi[2]]))[:, None] * n[:2] / n[2]
            l, b = np.floor((lo[:2] + shifts.min(0)) / pitch).astype(int)
            r, h = np.ceil((hi[:2] + shifts.max(0)) / pitch).astype(int)
            xy = (np.mgrid[l:r, b:h].reshape(2, -1).T + 0.5) * pitch
            xy = xy[(np.abs(xy) >= size / 2 - 1e-6).any(1)]
            origins = np.float32(
                np.column_stack([xy, np.full(len(xy), -0.30)]) + n * 180
            )
            ids = world.run(origins, np.tile(-n, (len(xy), 1)), output=1)["geomID"]
            count = np.count_nonzero(
                (ids >= len(front) + len(extra)) & (ids < len(solids))
            )
            values.append(count * pitch**2 * n[2])
        result.append(max(values))
    return result


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    for name in ("fronts", "edges", "releases", "kumiko"):
        parser.add_argument(name, type=Path)
    parser.add_argument("keys", nargs="*")
    args = parser.parse_args()
    for k in args.keys or sorted(
        set(EDGE["assemblies"]) | {k for k in ROWS if k.startswith("kumiko")}
    ):
        for name, fn in [("original", original), ("revised", assembly)]:
            print(k, name, *[f"{v:.2f}" for v in areas(*fn(k, args))], flush=True)
