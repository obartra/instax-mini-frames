# SPDX-License-Identifier: MIT
import ctypes as c, numpy as np, sys
from scipy.ndimage import maximum_filter, minimum_filter, label, find_objects
from scipy.spatial.transform import Rotation

r = c.CDLL("./indcolor.so").raster
r.argtypes = [c.c_void_p, c.c_void_p, c.c_int, c.c_void_p, c.c_int]
r.restype = None
for k in sys.argv[1:]:
    a = np.load(k + ".npz")
    v = a["v"]
    center = (v.min(0) + v.max(0)) / 2
    W = 1210
    cuts = (
        np.array({"R08": [12.12], "R09": [3.88, 8.68], "R01": [6.68, 7.08]}[k])
        + v[:, 2].min()
    )
    for pitch, yaw in [(0, 0), (28, 25), (55, -20), (74, 0)]:
        rot = Rotation.from_euler("xy", [pitch, yaw], degrees=True).as_matrix()
        lo, hi = ((v - center) @ rot.T).min(0), ((v - center) @ rot.T).max(0)
        scale = 1200 / max((hi - lo)[:2])

        def image(p):
            a = np.load(p + ".npz")
            xyz = np.ascontiguousarray((a["v"] - center) @ rot.T)
            f = np.ascontiguousarray(a["f"], dtype=np.int32)
            xyz[:, :2] = (xyz[:, :2] - (lo + hi)[:2] / 2) * scale + W / 2 + 0.1323
            z = np.full((W, W), -500.0)
            r(xyz.ctypes.data, f.ctypes.data, len(f), z.ctypes.data, W)
            y, x = np.ogrid[:W, :W]
            v = (
                ((x - W / 2 - 0.1323) / scale + (lo + hi)[0] / 2) * rot[0, 2]
                + ((y - W / 2 - 0.1323) / scale + (lo + hi)[1] / 2) * rot[1, 2]
                + z * rot[2, 2]
                + center[2]
            )
            return np.where(z < -400, 0, 1 + np.searchsorted(cuts, v)).astype("uint8")

        src = image(k)
        for n in ["light", "hybrid", "glb"]:
            dst = image(k + "-" + n)
            err = src != dst
            sil = (src == 0) != (dst == 0)
            edge = maximum_filter(src, 3) != minimum_filter(src, 3)
            outside = err & ~edge
            print(
                k,
                pitch,
                n,
                "pixels",
                np.count_nonzero(src),
                "silhouette",
                sil.sum(),
                "color shifts",
                (err & ~sil).sum(),
                "outside 1px",
                outside.sum(),
                "silhouette outside",
                (outside & sil).sum(),
                flush=True,
            )
            assert not outside.any()
