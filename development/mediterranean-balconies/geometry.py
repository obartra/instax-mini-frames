"""Small solids in mm. Keep OpenCASCADE surfaces until the final mesh operations."""

import json
import struct
import zipfile
from pathlib import Path
from xml.etree import ElementTree as ET

import cadquery as cq
import manifold3d as mf
import numpy as np

HERE = Path(__file__).resolve().parent
SHARED = HERE.parent / "shared-backs"
ID = np.eye(4)
M = mf.Manifold


def move(x=0, y=0, z=0):
    a = ID.copy()
    a[:3, 3] = x, y, z
    return a


def turn(axis, angle):
    i, j = {"x": (1, 2), "y": (2, 0), "z": (0, 1)}[axis]
    a = ID.copy()
    c, s = np.round([np.cos(np.radians(angle)), np.sin(np.radians(angle))], 14)
    a[i, i] = a[j, j] = c
    a[i, j], a[j, i] = -s, s
    return a


def check(s):
    if s.status() != mf.Error.NoError or s.is_empty() or s.volume() <= 0:
        raise ValueError(f"Bad solid {s.status()} {s.volume()}")
    return s


def indexed(vertices, faces):
    mesh = mf.Mesh64(
        np.ascontiguousarray(vertices, dtype=np.float64),
        np.ascontiguousarray(faces, dtype=np.uint64),
    )
    return check(M(mesh))


def solid(obj):
    if isinstance(obj, M):
        return obj
    if isinstance(obj, cq.Workplane):
        obj = obj.val()
    if not obj.isValid():
        raise ValueError("OpenCASCADE rejected shape")
    v, f = obj.tessellate(0.025, angularTolerance=0.16)
    # OCC triangulates each face separately. Weld only coincident CAD seams.
    points = np.array([p.toTuple() for p in v])
    _, first, indices = np.unique(points.round(7), axis=0, return_index=True, return_inverse=True)
    return indexed(points[first], indices[np.array(f)])


def union(parts):
    return check(M.batch_boolean([solid(p) for p in parts], mf.OpType.Add))


def placed(obj, pose):
    return solid(obj).transform(pose[:3])


def box(x, y, z, w, h, d):
    return cq.Workplane("XY", origin=(x, y, z)).box(w, h, d, centered=(True, True, False))


def polygon(points, depth, base=0):
    return cq.Workplane("XY", origin=(0, 0, base)).polyline(points).close().extrude(depth)


def disc(x, y, r, depth, base=0):
    return cq.Workplane("XY", origin=(x, y, base)).circle(r).extrude(depth)


def mesh3mf(path):
    with zipfile.ZipFile(path) as z:
        root = ET.fromstring(z.read("3D/3dmodel.model"))
    assert root.get("unit") == "millimeter"
    items = root.findall(".//{*}item")
    assert len(items) == 1 and not items[0].get("transform")
    v = [[float(el.get(i)) for i in "xyz"] for el in root.findall(".//{*}vertex")]
    f = [[int(el.get(i)) for i in ("v1", "v2", "v3")] for el in root.findall(".//{*}triangle")]
    return indexed(v, f)


def export(path, part):
    """Emit the same triangles in both formats, without slicer settings."""
    path.parent.mkdir(parents=True, exist_ok=True)
    mesh = check(part).to_mesh64()
    v, f = mesh.vert_properties[:, :3], mesh.tri_verts
    assert abs(v[:, 2].min()) < 1e-6
    model = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<model unit="millimeter" xml:lang="en-US" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02">',
        '<resources><object type="model" id="1"><mesh><vertices>',
    ]
    model.extend(f'<vertex x="{x:.12g}" y="{y:.12g}" z="{z:.12g}"/>' for x, y, z in v)
    model.append("</vertices><triangles>")
    model.extend(f'<triangle v1="{a}" v2="{b}" v3="{c}"/>' for a, b, c in f)
    model.append(
        '</triangles></mesh></object></resources><build><item objectid="1"/></build></model>'
    )
    files = {
        "[Content_Types].xml": '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/></Types>',
        "_rels/.rels": '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="r0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>',
        "3D/3dmodel.model": "\n".join(model),
    }
    with zipfile.ZipFile(path.with_suffix(".3mf"), "w") as archive:
        for name, data in files.items():
            archive.writestr(
                zipfile.ZipInfo(name), data, compress_type=zipfile.ZIP_DEFLATED, compresslevel=9
            )
    triangles = v[f].astype("<f4")
    normals = np.cross(triangles[:, 1] - triangles[:, 0], triangles[:, 2] - triangles[:, 0])
    lengths = np.linalg.norm(normals, axis=1)
    if lengths.min() < 1e-10:
        raise ValueError(f"{path.name} loses faces in binary STL")
    stl = np.zeros(len(f), dtype=[("n", "<f4", (3,)), ("v", "<f4", (3, 3)), ("a", "<u2")])
    stl["n"] = normals / lengths[:, None]
    stl["v"] = triangles
    path.with_suffix(".stl").write_bytes(bytes(80) + struct.pack("<I", len(f)) + stl.tobytes())


class Kit:
    def __init__(self, path):
        self.path = path
        self.parts = {}
        self.instances = []
        self.stock = []

    def add(self, name, color, obj, pose=ID, group="fixed"):
        if name not in self.parts:
            self.parts[name] = check(solid(obj))
            export(self.path / name, self.parts[name])
        self.instances.append(
            dict(part=name, color=color, group=group, print_to_frame=np.round(pose, 9).tolist())
        )

    def save(self):
        (self.path / "assembly.json").write_text(
            json.dumps(
                {
                    "units": "mm",
                    "axes": ["right", "up", "toward viewer"],
                    "parts": self.instances,
                    "stock": self.stock,
                },
                indent=2,
                ensure_ascii=False,
            )
            + "\n"
        )
