# SPDX-License-Identifier: MIT
# Replay of tools/space_age_fit.py against standalone review kits.
import sys, json
from pathlib import Path
from zipfile import ZipFile
from manifold3d import Manifold, Mesh64
from embreex import rtcore_scene
from embreex.mesh_construction import TriangleMesh


def require(a, b):
    if not a:
        raise ValueError(b)


def scene(arrays):
    sc = rtcore_scene.EmbreeScene()
    return sc, [TriangleMesh(sc, q.astype("f")) for q in arrays]


def solid(v, f):
    m = Manifold(Mesh64(v, f))
    assert m.num_tri() > 0
    return m


def space_age_files(k, _):
    return {"Back": k + "-back.3mf"}


import json
import re
from zipfile import ZipFile
import numpy as np
from manifold3d import Manifold
from igl.copyleft import cgal


def arrays(path):
    with ZipFile(path) as archive:
        raw = archive.read("3D/3dmodel.model")
    require(
        raw.count(b"<mesh>") == 1
        and b"transform=" not in raw
        and b'unit="millimeter"' in raw,
        path,
    )
    v = np.array(
        re.findall(rb'<vertex x="([^"]+)" y="([^"]+)" z="([^"]+)"', raw), float
    )
    f = np.array(
        re.findall(rb'<triangle v1="(\d+)" v2="(\d+)" v3="(\d+)"', raw), np.uint64
    )
    require(
        len(v) == raw.count(b"<vertex ") and len(f) == raw.count(b"<triangle "), path
    )
    return v, f


def place(points, pose):
    return np.asarray(points) @ pose[:3, :3].T + pose[:3, 3]


def film(render, inverse):
    # Some source outlines lie on Z=0 even for a recessed or raised seat.
    pose = np.array(render.get("physical_photo_transform_world", np.eye(4)))
    outlines = render["physical_photo_outline"]["untransformed_world_corners"]
    result = {}
    for key, corners in outlines.items():
        world = place(corners, pose)
        world[:, 2] = render["photo_top_plane_installed_z_mm"]
        p = place(world, inverse)
        result[key] = (p.min(0), p.max(0))
    return result


def box(lo, hi):
    return Manifold.cube(hi - lo).translate(lo)


def bulb(b, g, center, normal):
    # Walk the connected patch from the contact face.
    region = (np.abs(b[:, 1 - normal] - center[1 - normal]) < 1.2) & (
        np.abs(b[:, normal] - center[normal]) < 1.5
    )
    local = np.where(region)[0]
    seed = local[np.argmin(np.linalg.norm(b[local] - center, axis=1))]
    moving = np.zeros(len(b), bool)
    moving[seed] = True
    faces = g[region[g].sum(axis=1) >= 2]
    while True:
        before = moving.sum()
        moving[faces[moving[faces].any(axis=1)]] = True
        moving &= region
        if moving.sum() == before:
            break
    require(
        np.isclose(np.min(b[moving, 2]), 0)
        and np.isclose(np.max(b[moving, 2]), center[2] + 0.5),
        "spring endpoints",
    )
    return moving


def loading(fid, b, g, front, back, outlines, axis):
    lo, hi = outlines["sheet"]
    lo = lo - [0.15, 0.15, 1.2]
    hi = hi + [0.15, 0.15, 0]
    lo[axis] = min(-170, front.bounding_box()[axis] - 1)
    sweep = box(lo, hi)
    hits = [p for p in (back ^ sweep).decompose() if p.volume() > 1e-6]
    require(len(hits) == 4, fid + " unloaded spring control")
    magnets = ((-36, -18), (-36, 18), (36, 0))
    for x, y in magnets:
        magnet = Manifold.cylinder(3, 3, quality=128).translate((x, y, 0))
        require(
            all((magnet ^ part).volume() < 1e-7 for part in (front, back, sweep)), fid
        )
    # Move the bulb nodes normal to the adjacent wall, retaining all triangles
    # to the fixed arm. This tests an imposed displacement, not actuation force.
    delta = np.zeros_like(b)
    for hit in hits:
        bounds = np.array(hit.bounding_box()).reshape(2, 3)
        normal = np.argmin(np.ptp(bounds[:, :2], axis=0))
        center = bounds.mean(0)
        sign = np.sign(center[normal])
        mask = bulb(b, g, center, normal)
        delta[mask, normal] = sign
    opened = solid(b + 0.30 * delta, g)
    for displacement in (0.0, 0.15, 0.30):
        contacts = cgal.remesh_self_intersections(
            b + displacement * delta, g.astype(int), detect_only=True
        )[2]
        pairs = {tuple(sorted(pair)) for pair in contacts}
        if displacement == 0:
            baseline = pairs
        require(
            pairs == baseline and np.all(b[g[contacts], 2] == 0),
            fid + " new spring contact",
        )
    require(
        (solid(b + 0.15 * delta, g) ^ sweep).volume() > 1e-4, "short travel control"
    )
    return [
        round((a ^ c).volume(), 8)
        for a, c in (
            (front, sweep),
            (opened, sweep),
            (front, opened),
            (front.translate((0, 0, 0.10)), opened),
        )
    ]


