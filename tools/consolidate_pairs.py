# SPDX-License-Identifier: MIT
"""Export registered development fronts with one copy of each common back."""

from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path
import argparse
from tempfile import TemporaryDirectory
from zipfile import ZipFile
import xml.etree.ElementTree as ET

import manifold3d as md
import numpy as np
from back_registry import ROOT, SHARED, development_assignments, require, verify
from standard_loading import contact_curve, loading
from kumiko_trials import read_parts, trial, solid
from verify_shared_backs import read_model


def mesh(raw):
    with ZipFile(BytesIO(raw)) as archive:
        model = ET.fromstring(archive.read("3D/3dmodel.model"))
    (item,) = model.findall(".//{*}item")
    require(
        model.get("unit") == "millimeter"
        and not item.get("transform")
        and all(not c.get("transform") for c in model.findall(".//{*}component")),
        "unexpected source transform",
    )
    (part,) = model.findall(".//{*}mesh")
    v = np.array(
        [[float(p.get(k)) for k in "xyz"] for p in part.findall(".//{*}vertex")]
    )
    f = np.array(
        [
            [int(p.get(k)) for k in ("v1", "v2", "v3")]
            for p in part.findall(".//{*}triangle")
        ]
    )
    return v, f


def member(row, name):
    with ZipFile(ROOT / "website/downloads" / row["downloads"][0]) as z:
        return z.read("Universal/" + name + ".3mf")


def check_carrier(raw):
    v, f = mesh(raw)
    back = solid(v, f)
    require(len(back.decompose()) == 1, "separated carrier")
    # Use print coordinates. The floor from 1.9 to 2.4 separates the
    # protruding magnets from the moving sheet.
    box = md.Manifold.cube((193.15, 54.3, 1.2)).translate((-150, -27.15, 2.4))
    for x, y in ((-36, -18), (-36, 18), (36, 0)):
        mag = md.Manifold.cylinder(3, 3, quality=128).translate((x, y, -1.1))
        require(abs((mag ^ back).volume()) < 1e-9 and (mag ^ box).is_empty(), "magnet")
        require(
            (mag.translate((0, 0, 1.1)) ^ back).volume() > 14, "flush magnet control"
        )
    x, y = abs(v[:, 0]), abs(v[:, 1])
    # The stationary ledge at |Y| 26.20–26.23 is inside the same X range.
    # Only move the four full-height bulbs and their incident arm facets.
    tips = (x > 10.3) & (x < 12.7) & (y > 26.8) & (y < 28.5)
    require(set(np.round(v[tips, 2], 6)) == {0, 3.4}, "G04 spring height")
    contact_curve(v, f, tips)
    require(len((box ^ back).decompose()) == 4, "spring control")
    for travel in (0.25, 0.30, 0.35):
        p = v.copy()
        p[tips, 1] += np.sign(v[tips, 1]) * travel
        bent = solid(p, f)
        overlap = (box ^ bent).volume()
        require((overlap > 1e-7) == (travel < 0.30), "spring travel")
    return back, box


def mask_front(raw, assembly):
    """Add a rear aperture lip only. Keep all outer edges and connectors fixed."""
    from shapely import Polygon, box, get_parts
    from verify_shared_backs import CORE

    bounds = assembly["film_image_bounds_mm"]
    if bounds is None:
        require(
            assembly["id"] == "G06" and assembly["wide_white_border"] == "top", "image"
        )
        bounds = [-23, -38, 23, 24]
    safe = box(*bounds).buffer(-1.75)
    source = solid(*mesh(raw))

    def opening(body):
        loops = sorted(
            [Polygon(p) for p in body.slice(0.1).to_polygons()], key=lambda p: -p.area
        )
        require(loops[1].area > 1900 and loops[2].area < 100, "opening")
        return loops[1]

    aperture = opening(source)
    stock = (
        aperture.buffer(0.5, join_style="mitre", mitre_limit=1.2).simplify(0.01) - safe
    )
    result = source
    for piece in get_parts(stock):
        loops = [piece.exterior, *piece.interiors]
        section = md.CrossSection(
            [
                np.array(r.coords[:-1])[:: 1 if r.is_ccw == (i == 0) else -1]
                for i, r in enumerate(loops)
            ]
        )
        result = result + section.extrude(0.84)
    require(
        np.allclose(source.bounding_box(), result.bounding_box(), atol=1e-7, rtol=0),
        "outline",
    )
    require(len(result.decompose()) == 1, "lip detached")
    after = opening(result)
    require(safe.buffer(0.001).contains(after), "mask extent")
    print(
        assembly["id"],
        "aperture loss %",
        round(100 * (1 - after.area / aperture.area), 3),
    )
    updated = result.to_mesh64()
    output = BytesIO()
    ET.register_namespace("", CORE[1:-1])
    with ZipFile(BytesIO(raw)) as src, ZipFile(output, "w") as dst:
        for item in src.infolist():
            data = src.read(item)
            if item.filename == "3D/3dmodel.model":
                root = ET.fromstring(data)
                node = root.find(".//{*}mesh")
                node.clear()
                vertices = ET.SubElement(node, CORE + "vertices")
                triangles = ET.SubElement(node, CORE + "triangles")
                for p in updated.vert_properties.tolist():
                    ET.SubElement(
                        vertices, CORE + "vertex", dict(zip("xyz", map(str, p)))
                    )
                for f in updated.tri_verts.tolist():
                    ET.SubElement(
                        triangles,
                        CORE + "triangle",
                        dict(zip(("v1", "v2", "v3"), map(str, f))),
                    )
                data = ET.tostring(root)
            dst.writestr(item, data)
    return output.getvalue()


