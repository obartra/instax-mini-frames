# SPDX-License-Identifier: MIT
"""Prepare the existing back surfaces for Bambu Studio's binary32 import."""

from scipy.spatial import cKDTree
import numpy as np
from back_registry import require
from space_age_precision import arrays, emit, issues, solid


def prepare(key, source, target):
    v, f = arrays(source)
    m = solid(v, f)
    if key == "standard":
        # Retriangulate redundant coplanar faces. Retain only original vertices.
        mesh = m.simplify(1e-10).to_mesh64()
        distance, index = cKDTree(v).query(mesh.vert_properties)
        require(distance.max() < 1e-12, "moved standard vertex")
        u, g = v[index], mesh.tri_verts.astype(int)
    else:
        require(key == "R03-fitted", key)
        # Eight vertex pairs become identical in Studio. Only faces with a
        # repeated index may disappear. Surviving binary32 triangles are exact.
        _, idx, j = np.unique(
            v.astype("f"), axis=0, return_index=True, return_inverse=True
        )
        u = v[idx]
        mapped = j[f]
        keep = (np.diff(np.sort(mapped), axis=1) > 0).all(1)
        g = mapped[keep]
        require(
            len(v) - len(u) == 8
            and (~keep).sum() == 16
            and np.array_equal(u[g].astype("f"), v[f[keep]].astype("f")),
            "fitted facets",
        )
    q = solid(u, g)
    require(q.genus() == m.genus() and len(q.decompose()) == 1, key)
    limit = 0 if key == "standard" else 1e-9
    require(
        max(abs((q - m).volume()), abs((m - q).volume()), abs(q.volume() - m.volume()))
        <= limit,
        key + " surface",
    )
    for p in [u, u.astype("f").astype(float)]:
        require(not len(issues(p, g)[0]), key + " contacts")
    emit(source, target, u, g)
    return target


# Choose a local coordinate origin where Studio's two float32 roundings
# preserve the positive X/Y wall and spring limits. The build placement
# cancels this uniform shift. Never change the installed frame transform.
C1_ORIGIN = np.array([-43.0 + 7 * 2**-24, -6 * 2**-24, 0.0])


def translated(source, target):
    v, f = arrays(source)
    emit(source, target, v + C1_ORIGIN, f)
    return target
