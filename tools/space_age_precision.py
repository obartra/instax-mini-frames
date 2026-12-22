# SPDX-License-Identifier: MIT
"""Reconstruct the opt-in P1 Space Age front studies outside the repository.

Never replace a recovered source or change the registered placement. All distances
are millimeters. See development/shared-backs/space-age/Precision.md.
"""

import argparse
from hashlib import sha256
import json
from pathlib import Path
from shutil import copyfile
from zipfile import ZipFile
import numpy as np
from igl.copyleft import cgal

from back_registry import SHARED, read, require, space_age_files, verify
from kumiko_trials import solid
from space_age_fit import arrays, film, measure, place

BASE = SHARED / "space-age"
GRID = 32768


def issues(v, f):
    a, b, c = v[f].transpose(1, 0, 2)
    bad = (np.cross(b - a, c - a) == 0).all(1)
    g = f[~bad]
    hits = cgal.remesh_self_intersections(v, g, detect_only=True)[2]
    return np.unique(np.r_[f[bad].ravel(), g[hits].ravel()]), len(hits), bad.sum()


def lap(v, f):
    a, b, c = f.T
    i = np.r_[a, b, c]
    j = np.r_[b, c, a]
    return (
        np.stack([np.bincount(i, y) for y in v[j].T], 1) / np.bincount(i)[:, None] - v
    )


def norm(x):
    return x / np.maximum(np.linalg.norm(x, axis=1)[:, None], 1e-14)


def snap(a, z):
    b = np.rint(a * GRID) / GRID
    b[(a[:, 2] >= z - 1e-9) & (b[:, 2] < z), 2] = np.ceil(z * GRID) / GRID
    return b


def canonical(v, f):
    order = np.lexsort(v.T[::-1])
    f = np.argsort(order)[f]
    f = np.take_along_axis(f, (f.argmin(1)[:, None] + np.arange(3)) % 3, axis=1)
    return v[order], f[np.lexsort(f.T[::-1])]


def resolve(fid, v, f, z):
    # Collapse sub-resolution edges before quantization. R06 has two
    # additional almost planar tetrahedra, explicitly checked here.
    source = solid(v, f)
    shells = sorted(source.decompose(), key=lambda c: -abs(c.volume()))
    require(len(shells) == (3 if fid == "R06" else 1), fid + " source shells")
    for shell in shells[1:]:
        pts = shell.to_mesh64().vert_properties
        require(
            shell.num_tri() == 4
            and abs(shell.volume()) < 1e-12
            and np.linalg.svd(pts - pts.mean(0), compute_uv=False)[-1] < 1e-12
            and np.max(np.ptp(pts, axis=0)) < 0.08,
            fid + " unexpected satellite",
        )
    m = source.simplify(0.00025).to_mesh64()
    v, f = np.array(m.vert_properties), m.tri_verts.astype(int)
    a = snap(v, z)
    # Restrict relaxation to vertices on offending triangles. Later
    # passes reconstruct the positive winding boundary of remaining folds.
    for it in range(7):
        idx, _, _ = issues(a, f)
        if not len(idx):
            break
        if it > 0:
            u, g, o = cgal.mesh_boolean(a, f, type_str="union")
            u, g = canonical(u, g)
            q = solid(u, g)
            require(
                len(o) == len(g) and np.all((o >= 0) & (o < len(f))),
                fid + " union provenance",
            )
            m = q.simplify(0.00013 + it * 0.00004).to_mesh64()
            a = snap(m.vert_properties, z)
            f = m.tri_verts.astype(int)
            continue
        u = a.copy()
        for j in range(4):
            if not len(idx):
                break
            mask = np.zeros(len(a), bool)
            mask[idx] = True
            part = f[mask[f].any(1)]
            move = norm(lap(u, f)[idx]) * (0.00045 + 0.0001 * j)
            u[idx] += move
            u[:, 2] = np.maximum(0, u[:, 2])
            u[(a[:, 2] >= z) & (u[:, 2] < z), 2] = z
            idx, _, _ = issues(snap(u, z), part)
        a = snap(u, z)
    require(not len(idx), fid + " residual contacts")
    return a, f


# Keep quantized walls outside the room and clear of the fixed pegs.
# Offsets are grid steps in the back coordinate system. Each correction
# tapers to zero over the specified shoulder width. No pose changes.
def tune(v, M, lower, upper, fid):
    X = place(v, M)
    move = np.zeros_like(X)

    def shift(axis, value, ticks, width=0.1):
        w = np.clip(2 - abs(X[:, axis] - value) / width, 0, 1)
        if fid == "R11":
            w *= np.clip(10 - X[:, 2], 0, 1)
        move[:, axis] += np.rint(ticks * w) / GRID

    for j in range(3):
        if fid in ("R03", "R06", "R07", "R12", "R14"):
            continue
        if fid == "R02" and j == 2:
            continue
        for sign, wall in [(-1, lower[j]), (1, upper[j])]:
            shift(j, wall, sign * (16 if j == 2 else 9), 0.09 if j != 2 else 0.4)
    if fid in ("R05", "R08", "R10", "R13", "R15"):
        for sign in (-1, 1):
            shift(1, sign * 27.35, -sign * 7, 0.08)
            shift(0, sign * 43.35, -sign * 7, 0.08)
    elif fid in ("R06", "R07", "R09", "R11", "R12", "R14"):
        for sign in (-1, 1):
            shift(1, sign * 27.35, -sign * 4, 0.009)
            if fid in ("R07", "R12"):
                shift(1, sign * 27.375, sign * 4, 0.007)
            if sign > 0:
                shift(0, sign * 43.35, -sign * 7, 0.08)
    a = v + move @ M[:3, :3]
    a[:, 2] -= (
        np.rint(min(0, a[:, 2].min()) * GRID * np.clip(1 - a[:, 2] / 0.2, 0, 1)) / GRID
    )
    return a


