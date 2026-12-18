# SPDX-License-Identifier: MIT
import igl, numpy as np, trimesh as tm, sys, json
from igl.copyleft import cgal
from manifold3d import Manifold, Mesh64


def info(p):
    a = np.load(p + ".npz")
    v = a["v"]
    f = a["f"].astype("int64")
    m = tm.Trimesh(v, f, process=False)
    assert (
        m.is_watertight
        and m.is_winding_consistent
        and m.body_count == 1
        and igl.is_vertex_manifold(f).all()
    )
    assert not len(cgal.remesh_self_intersections(v, f, detect_only=True)[2])
    return m


def surface(a, b):
    p = np.vstack(
        [
            a.vertices,
            a.triangles_center,
            tm.sample.sample_surface(a, 100000, seed=45)[0],
        ]
    )
    d = np.sqrt(igl.point_mesh_squared_distance(p, b.vertices, b.faces)[0])
    return dict(
        n=len(p),
        p99=float(np.percentile(d, 99)),
        peak=float(max(d)),
        location=p[d.argmax()].tolist(),
    )


def obj(a):
    return Manifold(Mesh64(np.array(a.vertices), a.faces.astype(np.uint64)))


def compare(k, s):
    a, b = info(k), info(k + s)
    assert a.euler_number == b.euler_number
    l, r = obj(a), obj(b)
    swaps = {}
    for h in json.load(open("colors.json"))[k]["changes"]:
        z = a.bounds[0, 2] + h["render_boundary_mm"]
        p, q = l.slice(z), r.slice(z)
        swaps[h["after_completed_layer"]] = round(((p - q).area() + (q - p).area()), 6)
    result = dict(
        key=k + s,
        source=len(a.faces),
        faces=len(b.faces),
        genus=int(l.genus()),
        deltaVolumePct=float(100 * (r.volume() / l.volume() - 1)),
        swapXorMM2=swaps,
        forward=surface(a, b),
        reverse=surface(b, a),
    )
    assert max(result[d]["peak"] for d in ("forward", "reverse")) < 0.1
    assert max(result[d]["p99"] for d in ("forward", "reverse")) < 0.05
    json.dump(result, open(k + s + ".json", "w"), indent=2)
    print(result, flush=True)


if __name__ == "__main__":
    for k in sys.argv[1:]:
        for s in ["-light", "-hybrid"] if k != "R04" else ["-light"]:
            compare(k, s)
