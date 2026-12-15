# SPDX-License-Identifier: MIT
"""Build and check three separate Greco-Roman masking variants on standard."""

import argparse
from pathlib import Path
from zipfile import ZipFile
from hashlib import sha256

import numpy as np
import shapely as sh

from back_registry import verify, require, SHARED
from edge_shields import member, mesh, block, solid, stable_front, write
from space_age_native import run
from check_native_pairs import mesh as native, paths, commands
from space_age_fit import arrays, loading, place


def build(folder, key="G01"):
    row = verify()["pairs"]["greco-roman-" + key]
    raw = member(row, "Front")
    body = solid(*mesh(raw))
    if key == "G01":
        for x in (-23.24, 22.24):
            body += block(x, -22.25, 0, x + 1, 36.25, 0.60)
    else:
        require(
            key in ("G02", "G05") and row["assembly"]["film_dimensions_mm"] == [54, 86],
            "mask subject",
        )
        # Same back and entry. Inset 0.8 mm all around the top-margin image.
        body += block(-23.35, -38.35, 0, 23.35, 24.35, 0.60) - block(
            -22.2, -37.2, -1, 22.2, 23.2, 1
        )

    m = body.to_mesh64()
    folder.mkdir(exist_ok=True)
    vertices, faces = stable_front(
        m.vert_properties.copy(), m.tri_verts, 0.002 if key == "G05" else 0.001
    )
    if key == "G05":
        vertices, faces = stable_front(vertices, faces.astype(int), 0.0001, studio=True)
    require(abs(solid(vertices, faces).volume() - body.volume()) < 1, key + " material")
    write(folder, key, raw, vertices, faces)
    src = folder / (key + ".3mf")
    with ZipFile(src) as z:
        require(
            sha256(z.read("3D/3dmodel.model")).hexdigest()
            == row["mask_study"]["model_xml"],
            key + " mesh",
        )
    return src, row["assembly"]


def check(folder, src, assembly, standard):
    key = assembly["id"]
    pose = (
        np.linalg.inv(assembly["Back_print_to_assembly_matrix"])
        @ assembly["Front_print_to_assembly_matrix"]
    )

    def pair(v, f, b, g):
        front = solid(place(v, pose), f)
        back = solid(b, g)
        outline = dict(sheet=[np.array([-43.0, -27, 6.4]), np.array([43.0, 27.0, 6.4])])
        require(
            abs((front ^ back).volume()) < 1e-7
            and not any(loading(key, b, g, front, back, outline, 0)),
            key + " motion",
        )

    pair(*arrays(src), *arrays(SHARED / "standard/Back.3mf"))
    v, f, o, error = native(folder, src)
    pair(v, f, *native(standard, standard / "surface.3mf")[:2])
    raw, layers = paths(folder, o[:2], model_only=True)
    commands(raw, False)
    for line in (folder / "slice.log").read_text().splitlines():
        if "[warning]" in line or "[error]" in line:
            require(
                any(
                    note in line
                    for note in (
                        "Invalid T command (T65535)",
                        "glfw_callback",
                        "glfwInit return error",
                    )
                ),
                key + " " + line,
            )
    if key != "G01":
        samples = [(x, y) for x in [-22.42, 22.42] for y in np.arange(-36, 23, 0.5)] + [
            (x, y) for y in (-37.42, 23.42) for x in np.arange(-22, 22.5, 0.5)
        ]
        # Only the newly added lip must have wall paths here. On Ionic
        # Pediment the original arch already fills part of the rectangle.
        # A sample deep in that existing body can fall in sparse infill.
        donor = verify()["pairs"]["greco-roman-" + key]
        original = solid(*mesh(member(donor, "Front")))
        for z in (0.2, 0.28, 0.36, 0.44, 0.52, 0.60):
            mid = 0.10 if z == 0.2 else z - 0.04
            section = sh.Polygon()
            for loop in original.slice(mid).to_polygons():
                section = section.symmetric_difference(sh.Polygon(loop))
            points = [
                sh.Point(x, y) for x, y in samples if not section.covers(sh.Point(x, y))
            ]
            distances = [sh.distance(pt, layers[z]).min() for pt in points]
            print(key, z, len(points), max(distances), flush=True)
            require(len(points) > 0 and max(distances) < 0.20, key + " lip path")
    require(len(layers) == {"G01": 231, "G02": 124, "G05": 194}[key], key + " height")
    for x in (-29, 29):
        for y in (-30, 30):
            distances = {
                z: sh.distance(sh.Point(x, y), t).min()
                for z, t in layers.items()
                if z < 2.32
            }
            roofs = [z for z, d in distances.items() if d < 0.4]
            require(
                min(d for z, d in distances.items() if z < 1.90) > 1.40
                and len(roofs) >= 4
                and roofs[0] == 1.96,
                key + " roof",
            )
    print(key, "passed", error)


if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("folder", type=Path)
    p.add_argument("standard", type=Path, help="native standard job directory")
    p.add_argument("studio")
    args = p.parse_args()
    for key in ("G01", "G02", "G05"):
        src, assembly = build(args.folder, key)
        run(args.folder, src, key, args.studio)
        check(args.folder / key, src, assembly, args.standard)