def greco(data, folder, masked=False):
    carrier = data["common_carrier"]
    donor = data["pairs"][carrier["source"]]
    raw = member(donor, "Back")
    back, sweep = check_carrier(raw)
    name = donor["back"] + ".3mf"
    (folder / name).write_bytes(raw)
    records = {}
    for key in carrier["fronts"]:
        row = data["pairs"][key]
        front = member(row, "Front")
        old = member(row, "Back")
        if old != raw:
            prior = solid(*mesh(old))
            added = back - prior
            removed = prior - back
            require(
                added.bounding_box()[0] >= 43.35 - 1e-8
                and removed.bounding_box()[5] <= 3.56 + 1e-8,
                "changed attachment or room",
            )
        a = row["assembly"]
        if masked:
            front = mask_front(front, a)
            require(
                sha256(front).hexdigest() == carrier["M1_front_sha256"][key],
                key + " M1 replay",
            )
        front_pose = np.array(a["Front_print_to_assembly_matrix"])
        back_pose = np.array(a["Back_print_to_assembly_matrix"])
        relative = np.linalg.inv(back_pose) @ front_pose
        require(np.allclose(relative[2], [0, 0, 1, 3.6]), key + " seating")
        v, f = mesh(front)
        face = solid(v @ relative[:3, :3].T + relative[:3, 3], f)
        require(len(face.decompose()) == 1, key + " front disconnected")
        for obstacle in (back, sweep):
            intersection = face ^ obstacle
            require(
                intersection.status() == md.Error.NoError
                and abs(intersection.volume()) < 1e-8,
                key + " collision",
            )
        filename = a["id"] + ("-M1" if masked else "") + ".3mf"
        (folder / filename).write_bytes(front)
        records[key] = dict(
            a,
            Front_file=filename,
            Back_file=name,
            back_type=donor["back"],
            Back_source_sha256=donor["assembly"]["Back_source_sha256"],
        )
    return records


def export(folder, masked=False):
    data = verify()
    folder.mkdir()
    records = greco(data, folder, masked)
    sweep = loading()
    k1 = read_parts((SHARED / "kumiko-standard/K1-Front.3mf").read_bytes())[0]
    template = solid(k1["vertices"], k1["faces"])
    back = solid(*read_model(SHARED / "standard/Back.3mf")).translate((0, 0, -6.4))
    canonical = (SHARED / "standard/Back.3mf").read_bytes()
    (folder / "standard.3mf").write_bytes(canonical)
    with TemporaryDirectory() as scratch:
        for key in data["studies"]:
            trial(key, data, template, back, sweep, Path(scratch))
            source = Path(scratch) / key
            require((source / "Back.3mf").read_bytes() == canonical, key)
            (folder / (key + ".3mf")).write_bytes((source / "Front.3mf").read_bytes())
            records["kumiko-" + key] = dict(
                json.loads((source / "Assembly.json").read_text()),
                Front_file=key + ".3mf",
                Back_file="standard.3mf",
            )
    plan = development_assignments(data, controls=True)
    for key, record in records.items():
        require(record["Back_file"] == plan[key] + ".3mf", key + " assignment")
    (folder / "Assemblies.json").write_text(json.dumps(records, indent=2) + "\n")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("destination", type=Path)
    parser.add_argument(
        "--masked", action="store_true", help="use G04 group M1 aperture studies"
    )
    args = parser.parse_args()
    export(args.destination, args.masked)
