# SPDX-License-Identifier: MIT
"""Inspect P2S slices and native model round trips. Never send commands to a printer."""

import argparse
import re
from pathlib import Path
from zipfile import ZipFile
import xml.etree.ElementTree as ET
from hashlib import sha256
import numpy as np
import shapely as sh
from back_registry import SHARED, read, require, space_age_files
from check_p2s_paths import paths, check_kumiko
from check_space_age_paths import first_layer
from space_age_precision import issues, arrays, solid
from space_age_fit import place, film, loading


def commands(raw, two):
    lines = [s.partition(";")[0].strip() for s in raw.splitlines()]
    tools = [l for l in lines if re.fullmatch(r"T\d+", l)]
    require(
        tools == ["T0", "T0"] + (["T1"] if two else []) + ["T65535"], "tool sequence"
    )
    end = lines.index("T65535")
    require(
        lines[end - 1 : end + 3]
        == ["M620 S65535", "T65535", "G150.1 F8000", "M621 S65535"],
        "unload",
    )
    require(
        raw.rfind("; Z_HEIGHT:")
        < raw.rfind("; FEATURE: Custom")
        < raw.rfind("\nT65535\n"),
        "unload order",
    )
    if two:
        require(
            lines.index("M620 S1A") < lines.index("T1") < lines.index("M621 S1A") < end,
            "color change",
        )


def mesh(folder, source):
    v, f = arrays(source)
    with ZipFile(folder / "native.3mf") as z:
        data = z.read("3D/Objects/object_1.model")
        xml = ET.fromstring(z.read("Metadata/model_settings.config"))
        shift = np.array(
            [
                float(xml.find(f'.//metadata[@key="source_offset_{a}"]').get("value"))
                for a in "xyz"
            ]
        )
        root = ET.fromstring(z.read("3D/3dmodel.model"))
        transforms = []
        for node in ("component", "item"):
            (item,) = root.findall(".//{*}" + node)
            t = np.fromstring(item.get("transform"), sep=" ")
            require(np.array_equal(t[:9], np.eye(3).ravel()), "rotation")
            transforms.append(t[9:])
    if folder.name == "C1":
        from native_back_mesh import C1_ORIGIN

        shift -= C1_ORIGIN
    u = np.array(
        re.findall(rb'<vertex x="([^"]+)" y="([^"]+)" z="([^"]+)"', data), "f"
    ).astype(float)
    g = np.array(re.findall(rb'<triangle v1="(\d+)" v2="(\d+)" v3="(\d+)"', data), int)
    require(len(g) == len(f) and len(u) == len(v) and np.array_equal(f, g), "facets")
    require(
        not len(issues(u, g)[0]) and len(solid(u, g).decompose()) == 1,
        "native contacts",
    )
    error = float(np.linalg.norm(u + shift - v, axis=1).max())
    require(error < 2e-5, "native shift")
    offset = sum(transforms) - shift
    require(abs(v[:, 2].min() + offset[2]) < 2e-5, "bed")
    return u + shift, g, offset, error


