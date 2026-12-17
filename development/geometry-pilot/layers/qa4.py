from pathlib import Path
import numpy as np, json, hashlib, trimesh as tm, sys, zipfile, re
from igl.copyleft import cgal
import igl

for k in sys.argv[1:]:
    p = Path(k + "-opt.3mf")
    c = json.load(open(k + "-plan.json"))
    assert hashlib.sha256(p.read_bytes()).hexdigest() == c["source_front_sha256"]
    x = zipfile.ZipFile(p).read("3D/3dmodel.model")
    v = np.array(re.findall(rb'<vertex x="([^"]+)" y="([^"]+)" z="([^"]+)"', x), float)
    f = np.array(
        re.findall(rb'<triangle v1="(\d+)" v2="(\d+)" v3="(\d+)"', x), np.int64
    )
    b = tm.Trimesh(v, f, process=False)
    src = np.load("../" + k + ".npz")
    a = tm.Trimesh(src["v"], src["f"], process=False)
    assert (
        b.body_count == 1
        and a.euler_number == b.euler_number
        and b.is_watertight
        and b.is_winding_consistent
        and igl.is_vertex_manifold(f).all()
    )
    print(k, b.euler_number, a.extents, b.extents, b.volume / a.volume, flush=True)
    assert np.allclose(a.bounds[:, :2], b.bounds[:, :2])
    assert (
        abs(b.extents[2] - (0.1 + 0.08 * round((b.extents[2] - 0.1) / 0.08))) < 0.00001
    )
    for shift in [
        None,
        np.zeros(3),
        np.full(3, 128.0),
        np.array([128.0, 128.0, 0.0])
        - (v.min(0) + v.max(0)) * [0.5, 0.5, 0.0]
        - [0, 0, v[:, 2].min()],
    ]:
        q = v if shift is None else (v + shift).astype("f").astype(float)
        a1, a2, a3 = q[f].transpose(1, 0, 2)
        d = (np.cross(a2 - a1, a3 - a1) == 0).all(1)
        h = cgal.remesh_self_intersections(q, f[~d], detect_only=True)[2]
        print(k, shift, d.sum(), len(h), flush=True)
        assert not d.any() and not len(h)
