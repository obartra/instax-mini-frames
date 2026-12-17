# SPDX-License-Identifier: MIT
import numpy as np, sys, json, zipfile, re, hashlib
from manifold3d import Manifold, Mesh64

k = sys.argv[1]
z = zipfile.ZipFile("kits/" + k + ".zip")
readme = z.read("README.txt").decode()
settings = re.search("Front: ([0-9.]+) mm first layer, then ([0-9.]+) mm fixed", readme)
h0, hh = map(float, settings.groups())
swaps = list(map(int, re.findall(r"(\d+) →", readme)))
cfg = json.load(open("colors.json"))[k]
assert swaps == [c["after_completed_layer"] for c in cfg["changes"]]
assert (h0, hh) == (cfg["first_layer_mm"], cfg["layer_height_mm"])
for c in cfg["changes"]:
    assert (
        abs(c["completed_layer_top_mm"] - (h0 + hh * (c["after_completed_layer"] - 1)))
        < 1e-10
    )


def get(n):
    a = np.load(n + ".npz")
    v = a["v"]
    f = a["f"]
    return v, f, Manifold(Mesh64(v, f.astype("uint64")))


v, f, a = get(k)
u, g, b = get(k + "-profile")
assert (u.min(0) == v.min(0)).all() and (u.max(0) == v.max(0)).all()
lo = v[:, 2].min()
hei = v[:, 2].max() - lo
print(
    k,
    len(f),
    len(g),
    a.genus(),
    b.genus(),
    a.volume(),
    b.volume(),
    "config",
    h0,
    hh,
    swaps,
    flush=True,
)
V, inv = np.unique(np.vstack([v, u]), axis=0, return_inverse=True)


def code(ff):
    ff = np.sort(ff.astype(np.int64), axis=1)
    return ff[:, 0] * len(V) ** 2 + ff[:, 1] * len(V) + ff[:, 2]


ff = inv[: len(v)][f]
gg = inv[len(v) :][g]
F, G = code(ff), code(gg)
old = ff[~np.isin(F, G)]
new = gg[~np.isin(G, F)]
diff = V[np.vstack([old, new]), 2] - lo
l = diff.min(1)
h = diff.max(1)
print(
    "changed old/new triangles",
    len(old),
    len(new),
    "z range",
    l.min(),
    h.max(),
    flush=True,
)


def intersect(cuts):
    return np.searchsorted(cuts, h + 1e-7) != np.searchsorted(cuts, l - 1e-7)


planes = np.r_[h0 / 2, np.arange(h0 + hh / 2, hei, hh)]
for block in [
    planes,
    planes + 0.00008,
    planes - 0.00008,
    planes + 0.001,
    planes - 0.001,
    np.array([h0 + (i - 1) * hh for i in swaps]),
    np.arange(h0, hei, hh),
    np.r_[0.1, np.arange(0.24, hei, 0.08)],
]:
    x = intersect(block)
    print(len(block), block[:2], x.sum(), flush=True)
j = np.searchsorted(planes, h)
before = np.where(j == 0, -100, planes[(j - 1) % len(planes)])
after = np.where(j == len(planes), 100, planes[j % len(planes)])
print("clearance", np.min(np.minimum(l - before, after - h)), flush=True)
import igl

for chunks, p, q in [(old, u, g), (new, v, f)]:
    pts = np.vstack(
        [
            V[chunks].mean(1),
            V[chunks[:, [0, 1]]].mean(1),
            V[chunks[:, [1, 2]]].mean(1),
            V[chunks[:, [2, 0]]].mean(1),
        ]
    )
    d = np.sqrt(igl.point_mesh_squared_distance(pts, p, q)[0])
    print("changed triangle centroid+edge maximum", d.max(), flush=True)
assert a.genus() == b.genus()
assert np.min(np.minimum(l - before, after - h)) >= 0.002 - 1e-7
assert not intersect(np.array([h0 + (i - 1) * hh for i in swaps])).any()
for v1 in [0.0, -0.001, 0.001]:
    rows = []
    for i, p in enumerate(planes, 1):
        h1 = p + lo + v1
        q1 = a.slice(h1)
        q2 = b.slice(h1)
        rows.append(
            (
                round((q1 - q2).area() + (q2 - q1).area(), 8),
                i,
                q1.num_contour(),
                q2.num_contour(),
                round(q1.area(), 4),
                round(q2.area(), 4),
            )
        )
    print(
        k,
        "offset",
        v1,
        "changed",
        sum(r[0] > 1e-7 for r in rows),
        "peak",
        max(rows),
        flush=True,
    )
    assert all(row[0] <= 1e-7 and row[2] == row[3] for row in rows)
