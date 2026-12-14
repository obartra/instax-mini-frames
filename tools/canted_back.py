# SPDX-License-Identifier: MIT
"""Rebuild the printable positive-fill boundary of the released Canted back.

Requires libigl 2.6.3, trimesh 5.2.5, numpy, scipy and shapely.
Retains the original plate pose and material. Never edits release archives.
"""

from collections import defaultdict
from io import BytesIO
from pathlib import Path
import argparse
import xml.etree.ElementTree as ET
from zipfile import ZipFile
import igl
from igl.copyleft import cgal
import numpy as np
from scipy.sparse import coo_matrix, csgraph
import shapely as sh
import trimesh as t
from back_registry import read, LEDGER, subjects, require, geometry
from rococo_screen import canted, winding
from verify_shared_backs import surface_check, CORE
from export_shared_fronts import write_stl

KEY = "rococo-canted-octagon"


def arrays(root):
    v = np.array(
        [[float(a.get(i)) for i in "xyz"] for a in root.findall(".//{*}vertex")]
    )
    f = np.array(
        [
            [int(a.get(i)) for i in ("v1", "v2", "v3")]
            for a in root.findall(".//{*}triangle")
        ]
    )
    return v, f


def positive_boundary(vertices, faces):
    # Resolve intersections first. Welding the original changes the winding field.
    u, g, origins = cgal.mesh_boolean(vertices, faces, type_str="union")
    require(
        len(g) == len(origins) and np.all((origins >= 0) & (origins < len(faces))),
        "non-source facet",
    )
    u, idx = np.unique(u, axis=0, return_inverse=True)
    g = idx[g]
    distinct = (np.diff(np.sort(g), axis=1) > 0).all(1)
    require(sum(~distinct) == 2, "unexpected binary64 collapse")
    g = g[distinct]
    # CGAL can enumerate faces in different orders across runs.
    g = np.take_along_axis(g,(g.argmin(axis=1)[:,None]+np.arange(3))%3,axis=1)
    g = g[np.lexsort(g.T[::-1])]
    # Pair opposite half-edges in angular order around each touching seam.
    # Corner components define separate indices for adjacent material sectors.
    d = defaultdict(list)
    for i, (a, b, c) in enumerate(g):
        for k, (x, y, z) in enumerate(((a, b, c), (b, c, a), (c, a, b))):
            d[min(x, y), max(x, y)].append((x < y, i * 3 + k, i * 3 + (k + 1) % 3, z))
    sign = 1
    row = []
    col = []
    for (x, y), items in d.items():
        if len(items) == 2:
            pairs = [items]
        else:
            e = u[y] - u[x]
            e = e / np.linalg.norm(e)
            r = u[items[0][-1]] - u[x]
            r -= e * r.dot(e)
            s = sign * np.cross(e, r)
            items.sort(
                key=lambda a: np.arctan2(
                    (u[a[-1]] - u[x]).dot(s), (u[a[-1]] - u[x]).dot(r)
                )
            )
            if items[0][0]:
                items = items[1:] + items[:1]
            pairs = zip(items[::2], items[1::2])
        for (i, a, b, _), (j, c, h, _) in pairs:
            require(i != j, "inconsistent seam orientation")
            row.extend([a, b])
            col.extend([h, c])
    n, k = csgraph.connected_components(
        coo_matrix((np.ones(len(row)), (row, col)), shape=(g.size,) * 2), directed=False
    )
    v = np.zeros((n, 3))
    v[k] = u[g.ravel()]
    f = k.reshape(g.shape)
    m = t.Trimesh(v, f, process=False)
    require(np.array_equal(v[f], u[g]), "seam displacement")
    edges = m.edges_unique[np.bincount(m.edges_unique_inverse) > 2]
    require(len(edges) == 14, "unexpected pinched edges")
    return split_edges(v, f, edges)


def pairing(f, a, b):
    adj = defaultdict(list)
    for i in np.where((f == a).any(1))[0]:
        x, y = f[i][f[i] != a]
        adj[x].append((y, i))
        adj[y].append((x, i))
    pairs = set()
    for x, i in adj[b]:
        prev = i
        while x != b:
            [(n, j)] = [p for p in adj[x] if p[1] != prev]
            prev, x = j, n
        pairs.add(tuple(sorted([i, j])))
    return pairs


