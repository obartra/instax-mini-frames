# SPDX-License-Identifier: MIT
import numpy as np, igl, json, sys
from PIL import Image
from embreex import rtcore_scene
from embreex.mesh_construction import TriangleMesh


def norm(v):
    return v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-10)


def draw(k, s):
    a = np.load(("" if s == "-opt" else "../") + k + s + ".npz")
    v = a["v"]
    f = a["f"]
    cc = (
        json.load(open(k + "-plan.json"))
        if s == "-opt"
        else json.load(open("../colors.json"))[k]
    )
    colors = np.array(
        [
            list(bytes.fromhex(x[1:]))
            for x in [cc["initial_color"]] + [x["color"] for x in cc["changes"]]
        ]
    )
    levels = [x["render_boundary_mm"] for x in cc["changes"]]
    sc = rtcore_scene.EmbreeScene()
    geo = TriangleMesh(sc, v[f].astype("f"))
    ns = igl.per_vertex_normals(
        v, f.astype("int64"), igl.PER_VERTEX_NORMALS_WEIGHTING_TYPE_ANGLE
    )
    for view, d in enumerate(
        [[0, 0, 1], [0.28, -0.68, 1], [-0.85, 0.23, 0.56], [0, -1, 0.12]]
    ):
        w = 880
        z = norm(np.array(d))
        x = norm(np.cross([0, 1, 0], z))
        y = np.cross(z, x)
        ref = np.load("../" + k + ".npz")["v"]
        center = (ref.min(0) + ref.max(0)) / 2
        q, r = np.mgrid[0:w, 0:w]
        scale = max(np.ptp(ref, 0)) * 1.095 / w
        o = (
            center
            + 180 * z
            + scale
            * ((r.ravel()[:, None] - w / 2) * x - (q.ravel()[:, None] - w / 2) * y)
        ).astype("f")
        ray = np.broadcast_to(-z, o.shape).astype("f")
        hit = sc.run(o, ray, output=1)
        mask = hit["primID"] >= 0
        ii = hit["primID"][mask]
        u = hit["u"][mask]
        b = hit["v"][mask]
        pt = o[mask] - hit["tfar"][mask, None] * z
        n = norm(
            np.einsum("ij,ijk->ik", np.stack([1 - u - b, u, b], axis=1), ns[f[ii]])
        )
        face = norm(hit["Ng"][mask])
        bad = (n * face).sum(1) < 0.7
        n[bad] = face[bad]
        bright = np.full(len(n), 0.61)
        pos = (pt + 0.006 * face).astype("f")
        for light, g in [
            ([-0.65, 0.72, 0.95], 0.47),
            ([0.78, 0.32, 0.54], 0.17),
            ([0, -1, 0.24], 0.08),
        ]:
            l = norm(np.array(light))
            lit = sc.run(pos, np.broadcast_to(l, pos.shape).astype("f")) < 0
            bright += g * np.maximum(0, n @ l) * lit
        idx = np.searchsorted(levels, pt[:, 2] - v[:, 2].min())
        base = colors[idx].astype(float)
        rgb = (
            base * bright[:, None]
            + np.maximum(0, n @ norm(z + [-0.55, 0.65, 0.95]))[:, None] ** 38 * 26
        )
        img = np.full((w * w, 3), [231, 235, 231], dtype="uint8")
        img[mask] = rgb.clip(0, 255)
        Image.fromarray(img.reshape(w, w, 3)).save(k + s + str(view) + ".png")
        print(k, s, view, flush=True)


if __name__ == "__main__":
    for k in sys.argv[1:]:
        for s in ["", "-light", "-hybrid", "-opt"]:
            draw(k, s)
