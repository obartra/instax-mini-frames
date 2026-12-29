from pathlib import Path
import json
import os
import sys

import igl
import numpy as np
from PIL import Image, ImageOps
from embreex import rtcore_scene
from embreex.mesh_construction import TriangleMesh

root = Path(os.getenv("FRAME_ROOT", "../repo"))


def read(f):
    return json.loads((root / "catalog" / (f + ".json")).read_text())


reg = read("back-registry")


def move(x=0, y=0, z=0):
    p = np.eye(4)
    p[:3, 3] = x, y, z
    return p


def place(v, m):
    return v @ np.array(m)[:3, :3].T + np.array(m)[:3, 3]


def motion(group, wide=False, angle=145):
    if group == "fixed":
        return np.eye(4)

    def pivot(x, z, t):
        c, s = np.cos(np.radians(t)), np.sin(np.radians(t))
        return (
            move(x, 0, z)
            @ np.array([[c, 0, -s, 0], [0, 1, 0, 0], [s, 0, c, 0], [0, 0, 0, 1]])
            @ move(-x, 0, -z)
        )

    a = pivot(-31.60 if wide else -23.60, 8.75, angle)
    if group.endswith("tip"):
        a = a @ pivot(-15.94 if wide else -11.60, 6.70, -180)
    flip = np.diag([-1, 1, 1, 1])
    return flip @ a @ flip if group.startswith("R") else a


def layout(d):
    k = d["key"]
    family = d["family"]
    code = k.split("-")[-1]
    poses = {}
    rot = np.eye(4)
    if family == "space-age":
        r = next(t for t in read("space-age-renders")["frames"] if t["id"] == code)
        poses = r["print_to_installed_transforms_world_y_up"]

        def outline(n):
            return place(
                np.array(r["physical_photo_outline"]["untransformed_world_corners"][n]),
                r.get("physical_photo_transform_world", rot),
            )

        c = outline("sheet").mean(0)
        c[2] = r["photo_top_plane_installed_z_mm"]
        i = outline("image")
        im = i.mean(0)
        size = np.ptp(i, axis=0)[:2]
    elif family in ("kumiko", "rococo"):
        if family == "kumiko":
            turns = reg["studies"][code]["clockwise_degrees"] // 90
        else:
            a = reg["rococo_insert"]["assemblies"].get(
                k, dict(turns=0, shift_xy=[0, -0.5])
            )
            turns = a["turns"]
        rot[:3, :3] = np.linalg.matrix_power([[0, -1, 0], [1, 0, 0], [0, 0, 1]], turns)
        z = 0 if family == "kumiko" else -2.3
        poses = {"Front": rot, "Back": move(z=z - 6.4) @ rot}
        if family == "rococo":
            offset = (
                np.r_[reg["pairs"][k]["registration"]["sheet_center_xy"], 0]
                + rot[:3, :3] @ np.r_[a["shift_xy"], 0]
            )
            poses.update(Front=move(*-offset), Mat=move(z=z) @ rot)
        # Seat the sheet against the mat with just enough depth separation
        # for the two display planes. Keep the original Kumiko fit.
        c = np.array([0, 0, z - (0.03 if family == "rococo" else 0.3)])
        im = c + rot[:3, 0] * 7
        size = abs(rot[:2, :2] @ [62, 46])
    elif family == "brutalist":
        r = reg["pairs"][k]
        poses = r["pose"]
        p = np.array(poses["Back"])
        c = place(np.array([0, 0, 6.4]), p)
        i = place(np.c_[np.reshape(r["image_in_back_xy"], (2, 2)), [6.4, 6.4]], p)
        im = i.mean(0)
        size = np.ptp(i, axis=0)[:2]
    elif family == "greco-roman":
        a = next(x for x in read(family)["designs"] if x["id"] == code)["assembly"]
        poses = {n: a[n + "_print_to_assembly_matrix"] for n in ["Front", "Back"]}
        c = np.r_[a["film_center_xy_mm"], a["film_front_z_mm"]]
        # Older inserts used a thinner back. Seat the current standard back
        # against the same front datum as the other collections.
        poses["Back"][2][3] = float(c[2] - 6.4)
        bounds = a["film_image_bounds_mm"]
        if bounds:
            i = np.reshape(bounds, (2, 2))
            im = i.mean(0)
            size = np.ptp(i, axis=0)
        else:
            im = c[:2] + [0, 7 if a["wide_white_border"] == "bottom" else -7]
            size = [46, 62]
    else:
        a = json.loads(
            next(
                (root / "development" / family).glob(code[1:] + "-*/assembly.json")
            ).read_text()
        )
        wide = a.get("orientation") == "landscape"
        angle = 160 if "photo_reference" in a else 145
        for row in a["parts"]:
            poses.setdefault(row["part"], []).append(
                motion(row["group"], wide, angle) @ row["print_to_frame"]
            )
        poses["Back"] = [
            next(x["print_to_frame"] for x in a["stock"] if x["part"] == "standard")
        ]
        c = np.array([0.0, 0.0, -0.3])
        im = [0, 0] if wide else [0, 7]
        size = [62, 46] if wide else [46, 62]
        if wide:
            c[0] = -7
    assert np.allclose(sorted(size), [46, 62])
    if family != "mediterranean-balconies":
        poses = {k: [v] for k, v in poses.items()}
    return (
        poses,
        [*im[:2], c[2] + 0.012, *size],
        [*c, 86, 54] if size[0] > 50 else [*c, 54, 86],
    )


