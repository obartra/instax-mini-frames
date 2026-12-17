# SPDX-License-Identifier: MIT

from ctypes import c_void_p as P, c_size_t as S, c_float as D, c_uint as U

import meshoptimizer as mo, numpy as np, sys
from igl.copyleft import cgal
import igl

algo = mo.simplifier.lib.meshopt_simplifyWithAttributes
algo.argtypes = [P, P, S, P, S, S, P, S, P, S, P, S, D, U, P]
algo.restype = S


def reduce(v, f, k, tol=0.018, lock=None):
    profile = lock is not None
    v = np.ascontiguousarray(v, dtype="f")
    f = np.ascontiguousarray(f, dtype="uint32")
    if len(f) == 0 or f.max() >= len(v) or v.shape[1] != 3 or f.shape[1] != 3:
        raise ValueError("Invalid indexed mesh")
    if lock is None:
        lock = np.zeros(len(v), "uint8")
    # Retain vertices on material ledges and extrema.
    for h in {"R01": [6.627, 7.064], "R09": [3.88, 8.68], "R08": [12.12], "R04": []}[k]:
        lock[abs(v[:, 2] - v[:, 2].min() - h) < (0.008 if k == "R01" else 0.025)] = 1
    lock[np.r_[np.argmin(v, 0), np.argmax(v, 0)]] = 1
    for iteration in range(36):
        out = np.empty(f.size, "uint32")
        n = algo(
            out.ctypes.data,
            f.ctypes.data,
            f.size,
            v.ctypes.data,
            len(v),
            12,
            None,
            0,
            None,
            0,
            lock.ctypes.data,
            3,
            tol,
            mo.SIMPLIFY_ERROR_ABSOLUTE,
            None,
        )
        ff = out[:n].reshape(-1, 3).astype("int64")
        pairs = cgal.remesh_self_intersections(v.astype(float), ff, detect_only=True)[2]
        a, b, c = v[ff].astype(float).transpose(1, 0, 2)
        bad = ff[(np.cross(b - a, c - a) == 0).all(1)]
        e, ct = np.unique(
            np.sort(ff[:, [[0, 1], [1, 2], [2, 0]]].reshape(-1, 2)),
            axis=0,
            return_counts=True,
        )
        print(
            iteration,
            len(ff),
            len(pairs),
            len(bad),
            len(e[ct != 2]),
            len(np.unique(ff)) - len(ff) // 2,
            lock.sum(),
            flush=True,
        )
        ids = np.unique(
            np.r_[
                ff[pairs.ravel()].ravel(),
                bad.ravel(),
                e[ct != 2].ravel(),
                np.intersect1d(np.where(~igl.is_vertex_manifold(ff))[0], ff),
            ]
        )
        if not len(ids):
            # Reject even tiny-volume collapses that drift far in either direction.
            vf = v.astype(float)
            d = np.zeros(len(vf))
            d[lock == 0] = igl.point_mesh_squared_distance(vf[lock == 0], vf, ff)[0]
            test = ff[~lock[ff].all(1)] if profile else ff
            centers = vf[test].mean(axis=1)
            e = igl.point_mesh_squared_distance(centers, vf, f.astype("int32"))[0]
            ids = np.unique(
                np.r_[np.where(d > 0.063**2)[0], test[e > 0.063**2].ravel()]
            )
            print("deviation locks", len(ids), flush=True)
            if not len(ids):
                break
        lock[f[np.isin(f, ids).any(1)]] = 1
    else:
        raise RuntimeError("Failed to preserve mesh structure within 36 iterations")
    ids, idx = np.unique(ff.ravel(), return_inverse=True)
    return v[ids].astype(float), idx.reshape(-1, 3).astype("int32")


if __name__ == "__main__":
    for k in sys.argv[1:]:
        a = np.load(k + ".npz")
        v, f = reduce(a["v"], a["f"], k)
        np.savez(k + "-light", v=v, f=f)
