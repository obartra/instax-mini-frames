# SPDX-License-Identifier: MIT
"""Inspect original indexed geometry in released Universal ZIPs without repair."""

from io import BytesIO
import argparse
import itertools
import math
from pathlib import Path
import xml.etree.ElementTree as ET
from zipfile import ZipFile

import numpy as np
import trimesh
from back_registry import verify, require


def winding(mesh, point):
    a, b, c = (mesh.triangles - point).transpose(1, 0, 2)
    norms = [np.linalg.norm(u, axis=1) for u in (a, b, c)]

    def dot(u, v):
        return np.einsum("ij,ij->i", u, v)

    denominator = (
        np.prod(norms, axis=0)
        + dot(a, b) * norms[2]
        + dot(b, c) * norms[0]
        + dot(c, a) * norms[1]
    )
    return np.arctan2(dot(a, np.cross(b, c)), denominator).sum() / (2 * np.pi)


def canted(mesh):
    shells = mesh.split(only_watertight=False, repair=False)
    main = max(shells, key=lambda s: len(s.faces))
    wedge = min(shells, key=lambda s: s.volume)
    require(len(shells) == 83 and (mesh.area_faces == 0).sum() == 56, "Canted source")
    require(len(wedge.faces) == 6 and abs(wedge.volume + 0.8877782923) < 1e-7, "wedge")
    for point, target in [
        ((116.0699539, 102.9843343, 1.0318327), (1, -1, 0)),
        ((145.5269981, 101.6652379, 1.9604821), (0, -1, -1)),
    ]:
        result = [winding(m, point) for m in (main, wedge, mesh)]
        require(np.allclose(result, target, atol=1e-6), "winding witness")
        print(point, np.round(result, 6))


def inspect(folder):
    registry = verify(folder)
    for key, row in registry["pairs"].items():
        if not key.startswith("rococo-"):
            continue
        with ZipFile(folder / Path(row["downloads"][0]).name) as z:
            raw = z.read("Universal/Back.3mf")
        with ZipFile(BytesIO(raw)) as z:
            root = ET.fromstring(z.read("3D/3dmodel.model"))
        v = np.array(
            [[float(n.get(k)) for k in "xyz"] for n in root.findall(".//{*}vertex")]
        )
        f = np.array(
            [
                [int(n.get(k)) for k in ("v1", "v2", "v3")]
                for n in root.findall(".//{*}triangle")
            ]
        )
        tips = v[v[:, 2] > 7.95, :2]
        centers = []
        while len(tips):
            mask = np.linalg.norm(tips - tips[0], axis=1) < 5
            require(mask.sum() == 8, key + " tip")
            centers.append(tips[mask].mean(axis=0))
            tips = tips[~mask]
        print(
            key,
            len(centers),
            sorted(
                round(math.dist(a, b), 2) for a, b in itertools.combinations(centers, 2)
            ),
        )
        if key == "rococo-canted-octagon":
            canted(trimesh.Trimesh(v, f, process=False))


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("folder", type=Path)
    inspect(parser.parse_args().folder)
