# SPDX-License-Identifier: MIT
"""Re-seat the five remaining architectural fronts on the standard back."""
import json
from zipfile import ZipFile
import numpy as np
import manifold3d as md

from back_registry import require, SHARED
from mesh_io import mesh, member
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


REVISED = ("G04", "G03", "G06", "G07", "G08")


def registered(data, fid):
    """Work with the entry at negative X and the front face of the photo at Z=0."""
    row = data["pairs"]["greco-roman-" + fid]
    raw = member(row, "Front")
    a = row["assembly"]
    pose = np.array(a["Back_print_to_assembly_matrix"], dtype=float)
    pose[:2, 3] = a["film_center_xy_mm"]
    pose[2, 3] = 0
    body = solid(*mesh(raw)).transform(np.linalg.inv(pose)[:3])
    return raw, body, pose


def tooling(data):
    _, arcade, _ = registered(data, "G03")
    fill = box(-36.4, 28.55, 0, -31.6, 31.45, 5.2) - arcade
    _, donor, _ = registered(data, "G01")
    socket = box(27.5, 27.65, -.02, 32.5, 30.4, 2.1) - donor
    locator = box(-2.6, -30.7, -.02, 2.6, -27.5, 1.3) - donor
    return fill, socket, locator


def corinthian(body):
    """Widen the outer shafts, preserving the carved face and inner arch."""
    surface = body.to_mesh64()
    v = surface.vert_properties.copy()
    x, y, z = v.T
    r = np.abs(y)
    shaft = np.clip((r-25)/4, 0, 1) * np.clip((36-r)/4, 0, 1)
    relief = np.clip((10-z)/2, 0, 1) * np.clip((30-x)/6, 0, 1)
    v[:, 1] += np.sign(y) * shaft * relief * 1.65
    v[:, 0] -= .95 * np.clip((-x-40)/3.2, 0, 1)
    return solid(v, surface.tri_verts)


def fit(data, fid, tools):
    raw, before, pose = registered(data, fid)
    if fid == "G03":
        before = remodel(raw)[1]
    fill, socket, locator = tools
    body = before
    for x in (-1, 1):
        for y in (-1, 1):
            body += fill.translate((34+30*x, -30+28.6*y, 0))
    if fid == "G04":
        body = corinthian(body)
    if fid == "G06":
        # The old outside wall left only 0.16 mm beside one lower socket.
        surface = body.to_mesh64()
        v = surface.vert_properties.copy()
        x, y, _ = v.T
        foot = np.clip((-x-20)/6, 0, 1) * np.clip((np.abs(y)-27)/3, 0, 1)
        v[:, 1] += .48 * np.sign(y) * foot
        body = solid(v, surface.tri_verts)
    for x in (-60, 0):
        for y in (-58, 0):
            body -= socket.translate((x, y, 0))
    return raw, before, (body-locator).transform(pose[:3]), pose


def check(fid, before, front, back):
    require(front.status() == md.Error.NoError and len(front.decompose()) == 1, fid)
    for obstacle in (back, box(-150, -27.15, -1.2, 43.15, 27.15, 0)):
        hit = front ^ obstacle
        require(hit.status() == md.Error.NoError and abs(hit.volume()) < .001, fid + " interference")
    sheet = md.CrossSection.square((86, 54)).translate((-43, -27))
    new, old = front.project(), before.project()
    change = ((new-old) ^ sheet).area() + ((old-new) ^ sheet).area()
    exposed = (back.project()-new-sheet).area()
    print(fid, "aperture change", change, "exterior back", exposed, flush=True)
    require(abs(change) < .15 and abs(exposed) < .15, fid + " masking")
    if fid == "G04":
        require((back.project().offset(.25, md.JoinType.Round)-new-sheet).area() < .001,
                "G04 outside rails")


def build(data, folder, fid, tools, back):
    from mesh_io import stable_front, write_front_3mf as write
    raw, before, body, pose = fit(data, fid, tools)
    # Check the wall outside the cavity and the ceiling above the forks.
    # Start above the shallow rear glue relief on Corinthian Arch.
    local = body.transform(np.linalg.inv(pose)[:3])
    for x in (-30, 30):
        for y in (-29, 29):
            socket = tools[1].translate((x-30, y-29, 0))
            wall = box(x-2.55, y-1.6, .12, x+2.55, y+1.6, 1.90)
            roof = box(x-2.15, y-1.2, 1.90, x+2.15, y+1.2, 2.30)
            missing = ((wall + roof) - socket) - local
            require(missing.status() == md.Error.NoError and abs(missing.volume()) < .001,
                    fid + " socket stock")
    obj = body.to_mesh64()
    v, f = stable_front(obj.vert_properties.copy(), obj.tri_verts.astype(int), studio=True)
    output = write(folder, fid, raw, v, f)
    front = solid(*mesh(output)).transform(np.linalg.inv(pose)[:3])
    check(fid, before, front, back)
    return output, np.round(np.ptp(v, axis=0), 1)


