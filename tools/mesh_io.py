# SPDX-License-Identifier: MIT
"""Shared 3MF/mesh I/O, Embree ray-casting, and front stabilization helpers."""

from hashlib import sha256
from io import BytesIO
import re
import xml.etree.ElementTree as ET
from zipfile import ZipFile

import numpy as np

from back_registry import ROOT, require
from verify_shared_backs import CORE, surface_check


def mat(x=0, y=0, z=0):
    m = np.eye(4)
    m[:3, 3] = x, y, z
    return m


def place(points, pose):
    return np.asarray(points) @ pose[:3, :3].T + pose[:3, 3]


def block(x, y, z, X, Y, Z):
    import manifold3d as md

    return md.Manifold.cube((X - x, Y - y, Z - z)).translate((x, y, z))


def arrays(path):
    with ZipFile(path) as archive:
        raw = archive.read("3D/3dmodel.model")
    require(
        raw.count(b"<mesh>") == 1
        and b"transform=" not in raw
        and b'unit="millimeter"' in raw,
        path,
    )
    v = np.array(
        re.findall(rb'<vertex x="([^"]+)" y="([^"]+)" z="([^"]+)"', raw), float
    )
    f = np.array(
        re.findall(rb'<triangle v1="(\d+)" v2="(\d+)" v3="(\d+)"', raw), np.uint64
    )
    require(
        len(v) == raw.count(b"<vertex ") and len(f) == raw.count(b"<triangle "), path
    )
    return v, f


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
        raw = z.read(f"Universal/{name}.3mf")
    expected = row["members"][0 if name == "Front" else 1]
    require(sha256(raw).hexdigest() == expected, name)
    return raw


def load(raw, pose, digest=None):
    with ZipFile(BytesIO(raw)) as z:
        s = z.read("3D/3dmodel.model")
    if digest:
        require(sha256(s).hexdigest() == digest, "changed model XML")
    require(not re.search(rb"<component [^>]*transform=", s), "nested transform")
    meshes = []
    for m in re.findall(rb"<mesh>(.*?)</mesh>", s, re.S):
        v = np.array(
            re.findall(rb'<vertex x="([^"]+)" y="([^"]+)" z="([^"]+)"', m), float
        )
        f = np.array(
            re.findall(rb'<triangle v1="(\d+)" v2="(\d+)" v3="(\d+)"', m), np.int32
        )
        require(
            len(v) == m.count(b"<vertex ") and len(f) == m.count(b"<triangle "),
            "incomplete geometry",
        )
        meshes.append(place(v, np.asarray(pose)).astype("f")[f])
    require(meshes, "no triangles")
    return meshes


def scene(parts):
    from embreex.mesh_construction import TriangleMesh
    from embreex.rtcore_scene import EmbreeScene

    geometry = EmbreeScene()
    bindings = [
        TriangleMesh(geometry, np.ascontiguousarray(part, dtype="float32"))
        for part in parts
    ]
    return geometry, bindings


def film(render, inverse):
    # Some source outlines lie on Z=0 even for a recessed or raised seat.
    pose = np.array(render.get("physical_photo_transform_world", np.eye(4)))
    outlines = render["physical_photo_outline"]["untransformed_world_corners"]
    result = {}
    for key, corners in outlines.items():
        world = place(corners, pose)
        world[:, 2] = render["photo_top_plane_installed_z_mm"]
        p = place(world, inverse)
        result[key] = (p.min(0), p.max(0))
    return result


def write_front_3mf(folder, name, template, vertices, faces):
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
    import manifold3d as md

    require(
        body.status() == md.Error.NoError and len(body.decompose()) == 1,
        name + " solid",
    )
    data = body.to_mesh64()
    surface_check(data.vert_properties.tolist(), data.tri_verts.tolist())
    return write_front_3mf(folder, name, template, data.vert_properties, data.tri_verts)


def unstable(vertices, faces, center):
    """Return only corners incident to precision failures in three plate poses."""
    from igl.copyleft import cgal

    hits = set()
    for offset in (0, center, [128, 128, 4]):
        points = (vertices - offset).astype(np.float32).astype(float)
        x, y, z = points[faces].transpose(1, 0, 2)
        bad = (np.cross(y - x, z - x) == 0).all(axis=1)
        valid = faces[~bad]
        pairs = cgal.remesh_self_intersections(points, valid, detect_only=True)[2]
        hits.update(faces[bad].ravel())
        hits.update(valid[pairs].ravel())
    return sorted(hits)


def stable_front(v, f, simplify_mm=0.001, studio=False):
    """Bound float32 seam separation to the model envelope and check each pose."""
    from igl.copyleft import cgal
    import trimesh
    from kumiko_trials import solid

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