def split_edges(v, f, edges):
    # If both ends are shared, insert a midpoint on one sheet only. Select
    # opposite half-edges that give a single link cycle at BOTH endpoints.
    orig = f.copy()
    extra = []
    for a, b in edges:
        p = pairing(orig, a, b)
        q = pairing(orig, b, a)
        ids = np.where(((f == a).any(1)) & ((f == b).any(1)))[0]
        pairs = {
            tuple(sorted((i, j)))
            for i in ids
            for j in ids
            if i != j
            and ((list(f[i]).index(a) - list(f[i]).index(b)) % 3)
            != ((list(f[j]).index(a) - list(f[j]).index(b)) % 3)
        }
        require(pairs - p - q, "no manifold pairing")
        x, y = min(pairs - p - q)
        mid = len(v)
        v = np.vstack([v, (v[a] + v[b]) / 2])
        for i in [x, y]:
            extra.append(np.where(f[i] == a, mid, f[i]))
            f[i][f[i] == b] = mid
    f = np.vstack([f, extra])
    m = t.Trimesh(v, f, process=False)

    require(m.is_watertight and m.is_winding_consistent, "unclosed material regions")
    pieces = m.split(only_watertight=False, repair=False)
    # Select by all three intact peg tips. Account for all other regions before
    # excluding sub-resolution specks and cavities from the printable boundary.
    carriers = [part for part in pieces if (part.vertices[:, 2] > 7.95).sum() == 24]
    require(len(carriers) == 1 and len(pieces) == 38, "unexpected material regions")
    carrier = carriers[0]
    residues = [part for part in pieces if part is not carrier]
    require(all(part.bounds[1, 2] < 3.8 for part in residues), "peg region altered")
    budget = sum(abs(float(part.volume)) for part in residues)
    print("Excluded absolute residual volume (mm^3)", budget)
    require(budget < 0.0001, "residual volume out of bounds")
    return carrier


def section(m, z):
    segments = t.intersections.mesh_plane(m, [0, 0, 1], [0, 0, z])[:, :, :2]
    lines = sh.linestrings(segments.round(8))
    areas = sh.get_parts(
        sh.polygonize(sh.get_parts(sh.node(sh.multilinestrings(lines))))
    )
    pts = sh.get_coordinates(sh.point_on_surface(areas))
    winding = igl.winding_number(
        m.vertices, m.faces, np.column_stack((pts, np.full(len(pts), z)))
    )
    return sh.union_all(areas[winding > 0.5])


def emit(raw, model):
    output = BytesIO()
    with ZipFile(BytesIO(raw)) as src, ZipFile(output, "w") as dst:
        for name in src.namelist():
            data = src.read(name)
            if name == "3D/3dmodel.model":
                root = ET.fromstring(data)
                (mesh,) = root.findall(".//{*}mesh")
                mesh.clear()
                verts = ET.SubElement(mesh, CORE + "vertices")
                tri = ET.SubElement(mesh, CORE + "triangles")
                for v in model.vertices.tolist():
                    ET.SubElement(verts, CORE + "vertex", dict(zip("xyz", map(str, v))))
                for f in model.faces.tolist():
                    ET.SubElement(
                        tri,
                        CORE + "triangle",
                        dict(zip(("v1", "v2", "v3"), map(str, f))),
                    )
                root.find("{*}metadata").text = "Canted Octagon Back CO-R1"
                ET.register_namespace("", CORE[1:-1])
                data = ET.tostring(root)
            dst.writestr(src.getinfo(name), data)
    return output.getvalue()


def export(folder, dest):
    row = read(LEDGER)["pairs"][KEY]
    path = folder / Path(row["downloads"][0]).name
    require(subjects(path)[0] == row["members"], "release changed")
    with ZipFile(path) as src:
        raw = src.read("Universal/Back.3mf")
        front = src.read("Universal/Front.3mf")
    with ZipFile(BytesIO(raw)) as src:
        v, f = arrays(ET.fromstring(src.read("3D/3dmodel.model")))
    original = t.Trimesh(v, f, process=False)
    canted(original)
    part = positive_boundary(v, f)
    payload = emit(raw, part)
    require(
        geometry(payload) == read(LEDGER)["development_pairs"][KEY]["mesh"],
        "CO-R1 replay",
    )
    with ZipFile(BytesIO(payload)) as z:
        u, g = arrays(ET.fromstring(z.read("3D/3dmodel.model")))
    require(
        np.array_equal(u, part.vertices) and np.array_equal(g, part.faces),
        "3MF round trip",
    )
    print(surface_check(u.tolist(), g.tolist()))
    require(np.array_equal(original.bounds, part.bounds), "changed envelope")
    for point in [
        (116.0699539, 102.9843343, 1.0318327),
        (145.5269981, 101.6652379, 1.9604821),
    ]:
        require(abs(winding(part, point)) < 1e-6, "wedge material added")
    # Compare planar material rather than raw signed volumes, which include
    # overlaps and inverted material outside the carrier.
    differences = []
    for z in [0.1] + [0.28 + 0.16 * i for i in range(49)]:
        before = section(original, z)
        after = section(part, z)
        differences.append((before ^ after).area)
    print("Largest section symmetric difference (mm^2)", max(differences))
    require(max(differences) < 0.0001, "material changed at slice plane")
    dest.mkdir()
    (dest / "Front.3mf").write_bytes(front)
    (dest / "Back.3mf").write_bytes(payload)
    write_stl(dest / "Back.stl", u.tolist(), g.tolist(), "CO-R1")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("folder", type=Path)
    parser.add_argument("destination", type=Path)
    args = parser.parse_args()
    export(args.folder, args.destination)
