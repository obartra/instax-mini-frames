# SPDX-License-Identifier: MIT
"""Build registered edge shielding studies outside the checkout. No release changes."""

import argparse
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path
import xml.etree.ElementTree as ET
from zipfile import ZipFile

import manifold3d as md
import numpy as np
import shapely as sh

from back_registry import geometry, require, verify
from canted_back import KEY, arrays, unstable
from consolidate_pairs import check_carrier, member, mesh
from kumiko_trials import solid
from verify_shared_backs import CORE, surface_check


def block(x, y, z, X, Y, Z):
    return md.Manifold.cube((X - x, Y - y, Z - z)).translate((x, y, z))


def write(folder, name, template, vertices, faces):
    """Retain the source material and plate pose, replacing one mesh."""
    out = BytesIO()
    ET.register_namespace("", CORE[1:-1])
    with ZipFile(BytesIO(template)) as src, ZipFile(out, "w") as dst:
        for item in src.infolist():
            raw = src.read(item)
            if item.filename == "3D/3dmodel.model":
                root = ET.fromstring(raw)
                for title in root.findall("{*}metadata[@name='Title']"):
                    title.text = name
                (node,) = root.findall(".//{*}mesh")
                node.clear()
                for tag, keys, values in [
                    ("vertex", "xyz", vertices),
                    ("triangle", ("v1", "v2", "v3"), faces),
                ]:
                    group = ET.SubElement(
                        node, CORE + ("vertices" if tag == "vertex" else "triangles")
                    )
                    for value in values.tolist():
                        ET.SubElement(
                            group, CORE + tag, dict(zip(keys, map(str, value)))
                        )
                raw = ET.tostring(root)
            dst.writestr(item, raw)
    payload = out.getvalue()
    (folder / (name + ".3mf")).write_bytes(payload)
    return payload


def export_body(folder, name, template, body):
    require(
        body.status() == md.Error.NoError and len(body.decompose()) == 1,
        name + " solid",
    )
    data = body.to_mesh64()
    surface_check(data.vert_properties.tolist(), data.tri_verts.tolist())
    return write(folder, name, template, data.vert_properties, data.tri_verts)


def hardware(folder, template):
    # Print coordinates, matching the unchanged G04 interfaces.
    carrier = solid(*mesh(template))
    wall = block(43.35, -28.8, 0, 43.83, 28.8, 3.56)
    raw = export_body(folder, "D1", template, carrier + wall)
    back, sweep = check_carrier(raw)
    # Removable L section indexed by the two rear magnet projections.
    gate = block(-43.82, -28.75, 0, -31.5, 28.75, 1.08) + block(
        -43.82, -28.75, 1.08, -43.39, 28.75, 4.68
    )
    for y in [-18, 18]:
        gate -= md.Manifold.cylinder(2, 3.125, quality=96).translate((-36, y, -0.2))
    export_body(folder, "D1-Gate", template, gate)
    for offset, yaw in [(-0.12, 0), (0, 0), (0.12, 0), (0, -0.39), (0, 0.39)]:
        installed = (
            gate.translate((36, 0, -1.08))
            .rotate((0, 0, yaw))
            .translate((-36 + offset, 0, 0))
        )
        require(abs((installed ^ back).volume()) < 1e-8, "gate contact")
        for y in [-18, 18]:
            magnet = md.Manifold.cylinder(3, 3, quality=128).translate((-36, y, -1.1))
            require(abs((magnet ^ installed).volume()) < 1e-8, "gate magnet")
        film = block(-43.15, -27.15, 2.4, 43.15, 27.15, 3.6)
        require((installed ^ film).is_empty(), "gate film")
        if yaw:
            previous = block(-43.76, -28.75, 0, -43.33, 28.75, 3.6)
            previous = (
                previous.translate((36, 0, 0))
                .rotate((0, 0, yaw))
                .translate((-36, 0, 0))
            )
            require((previous ^ film).volume() > 0.0018, "gate yaw control")
    require(
        (gate.translate((0, 0, -1.08)) ^ sweep).volume() > 20, "closed gate control"
    )
    return back, sweep, gate


def move_sockets(body, delta):
    # Copy the full negative-X cavity, including its chamfer and snap relief.
    # Fill only socket stock. Leave separate rear guide recesses in place.
    for y in (-28.6, 28.6):
        tool = block(-32.3, y - 1.3, 0, -27.7, y + 1.3, 4.71) - body
        require(abs(tool.volume() - 44.0297142857) < 1e-6, "socket profile")
        for x in [0, 60]:
            old = tool.translate((x, 0, 0))
            require(abs((old ^ body).volume()) < 1e-7, "socket mismatch")
            filled = body + old
            moved = old.translate((delta, 0, 0))
            require(
                (moved.translate((0, 0, 0.4)) - filled).volume() < 1e-7, "socket roof"
            )
            body = filled - moved
    return body.translate((-delta, 0, 0))


