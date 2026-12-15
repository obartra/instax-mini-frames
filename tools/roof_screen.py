# SPDX-License-Identifier: MIT
"""Necessary stock screen only. Does not certify sockets or infer assembly pose."""

import argparse
from io import BytesIO
from itertools import product
from pathlib import Path
import re
from zipfile import ZipFile
import numpy as np
from back_registry import ROOT, read, LEDGER, require, subjects


def triangles(path):
    with ZipFile(path) as z:
        data = z.read("Universal/Front.3mf")
    with ZipFile(BytesIO(data)) as z:
        raw = z.read("3D/3dmodel.model")
    require(not re.search(rb"<component [^>]*transform=", raw), path)
    for mesh in re.findall(rb"<mesh>(.*?)</mesh>", raw, re.S):
        verts = re.findall(rb'<vertex x="([^"]+)" y="([^"]+)" z="([^"]+)"', mesh)
        faces = re.findall(rb'<triangle v1="(\d+)" v2="(\d+)" v3="(\d+)"', mesh)
        require(
            len(verts) == mesh.count(b"<vertex ")
            and len(faces) == mesh.count(b"<triangle "),
            path,
        )
        yield np.array(verts, float)[np.array(faces, int)]


def highest(tris, x, y):
    a, b, c = tris.transpose(1, 0, 2)
    u, v = b - a, c - a
    dx, dy = x - a[:, 0], y - a[:, 1]
    det = u[:, 0] * v[:, 1] - u[:, 1] * v[:, 0]
    with np.errstate(divide="ignore", invalid="ignore"):
        s = (dx * v[:, 1] - dy * v[:, 0]) / det
        t = (dy * u[:, 0] - dx * u[:, 1]) / det
        inside = (s >= -1e-9) & (t >= -1e-9) & (s + t <= 1 + 1e-9)
        return (a[:, 2] + s * u[:, 2] + t * v[:, 2])[inside].max(initial=-1)


def screen(path, origin, portrait, offsets):
    # At nine points inside each standard socket ceiling, ask whether even the
    # highest exterior surface could support a 0.4 mm roof over Z 1.9.
    step = np.array([29, 30] if portrait else [30, 29])
    stencil = list(
        product(
            *(
                [(-0.7, 0, 0.7), (-1, 0, 1)]
                if portrait
                else [(-1, 0, 1), (-0.7, 0, 0.7)]
            )
        )
    )
    options = list(product(offsets, repeat=2))
    minima = np.full(len(options), np.inf)
    meshes = list(triangles(path))
    require(meshes, path)
    for signs in product((-1, 1), repeat=2):
        center = origin + step * signs
        local = []
        for m in meshes:
            xy = m[:, :, :2]
            radius = max(offsets) + 1.1
            keep = (
                (xy.min(axis=1) <= center + radius)
                & (xy.max(axis=1) >= center - radius)
            ).all(axis=1)
            local.append(m[keep])
        near = np.concatenate(local)
        for i, offset in enumerate(options):
            minima[i] = min(
                minima[i], min(highest(near, *(center + offset + p)) for p in stencil)
            )
    # Sample the full sheet every 0.5 mm. Try both wide-border directions.
    # Any normal ray that escapes through border falsifies that pose.
    from embreex.rtcore_scene import EmbreeScene
    from embreex.mesh_construction import TriangleMesh

    scene = EmbreeScene()
    parts = [
        TriangleMesh(scene, np.ascontiguousarray(m, dtype=np.float32)) for m in meshes
    ]
    xy = np.mgrid[-44:44.01:0.5, -28:28.01:0.5].reshape(2, -1).T
    rays = np.column_stack(
        ((xy[:, ::-1] if portrait else xy) + origin, np.full(len(xy), -0.01))
    )
    direction = np.tile([0.0, 0.0, 1.0], (len(xy), 1))
    open_xy = xy[scene.run(rays.astype("float32"), direction.astype("float32")) < 0]
    leaks = []
    for offset in options:
        local = open_xy - (offset[::-1] if portrait else offset)
        sheet = local[(abs(local) < [43, 27]).all(axis=1)]
        leaks.append(
            min(
                int(((abs(sheet - [x, 0]) > [31, 23]).any(axis=1)).sum())
                for x in (-7, 7)
            )
        )
    print(
        path.name,
        len(options),
        int((minima >= 2.3 - 1e-6).sum()),
        options[minima.argmax()],
        round(float(minima.max()), 3),
        "roof+border",
        int(((minima >= 2.3 - 1e-6) & (np.array(leaks) == 0)).sum()),
        "least leaks",
        min(leaks),
        flush=True,
    )


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("folder", type=Path)
    args = parser.parse_args()
    for key, row in read(LEDGER)["pairs"].items():
        if key.startswith("rococo-"):
            path = args.folder / Path(row["downloads"][0]).name
            origin = np.array(row["registration"]["sheet_center_xy"])
            portrait = key in ("rococo-portrait-oval", "rococo-segmental-arch")
            offsets = [-0.5, 0, 0.5]
        elif key.startswith("greco-roman-"):
            path = ROOT / "website/downloads" / row["downloads"][0]
            a = row["assembly"]
            origin = np.array(a["film_center_xy_mm"])
            portrait = a["film_dimensions_mm"][0] == 54
            offsets = [-0.5, 0, 0.5]
        else:
            continue
        require(subjects(path)[0] == row["members"], key)
        screen(path, origin, portrait, offsets)
