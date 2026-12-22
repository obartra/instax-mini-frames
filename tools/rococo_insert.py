# SPDX-License-Identifier: MIT
"""Build the shared bonded Rococo insert mat for the stock standard back."""

from hashlib import sha256
from io import BytesIO
from zipfile import ZIP_DEFLATED, ZipFile

import manifold3d as md

from back_registry import SHARED, require
from export_kumiko_shared_fronts import read_parts
from kumiko_trials import solid
from mesh_io import block, export_body, member
from standard_loading import loading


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