def lip(body, center):
    aperture = sorted(
        [sh.Polygon(p) for p in body.slice(0.1).to_polygons()], key=lambda p: -p.area
    )[1]
    safe = sh.box(center - 28.9, -21.25, center + 28.9, 21.25)
    stock = (
        aperture.buffer(0.5, join_style="mitre", mitre_limit=1.2).simplify(0.01) - safe
    )
    for piece in sh.get_parts(stock):
        loops = [piece.exterior, *piece.interiors]
        body += md.CrossSection(
            [
                np.array(r.coords[:-1])[:: 1 if r.is_ccw == (i == 0) else -1]
                for i, r in enumerate(loops)
            ]
        ).extrude(0.84)
    return body


def stable_front(v, f, simplify_mm=0.001, studio=False):
    """Bound float32 seam separation to the model envelope and check each pose."""
    import trimesh
    from igl.copyleft import cgal

    v[:, 2] = np.maximum(v[:, 2], 0)
    original = solid(v, f)
    n = original.simplify(simplify_mm)
    for i in range(6):
        p = n.to_mesh64()
        w, h = p.vert_properties.copy(), p.tri_verts.astype(int)
        w = np.clip(w, v.min(0), v.max(0))
        ids = unstable(w, h, (w.min(0) + w.max(0)) / 2)
        if studio:
            # Studio rounds before subtracting the binary32 bounds center.
            from space_age_precision import issues

            local = w.astype("f")
            local -= (local.min(0) + local.max(0)) / 2
            ids = sorted(set(ids) | set(issues(local.astype(float), h)[0]))
        print("precision", i, len(ids), n.volume() - original.volume(), flush=True)
        if not ids:
            n = solid(w, h)
            require(
                len(n.decompose()) == 1 and abs(n.volume() - original.volume()) < 1,
                "front material",
            )
            require(
                not len(cgal.remesh_self_intersections(w, h, detect_only=True)[2]),
                "front intersections",
            )
            return w, h
        normals = trimesh.Trimesh(w, h, process=False).vertex_normals
        w[ids] += (0.0004 + i * 0.0001) * normals[ids]
        w = np.clip(w, v.min(0), v.max(0))
        u, g, _ = cgal.mesh_boolean(w, h, type_str="union")
        order = np.lexsort(u.T[::-1])
        g = np.argsort(order)[g]
        g = np.take_along_axis(
            g, (g.argmin(axis=1)[:, None] + np.arange(3)) % 3, axis=1
        )
        n = solid(u[order], g[np.lexsort(g.T[::-1])]).simplify(0.00015)
    raise ValueError("front seams unresolved")


def greek(data, folder):
    group = data["common_carrier"]
    donor = member(data["pairs"][group["source"]], "Back")
    back, sweep, gate = hardware(folder, donor)
    records = {}
    for key in group["fronts"]:
        row = data["pairs"][key]
        a = row["assembly"]
        k = a["id"]
        pose = np.array(a["Back_print_to_assembly_matrix"])
        rotation = pose[:3, :3]
        delta = {"G04": 1.6, "G07": 0.25}.get(k, 0)
        origin = np.r_[a["film_center_xy_mm"], 0]
        center = origin + rotation[:, 0] * delta
        raw = member(row, "Front")
        v, f = mesh(raw)
        face = solid((v - origin) @ rotation, f)
        if delta:
            face = move_sockets(face, delta)
        face = lip(face, 7 if k == "G04" else -7)
        lo, _, _, hi, _, _ = face.bounding_box()
        for left, right in [(max(lo, -44.72), -39), (38, min(hi, 44.72))]:
            face += block(left, -28.8, 0, right, 28.8, 0.84)
        require(len(face.decompose()) == 1, k + " component")
        result = face.to_mesh64()
        coords = result.vert_properties @ rotation.T + center
        require(
            np.allclose(
                [v.min(0), v.max(0)], [coords.min(0), coords.max(0)], rtol=0, atol=1e-7
            ),
            k + " size",
        )
        filename = k + "-M2"
        coords, faces = stable_front(coords, result.tri_verts)
        require(
            np.allclose(
                [v.min(0), v.max(0)], [coords.min(0), coords.max(0)], rtol=0, atol=0.001
            ),
            k + " final size",
        )
        exported = write(folder, filename, raw, coords, faces)
        points, tri = mesh(exported)
        installed = solid((points - center) @ rotation + [0, 0, 3.6], tri)
        for obstacle in (back, sweep, gate.translate((0, 0, -1.08))):
            hit = installed ^ obstacle
            require(
                hit.status() == md.Error.NoError and abs(hit.volume()) < 1e-8,
                k + " interference",
            )
        pose[:2, 3] = center[:2]
        bounds = a["film_image_bounds_mm"] or [-23, -38, 23, 24]
        records[key] = dict(
            a,
            Front_file=filename + ".3mf",
            Back_file="D1.3mf",
            back_type="D1",
            Back_print_to_assembly_matrix=pose.tolist(),
            film_center_xy_mm=center[:2].tolist(),
            film_image_bounds_mm=(bounds + np.tile((center - origin)[:2], 2)).tolist(),
            Gate_file="D1-Gate.3mf" if not delta else None,
        )
        del records[key]["Back_source_sha256"]
        print(k, "registered", flush=True)
    return records