def inspect(folder, source, key):
    u, g, offset, error = mesh(folder, source)
    raw, layers = paths(folder, offset[:2], model_only=True)
    commands(raw, False)
    require(
        all(abs(z - first_layer(key) - i * 0.08) < 1e-4 for i, z in enumerate(layers)),
        "layer pitch",
    )
    require(
        layers
        and all(
            np.all(
                (sh.total_bounds(t) + np.tile(offset[:2], 2) >= 0)
                & (sh.total_bounds(t) + np.tile(offset[:2], 2) <= 256)
            )
            for t in layers.values()
        ),
        "bed limits",
    )
    result = dict(
        layers=len(layers), facets=len(g), max_vertex_error_mm=round(error, 9)
    )
    if key in ("C1", "R03-fitted", "standard"):
        magnets = (
            [(-12, 20), (12, 20), (0, -20)]
            if key == "R03-fitted"
            else [(-36, -18), (-36, 18), (36, 0)]
        )
        radii = [
            min(
                sh.distance(sh.Point(x, y), t).min()
                for z, t in layers.items()
                if z <= 3
            )
            for x, y in magnets
        ]
        require(min(radii) > 3.29, key + " magnet")
        if key == "standard":
            for y in (-27.55, 27.55):
                points = sh.points(np.linspace(-5, 5, 51), np.full(51, y))
                for z in np.round(5.24 + np.arange(15) * 0.08, 2):
                    require(
                        sh.distance(points[:, None], layers[z]).min(axis=1).max()
                        < 0.02,
                        "standard rail",
                    )
        result["magnet_path_radii_mm"] = np.round(radii, 4).tolist()
    else:
        render = next(
            r
            for r in read("catalog/space-age-renders.json")["frames"]
            if r["id"] == key
        )
        row = read("catalog/back-registry.json")["pairs"]["space-age-" + key]
        poses = render["print_to_installed_transforms_world_y_up"]
        pose = np.linalg.inv(poses["Back"]) @ poses["Front"]
        b, h, _, _ = mesh(
            folder.parent / row["back"], back_path(folder.parent, row["back"])
        )
        result["intersection_mm3"] = round(
            (solid(place(u, pose), g) ^ solid(b, h)).volume(), 9
        )
        if row["back"] == "R03-fitted":
            centers = [(-40.75, -26), (-37.75, -18.5), (29.75, -38), (32.75, -30.5)]
        else:
            centers = (
                [(x, y) for x in (-30, 30) for y in (-29, 29)]
                if row["back"] == "standard"
                else [(48.25, -17), (50.75, -11.5), (51.75, 18.5), (53.75, 2.5)]
            )
        roofs = []
        for x, y in centers:
            center = (np.linalg.inv(pose) @ [x, y, 8, 1])[:3]
            ztop = center[2] + offset[2]
            distances = [
                (z, sh.distance(sh.Point(center[:2]), t).min())
                for z, t in layers.items()
                if z <= ztop + 0.86
            ]
            roofs.append(
                [round(float(ztop), 3), [z for z, d in distances if d < 0.4][:5]]
            )
        require(
            all(len(z) >= 4 and 0.3 < z[0] - v < 0.5 for v, z in roofs),
            key + " blind socket",
        )
        result["roof_start_mm"] = [z[0] for v, z in roofs]
        inv = np.linalg.inv(poses["Back"])
        axis = int(
            np.argmin(inv[:2, :2] @ {"left": [-1, 0], "bottom": [0, -1]}[row["entry"]])
        )
        result["loading_mm3"] = loading(
            key, b, h, solid(place(u, pose), g), solid(b, h), film(render, inv), axis
        )
        require(
            not any(result["loading_mm3"]) and not result["intersection_mm3"],
            key + " installed",
        )
    return result


def back_path(root, key):
    if key == "C1":
        return space_age_files("R07", key)["Back"]
    return root / key / "surface.3mf"


def digest(path):
    # Ignore ZIP container timestamps and compression settings.
    with ZipFile(path) as archive:
        return sha256(
            b"".join(archive.read(name) for name in sorted(archive.namelist()))
        ).hexdigest()


def validate(folder, key, result, expected):
    diagnostics = (folder / "slice.log").read_text()
    for line in diagnostics.splitlines():
        if "[error]" in line or "[warning]" in line:
            require(
                any(
                    word in line
                    for word in (
                        "Invalid T command (T65535)",
                        "glfw_callback",
                        "glfwInit return error",
                    )
                ),
                key + " " + line,
            )
    result["project_digest"] = digest(folder / "input.3mf")
    require(result == expected[key], key + " native replay")
    print(key, "passed", flush=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("root", type=Path)
    parser.add_argument("fronts", type=Path)
    parser.add_argument("ids", nargs="*")
    args = parser.parse_args()
    root = args.root
    expected = read(SHARED / "Native.json")
    keys = args.ids or list(expected)
    if any(k.startswith("K") for k in keys):
        check_kumiko(root)
    for key in keys:
        folder = root / key
        if key.startswith("K"):
            raw, layers = paths(folder, [128, 128])
            commands(raw, True)
            radius = min(
                sh.distance(sh.Point(x, y), t).min()
                for x in (-30, 30)
                for y in (-29, 29)
                for z, t in layers.items()
                if z < 1.9
            )
            result = dict(
                layers=len(layers), minimum_socket_radius_mm=round(float(radius), 4)
            )
        else:
            source = (
                args.fronts / (key + "-Front.3mf")
                if key.startswith("R") and len(key) == 3
                else back_path(root, key)
            )
            result = inspect(folder, source, key)
        validate(folder, key, result, expected)
