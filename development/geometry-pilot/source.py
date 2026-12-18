# SPDX-License-Identifier: MIT
from pathlib import Path
import numpy as np, zipfile, io, re, hashlib


def read(k):
    z = zipfile.ZipFile(Path("kits") / (k + ".zip"))
    raw = z.read("Front.3mf")
    assert hashlib.sha256(raw).hexdigest() in z.read("MODEL-SHA256.txt").decode()
    x = zipfile.ZipFile(io.BytesIO(raw)).read("3D/3dmodel.model")
    v = np.array(re.findall(rb'<vertex x="([^"]+)" y="([^"]+)" z="([^"]+)"', x), float)
    f = np.array(
        re.findall(rb'<triangle v1="(\d+)" v2="(\d+)" v3="(\d+)"', x), np.int32
    )
    return v, f


if __name__ == "__main__":
    for k in ["R08", "R09", "R01"]:
        v, f = read(k)
        np.savez(k, v=v, f=f)
        from collections import Counter

        print(
            k,
            v.min(0),
            v.max(0),
            len(f),
            Counter(v[:, 2].round(3).tolist()).most_common(15),
        )
