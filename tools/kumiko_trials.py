# SPDX-License-Identifier: MIT
"""Build non-public standard fit studies. Requires manifold3d 4.0, shapely 2.2, numpy."""

import argparse
import math
from io import BytesIO
from pathlib import Path
import json
import xml.etree.ElementTree as ET
from zipfile import ZipFile, ZIP_DEFLATED

import manifold3d as md
import numpy as np
from shapely.geometry import Polygon, box

from hashlib import sha256
from back_registry import ROOT, SHARED, verify, require
from export_kumiko_shared_fronts import read_parts
from verify_shared_backs import read_model, surface_check, CORE


def solid(v, f):
    mesh = md.Manifold(md.Mesh64(np.array(v, dtype=float), np.array(f, dtype="uint64")))
    require(mesh.status() == md.Error.NoError and not mesh.is_empty(), "invalid input")
    return mesh


def write_front(original, meshes):
    output = BytesIO()
    with ZipFile(BytesIO(original)) as src, ZipFile(output, "w", ZIP_DEFLATED) as dst:
        for name in src.namelist():
            raw = src.read(name)
            if name == "3D/3dmodel.model":
                root = ET.fromstring(raw)
                root.find(".//{*}item").attrib.pop("transform")
                root.find("{*}metadata").text += " standard study only"
                for node, (v, f) in zip(
                    root.findall(".//{*}mesh"), meshes, strict=True
                ):
                    node.clear()
                    vertices = ET.SubElement(node, CORE + "vertices")
                    faces = ET.SubElement(node, CORE + "triangles")
                    for point in v:
                        ET.SubElement(
                            vertices, CORE + "vertex", dict(zip("xyz", map(str, point)))
                        )
                    for face in f:
                        ET.SubElement(
                            faces,
                            CORE + "triangle",
                            dict(zip(("v1", "v2", "v3"), map(str, face))),
                        )
                ET.register_namespace("", CORE[1:-1])
                raw = ET.tostring(root)
            dst.writestr(src.getinfo(name), raw)
    result = output.getvalue()
    for part in read_parts(result):
        for shell in solid(part["vertices"], part["faces"]).decompose():
            mesh = shell.to_mesh64()
            surface_check(mesh.vert_properties.tolist(), mesh.tri_verts.tolist())
    return result


