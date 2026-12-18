# SPDX-License-Identifier: MIT
from manifold3d import Manifold, Mesh64
import numpy as np, sys, json, igl


def edges(s):
    p = s.to_polygons()
    if not p:
        return None
    ends = np.cumsum([len(x) for x in p])
    ids = np.arange(ends[-1])
    nxt = ids + 1
    nxt[ends - 1] = np.r_[0, ends[:-1]]
    return np.vstack(p), np.column_stack([ids, nxt]).astype("int32")


def dist(a, b):
    v, e = a
    return float(
        np.sqrt(
            igl.point_mesh_squared_distance(np.vstack([v, v[e].mean(1)]), *b)[0].max()
        )
    )


def load(k):
    a = np.load(k + ".npz")
    return Manifold(Mesh64(a["v"], a["f"].astype("uint64")))


def scan(k, s):
    a, b = load(k), load(k + s)
    h = a.bounding_box()[2]
    top = a.bounding_box()[5]
    heights = np.r_[0.09, np.arange(0.22, top - h, 0.08)]
    rows = []
    for i, z in enumerate(heights, 1):
        p, q = a.slice(h + z), b.slice(h + z)
        xor = (p - q).area() + (q - p).area()
        d = 0
        if xor > 1e-8:
            x, y = edges(p), edges(q)
            d = max(dist(x, y), dist(y, x)) if x and y else 999
        rows.append(
            [
                i,
                round(z, 4),
                p.num_contour(),
                q.num_contour(),
                round(xor, 7),
                round(d, 7),
            ]
        )
    print(
        k,
        s,
        len(rows),
        sum(r[2] != r[3] for r in rows),
        max(rows, key=lambda r: r[-1]),
        max(rows, key=lambda r: r[-2]),
        flush=True,
    )
    json.dump(rows, open(k + s + "-layers.json", "w"))


if __name__ == "__main__":
    for k in sys.argv[1:]:
        for s in ["-print", "-hybrid"]:
            scan(k, s)
