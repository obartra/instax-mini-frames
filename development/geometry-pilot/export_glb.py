# SPDX-License-Identifier: MIT
"""Segment the display derivative only, preserving interpolated normals at pauses."""

import sys, numpy as np, json, trimesh as tm, igl


def part(v, f, n, low, high):
    z = v[f, 2]
    inside = (z.min(1) >= low) & (z.max(1) < high)
    ids, idx = np.unique(f[inside].ravel(), return_inverse=True)
    faces = idx.reshape(-1, 3).tolist()
    pts = np.c_[v, n]
    out = list(pts[ids])
    for tri in f[(z.max(1) >= low) & (z.min(1) < high) & ~inside]:
        poly = pts[tri].tolist()
        for plane, direction in [(low, 1), (high, -1)]:
            new = []
            for x, y in zip(poly, poly[1:] + poly[:1]):
                if (x[2] - plane) * direction >= 0:
                    new.append(x)
                if (x[2] - plane) * (y[2] - plane) < 0:
                    new.append(
                        (
                            np.array(x)
                            + (np.array(y) - x) * ((plane - x[2]) / (y[2] - x[2]))
                        ).tolist()
                    )
            poly = new
        j = len(out)
        out.extend(poly)
        faces.extend([[j, j + t, j + t + 1] for t in range(1, len(poly) - 1)])
    data = np.array(out)
    norm = data[:, 3:]
    norm /= np.maximum(1e-12, np.linalg.norm(norm, axis=1)[:, None])
    return tm.Trimesh(data[:, :3] / 1000, faces, vertex_normals=norm, process=False)


def export(k):
    a = np.load(k + "-light.npz")
    v, f = a["v"], a["f"]
    plan = json.load(open("colors.json"))[k]
    n = igl.per_vertex_normals(
        v, f.astype("int64"), igl.PER_VERTEX_NORMALS_WEIGHTING_TYPE_ANGLE
    )
    origin = v[:, 2].min()
    cuts = (
        [-np.inf]
        + [origin + s["render_boundary_mm"] for s in plan["changes"]]
        + [np.inf]
    )
    colors = [plan["initial_color"]] + [s["color"] for s in plan["changes"]]
    sc = tm.Scene()
    for i, c in enumerate(colors):
        g = part(v, f, n, cuts[i], cuts[i + 1])
        name = plan["filaments"][c]
        mat = tm.visual.material.PBRMaterial(
            name=name,
            baseColorFactor=list(bytes.fromhex(c[1:])) + [255],
            metallicFactor=0.0,
            roughnessFactor=0.58,
        )
        g.visual = tm.visual.TextureVisuals(material=mat)
        sc.add_geometry(g, geom_name=name, node_name=name)
    path = k + "-display.glb"
    sc.export(path)
    check = tm.load_scene(path)
    assert len(check.geometry) == len(colors)
    total = sum(g.area for g in check.geometry.values())
    assert abs(total * 1e6 / tm.Trimesh(v, f, process=False).area - 1) < 1e-5
    print(k, [(p, len(g.faces)) for p, g in check.geometry.items()])


if __name__ == "__main__":
    for k in sys.argv[1:]:
        export(k)