def trial(key, registry, template, back, sweep, dest):
    row = registry["pairs"]["kumiko-" + key]
    with ZipFile(ROOT / "website/downloads" / row["downloads"][0]) as z:
        raw = z.read("Universal/Front.3mf")
    pose = ET.fromstring(ZipFile(BytesIO(raw)).read("3D/3dmodel.model")).find(
        ".//{*}item"
    )
    cream, cedar = read_parts(raw, pose.get("transform"))

    def orient(part):
        v = np.array(part["vertices"])
        if key in ("K2", "K6", "K8"):
            v = v[:, [1, 0, 2]] * [1, -1, 1]
        return v

    base = solid(orient(cream), cream["faces"])
    loops = sorted(
        (Polygon(p).simplify(1e-7) for p in base.slice(0.1).to_polygons()),
        key=lambda p: p.area,
        reverse=True,
    )
    outline, opening = loops[:2]
    # Center the image, not the outer silhouette. Keep K3's lower rail clear.
    dx = 7 - opening.bounds[0] / 2 - opening.bounds[2] / 2
    dy = -opening.bounds[1] / 2 - opening.bounds[3] / 2
    if key == "K2":
        dx -= 0.85
    if key == "K4":
        dy += 0.7
    if key == "K7":
        dx -= 0.35

    def profile(poly):
        points = np.array(poly.exterior.coords[:-1]) + [dx, dy]
        return md.CrossSection(
            [points if poly.exterior.is_ccw else points[::-1]]
        ).extrude(2.3)

    # Clip only edges violating the image bound; keep internal Sakura steps.
    aperture = opening.intersection(box(-22.3 - dx, -21.3 - dy, 36.3 - dx, 21.3 - dy))
    film = box(-43.15 - dx, -27.15 - dy, 43.15 - dx, 27.15 - dy)
    clearance = outline.exterior.distance(film)
    require(
        outline.contains(film) and clearance > 0.4 * math.tan(math.radians(75)),
        key + " outer border",
    )
    body = profile(outline) - profile(aperture)
    # Transfer only the six interface regions, including the matching mark.
    for y in (-29, 29):
        region = md.Manifold.cube((70, 5, 2.3)).translate((-35, y - 2.5, 0))
        tools = region - template
        require((tools - body).volume() < 1e-8, key + " insufficient socket stock")
        body = body - tools
    lattice = orient(cedar) + [dx, dy, 1.1]
    lattice[:, 2] = np.where(lattice[:, 2] == 1.2 + 1.1, 2.3, lattice[:, 2])
    top = solid(lattice, cedar["faces"])
    require(len((body + top).decompose()) == 1, key + " disconnected")
    require(not body.is_empty() and not top.is_empty(), key + " empty")
    for island in top.decompose():
        require(
            (island.translate((0, 0, -0.001)) ^ body).volume() > 0.001, key + " contact"
        )
    require(
        (sweep ^ body).volume() == 0 and (sweep ^ top).volume() == 0, key + " loading"
    )
    for gap in (0, 0.025, 0.05):
        require(
            abs((body ^ back.translate((0, 0, -gap))).volume()) < 1e-8, key + " seating"
        )
    overlap = (body ^ back).volume()
    require(abs(overlap) < 1e-8, key + " interference " + str(overlap))
    # Sufficient planar border bound for rays crossing the underside at Z=0.
    radius = 0.15 + 0.40 * math.tan(math.radians(75))
    safe = box(-24 + radius - dx, -23 + radius - dy, 38 - radius - dx, 23 - radius - dy)
    require(safe.contains(aperture), key + " border")
    b = body.to_mesh64()
    payload = write_front(
        raw,
        [
            (b.vert_properties.tolist(), b.tri_verts.tolist()),
            (lattice.tolist(), cedar["faces"]),
        ],
    )
    with ZipFile(BytesIO(payload)) as archive:
        digest = sha256(archive.read("3D/3dmodel.model")).hexdigest()
    require(digest == registry["studies"][key]["model_xml"], key + " replay")
    out = dest / key
    record = dict(
        id=key,
        back="standard",
        front_translation=[0, 0, 0],
        back_translation=[0, 0, -6.4],
        film_xy=[-43, -27, 43, 27],
        image_xy=[-24, -23, 38, 23],
        source_translation=[dx, dy],
        clockwise_degrees=90 if key in ("K2", "K6", "K8") else 0,
        exterior_clearance_mm=round(clearance, 4),
        aperture_loss_percent=round(100 * (1 - aperture.area / opening.area), 3),
        seated_intersection_mm3=overlap,
    )
    require(
        record
        == {k: v for k, v in registry["studies"][key].items() if k != "model_xml"},
        key + " assembly registration",
    )
    out.mkdir()
    (out / "Front.3mf").write_bytes(payload)
    (out / "Back.3mf").write_bytes((SHARED / "standard/Back.3mf").read_bytes())
    (out / "Assembly.json").write_text(json.dumps(record, indent=2) + "\n")
    print(record)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("destination", type=Path)
    dest = parser.parse_args().destination
    registry = verify()
    from standard_loading import loading

    sweep = loading()
    dest.mkdir()
    k1 = read_parts((SHARED / "kumiko-standard/K1-Front.3mf").read_bytes())[0]
    template = solid(k1["vertices"], k1["faces"])
    back = solid(*read_model(SHARED / "standard/Back.3mf")).translate((0, 0, -6.4))
    for key in sorted(registry["studies"]):
        trial(key, registry, template, back, sweep, dest)