def border(v, f, outlines):
    lo, hi = outlines["sheet"]
    left, right = outlines["image"]
    xy = np.mgrid[lo[0] + 0.1 : hi[0] : 0.2, lo[1] + 0.1 : hi[1] : 0.2].reshape(2, -1).T
    edge = xy[((xy < left[:2]) | (xy > right[:2])).any(axis=1)]
    geometry, bindings = scene([v[f]])
    counts = []
    for depth, play in [(0, 0), (0.30, 0), (0.35, 0), (0.40, 0.15)]:
        positions = (
            [(0, 0)]
            if not play
            else [(x, y) for x in (-play, play) for y in (-play, play)]
        )
        rays = np.vstack(
            [np.c_[edge + p, np.full(len(edge), hi[2] - depth)] for p in positions]
        ).astype("f")
        misses = []
        for angle in (0, 60):
            worst = 0
            for phi in np.deg2rad(range(0, 360, 45 if angle else 360)):
                direction = [
                    np.tan(np.deg2rad(angle)) * np.cos(phi),
                    np.tan(np.deg2rad(angle)) * np.sin(phi),
                    1,
                ]
                hits = geometry.run(
                    rays, np.tile(np.float32(direction), (len(rays), 1))
                )
                worst = max(
                    worst, int((hits < 0).reshape(len(positions), -1).sum(1).max())
                )
            misses.append(worst)
        counts.append(misses)
    return counts


def measure(render, row, front_path=None):
    fid = render["id"]
    files = space_age_files(fid, row["back"])
    v, f = arrays(front_path if front_path is not None else files["Front"])
    b, g = arrays(files["Back"])
    poses = render["print_to_installed_transforms_world_y_up"]
    inverse = np.linalg.inv(poses["Back"])
    pose = inverse @ poses["Front"]
    outlines = film(render, inverse)
    entry = {"left": [-1, 0], "bottom": [0, -1]}[row["entry"]]
    local = inverse[:2, :2] @ entry
    require(tuple(local) in ((-1, 0), (0, -1)), fid + " unsupported entry")
    axis = int(np.argmin(local))
    points = place(v, pose)
    front, back = solid(points, f), solid(b, g)
    require(len(back.decompose()) == 1, fid + " split back")
    native = solid(place(v.astype("f").astype(float), pose), f)
    other = solid(b.astype("f").astype(float), g)
    contacts = [
        len(
            cgal.remesh_self_intersections(
                np.ascontiguousarray(vertices), f.astype(int), detect_only=True
            )[2]
        )
        for vertices in (v, v.astype("f").astype(float))
    ]
    return dict(
        front_contacts=contacts,
        front_shells=len(front.decompose()),
        seated_mm3=[
            round((front ^ back).volume(), 9),
            round((native ^ other).volume(), 9),
        ],
        loading_mm3=loading(fid, b, g, front, back, outlines, axis),
        border_misses=border(points, f, outlines),
    )


for k in sys.argv[1:]:
    z = ZipFile("../kits/" + k + ".zip")
    Path(k + "-back.3mf").write_bytes(z.read("Back.3mf"))
    entry = (
        z.read("README.txt")
        .decode()
        .split("Photo entry as viewed from the front: ")[1]
        .split(".")[0]
    )
    row = next(
        r for r in json.load(open("space-age-renders.json"))["frames"] if r["id"] == k
    )
    result = measure(row, dict(back="standard", entry=entry), k + "-opt.3mf")
    print(result, flush=True)
    json.dump(result, open(k + "-fit.json", "w"), indent=2)
    assert result["front_shells"] == 1 and not any(result["front_contacts"])
    assert not any(result["loading_mm3"]) and not any(result["seated_mm3"])
    assert not np.any(result["border_misses"])
