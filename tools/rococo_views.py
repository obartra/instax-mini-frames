# SPDX-License-Identifier: MIT
"""Check each exact Rococo front against one shared insert on standard."""

from pathlib import Path
import argparse
import json
import numpy as np
from scipy.ndimage import label
from PIL import Image
from visibility_atlas import (
    REG,
    ROWS,
    scene,
    cast,
    mat,
    load,
    SHARED,
    VIEWS,
    require,
)
from hashlib import sha256
from zipfile import ZipFile
from back_registry import read, verify

study = REG["rococo_insert"]
EXTRA = [(d, a) for d in (6, 15) for a in range(0, 360, 45) if (d, a) not in VIEWS]


def parts(key, releases):
    row = ROWS[key]
    with ZipFile(releases / Path(row["downloads"][0]).name) as z:
        raw = z.read("Universal/Front.3mf")
    require(sha256(raw).hexdigest() == row["members"][0], key + " released front")
    origin = row["registration"]["sheet_center_xy"]
    turn = 0 if key == "rococo-canted-octagon" else study["assemblies"][key]["turns"]
    pose = mat(*(-np.r_[origin, 0]))
    if turn:
        pose = (
            np.array([[0, turn, 0, 0], [-turn, 0, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]])
            @ pose
        )
    return np.concatenate(load(raw, pose))


def check(key, folder, releases):
    a = parts(key, releases)
    dx, dy = study["assemblies"][key]["shift_xy"]
    require(a[:, :, 2].min() == 0, key + " seating")
    a -= [dx, dy, 0]
    back = load((SHARED / "standard/Back.3mf").read_bytes(), mat(z=study["back_z"]))
    plate = load(
        (folder / "Rococo.3mf").read_bytes(), mat(), study["insert_model_sha256"]
    )
    tri = plate + back
    x, y = np.mgrid[-48:48:0.10, -35:35:0.10] + 0.05
    xy = np.c_[x.ravel(), y.ravel()]
    n = len(xy)

    def hits(objects, z, sign):
        s, b = scene(objects)
        return s.run(
            np.float32(np.c_[xy, np.full(n, z)]),
            np.tile(np.float32([0, 0, sign]), (n, 1)),
            output=1,
        )

    h = hits([a], -1, 1)
    flat = (h["geomID"] >= 0) & (abs(h["tfar"] - 1) < 0.0001)
    empty = (h["geomID"] < 0).reshape(x.shape)
    groups, _ = label(empty)
    center = groups[480, 350]
    require(center != 0, key + " aperture")
    opening = groups == center
    h = hits(tri, 5, -1)
    stock = (h["geomID"] >= 0).reshape(x.shape)
    top = flat & (h["geomID"] == 0) & (abs(h["tfar"] - (5 - study["front_z"])) < 0.0001)
    area = round(top.sum() * 0.01, 2)
    quadrants = [
        int(np.sum(top & (xy[:, 0] * i > 0) & (xy[:, 1] * j > 0)))
        for i in [-1, 1]
        for j in [-1, 1]
    ]
    # Shift the entire bonded plate by up to 0.2 mm on each axis.
    margins = [
        int((np.roll(stock, (i, j), axis=(0, 1)) & empty & ~opening).sum())
        for i in range(-2, 3)
        for j in range(-2, 3)
    ]
    ratio = round(float((opening & ~stock).sum() / opening.sum()), 4)
    out = folder / key
    out.mkdir(exist_ok=True)
    a[:, :, 2] += study["front_z"]
    labels = np.array([0, 4, 3, 0])
    views = []
    for explode, angles in [(False, VIEWS + EXTRA), (True, [(58, 215)])]:
        if explode:
            a[:, :, 2] += 23
            for p in back:
                p[:, :, 2] -= 22
        objects = [a] + tri
        s, b = scene(objects)
        lo = np.min([p.min((0, 1)) for p in objects], 0)
        hi = np.max([p.max((0, 1)) for p in objects], 0)
        limits = np.array(np.meshgrid(*zip(lo, hi))).reshape(3, -1).T
        for deg, az in angles:
            pitch = 0.10 if not deg else 0.18
            pic, stats = cast(
                (s, b, labels, limits),
                np.array([86, 54]),
                np.array(study["image_xy"]),
                deg,
                az,
                pitch,
            )
            turn = study["assemblies"][key]["turns"]
            if turn:
                pic = pic.transpose(
                    Image.Transpose.ROTATE_90
                    if turn == 1
                    else Image.Transpose.ROTATE_270
                )
            pic.save(out / f"{len(views)}.webp", lossless=True, method=1)
            views.append(stats)
    result = dict(
        land_mm2=area,
        min_quadrant_mm2=min(quadrants) / 100,
        opening_fraction=ratio,
        exterior_pixels=max(margins),
        counts=views,
    )
    baseline = read(SHARED / "Rococo.json")["pairs"][key]
    require(
        dict(
            land_mm2=area,
            min_quadrant_mm2=min(quadrants) / 100,
            opening_fraction=ratio,
            exterior_pixels=max(margins),
            front_counts=views[:10] + views[11:21],
        )
        == baseline,
        key + " evidence",
    )
    (out / "proof.json").write_text(json.dumps(result))
    print(key, area, ratio, max(margins), [r[0:2] for r in views[:10]], flush=True)
    require(
        area > 1800
        and min(quadrants) > 25000
        and ratio > 0.90
        and not max(margins)
        and not any(r[0] for r in views[:10] + views[11:21])
        and not sum(views[0][:2]),
        key + " coverage",
    )


def canted(folder, releases):
    """Count exposed stock at both long-axis orientations without clipping corners."""
    from scipy.signal import fftconvolve

    a = parts("rococo-canted-octagon", releases)
    stock = load(
        (folder / "Rococo.3mf").read_bytes(), mat(), study["insert_model_sha256"]
    )
    stock += load((SHARED / "standard/Back.3mf").read_bytes(), mat(z=study["back_z"]))

    def mask(objects, w, h):
        x, y = np.mgrid[-w:w:0.1, -h:h:0.1] + 0.05
        s, b = scene(objects)
        points = np.float32(np.c_[x.ravel(), y.ravel(), np.full(x.size, -10)])
        return (
            s.run(points, np.tile(np.float32([0, 0, 1]), (x.size, 1))) >= 0
        ).reshape(x.shape)

    empty = ~mask([a], 55, 42)
    groups, _ = label(empty)
    require(groups[550, 420] != 0, "Canted opening")
    gaps = empty & (groups != groups[550, 420])
    silhouette = mask(stock, 46, 33)
    for direction in [1, -1]:
        hits = np.rint(
            fftconvolve(
                gaps.astype(float),
                silhouette[::-direction, ::-direction].astype(float),
                mode="valid",
            )
        )
        print(
            "Canted",
            direction,
            "center and best exposed pixels",
            hits[90, 90],
            hits.min(),
        )
        require(hits.min() > 0, "revisit Canted option")


if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("folder", type=Path)
    p.add_argument("releases", type=Path)
    p.add_argument("keys", nargs="*")
    args = p.parse_args()
    verify()
    if not args.keys:
        canted(args.folder, args.releases)
    for key in args.keys or study["assemblies"]:
        check(key, args.folder, args.releases)
