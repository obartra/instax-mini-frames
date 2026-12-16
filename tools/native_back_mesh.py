# SPDX-License-Identifier: MIT
"""Prepare the existing back surfaces for Bambu Studio's binary32 import."""

from scipy.spatial import cKDTree
import numpy as np
from back_registry import require
from space_age_precision import arrays, emit, issues, solid


def prepare(key, source, target):
    v, f = arrays(source)
    m = solid(v, f)
    require(key == "standard", key)
    # Retriangulate redundant coplanar faces. Retain only original vertices.
    mesh = m.simplify(1e-10).to_mesh64()
    distance, index = cKDTree(v).query(mesh.vert_properties)
    require(distance.max() < 1e-12, "moved standard vertex")
    u, g = v[index], mesh.tri_verts.astype(int)
    q = solid(u, g)
    require(q.genus() == m.genus() and len(q.decompose()) == 1, key)
    require(
        max(abs((q - m).volume()), abs((m - q).volume()), abs(q.volume() - m.volume()))
        <= 0,
        key + " surface",
    )
    for p in [u, u.astype("f").astype(float)]:
        require(not len(issues(p, g)[0]), key + " contacts")
    emit(source, target, u, g)
    return target