def norm(v):
    return v / np.maximum(1e-15, np.linalg.norm(v, axis=-1, keepdims=True))


def build(d):
    k = d["key"]
    q = Path("cache/" + k + ".qa")
    if not q.exists():
        return
    records = json.loads(q.read_text())
    poses, photo, sheet = layout(d)
    assert set(poses) == set(d["recipe"]), (k, set(poses) ^ set(d["recipe"]))
    scene = rtcore_scene.EmbreeScene()
    bindings = []
    groups = []
    parts = []
    bounds = []
    raw = open("cache/" + k + ".bin", "wb")
    for r in records:
        mesh = np.load(r["file3d"])
        v, f = mesh["v"], mesh["f"]
        n = np.nan_to_num(
            igl.per_vertex_normals(
                v.astype(float),
                f.astype("int64"),
                igl.PER_VERTEX_NORMALS_WEIGHTING_TYPE_ANGLE,
            )
        ).astype("f")
        for pose in poses[r["role"]]:
            a = place(v, pose).astype("f")
            nn = (n @ np.asarray(pose)[:3, :3].T).astype("f")
            bounds.extend([a.min(0), a.max(0)])
            cuts = [h + (0.02 if k.startswith("space") else 0.001) for h in r["levels"]]
            roles = [
                ("back:" if r["role"] == "Back" else "") + name for name in r["colors"]
            ]
            heights = v[:, 2] - v[:, 2].min()
            if d["family"] == "rococo" and r["role"] == "Front":
                # The printable ledge is part of Front. Measure every body
                # from the common bed, including bodies that start at 0.36.
                heights = v[:, 2].copy()
                heights[np.abs(heights - 0.36) < 0.004] = 0.36
                cuts = [0.361]
                roles = [d["recipe"]["Mat"], d["recipe"]["Front"]]
                for name in reversed(roles):
                    if name not in groups:
                        groups.append(name)
                if "back:" + d["recipe"]["Back"] not in groups:
                    groups.insert(1, "back:" + d["recipe"]["Back"])
                if heights.max() < cuts[0]:
                    cuts, roles = [], roles[:1]
                elif heights.min() >= cuts[0]:
                    cuts, roles = [], roles[1:]
                # Split normals along the flat ledge so rim normals cannot
                # interpolate diagonally across the large planar triangles.
            if d["family"] == "rococo" and r["role"] in ("Front", "Mat"):
                plane = 0.36 if r["role"] == "Front" else 0
                flat = (np.abs(a[f, 2] - plane) < 0.004).all(axis=1)
                if flat.any():
                    ids, inv = np.unique(f[flat], return_inverse=True)
                    f = f.copy()
                    f[flat] = len(a) + inv.reshape(-1, 3)
                    a = np.vstack([a, a[ids]])
                    heights = np.r_[heights, heights[ids]]
                    nn = np.vstack([nn, np.tile([0., 0., 1.], (len(ids), 1))])
            label = [
                (
                    groups.index(name)
                    if name in groups
                    else (groups.append(name) or len(groups) - 1)
                )
                for name in roles
            ]
            vert = np.c_[a, nn, heights].astype("f")
            parts.append(
                dict(
                    name=r["role"],
                    v=len(vert),
                    f=len(f),
                    levels=cuts,
                    roles=roles,
                    pose=np.array(pose).tolist(),
                )
            )
            vert.tofile(raw)
            f.astype("uint32").tofile(raw)
            bindings.append((TriangleMesh(scene, a[f]), vert, f, cuts, label))
    raw.close()
    lo, hi = np.min(bounds, 0), np.max(bounds, 0)
    center = (lo + hi) / 2
    meta = dict(
        key=k,
        title=d["title"],
        groups=groups,
        photo=photo,
        sheet=sheet,
        parts=parts,
        bounds=[lo.tolist(), hi.tolist()],
    )
    Path("cache/" + k + ".scene").write_text(json.dumps(meta, default=float))
    for idx, direction in enumerate([[0, 0, 1], [0.48, -0.42, 1], [0, -1, 0.33]]):
        w = 480 if idx == 0 else 360
        z = norm(np.array(direction, float))
        right = norm(np.cross([0, 1, 0], z))
        up = np.cross(z, right)
        scale = max(np.abs(right) @ (hi - lo), np.abs(up) @ (hi - lo)) * 1.08 / w
        y, x = np.mgrid[:w, :w]
        o = (
            center
            + z * 300
            + scale
            * (
                (x.ravel()[:, None] + 0.5 - w / 2) * right
                - (y.ravel()[:, None] + 0.5 - w / 2) * up
            )
        ).astype("f")
        ray = np.broadcast_to(-z, o.shape).astype("f")
        hit = scene.run(o, ray, output=1)
        mask = hit["primID"] >= 0
        p = o - ray * (-hit["tfar"][:, None])
        im = np.zeros((w * w, 4), np.uint8)
        for j, (_, v, f, cuts, label) in enumerate(bindings):
            m = mask & (hit["geomID"] == j)
            if not m.any():
                continue
            ids = hit["primID"][m]
            u, b = hit["u"][m], hit["v"][m]
            attr = np.einsum("ij,ijk->ik", np.c_[1 - u - b, u, b], v[f[ids], 3:])
            face = norm(hit["Ng"][m])
            n = norm(attr[:, :3])
            bad = (n * face).sum(1) < 0.73
            n[bad] = face[bad]
            # Match the plane normals used in the real-time viewer.
            axis = np.argmax(np.abs(face), axis=1)
            row = np.arange(len(axis))
            flat = np.abs(face[row, axis]) >= np.cos(np.deg2rad(2))
            flat &= np.ptp(v[f[ids], axis[:, None]], axis=1) <= 0.02
            n[flat] = 0
            n[flat, axis[flat]] = np.sign(face[flat, axis[flat]])
            bright = np.full(len(n), 0.54)
            ps = (p[m] + 0.01 * face).astype("f")
            for light, g in [
                ([-0.65, 0.72, 0.95], 0.51),
                ([0.78, 0.32, 0.54], 0.20),
                ([0, -1, 0.24], 0.09),
            ]:
                l = norm(np.array(light))
                lit = scene.run(ps, np.broadcast_to(l, ps.shape).astype("f")) < 0
                bright += g * np.maximum(0, n @ l) * lit
            im[m, 0] = 1 + np.array(label)[np.searchsorted(cuts, attr[:, 3])]
            im[m, 1] = np.clip(np.round(bright * 150), 0, 255)
            im[m, 3] = 255
        for rect, tex in [(sheet, False), (photo, True)]:
            xx, yy, h, sx, sy = rect
            if d["family"] in ("space-age", "brutalist", "greco-roman"):
                h -= 0.15
            if not tex:
                h -= 0.05
            t = (o[:, 2] - h) / z[2]
            uv = (o[:, :2] - t[:, None] * z[:2] - [xx, yy]) / [sx, -sy] + 0.5
            m = (~mask | (t < hit["tfar"])) & (uv.min(1) >= 0) & (uv.max(1) < 1)
            im[m] = [255, 0, 0, 255]
            if tex:
                im[m] = np.c_[np.full(m.sum(), 254), uv[m] * 255, np.full(m.sum(), 255)]
        Image.fromarray(im.reshape(w, w, 4)).save("out/" + k + str(idx) + ".png")
    print(k, flush=True)


if __name__ == "__main__":
    for d in json.load(open("data.json"))["designs"]:
        if d["family"] in sys.argv[1:]:
            try:
                build(d)
            except Exception:
                raise
