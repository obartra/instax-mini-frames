# SPDX-License-Identifier: MIT
"""Ray-cast registered assemblies. Write exact visibility masks outside Git."""

import argparse, json, re
from pathlib import Path
from io import BytesIO
from zipfile import ZipFile
from hashlib import sha256
import numpy as np
from PIL import Image
from back_registry import read, LEDGER, SHARED, require, space_age_files
from compare_carriers import scene
from space_age_fit import film, place
from consolidate_pairs import member

REG = read(LEDGER)
ROWS = REG["pairs"]
EDGE = REG["edge_studies"]
RENDERS = {r["id"]: r for r in read("catalog/space-age-renders.json")["frames"]}
P1 = read(SHARED / "space-age/precision.json")
# Azimuth is measured in the image plane from right toward up.
VIEWS = [
    (0, 0),
    (6, 180),
    (6, 0),
    (15, 180),
    (15, 0),
    (15, 90),
    (15, 270),
    (30, 135),
    (30, 45),
    (60, 270),
    (180, 0),
]


def mat(x=0, y=0, z=0):
    m = np.eye(4)
    m[:3, 3] = x, y, z
    return m


def load(raw, pose, digest=None):
    with ZipFile(BytesIO(raw)) as z:
        s = z.read("3D/3dmodel.model")
    if digest:
        require(sha256(s).hexdigest() == digest, "changed model XML")
    require(not re.search(rb"<component [^>]*transform=", s), "nested transform")
    meshes = []
    for m in re.findall(rb"<mesh>(.*?)</mesh>", s, re.S):
        v = np.array(
            re.findall(rb'<vertex x="([^"]+)" y="([^"]+)" z="([^"]+)"', m), float
        )
        f = np.array(
            re.findall(rb'<triangle v1="(\d+)" v2="(\d+)" v3="(\d+)"', m), np.int32
        )
        require(
            len(v) == m.count(b"<vertex ") and len(f) == m.count(b"<triangle "),
            "incomplete geometry",
        )
        meshes.append(place(v, np.asarray(pose)).astype("f")[f])
    require(meshes, "no triangles")
    return meshes


def assembly(key, base):
    row = ROWS[key]
    code = key.split("-")[-1]
    extra = []
    gate = []
    if key.startswith("space-age"):
        r = RENDERS[code]
        p = r["print_to_installed_transforms_world_y_up"]
        front = load(
            (base.fronts / (code + "-Front.3mf")).read_bytes(),
            p["Front"],
            P1[code]["model_sha256"],
        )
        back = load(space_age_files(code, row["back"])["Back"].read_bytes(), p["Back"])
        bounds = film(r, np.eye(4))
        a, b = bounds["sheet"]
        l, h = bounds["image"]
        center = (a + b) / 2
        size = b[:2] - a[:2]
        image = np.r_[l[:2], h[:2]]
    elif key.startswith("kumiko"):
        front = load(
            (base.kumiko / (code + ".3mf")).read_bytes(),
            mat(),
            REG["studies"][code]["model_xml"],
        )
        back = load((SHARED / "standard/Back.3mf").read_bytes(), mat(z=-6.4))
        size = [86, 54]
        center = [0, 0, 0]
        image = [-24, -23, 38, 23]
    elif key.startswith("brutalist"):
        p = row["pose"]
        front, back = [load(member(row, k), p[k]) for k in ["Front", "Back"]]

        def corners(a, b):
            pts = place(np.array([[-a, -b, 6.4], [a, b, 6.4]]), np.array(p["Back"]))
            return pts.mean(0), np.ptp(pts, axis=0)[:2]

        center, size = corners(43, 27)
        x, y, X, Y = row["image_in_back_xy"]
        img = place(np.array([[x, y, 6.4], [X, Y, 6.4]]), np.array(p["Back"]))
        image = np.r_[img.min(0)[:2], img.max(0)[:2]]
    else:

        def edge(role, pose):
            name = a[role + "_file"]
            return load(
                (base.edges / name).read_bytes(), pose, EDGE["model_xml_sha256"][name]
            )

        if key == "rococo-canted-octagon":
            a = EDGE["assemblies"][key]
            center = [124, 128, -0.52]
            size = [86, 54]
            image = a["film_image_bounds_mm"]
            front = edge("Front", mat())
            back = edge("Back", mat(*a["back_translation"]))
            extra = edge("Mat", mat(124, 128) @ np.diag([1, -1, -1, 1]))
        elif key.startswith("greco-roman"):
            a = EDGE["assemblies"].get(key, row["assembly"])

            def part(role):
                pose = a[role + "_print_to_assembly_matrix"]
                if "mask_study" in row and role == "Front":
                    return load(
                        (base.edges / (code + ".3mf")).read_bytes(),
                        pose,
                        row["mask_study"]["model_xml"],
                    )
                if key in EDGE["assemblies"]:
                    return edge(role, pose)
                return load(member(row, role), pose)

            front = part("Front")
            back = part("Back")
            if a.get("Gate_file"):
                gate = part("Gate")
            size = a["film_dimensions_mm"]
            center = [*a["film_center_xy_mm"], a["film_front_z_mm"]]
            image = a["film_image_bounds_mm"]
            if image is None:
                require(size == [54, 86], "unregistered")
                shift = 7 if a["wide_white_border"] == "bottom" else -7
                image = np.tile(center[:2], 2) + [-23, shift - 31, 23, shift + 31]
        else:
            a = row["registration"]
            size = a["sheet_mm"]
            center = [*a["sheet_center_xy"], 0]
            with ZipFile(base.releases / Path(row["downloads"][0]).name) as z:
                front = load(z.read("Universal/Front.3mf"), mat())
                back = load(z.read("Universal/Back.3mf"), mat(*a["back_translation"]))
            image = np.tile(center[:2], 2) + (
                [-24, -23, 38, 23]
                if size[0] == 86
                else (
                    [-23, -38, 23, 24]
                    if key == "rococo-segmental-arch"
                    else [-23, -24, 23, 38]
                )
            )
    center = np.array(center)
    size = np.array(size)
    image = np.array(image) - np.tile(center[:2], 2)
    require(
        np.allclose(sorted(size), [54, 86])
        and np.allclose(sorted(image[2:] - image[:2]), [46, 62]),
        key + " film",
    )
    for tri in front + extra + back + gate:
        tri -= center
    return front, extra, back, gate, size, image