def emit(source, output, v, f):
    with ZipFile(source) as src, ZipFile(output, "w") as dest:
        for entry in src.infolist():
            raw = src.read(entry)
            if entry.filename == "3D/3dmodel.model":
                before, tail = raw.split(b"<mesh>")
                after = tail.split(b"</mesh>")[1]
                vertices = "".join(
                    '<vertex x="%s" y="%s" z="%s" />' % tuple(a) for a in v.tolist()
                )
                faces = "".join(
                    '<triangle v1="%d" v2="%d" v3="%d" />' % tuple(a)
                    for a in f.tolist()
                )
                raw = (
                    before
                    + (
                        "<mesh><vertices>"
                        + vertices
                        + "</vertices><triangles>"
                        + faces
                        + "</triangles></mesh>"
                    ).encode()
                    + after
                )
            dest.writestr(entry, raw)


def build(fid, row, render, folder):
    files = space_age_files(fid, row["back"])
    raw = files["Front"]
    if fid == "R04":
        return copyfile(raw, folder / raw.name)
    v, f = arrays(raw)
    body = solid(v, f)
    # Rear-bay-cleared single-shell fronts already quantized to float32 precision pass directly.
    if (
        len(body.decompose()) == 1
        and body.volume() > 0
        and all(
            np.array_equal((v - offset).astype("f").astype(float) + offset, v)
            for offset in (0, (v.max(0) + v.min(0)) / 2, 128)
        )
    ):
        require(not len(issues(v, f)[0]), fid + " unstable")
        return copyfile(raw, folder / raw.name)
    poses = render["print_to_installed_transforms_world_y_up"]
    inverse = np.linalg.inv(poses["Back"])
    pose = inverse @ poses["Front"]
    lo, hi = film(render, inverse)["sheet"]
    lower = lo - [0.15, 0.15, 1.2]
    upper = hi + [0.15, 0.15, 0]
    axis = int(
        np.argmin(inverse[:2, :2] @ {"bottom": [0, -1], "left": [-1, 0]}[row["entry"]])
    )
    lower[axis] = -170
    z = render["photo_top_plane_installed_z_mm"] - poses["Front"][2][3]
    a, g = resolve(fid, v, f, z)
    a = tune(a, pose, lower, upper, fid)
    body = solid(a, g)
    require(len(body.decompose()) == 1 and body.volume() > 0, fid + " disconnected")
    require(not len(issues(a, g)[0]), fid + " unstable")
    for offset in (0, (a.max(0) + a.min(0)) / 2, 128):
        require(
            np.array_equal((a - offset).astype("f").astype(float) + offset, a),
            fid + " precision",
        )
    output = folder / (fid + "-Front.3mf")
    emit(raw, output, a, g)
    return output


def compare_surface(source, revised):
    """Sample both boundaries and compare sections at nominal layer centers."""
    from igl import point_mesh_squared_distance

    v, f = arrays(source)
    a, b = arrays(revised)
    original, result = solid(v, f), solid(a, b)
    reference = max(original.decompose(), key=lambda shell: shell.volume())
    require(reference.genus() == result.genus(), "changed main shell topology")
    distances = []
    for x, y, g, h in ((v, f, a, b), (a, b, v, f)):
        samples = np.vstack((x, x[y].mean(1)))
        squared = point_mesh_squared_distance(samples, g, h.astype(int))[0]
        distances.append(round(float(np.sqrt(squared.max())), 6))
    lo, hi = original.bounding_box()[2::3]
    bottom, top = result.bounding_box()[2::3]
    areas = []
    for z in np.r_[0.10, np.arange(0.24, max(hi - lo, top - bottom), 0.08)]:
        left, right = original.slice(z + lo), result.slice(z + bottom)
        areas.append((left - right).area() + (right - left).area())
    return dict(
        sample_mm=distances,
        peak_section_mm2=round(max(areas), 5),
        section_difference_pct=round(
            (sum(areas) * 0.08 + 0.12 * areas[0]) / original.volume() * 100, 5
        ),
        volume_change_pct=round((result.volume() / original.volume() - 1) * 100, 6),
    )


def check(path, fid, row, render, reference):
    with ZipFile(path) as z:
        digest = sha256(z.read("3D/3dmodel.model")).hexdigest()
    require(digest == reference["model_sha256"], fid + " changed model")
    result = measure(render, row, path)
    require(
        result["front_shells"] == 1 and result["front_contacts"] == [0, 0],
        fid + " surface",
    )
    require(
        not any(
            result["seated_mm3"]
            + result["loading_mm3"]
            + sum(result["border_misses"], [])
        ),
        fid + " fit",
    )
    print(fid, json.dumps(result), flush=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("directory", type=Path)
    parser.add_argument("ids", nargs="*")
    parser.add_argument("--check-only", action="store_true")
    parser.add_argument("--compare", action="store_true")
    args = parser.parse_args()
    rows = verify()["pairs"]
    renders = {r["id"]: r for r in read("catalog/space-age-renders.json")["frames"]}
    evidence = read(BASE / "precision.json")
    if not args.check_only:
        args.directory.mkdir()
    for fid in args.ids or sorted(renders):
        row = rows["space-age-" + fid]
        if args.check_only:
            path = args.directory / (fid + "-Front.3mf")
        else:
            path = build(fid, row, renders[fid], args.directory)
        check(path, fid, row, renders[fid], evidence[fid])

        if args.compare and fid != "R04":
            metrics = compare_surface(space_age_files(fid, row["back"])["Front"], path)
            require(metrics == evidence[fid]["surface"], fid + " surface drift")
