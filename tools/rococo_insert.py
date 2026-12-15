# SPDX-License-Identifier: MIT
"""Build one bonded Rococo insert. The stock standard back stays separate."""

import argparse
from pathlib import Path
from io import BytesIO
from hashlib import sha256
from zipfile import ZipFile, ZIP_DEFLATED
import manifold3d as md
import numpy as np
import shapely as sh
from back_registry import verify, require, SHARED, read
from edge_shields import block, export_body, member
from export_kumiko_shared_fronts import read_parts
from kumiko_trials import solid
from standard_loading import loading
from space_age_native import slice_project, project, TEMPLATE
from space_age_fit import loading as motion, arrays
from check_native_pairs import mesh, paths, commands, digest


def build(out, data):
    out.mkdir(exist_ok=True)
    k = read_parts((SHARED / "kumiko-standard/K1-Front.3mf").read_bytes())[0]
    ref = solid(k["vertices"], k["faces"])
    # narrow ends and full wall around the socket and guide positions
    base = block(-43.65, -28.1, 0, 43.75, 28.1, 2.3)
    for x in (-30, 0, 30):
        base += block(x - 6.3, -31.15, 0, x + 6.3, 31.15, 2.3)
    base += block(-35, -30.45, 0, 35, 30.45, 2.3)
    # Limit stock near sockets to that present in K1
    for y in (-29, 29):
        region = block(-35, y - 2.5, 0, 35, y + 2.5, 2.3)
        tools = region - ref
        require(abs((tools - base).volume()) < 1e-8, "socket stock")
        base -= tools
    opening = block(-23, -22, -1, 34, 22, 0.62)
    opening += md.Manifold.hull_points(
        [
            (5.5 + sx * w, sy * h, z)
            for w, h, z in [(28.5, 22, 0.60), (30.3, 23.8, 2.4)]
            for sx in (-1, 1)
            for sy in (-1, 1)
        ]
    )
    base -= opening

    require(len(base.decompose()) == 1, "insert shell")
    raw = member(data["pairs"]["greco-roman-G04"], "Front")
    payload = export_body(out, "Rococo", raw, base)
    path = out / "Rococo.3mf"
    with ZipFile(BytesIO(payload)) as src, ZipFile(path, "w", ZIP_DEFLATED) as dest:
        for n in src.namelist():
            d = src.read(n)
            if n == "3D/3dmodel.model":
                d = d.replace(b"Stone", b"Color 1").replace(b"#DED8C8FF", b"#9B9EA0FF")
                require(
                    sha256(d).hexdigest()
                    == data["rococo_insert"]["insert_model_sha256"],
                    "insert XML",
                )
            dest.writestr(n, d)
    require(path.is_file() and base.genus() == 1, "aperture")
    require(abs((base ^ loading()).volume()) < 1e-8, "swept room")
    return path


def pair(v, f, b, g):
    front = solid(v + [0, 0, 6.4], f)
    back = solid(b, g)
    require(
        all(
            abs((front.translate((0, 0, gap)) ^ back).volume()) < 1e-8
            for gap in [0, 0.05, 0.10]
        ),
        "seat",
    )
    space = dict(sheet=[np.array([-43.0, -27.0, 6.4]), np.array([43.0, 27.0, 6.4])])
    require(not any(motion("Rococo", b, g, front, back, space, 0)), "motion")
    # Entire ring at the film-side face. This covers both 4 and 7 mm offsets
    # continuously through 40 degrees at Z 0.01, even with 0.15 play and 0.45 recession.
    for degrees, depth in [(15, 1.20 + 0.10), (40, 0.45)]:
        reach = 0.15 + (depth + 0.01) * np.tan(np.deg2rad(degrees))
        require(reach < 0.54, "ray displacement")
    for z in (0.01, 0.30, 0.58):
        loops = sorted(
            (sh.Polygon(a) for a in front.slice(z + 6.4).to_polygons()),
            key=lambda a: -a.area,
        )
        land = loops[0]
        for loop in loops[1:]:
            land = land.difference(loop)
        required = sh.box(-43.54, -27.54, 43.54, 27.54) - sh.box(
            -23.46, -22.46, 34.46, 22.46
        )
        require((required - land).area < 1e-7, "border barrier")


def native(out, standard, exe, src):
    folder = out / "Insert"
    folder.mkdir()
    cfg = read(TEMPLATE)
    settings = dict(
        layer_height="0.08",
        initial_layer_print_height="0.2",
        enable_support="0",
        wall_generator="arachne",
        enable_arc_fitting="0",
        sparse_infill_density="15%",
        sparse_infill_pattern="gyroid",
        wall_loops="3",
        elefant_foot_compensation="0",
    )
    data, _ = project(
        src.read_bytes(),
        "Rococo",
        "Insert",
        cfg,
        [cfg["printer_settings_id"]],
        review=settings,
    )
    slice_project(folder, data, exe)
    require(
        digest(standard / "input.3mf")
        == read(SHARED / "Native.json")["standard"]["project_digest"],
        "standard project",
    )
    v, f, o, e = mesh(folder, src)
    pair(v, f, *mesh(standard, standard / "surface.3mf")[:2])
    raw, layers = paths(folder, o[:2], model_only=True)
    commands(raw, False)
    for line in (folder / "slice.log").read_text().splitlines():
        if "[warning]" in line or "[error]" in line:
            require(
                any(
                    w in line
                    for w in (
                        "Invalid T command (T65535)",
                        "glfw_callback",
                        "glfwInit return error",
                    )
                ),
                line,
            )
    require(len(layers) == 27 and "FEATURE: Support" not in raw, "layer count")
    for x in (-30, 30):
        for y in (-29, 29):
            d = {
                z: sh.distance(sh.Point(x, y), lines).min()
                for z, lines in layers.items()
            }
            require(
                min(v for z, v in d.items() if z < 1.90) > 1.40
                and [z for z, v in d.items() if v < 0.40]
                == [1.96, 2.04, 2.12, 2.20, 2.28],
                "socket paths",
            )
    require(
        digest(folder / "input.3mf") == read(SHARED / "Rococo.json")["insert_project"],
        "insert project",
    )
    print("Native vertex error", e, "project", digest(folder / "input.3mf"))


if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("folder", type=Path)
    p.add_argument("--standard", type=Path, help="validated native standard job")
    p.add_argument("--studio")
    args = p.parse_args()
    require(bool(args.standard) == bool(args.studio), "both native arguments required")
    src = build(args.folder, verify())
    pair(*arrays(src), *arrays(SHARED / "standard/Back.3mf"))
    if args.studio:
        native(args.folder, args.standard, args.studio, src)
