# SPDX-License-Identifier: MIT
"""Hybrid surface generator. Retain the original carrier and crown tips.
Rebuild the reveal between registered sections as a ruled loft."""

import numpy as np, trimesh, igl, sys
from shapely.geometry import Polygon
from manifold3d import Manifold, Mesh64
from igl.copyleft import cgal

# Cuts in source mm. Leave tiny non-regular crown islands intact.
levels = {
    "R08": [
        20.59,
        20.85,
        21.2,
        21.6,
        22.0,
        22.3,
        22.55,
        22.73,
        22.86,
        22.95,
        23.015,
        23.05,
        23.073,
    ],
    "R09": [9.101, 9.21, 9.34, 9.48, 9.61, 9.72, 9.81, 9.875, 9.91, 9.932, 9.943],
    "R01": [
        7.5204010009765625,
        7.65,
        8,
        8.3,
        8.6,
        8.85,
        9.05,
        9.22,
        9.36,
        9.45,
        9.51,
        9.56,
        9.6,
        9.63,
        9.636093139648438,
    ],
}


def link(a, b, xyz):
    # Common start at closest point to outer midline. Progress by shortest diagonal.
    def roll(p):
        q = xyz[p]
        return np.roll(p, -np.argmax(q[:, 0] - abs(q[:, 1])))

    a, b = roll(a), roll(b)
    i = j = 0
    na = len(a)
    nb = len(b)
    faces = []
    while i < na or j < nb:
        x, y = a[i % na], b[j % nb]
        xn, yn = a[(i + 1) % na], b[(j + 1) % nb]
        d = xyz[xn] - xyz[y]
        e = xyz[yn] - xyz[x]
        if j == nb or i < na and d @ d < e @ e:
            faces.append([x, xn, y])
            i += 1
        else:
            faces.append([x, yn, y])
            j += 1
    return faces


def build(k, width=0.0, err=0.008):
    data = np.load(k + ".npz")
    v = data["v"]
    f = data["f"]
    m = Manifold(Mesh64(v, f.astype("uint64")))
    z = levels[k]
    ids = []
    vs = []
    fs = []
    n = 0
    for i, h in enumerate(z):
        if i in [0, len(z) - 1]:
            s = trimesh.Trimesh(v, f, process=False).slice_plane(
                [0, 0, h], [0, 0, -1 if i == 0 else 1]
            )
            sel = np.where(abs(s.vertices[:, 2] - h) < 1e-9)[0]
            _, ix, back = np.unique(
                s.vertices[sel].round(10),
                axis=0,
                return_index=True,
                return_inverse=True,
            )
            remap = np.arange(len(s.vertices))
            remap[sel] = sel[ix[back]]
            s.faces = remap[s.faces]
            s.remove_unreferenced_vertices()
            vs.append(s.vertices)
            fs.extend(s.faces + n)
            loops = igl.boundary_loop_all(s.faces)
            assert len(loops) == 2
            ids.append(
                [
                    np.array(q if i else q[::-1]) + n
                    for q in sorted(
                        loops, key=lambda l: s.vertices[l, 0].max(), reverse=True
                    )
                ]
            )
            n += len(s.vertices)
        else:
            curves = sorted(
                m.slice(h).to_polygons(), key=lambda p: p[:, 0].max(), reverse=True
            )
            assert len(curves) == 2, (k, h, len(curves))
            row = []
            for j, p in enumerate(curves):
                poly = Polygon(p).simplify(err)
                if width:
                    offset = width * np.sin(np.pi * (h - z[0]) / (z[-1] - z[0])) ** 2
                    poly = poly.buffer(
                        -offset if j and k != "R01" else offset, quad_segs=4
                    ).simplify(0.0003)
                poly = poly.segmentize(0.65)
                q = np.array(poly.exterior.coords[:-1])
                if poly.exterior.is_ccw == (j == 1 and k != "R01"):
                    q = q[::-1]
                vs.append(np.c_[q, np.full(len(q), h)])
                row.append(np.arange(n, n + len(q)))
                n += len(q)
            ids.append(row)
    vv = np.vstack(vs)
    for a, b in zip(ids, ids[1:]):
        for x, y in zip(a, b):
            fs.extend(link(x, y, vv))
    ff = np.asarray(fs, dtype=np.int32)
    print(
        k,
        len(ff),
        len(vv) - len(ff) / 2,
        igl.is_edge_manifold(ff)[0],
        igl.is_vertex_manifold(ff).all(),
        flush=True,
    )
    pairs = cgal.remesh_self_intersections(vv, ff, detect_only=True)[2]
    print("contacts", len(pairs), vv[ff[pairs[:1]]], flush=True)
    obj = trimesh.Trimesh(vv, ff, process=False)
    print(
        obj.is_watertight,
        obj.is_winding_consistent,
        obj.euler_number,
        len(obj.vertices),
        len(np.unique(ff)),
        vv[~igl.is_vertex_manifold(ff)][:3],
        flush=True,
    )
    assert (
        not len(pairs)
        and obj.is_watertight
        and obj.is_winding_consistent
        and igl.is_vertex_manifold(ff).all()
    )
    return vv, ff


if __name__ == "__main__":
    for k in sys.argv[1:]:
        for w, s in [(0, "hybrid"), (0.2, "edit")]:
            v, f = build(k, w)
            np.savez(k + "-" + s, v=v, f=f)