def cast(parts, size, im, deg, phi, pitch):
    s, bind, labels, limits = parts
    t, p = np.deg2rad([deg, phi])
    n = np.array([np.sin(t) * np.cos(p), np.sin(t) * np.sin(p), np.cos(t)])
    right = np.cross([0, 1, 0], n)
    right /= np.linalg.norm(right)
    up = np.cross(n, right)
    rect = limits @ np.array([right, up]).T
    w, h = np.ceil((np.ptp(rect, axis=0) + 6) / pitch).astype(int)
    cx, cy = (rect.min(0) + rect.max(0)) * 0.5
    raster = np.empty((h, w, 3), dtype=np.uint8)
    stats = np.zeros(4, int)
    for start in range(0, h, 96):
        x, y = np.meshgrid(
            (np.arange(w) + 0.5 - w / 2) * pitch + cx,
            (h / 2 - np.arange(start, min(h, start + 96)) - 0.5) * pitch + cy,
        )
        origins = (x.reshape(-1, 1) * right + y.reshape(-1, 1) * up + n * 260).astype(
            "f"
        )
        directions = np.tile(-n.astype("f"), (len(origins), 1))
        hit = s.run(origins, directions, output=1)
        gid = hit["geomID"]
        ids = labels[gid]
        valid = gid >= 0
        col = np.full((len(ids), 3), [21, 29, 43], np.uint8)
        normals = hit["Ng"][valid].astype(float)
        normals /= np.maximum(1e-20, np.linalg.norm(normals, axis=1)[:, None])
        normals[(normals @ n) < 0] *= -1
        lighting = 0.42 + 0.58 * np.clip(
            normals @ (0.83 * n - 0.35 * right + 0.42 * up), 0, 1
        )
        palette = np.array(
            [
                [241, 204, 154],
                [175, 119, 70],
                [118, 138, 181],
                [255, 30, 153],
                [255, 106, 25],
            ]
        )
        col[valid] = np.minimum(255, palette[ids[valid]] * lighting[:, None]).astype(
            np.uint8
        )
        # A ray hits the film only when the first mesh hit lies behind the film.
        # Film TOP at -0.30 mm. Back-facing views use a 0.30 mm witness slab.
        plane = -0.30 if deg < 90 else -0.60
        travel = (origins[:, 2] - plane) / n[2]
        xy = origins[:, :2] - travel[:, None] * n[:2]
        sheet = (np.abs(xy) < size / 2).all(1)
        photo = ((xy >= im[:2]) & (xy < im[2:])).all(1)
        visible = sheet & (~valid | (hit["tfar"] > travel))
        border = visible & ~photo
        stock = valid & (ids == 3) & ~visible
        gate = valid & (ids == 4) & ~visible
        col[visible] = [49, 157, 181]
        col[visible & ((np.abs((xy + 5) % 10 - 5) < pitch * 0.55).any(1))] = [
            113,
            201,
            217,
        ]
        col[border] = [70, 255, 0]
        stats += [border.sum(), stock.sum(), gate.sum(), (photo & visible).sum()]
        raster[start : start + len(x)] = col.reshape(*x.shape, 3)
    return Image.fromarray(raster), stats.tolist()


