# SPDX-License-Identifier: MIT
import numpy as np, trimesh as tm, sys, json, subprocess

for k in sys.argv[1:]:
    sc = tm.load_scene(k + "-display.glb")
    plan = json.load(open("colors.json"))[k]
    start = np.load(k + ".npz")["v"][:, 2].min()
    cuts = (
        [-np.inf]
        + [start + s["render_boundary_mm"] for s in plan["changes"]]
        + [np.inf]
    )
    colors = [plan["initial_color"]] + [s["color"] for s in plan["changes"]]
    for i, c in enumerate(colors):
        g = sc.geometry[plan["filaments"][c]]
        assert list(g.visual.material.baseColorFactor)[:3] == list(bytes.fromhex(c[1:]))
        assert (
            g.bounds[0, 2] * 1000 >= cuts[i] - 1e-5
            and g.bounds[1, 2] * 1000 <= cuts[i + 1] + 1e-5
        )
        assert g.area_faces.min() > 0
        print(
            k, c, len(g.faces), g.area_faces.min(), sum(g.area_faces == 0), flush=True
        )
    mesh = sc.to_geometry()
    np.savez(k + "-glb", v=mesh.vertices * 1000, f=mesh.faces)
