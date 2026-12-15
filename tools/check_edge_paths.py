# SPDX-License-Identifier: MIT
"""Inspect Studio re-exports and selected extrusion paths outside the repository."""

import argparse
from pathlib import Path
from zipfile import ZipFile
import xml.etree.ElementTree as ET

from igl.copyleft import cgal
from scipy.spatial import cKDTree
from kumiko_trials import solid
from edge_shields import block
import numpy as np
import shapely as sh
from back_registry import verify, require
from canted_back import arrays
from check_p2s_paths import paths
from edge_shields import manifest, parts


def check(kit, native):
    study = verify()["edge_studies"]
    rows = study["assemblies"]
    require(manifest(kit, rows) == study, "kit")
    models = {}
    for name in study["model_xml_sha256"]:
        if name == "Canted.3mf":
            continue  # Unchanged multipart front, separate baseline.
        code = "R3" if name == "CO-R3.3mf" else Path(name).stem
        folder = native / code
        ((v, f),) = parts((kit / name).read_bytes())
        with ZipFile(folder / (code + ".3mf")) as src:
            root = ET.fromstring(src.read("3D/Objects/object_1.model"))
        u, g = arrays(root)
        u = u.astype("f").astype(float)
        a, b, c = u[g].transpose(1, 0, 2)
        require(
            len(f) == len(g) and not (np.cross(b - a, c - a) == 0).all(axis=1).any(),
            code + " facets",
        )
        require(
            not len(cgal.remesh_self_intersections(u, g, detect_only=True)[2]),
            code + " intersections",
        )
        # Register the plate by its bottom plane. Centering Z instead can place
        # a rounded front a fraction of a micron inside the loading envelope.
        u += (v.max(0) + v.min(0) - u.max(0) - u.min(0)) / 2
        u[:, 2] -= u[:, 2].min()
        for source, target in ((v, u), (u, v)):
            require(
                cKDTree(source).query(target)[0].max() < 0.00002, code + " placement"
            )
        models[name] = (u, g)
        center = (v.max(0) + v.min(0))[:2] / 2
        raw, layers = paths(folder, 128 - center, linear_only=True)
        print(code, len(g), len(layers), flush=True)
        if code.startswith("D1"):
            require("; wall_generator = arachne" in raw, code)
            gate = code == "D1-Gate"
            wall = -43.605 if gate else 43.59
            points = sh.points(np.full(55, wall), np.arange(-27, 28))
            start = 1.08 if gate else 0
            for z in np.round(
                np.arange(0.2 if not gate else 1.16, start + 3.561, 0.08), 2
            ):
                require(
                    sh.distance(points[:, None], layers[z]).min(axis=1).max() < 0.04,
                    code + " wall",
                )
            if not gate:
                for y in (-27.55, 27.55):
                    points = sh.points(np.linspace(-5, 5, 51), np.full(51, y))
                    for z in np.round(2.44 + np.arange(15) * 0.08, 2):
                        require(
                            sh.distance(points[:, None], layers[z]).min(axis=1).max()
                            < 0.02,
                            code + " rail",
                        )
        elif code.startswith("G"):
            pose = np.array(
                rows["greco-roman-" + code[:3]]["Back_print_to_assembly_matrix"]
            )
            for x in (-30, 30):
                for y in (-28.6, 28.6):
                    center = sh.Point((pose @ [x, y, 0, 1])[:2])
                    roof = [
                        z
                        for z, t in layers.items()
                        if z <= 5.08 and sh.distance(center, t).min() < 0.4
                    ]
                    require(roof == [4.76, 4.84, 4.92, 5.0, 5.08], code + " roof")
        else:
            require(len(layers) == (105 if code == "R3" else 5), code + " layers")

    back = solid(*models["D1.3mf"])
    gate = solid(*models["D1-Gate.3mf"]).translate((0, 0, -1.08))
    room = block(-150, -27.15, 2.4, 43.15, 27.15, 3.6)
    for key, row in rows.items():
        if row["back_type"] != "D1":
            continue
        v, f = models[row["Front_file"]]
        rot = np.array(row["Back_print_to_assembly_matrix"])[:3, :3]
        local = (v - [*row["film_center_xy_mm"], 0]) @ rot
        front = solid(local + [0, 0, 3.6], f)
        for obstacle in [back, room] + ([gate] if row["Gate_file"] else []):
            hit = front ^ obstacle
            require(hit.is_empty() or abs(hit.volume()) < 1e-8, key + " native fit")
    from canted_back import check_front
    import trimesh

    carrier = trimesh.Trimesh(*models["CO-R3.3mf"], process=False)
    front = (kit / "Canted.3mf").read_bytes()
    check_front(front, carrier, 0.52)
    mat = solid(*models["Mat.3mf"]).rotate((180, 0, 0)).translate((124, 128, 4.12))
    for body in [solid(*models["CO-R3.3mf"])] + [
        solid(v + [0, 0, 4.12], f) for v, f in parts(front)
    ]:
        require(abs((body ^ mat).volume()) < 1e-8, "native mat")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("kit", type=Path)
    parser.add_argument("native", type=Path)
    args = parser.parse_args()
    check(args.kit, args.native)
