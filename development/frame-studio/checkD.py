from verify import check
from pathlib import Path
import numpy as np, json
from scipy.spatial import cKDTree

for d in json.load(open("data.json"))["designs"]:
    k = d["key"]

    def load(n):
        return np.fromfile("cache/" + k + "." + n, "f").reshape(-1, 3)

    v, a = load("out"), load("draco")
    f = np.arange(len(v)).reshape(-1, 3)
    g = np.arange(len(a)).reshape(-1, 3)
    diff = cKDTree(v).query(a, workers=2)[0].max()

    def deg(x):
        v = x.reshape(-1, 3, 3)
        return (np.cross(v[:, 1] - v[:, 0], v[:, 2] - v[:, 0]) == 0).all(1).sum()

    result = check(v, f, a, g)
    print(k, len(f), round(diff, 6), deg(v), deg(a), *result, flush=True)
    assert result[0] < .001 and result[1] < .01 and diff < .003, k
