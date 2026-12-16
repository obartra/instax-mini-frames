# SPDX-License-Identifier: MIT
"""Re-seat Colosseum Arcade on the unchanged Greco-Roman carrier."""
from io import BytesIO
import json
from zipfile import ZipFile
import numpy as np
import manifold3d as md

from back_registry import require
from consolidate_pairs import mesh, member, check_carrier
from kumiko_trials import solid


def box(x, y, z, X, Y, Z):
    return md.Manifold.cube((X-x, Y-y, Z-z)).translate((x, y, z))


def remodel(raw):
    v, f = mesh(raw)
    original = solid(v, f)
    # Reuse one original tapered socket. Its stop is 4.7 mm above the seat.
    cavity = box(-36.4, 28.55, 0, -31.6, 31.45, 5.2) - original
    require(abs(cavity.volume() - 44.0297142857143) < 1e-6, "arcade socket profile")
    # Move the plinth below the sill only. The bottom of the arch is at -22.365.
    v[:, 1] -= 1.6 * np.clip((-v[:, 1]-24)/4.8, 0, 1)
    body = solid(v, f)
    for x in (-34, -8, 8, 34):
        body += box(x-2.3, 28.7, 0, x+2.3, 31.3, 4.8)
    for x in (-30, 30):
        for y in (-28.6, 28.6):
            body -= cavity.translate((x+34, y-30, 0))
            region = box(x-2.75, y-1.8, 0, x+2.75, y+1.8, 5.3)
            require(abs((region-body).volume()-cavity.volume()) < 1e-7, "socket enclosure")
    return original, body


def build(data, folder):
    from edge_shields import stable_front, write
    raw = member(data["pairs"]["greco-roman-G03"], "Front")
    donor = member(data["pairs"]["greco-roman-G04"], "Back")
    old, body = remodel(raw)
    obj = body.to_mesh64()
    v, f = stable_front(obj.vert_properties.copy(), obj.tri_verts.astype(int), studio=True)
    output = write(folder, "Colosseum Arcade", raw, v, f)
    front = solid(*mesh(output))
    back, sweep = check_carrier(donor)
    back = back.translate((0, 0, -3.6))
    sweep = sweep.translate((0, 0, -3.6))
    require(len(front.decompose()) == 1 and len(back.decompose()) == 1, "disconnected")
    for test in (back, sweep):
        hit = test ^ front
        require(hit.status() == md.Error.NoError and abs(hit.volume()) < 1e-7, "arcade collision")
    picture = md.CrossSection.square((62, 46)).translate((-38, -23))
    before, after = old.project(), front.project()
    delta = ((before-after) ^ picture).area() + ((after-before) ^ picture).area()
    require(abs(delta) < .1, "arch changed")
    require((back.project()-after).area() < .01, "carrier visible")
    for x in (-30, 30):
        for y in (-28.6, 28.6):
            roof = box(x-2.15, y-1.2, 4.71, x+2.15, y+1.2, 5.21)
            require((roof-front).volume() < 1e-7, "socket roof")
    print("Arcade aperture delta mm2", delta, "height", np.ptp(v[:, 1]), flush=True)
    return output, donor


def package(data, site, folder, write_zip):
    from normalize_downloads import greco_settings
    from pack_notes import notes
    from stl_from_3mf import stl_from_3mf
    from hashlib import sha256
    dl = site / "downloads"
    catalog = json.loads((dl / "catalog.json").read_text())
    frames = site / "greco-roman/frames.json"
    gallery = json.loads(frames.read_text())
    row = next(r for r in catalog["designs"] if r["key"] == "greco-roman-G03")
    frame = next(r for r in gallery if r["id"] == "G03")
    front, back = build(data, folder)
    row.update(back_type="greco-roman", revision="arcade-v2")
    frame.update(back_type="greco-roman", size=[130.5, 64.7])
    settings = greco_settings(row)
    text = notes(row["title"], "greco-roman", "universal", True, 1, settings, "left")
    text += "\nUse the revised arcade front only. The wide film margin faces right.\n"
    files = [("Universal/Front.3mf", front), ("Universal/Back.3mf", back),
             ("STL/Front.stl", stl_from_3mf(front)), ("STL/Back.stl", stl_from_3mf(back)),
             ("PRINT-SETTINGS.json", json.dumps(settings, indent=2).encode()),
             ("README.txt", text.encode())]
    write_zip(dl / row["portable"], files)
    group = catalog["collections"]["greco-roman"]
    archive = dl / group["portable"]["url"]
    prefix = "colosseum-arcade/"
    with ZipFile(archive) as z:
        other = [(n, z.read(n)) for n in z.namelist() if not n.startswith(prefix)]
        require(len(z.namelist())-len(other) == len(files), "Arcade membership")
    write_zip(archive, other + [(prefix+n, raw) for n, raw in files])
    group["portable"]["bytes"] = archive.stat().st_size
    group["revision"] = "arcade-v2"
    for view in frame["views"].values():
        path = site / "greco-roman" / view["src"]
        view["sha256"] = sha256(path.read_bytes()).hexdigest()
        view.pop("source_render_sha256", None)
    frames.write_text(json.dumps(gallery, indent=2))
    (dl / "catalog.json").write_text(json.dumps(catalog, indent=2))
