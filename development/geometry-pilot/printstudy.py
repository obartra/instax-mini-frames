# SPDX-License-Identifier: MIT
import sys, numpy as np, json
from simplify import reduce

for k in sys.argv[1:]:
    a = np.load(k + ".npz")
    v, f = a["v"], a["f"]
    plan = json.load(open("colors.json"))[k]
    assert (plan["first_layer_mm"], plan["layer_height_mm"]) == (0.18, 0.08)
    z = v[:, 2] - v[:, 2].min()
    # Protect rear and film interface. Preserve both neighbors of each swap.
    zf = z[f]
    lo = zf.min(1)
    hi = zf.max(1)
    locked = (lo < {"R08": 9.5, "R09": 5.5, "R01": 5.35}[k]) | (hi > max(z) - 0.12)
    for step in json.load(open("colors.json"))[k]["changes"]:
        h = step["completed_layer_top_mm"]
        locked |= (hi >= h - 0.041) & (lo <= h + 0.041)
    # Lock any triangle spanning a nominal layer midpoint. A remaining
    # edge collapse must stay strictly within one inter-slice interval.
    cuts = np.r_[0.09, np.arange(0.22, z.max(), 0.08)]
    locked |= np.searchsorted(cuts, hi + 0.002) != np.searchsorted(cuts, lo - 0.002)
    lock = np.zeros(len(v), "uint8")
    lock[f[locked]] = 1
    u, g = reduce(v, f, k, 0.012, lock)
    np.savez(k + "-profile", v=u, f=g)
    from layers import scan

    scan(k, "-profile")
