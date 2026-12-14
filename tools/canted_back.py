# SPDX-License-Identifier: MIT
"""Rebuild the printable positive-fill boundary of the released Canted back.

Requires libigl 2.6.3, trimesh 5.2.5, numpy, scipy, manifold3d and shapely.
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
    g = np.take_along_axis(g, (g.argmin(axis=1)[:, None] + np.arange(3)) % 3, axis=1)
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


def fit_envelope(vertices, bounds):
    """Blend temporary envelope excess into a 0.1 mm strip instead of flattening vertices."""
    u = vertices.copy()
    for k in range(3):
        for sign in (-1, 1):
            extent = u[:, k] * sign
            excess = extent.max() - (bounds[:, k] * sign).max()
            require(excess < 0.04, "envelope drift")
            if excess > 0:
                u[:, k] -= (
                    sign * excess * np.clip(1 - (extent.max() - extent) / 0.1, 0, 1)
                )
    return u


def unstable(vertices, faces, center):
    """Return only corners incident to precision failures in three plate poses."""
    hits = set()
    for offset in (0, center, [128, 128, 4]):
        points = (vertices - offset).astype(np.float32).astype(float)
        x, y, z = points[faces].transpose(1, 0, 2)
        bad = (np.cross(y - x, z - x) == 0).all(axis=1)
        valid = faces[~bad]
        pairs = cgal.remesh_self_intersections(points, valid, detect_only=True)[2]
        hits.update(faces[bad].ravel())
        hits.update(valid[pairs].ravel())
    return sorted(hits)


def precision_boundary(reference):
    """CO-R2. Separate sub-resolution seam contacts without moving the snap tips."""
    import manifold3d as md

    def body(v, f):
        result = md.Manifold(md.Mesh64(np.array(v), np.array(f, dtype="uint64")))
        require(
            result.status() == md.Error.NoError and not result.is_empty(),
            "Canted solid",
        )
        return result

    current = body(reference.vertices, reference.faces).simplify(0.001)
    for i, count in enumerate((512, 97, 35, 0)):
        data = current.to_mesh64()
        part = t.Trimesh(data.vert_properties, data.tri_verts, process=False)
        adjusted = fit_envelope(part.vertices, reference.bounds)
        idx = unstable(adjusted, part.faces, reference.bounds.mean(axis=0))
        require(len(idx) == count, "unexpected seam population")
        if not idx:
            break
        points = part.vertices.copy()
        require(points[idx, 2].max() < 3.64, "snap displaced")
        points[idx] += (0.0004 + i * 0.00005) * part.vertex_normals[idx]
        v, f, _ = cgal.mesh_boolean(points, part.faces, type_str="union")
        order = np.lexsort(v.T[::-1])
        f = np.argsort(order)[f]
        f = np.take_along_axis(
            f, (f.argmin(axis=1)[:, None] + np.arange(3)) % 3, axis=1
        )
        current = body(v[order], f[np.lexsort(f.T[::-1])]).simplify(0.0001)
    shell = t.Trimesh(adjusted, part.faces, process=False)
    pieces = shell.split(only_watertight=False, repair=False)
    require(len(pieces) == 2, "unexpected R2 shells")
    void, carrier = sorted(pieces, key=lambda p: p.volume)
    require(
        len(void.faces) == 4 and -3e-12 < void.volume < 0 and void.is_watertight,
        "unexpected internal void",
    )
    # Keep the stationary floor and entry bridge clear after seam separation.
    # Heights are print coordinates. The room opens on the positive X side.
    u = carrier.vertices.copy()
    x, y, z = u.T
    tips = (
        (abs(abs(x - 128) - 11.5) < 1.25)
        & (abs(abs(y - 128) - 27.65) < 0.82)
        & (abs(y - 128) > 26.849)
    )
    z -= 0.001 * np.clip(1 - abs(z - 2.4) / 0.05, 0, 1)
    y += (
        np.sign(y - 128)
        * 0.0002
        * np.clip(1 - abs(abs(y - 128) - 27.15) / 0.05, 0, 1)
        * (~tips)
    )
    z += 0.0001 * np.clip(x - 166, 0, 1) * np.clip(1 - abs(z - 3.6) / 0.05, 0, 1)
    z -= 0.0005 * np.clip(165 - x, 0, 1) * np.clip(1 - abs(z - 3.6) / 0.05, 0, 1)
    carrier = t.Trimesh(u, carrier.faces, process=False)
    room = md.Manifold.cube((150, 54.3, 1.2)).translate((80.85, 100.85, 2.4))
    for travel in [0, 0.25, 0.301, 0.35]:
        moved = u.copy()
        moved[tips, 1] += travel * np.sign(y[tips] - 128)
        model = body(moved, carrier.faces)
        require(len(model.decompose()) == 1, "moving carrier")
        interference = model ^ room
        if travel == 0:
            require(len(interference.decompose()) == 4, "spring count")
        require((interference.volume() > 1e-8) == (travel < 0.3), "swept room")
    require(abs(carrier.volume - reference.volume) < 1.2, "material drift")
    require(
        not len(
            cgal.remesh_self_intersections(
                carrier.vertices, carrier.faces, detect_only=True
            )[2]
        ),
        "R2 intersections",
    )
    require(
        not unstable(carrier.vertices, carrier.faces, carrier.bounds.mean(axis=0)),
        "R2 precision",
    )
    return carrier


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
                root.find("{*}metadata").text = "Canted Octagon Back CO-R2"
                ET.register_namespace("", CORE[1:-1])
                data = ET.tostring(root)
            dst.writestr(src.getinfo(name), data)
    return output.getvalue()


def check_front(raw, carrier, spacer=0):
    """Inspect the exact released front parts, including the negative-volume control."""
    from kumiko_trials import solid
    import manifold3d as md

    with ZipFile(BytesIO(raw)) as archive:
        root = ET.fromstring(archive.read("3D/3dmodel.model"))
    require(not root.findall(".//{*}component[@transform]"), "front component pose")
    back = solid(carrier.vertices, carrier.faces)
    room = md.Manifold.cube((150, 54.3, 1.2)).translate((80.85, 100.85, 2.4))
    controls = 0
    for part in root.findall(".//{*}mesh"):
        points, faces = arrays(part)
        points[:, 2] += 3.6 + spacer
        front = solid(points, faces)
        require(abs((front ^ room).volume()) < 1e-9, "front in loading path")
        for region in (front ^ back).decompose():
            # Preserve this specific inverted patch in the released front. Reject
            # positive intersections individually so signed volumes cannot cancel.
            require(-4.34e-5 < region.volume() < -4.33e-5, "unexpected contact")
            witness = np.array([[79.21463575, 132.75197294, 3.65957198 + spacer]])
            require(
                np.isclose(igl.winding_number(points, faces, witness)[0], -1)
                and np.isclose(
                    igl.winding_number(carrier.vertices, carrier.faces, witness)[0], 1
                ),
                "negative front control",
            )
            controls += 1
    require(controls == 1, "missing negative front control")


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
    reference = positive_boundary(v, f)
    require(
        geometry(emit(raw, reference))
        == read(LEDGER)["development_pairs"][KEY]["control_mesh"],
        "CO-R1 replay",
    )
    part = precision_boundary(reference)
    payload = emit(raw, part)
    require(
        geometry(payload) == read(LEDGER)["development_pairs"][KEY]["mesh"],
        "CO-R2 replay",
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
    check_front(front, part)
    differences = []
    for z in [0.1] + [0.28 + 0.16 * i for i in range(49)]:
        before = section(original, z)
        require((before ^ section(reference, z)).area < 0.0001, "CO-R1 control changed")
        after = section(part, z)
        differences.append((before ^ after).area)
    print("Largest section symmetric difference (mm^2)", max(differences))
    require(max(differences) < 0.32, "material changed at slice plane")
    dest.mkdir()
    (dest / "Front.3mf").write_bytes(front)
    (dest / "Back.3mf").write_bytes(payload)
    write_stl(dest / "Back.stl", u.tolist(), g.tolist(), "CO-R2")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("folder", type=Path)
    parser.add_argument("destination", type=Path)
    args = parser.parse_args()
    export(args.folder, args.destination)