def gallery_image(key, size, im):
    row = next(
        r for r in read("website/rococo/frames.json") if key == "rococo-" + r["id"]
    )
    overlay = row["views"]["Front"]["overlay"]
    a = np.array(overlay["physical_sheet_bounds_svg_mm"])
    b = np.array(overlay["image_bounds_svg_mm"])
    require(np.allclose(a[2:] - a[:2], size), key)
    image = (b - np.tile((a[:2] + a[2:]) / 2, 2)) * [1, -1, 1, -1]
    image = image[[0, 3, 2, 1]]
    require(
        np.allclose(image, im - np.tile((im[:2] + im[2:]) / 2 * (3 / 7), 2)),
        key + " gallery",
    )
    return image.round(5)


def render(key, args):
    folder = args.output / key
    folder.mkdir(parents=True, exist_ok=True)
    front, extra, back, gate, size, im = assembly(key, args)
    tri = front + extra + back + gate
    labels = np.array(
        [i % 2 for i in range(len(front))]
        + [2] * len(extra)
        + [3] * len(back)
        + [4] * len(gate)
        + [0]
    )
    s, bind = scene(tri)
    lo = np.min([t.min((0, 1)) for t in tri], axis=0)
    hi = np.max([t.max((0, 1)) for t in tri], axis=0)
    limits = np.array(np.meshgrid(*zip(lo, hi))).reshape(3, -1).T
    if args.gallery:
        old = gallery_image(key, size, im)
        pic, stats = cast((s, bind, labels, limits), size, old, 0, 0, 0.12)
        pic.save(folder / "gallery.webp", lossless=True)
        print(key, stats, flush=True)
        return
    out = []
    views = (
        [(d, a) for d in (6, 15) for a in range(0, 360, 45)] if args.tilts else VIEWS
    )
    for i, (deg, phi) in enumerate(views):
        pitch = 0.12 if not i and not args.tilts else 0.20 if deg <= 15 else 0.25
        pic, values = cast((s, bind, labels, limits), size, im, deg, phi, pitch)
        pic.save(folder / f"{i}.webp", lossless=True, method=2)
        out.append([deg, phi, pitch, *values])
    (folder / "audit.json").write_text(
        json.dumps(dict(size=size.tolist(), image=im.tolist(), views=out))
    )
    print(key, [(v[3], v[4] + v[5]) for v in out[:7]], flush=True)


def probe(key, args):
    # Independent, forward rays from the film border. Avoid a camera mask
    # hiding a sliver smaller than one image pixel.
    front, extra, back, gate, size, im = assembly(key, args)
    steps = 0.15
    q = (
        np.mgrid[
            -size[0] / 2 + 0.075 : size[0] / 2 : steps,
            -size[1] / 2 + 0.075 : size[1] / 2 : steps,
        ]
        .reshape(2, -1)
        .T
    )
    q = q[(q < size / 2).all(1)]

    def run(bounds, depth, play):
        keep = ((q < bounds[:2]) | (q >= bounds[2:])).any(1)
        points = q[keep]
        starts = np.concatenate(
            [np.c_[points + [dx, dy], np.full(len(points), -depth)] for dx, dy in play]
        ).astype("f")
        worst = 0
        which = None
        for deg, az in [(0, 0)] + [(d, a) for d in (6, 15) for a in range(0, 360, 45)]:
            t, p = np.deg2rad([deg, az])
            ray = np.float32([np.sin(t) * np.cos(p), np.sin(t) * np.sin(p), np.cos(t)])
            hits = s.run(starts, np.tile(ray, (len(starts), 1)))
            misses = (hits < 0).reshape(len(play), -1).sum(axis=1)
            if misses.max() > worst:
                worst = int(misses.max())
                which = [deg, az, *play[int(misses.argmax())]]
        return [worst, which, len(starts) * 17]

    s, bind = scene(front + extra + back + gate)
    report = {"center": run(im, 0.30, [(0, 0)])}
    if key.startswith("rococo-") and key != "rococo-canted-octagon":
        old = gallery_image(key, size, im)
        report["gallery_control"] = run(old, 0.3, [(0, 0)])
    for a in back + gate:
        a[:, :, 2] -= 0.05
    s, bind = scene(front + extra + back + gate)
    report["shift"] = run(
        im, 0.40, [(x, y) for x in (-0.15, 0.15) for y in (-0.15, 0.15)]
    )
    print(key, report, flush=True)
    (args.output / key / "probe.json").write_text(json.dumps(report))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    for name in ("fronts", "edges", "releases", "output", "kumiko"):
        parser.add_argument(name, type=Path)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--gallery", action="store_true")
    mode.add_argument("--probe", action="store_true")
    mode.add_argument(
        "--tilts",
        action="store_true",
        help="use a separate output directory for eight azimuths at each tilt",
    )
    parser.add_argument("keys", nargs="*")
    args = parser.parse_args()
    if args.tilts:
        args.output = args.output / "tilts"
    for key in args.keys or sorted(ROWS):
        if args.gallery and (
            not key.startswith("rococo-") or key in EDGE["assemblies"]
        ):
            continue
        (probe if args.probe else render)(key, args)