def package(data, site, folder, write_zip):
    from hashlib import sha256
    import os
    from pathlib import Path
    from normalize_downloads import greco_settings
    from pack_notes import notes
    from stl_from_3mf import stl_from_3mf
    dl = site / "downloads"
    catalog = json.loads((dl / "catalog.json").read_text())
    frames = site / "greco-roman/frames.json"
    gallery = json.loads(frames.read_text())
    from verify_shared_backs import read_model
    back = member(data["pairs"]["greco-roman-G01"], "Back")
    reference = read_model(SHARED / "standard/Back.3mf")
    require(all(np.array_equal(a,b) for a,b in zip(mesh(back), reference)), "standard master")
    back_stl = stl_from_3mf(back)

    cache_env = os.environ.get("PAGES_ARCHIVE_CACHE")
    cache_dir = Path(cache_env) / "arcade" if cache_env else None
    code_sig = sha256(
        b"".join(
            (Path(__file__).resolve().parent / name).read_bytes()
            for name in ("arcade.py", "mesh_io.py", "stl_from_3mf.py", "kumiko_trials.py")
        )
    ).hexdigest()
    common_sig = [
        code_sig,
        data["backs"]["standard"]["source"],
        data["pairs"]["greco-roman-G01"]["members"][0],
        data["pairs"]["greco-roman-G03"]["members"][0],
    ]

    built = {}
    missing = []
    cache_paths = {}
    for fid in REVISED:
        if cache_dir:
            key = sha256(
                json.dumps([fid, data["pairs"]["greco-roman-" + fid]["members"][0], common_sig]).encode()
            ).hexdigest()[:24]
            cpath = cache_dir / f"{fid}-{key}.zip"
            cache_paths[fid] = cpath
            if cpath.is_file():
                try:
                    with ZipFile(cpath) as cz:
                        built[fid] = (
                            cz.read("Front.3mf"),
                            cz.read("Front.stl"),
                            np.array(json.loads(cz.read("size.json"))),
                        )
                    print(fid, "restored from cache", flush=True)
                    continue
                except (OSError, KeyError, ValueError):
                    pass
        missing.append(fid)

    if missing:
        carrier = solid(*mesh(back)).translate((0, 0, -6.4))
        tools = tooling(data)
        for fid in missing:
            front, size = build(data, folder, fid, tools, carrier)
            front_stl = stl_from_3mf(front)
            cpath = cache_paths.get(fid)
            if cpath:
                cpath.parent.mkdir(parents=True, exist_ok=True)
                tmp = cpath.with_suffix(".tmp")
                write_zip(tmp, [
                    ("Front.3mf", front),
                    ("Front.stl", front_stl),
                    ("size.json", json.dumps(size.tolist()).encode()),
                ])
                tmp.replace(cpath)
            built[fid] = (front, front_stl, size)

    updated = {}
    for fid in REVISED:
        row = next(r for r in catalog["designs"] if r["key"] == "greco-roman-" + fid)
        frame = next(r for r in gallery if r["id"] == fid)
        front, front_stl, size = built[fid]
        row.update(back_type="standard", revision="one-v1")
        frame.update(back_type="standard", size=size[:2].tolist(), depth=round(float(size[2])+6.4, 1))
        settings = greco_settings(row)
        text = notes(row["title"], "greco-roman", "universal", True, 1, settings, frame["loading"])
        text += ("\nUse this revised front with the triangular locator on the standard back. "
                 "The wide film margin faces " + frame["wide_white_border"] + ".\n")
        files = [("Universal/Front.3mf", front), ("Universal/Back.3mf", back),
                 ("STL/Front.stl", front_stl), ("STL/Back.stl", back_stl),
                 ("PRINT-SETTINGS.json", json.dumps(settings, indent=2).encode()),
                 ("README.txt", text.encode())]
        write_zip(dl / row["portable"], files)
        for name, payload in files:
            updated[frame["slug"] + "/" + name] = payload
        for label, view in frame["views"].items():
            path = site / "greco-roman" / view["src"]
            path.write_bytes((SHARED / "architecture" / path.name).read_bytes())
            if label == "Front":
                cut = path.with_name(path.stem + "-cut.webp")
                cut.write_bytes((SHARED / "architecture" / cut.name).read_bytes())
            view["sha256"] = sha256(path.read_bytes()).hexdigest()
            view.pop("source_render_sha256", None)
    group = catalog["collections"]["greco-roman"]
    archive = dl / group["portable"]["url"]
    with ZipFile(archive) as z:
        require(updated.keys() <= set(z.namelist()), "collection membership")
        other = [(n, z.read(n)) for n in z.namelist() if n not in updated]
    write_zip(archive, other + list(updated.items()))
    group["portable"]["bytes"] = archive.stat().st_size
    group["revision"] = "one-v1"
    frames.write_text(json.dumps(gallery, indent=2))
    (dl / "catalog.json").write_text(json.dumps(catalog, indent=2))