def parts(raw):
    with ZipFile(BytesIO(raw)) as archive:
        root = ET.fromstring(archive.read("3D/3dmodel.model"))
    return [arrays(p) for p in root.findall(".//{*}mesh")]


def canted(data, source, folder):
    import trimesh
    from canted_back import check_front

    front = (source / "Front.3mf").read_bytes()
    raw = (source / "Back.3mf").read_bytes()
    require(
        sha256(front).hexdigest() == data["pairs"][KEY]["members"][0], "Canted front"
    )
    require(geometry(raw) == data["development_pairs"][KEY]["mesh"], "Canted R2")
    (folder / "Canted.3mf").write_bytes(front)
    ((v, f),) = parts(raw)
    v[v[:, 2] > 6, 2] += 0.52
    output = write(folder, "CO-R3", raw, v, f)
    ((u, g),) = parts(output)
    require(np.array_equal(u, v) and np.array_equal(g, f), "R3 replay")
    surface_check(u.tolist(), g.tolist())
    body = trimesh.Trimesh(u, g, process=False)
    require(not unstable(u, g, body.bounds.mean(axis=0)), "R3 precision")
    back = solid(u, g)
    require(len(back.decompose()) == 1, "R3 components")
    check_front(front, body, 0.52)
    for x, y in [(108, 93.5), (108.27733, 162.5), (126.02993, 93.5)]:
        mag = md.Manifold.cylinder(3, 3, quality=128).translate((x, y, 0))
        require(abs((mag ^ back).volume()) < 1e-8, "R3 magnet")
    mat = block(79.7, 99.2, 3.6, 168.8, 156.8, 4.12) - block(
        101.8, 106.8, 3, 160.2, 149.2, 5
    )
    for x, X in [(80.15, 102.45), (117.05, 138.95), (153.55, 167.85)]:
        for y in [100.575, 155.425]:
            mat -= block(x, y - 0.425, 3.5, X, y + 0.425, 3.86)
    for x in [80.575, 167.425]:
        mat -= block(x - 0.425, 100.15, 3.5, x + 0.425, 155.85, 3.86)
    template = member(data["pairs"]["greco-roman-G04"], "Front")
    payload = export_body(
        folder, "Mat", template, mat.rotate((180, 0, 0)).translate((-124, 128, 4.12))
    )
    mat = solid(*mesh(payload)).rotate((180, 0, 0)).translate((124, 128, 4.12))
    room = block(80.85, 100.85, 2.4, 230.85, 155.15, 3.6)
    for obs in [back, room] + [solid(p + [0, 0, 4.12], t) for p, t in parts(front)]:
        hit = obs ^ mat
        require(
            hit.status() == md.Error.NoError and abs(hit.volume()) < 1e-8, "mat contact"
        )
    print("R3 registered", flush=True)
    return dict(
        Front_file="Canted.3mf",
        Back_file="CO-R3.3mf",
        Mat_file="Mat.3mf",
        back_type="CO-R3",
        frame="raw front mesh, disregard plate placement",
        back_translation=[0, 0, -4.12],
        mat_rotation_x_deg=180,
        mat_translation=[124, 128, 0],
        film_center_xy_mm=[124, 128],
        film_image_bounds_mm=[100, 105, 162, 151],
        film_front_z_mm=-0.52,
        entry="right",
        basis="rail and stop inference",
    )


