# SPDX-License-Identifier: MIT
"""Measure projected rear stock beyond a fixed Greco-Roman front and film."""

from itertools import product
from io import BytesIO
from zipfile import ZipFile

from embreex.rtcore_scene import EmbreeScene
from embreex.mesh_construction import TriangleMesh
import numpy as np

from back_registry import ROOT, SHARED, LEDGER, read, subjects, require
from roof_screen import triangles
import xml.etree.ElementTree as ET


def scene(parts):
    geometry = EmbreeScene()
    bindings = [
        TriangleMesh(geometry, np.ascontiguousarray(part, dtype="float32"))
        for part in parts
    ]
    return geometry, bindings


def surface(raw):
    with ZipFile(raw) as archive:
        model = ET.fromstring(archive.read("3D/3dmodel.model"))
    (mesh,) = model.findall(".//{*}mesh")
    v = [[float(n.get(k)) for k in "xyz"] for n in mesh.findall(".//{*}vertex")]
    f = [
        [int(n.get(k)) for k in ("v1", "v2", "v3")]
        for n in mesh.findall(".//{*}triangle")
    ]
    return np.asarray(v)[np.asarray(f)]


def compare(key, row, b2, depth=6.4):
    path = ROOT / "website/downloads" / row["downloads"][0]
    require(subjects(path)[0] == row["members"], key)
    a = row["assembly"]
    center = np.array(a["film_center_xy_mm"] + [0])
    pose = np.array(a["Back_print_to_assembly_matrix"])
    rotation = pose[:3, :3]
    with ZipFile(path) as z:
        old = (
            surface(BytesIO(z.read("Universal/Back.3mf"))) @ rotation.T
            + pose[:3, 3]
            - [0, 0, a["film_front_z_mm"]]
        )
    candidate = b2 @ rotation.T + center - [0, 0, depth]
    # All current front print coordinates already use the film top as Z=0.
    require(
        np.array_equal(np.array(a["Front_print_to_assembly_matrix"])[:3, :3], np.eye(3))
        and a["Front_print_to_assembly_matrix"][2][3] == a["film_front_z_mm"],
        key,
    )
    front = scene(triangles(path))
    original = scene([old])
    alternate = scene([candidate])
    xy = np.mgrid[-55:55:0.25, -55:55:0.25].reshape(2, -1).T
    rays = np.column_stack((xy, np.zeros(len(xy)))) + center
    offsets = np.array(list(product([-0.5, 0, 0.5], [-0.5, 0, 0.5])))
    baseline = 0
    peaks = np.zeros(len(offsets))
    for x, y in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
        # Orthographic rays at 60 degrees from front normal, anchored on Z=0.
        delta = np.array([x * np.sqrt(3), y * np.sqrt(3), 1])
        origin = rays + 50 * delta

        def hit(s, off):
            return (
                s[0].run(
                    (origin - off).astype("float32"),
                    np.tile(-delta, (len(origin), 1)).astype("float32"),
                )
                >= 0
            )

        mask = ~hit(front, 0)

        def area(s, off):
            sheet = (abs(xy - off[:2]) <= np.array(a["film_dimensions_mm"]) / 2).all(
                axis=1
            )
            return np.count_nonzero(mask & ~sheet & hit(s, off)) * 0.25**2 * 0.5

        baseline = max(baseline, area(original, np.zeros(3)))
        for i, off in enumerate(offsets):
            peaks[i] = max(peaks[i], area(alternate, np.r_[off, 0]))
    print(
        key,
        "original, centered candidate, best candidate mm2",
        baseline,
        peaks[4],
        min(peaks),
        flush=True,
    )


if __name__ == "__main__":
    b2 = surface(SHARED / "B2/Back.3mf")
    for key, row in read(LEDGER)["pairs"].items():
        if key.startswith("greco-roman-"):
            compare(key, row, b2)

    data = read(LEDGER)
    group = data["common_carrier"]
    donor = data["pairs"][group["source"]]
    with ZipFile(ROOT / "website/downloads" / donor["downloads"][0]) as z:
        fitted = surface(BytesIO(z.read("Universal/Back.3mf")))
    for key in group["fronts"]:
        compare(key + " with G04", data["pairs"][key], fitted, 3.6)
