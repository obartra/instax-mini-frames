# SPDX-License-Identifier: MIT
import sys, numpy as np
from igl.copyleft import cgal

for fn in sys.argv[1:]:
    a = np.load(fn)
    v = a["v"]
    f = a["f"].astype(np.int64)
    print(fn)
    for offset in [0, 128]:
        p = np.asarray(v + offset, dtype="f").astype(float)
        t = p[f]
        n = np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0])
        d = (n == 0).all(1)
        pairs = cgal.remesh_self_intersections(p, f[~d], detect_only=True)[2]
        print(
            offset, len(p) - len(np.unique(p, axis=0)), d.sum(), len(pairs), flush=True
        )
        assert d.sum() == 0 and len(pairs) == 0