def screen(folder, key, row):
    from itertools import product
    from compare_carriers import scene

    def load(name):
        return parts((folder / row[name + "_file"]).read_bytes())

    co = key == KEY
    ((v, f),) = load("Back")
    if co:
        front = [p[t] - [124, 128, -0.52] for p, t in load("Front")]
        ((m, t),) = load("Mat")
        front.append(m[t] * [1, -1, -1] + [0, 0, 0.52])
        v -= [124, 128, 0]
        x, y = abs(v[:, 0] - 4), abs(v[:, 1])
        tips = (abs(x - 11.5) < 1.25) & (abs(y - 27.65) < 0.82) & (y > 26.849)
    else:
        rot = np.array(row["Back_print_to_assembly_matrix"])[:3, :3]
        front = [
            (p[t] - [*row["film_center_xy_mm"], 0]) @ rot for p, t in load("Front")
        ]
        x, y = abs(v[:, 0]), abs(v[:, 1])
        tips = (x > 10.3) & (x < 12.7) & (y > 26.8) & (y < 28.5)
    v[tips, 1] += 0.35 * np.sign(v[tips, 1])
    if co:
        sweep = block(-43.15, -27.15, 2.4, 106.85, 27.15, 3.6)
        require(abs((solid(v, f) ^ sweep).volume()) < 1e-8, "R3 sweep")
    xy = np.mgrid[-43:43.001:0.25, -27:27.001:0.25].reshape(2, -1).T
    cx = 7 if co or row["id"] == "G04" else -7
    border = xy[(abs(xy[:, 0] - cx) >= 31) | (abs(xy[:, 1]) >= 23)]
    gated = row.get("Gate_file")
    for depth, gap, offset in [
        (0.2, 0, 0),
        (0.4, 0.05, -0.12),
        (0.4, 0.05, 0.12),
        (0.4, 0, 0),
        (0.4, 0.05, "left"),
        (0.4, 0.05, "right"),
    ]:
        shifts = [-0.15, 0.15]
        if not co:
            # The far stop and removable gate allow more axial play than
            # the nominal room. Stay 10 nm off contact to avoid self-hits.
            shifts.append(0.34999)
            if gated and not isinstance(offset, str):
                shifts.append(-0.38999 + offset)
        rays = np.vstack(
            [
                np.c_[border + shift, np.full(len(border), -depth + 1e-5)]
                for shift in product(shifts, [-0.15, 0.15])
            ]
        ).astype("f")
        bodies = front + [v[f] - [0, 0, 3.6 + gap]]
        if gated:
            ((g, h),) = load("Gate")
            if isinstance(offset, str):
                theta = np.deg2rad(0.39 if offset == "left" else -0.39)
                c, s = np.cos(theta), np.sin(theta)
                g = (g + [36, 0, 0]) @ np.array([[c, s, 0], [-s, c, 0], [0, 0, 1]]) - [
                    36,
                    0,
                    0,
                ]
                dx = 0
            else:
                dx = offset
            bodies.append(g[h] + [dx, 0, -4.68 - gap - (0.02 if gap else 0)])
        elif isinstance(offset, str) or offset > 0:
            continue
        sc, bindings = scene(bodies)
        misses = 0
        for angle, n in [(0, 1), (45, 8), (60, 8), (75, 24)]:
            for phi in np.arange(n) * 2 * np.pi / n:
                d = np.array([np.cos(phi), np.sin(phi), 0]) * np.tan(
                    np.deg2rad(angle)
                ) + [0, 0, 1]
                hit = sc.run(rays, np.tile(d.astype("f"), (len(rays), 1)))
                misses += int((hit < 0).sum())
        print(key, depth, gap, offset, len(rays) * 41, misses, flush=True)
        require(misses == 0, key + " border")
        if gated and gap == offset == 0 and depth == 0.4:
            sc, bindings = scene(bodies[:-1])
            require(
                (
                    sc.run(
                        rays, np.tile(np.array([-3.73205, 0, 1], "f"), (len(rays), 1))
                    )
                    < 0
                ).any(),
                key + " omitted gate control",
            )


def manifest(folder, records):
    for row in records.values():
        if row.get("Gate_file"):
            pose = np.array(row["Back_print_to_assembly_matrix"])
            pose[2, 3] -= 1.08
            row["Gate_print_to_assembly_matrix"] = pose.tolist()
    hashes = {}
    for path in sorted(folder.glob("*.3mf")):
        with ZipFile(path) as src:
            hashes[path.name] = sha256(src.read("3D/3dmodel.model")).hexdigest()
    return dict(
        status="development only",
        adopted=False,
        model_xml_sha256=hashes,
        assemblies=records,
    )


def export(source, folder):
    data = verify()
    folder.mkdir()
    records = greek(data, folder)
    records[KEY] = canted(data, source, folder)
    review = manifest(folder, records)
    require(review == data["edge_studies"], "assembly and XML replay")
    for key, row in records.items():
        screen(folder, key, row)
    (folder / "Assemblies.json").write_text(json.dumps(review, indent=2) + "\n")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("r2_pair", type=Path)
    parser.add_argument("destination", type=Path)
    args = parser.parse_args()
    export(args.r2_pair, args.destination)
