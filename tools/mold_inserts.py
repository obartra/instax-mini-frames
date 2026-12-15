# SPDX-License-Identifier: MIT
"""Nominal flexible casting tools. No back, front or release is rewritten."""

import argparse
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path
from zipfile import ZipFile

from back_registry import ROOT, SHARED, geometry, require, verify

# Permanent tooling station assignments. Never derive from collection order.
STATIONS = [
    "standard",
    "G03-existing-fitted",
    "G04-existing-fitted",
    "Thin-Shared",
    "legacy-K1",
    "legacy-K2",
    "legacy-K3",
    "legacy-K4",
    "legacy-K5",
    "legacy-K8",
    "rococo-acanthus-gallery",
    "rococo-landscape-oval",
    "rococo-floral-corners",
    "rococo-canted-octagon",
    "rococo-segmental-arch",
    "rococo-botanical-garland",
    "rococo-cushion-cartouche",
    "rococo-portrait-oval",
    "D1",
    "CO-R3",
    "C1",
    "R03-fitted",
]
HELD = {
    "rococo-canted-octagon": "released boundary invalid",
    "rococo-botanical-garland": "intersecting cavity surfaces",
    "rococo-portrait-oval": "intersecting cavity surfaces",
}


def keys(code):
    i = STATIONS.index(code)
    return [
        (-60, -58),
        (60, -58),
        (-60, 58),
        (
            (60, (i - 20) * 10)
            if i >= 20
            else (-45 + 10 * (i % 10), 59 if i >= 10 else -59)
        ),
    ]


def sources(data, releases, studies):
    for code in STATIONS:
        if code in HELD:
            continue
        if code in ("D1", "CO-R3"):
            if not studies:
                continue
            name = code + ".3mf"
            raw = (studies / name).read_bytes()
            with ZipFile(BytesIO(raw)) as z:
                digest = sha256(z.read("3D/3dmodel.model")).hexdigest()
            require(digest == data["edge_studies"]["model_xml_sha256"][name], code)
            yield code, raw
            continue
        if code in ("C1", "R03-fitted"):
            raw = (SHARED / "space-age" / (code + ".3mf")).read_bytes()
            require(sha256(raw).hexdigest() == data["backs"][code]["source"], code)
            yield code, raw
            continue
        if code == "standard":
            raw = (SHARED / "standard/Back.3mf").read_bytes()
        else:
            url = next(
                r["downloads"][0] for r in data["pairs"].values() if r["back"] == code
            )
            if url.startswith("https:"):
                if not releases:
                    continue
                source = releases / Path(url).name
            else:
                source = ROOT / "website/downloads" / url
            with ZipFile(source) as z:
                raw = z.read("Universal/Back.3mf")
        require(geometry(raw) == data["backs"][code]["mesh"], code)
        yield code, raw


def make(code, raw, folder, template):
    import manifold3d as md
    import numpy as np
    from igl.copyleft import cgal
    from edge_shields import block, parts, solid, write

    ((v, f),) = parts(raw)
    ceiling = 26 if code == "R03-fitted" else 18
    center = np.r_[(v.max(0)[:2] + v.min(0)[:2]) / 2, 0.0]
    require(
        v[:, 2].min() == 0
        and v[:, 2].max() <= ceiling - 6
        and np.max(abs(v - center)) < 54,
        code + " stock",
    )
    contacts = cgal.remesh_self_intersections(v, f, detect_only=True)[2]
    if len(contacts):
        require((v[f[contacts], 2] == 0).all(), code + " off-plane intersection")
    master = solid(v, f).translate(-center)
    require(len(master.decompose()) == 1, code + " split master")
    # A rear-open blind recess leaves an isolated positive core. Each must
    # reach the rear parting plane and join the same lid, including lettering.
    seam = {
        "CO-R3": 0.1,
        "G04-existing-fitted": 1.0,
        "D1": 1.0,
        "Thin-Shared": 1.0,
        "C1": 1.0,
        "R03-fitted": 1.0,
    }.get(code, 0.0)
    blank = block(-68, -66, seam, 68, 66, ceiling)
    lid = block(-68, -66, -8, 68, 66, seam)
    pieces = sorted((blank - master).decompose(), key=lambda p: -p.volume())
    cavity, *cores = pieces
    # A nonplanar base can isolate slivers below the split. Give every
    # such region to the opposing half and require it to connect there.
    if seam:
        lid, *islands = sorted((lid - master).decompose(), key=lambda p: -p.volume())
        for island in islands:
            require(
                island.volume() > 0 and abs(island.bounding_box()[5] - seam) < 1e-8,
                "island",
            )
            cavity += island
    for p in cores:
        require(
            p.volume() > 0 and abs(p.bounding_box()[2] - seam) < 1e-8,
            code + " captive island",
        )
        lid += p
    magnets = [
        p
        for p in cores
        if np.allclose(
            np.subtract(p.bounding_box()[3:5], p.bounding_box()[:2]),
            [6.3, 6.3],
            atol=0.01,
        )
    ]
    require(len(magnets) == 3, code + " magnet cores")
    for x, y in keys(code):
        pin = md.Manifold.cylinder(3, 4, 2.5, quality=48).translate((x, y, seam))
        lid += pin
        cavity -= pin
    record = dict(
        split_z_mm=seam,
        ceiling_mm=ceiling,
        station=STATIONS.index(code) + 1,
        source_mesh=geometry(raw),
        source_to_tool_translation_mm=(-center).tolist(),
        source_plane_contact_pairs=len(contacts),
        magnet_core_bounds_mm=[list(p.bounding_box()) for p in magnets],
        key_xy_mm=keys(code),
    )

    def save(body, name):
        require(
            body.status() == md.Error.NoError and len(body.decompose()) == 1,
            code + " tool solid",
        )
        m = body.to_mesh64()
        a, b = m.vert_properties, m.tri_verts.astype(int)
        require(
            not len(cgal.remesh_self_intersections(a, b, detect_only=True)[2]),
            code + " " + name + " intersections",
        )
        payload = write(folder, code + "-" + name, template, a, b)
        ((u, g),) = parts(payload)
        require(np.array_equal(u, a) and np.array_equal(g, b), code + " serialization")
        record[name + "_sha256"] = sha256(payload).hexdigest()
        return solid(u, g)

    cavity = save(cavity, "Cavity")
    lid = save(lid, "Lid")
    # A witness disc inside every other station's pin must meet solid
    # cavity stock at closure. This is a nominal mismatch check only.
    import shapely as sh

    def section(body):
        rings = [sh.Polygon(loop) for loop in body.slice(1.5).to_polygons()]
        return sh.symmetric_difference_all(rings)

    cap, base = section(lid), section(cavity)
    for other in STATIONS:
        for xy in keys(other)[-1:]:
            disc = sh.Point(xy).buffer(2)
            if other == code:
                require(cap.contains(disc) and base.disjoint(disc), "key opening")
            else:
                require(base.contains(disc), "cross-key obstruction")
    require(base.contains(sh.Point(60, 58).buffer(2)), "reversed lid")
    full = block(-68, -66, -8, 68, 66, ceiling)
    restored = (full - cavity) - lid
    for name, body in [
        ("overlap", lid ^ cavity),
        ("extra", restored - master),
        ("missing", master - restored),
    ]:
        require(body.status() == md.Error.NoError, code + " boolean")
        delta = sum(abs(piece.volume()) for piece in body.decompose())
        record[name + "_mm3"] = delta
        require(delta < 1e-6, code + " " + name + " " + str(delta))
    # Pull along Z without any elastic deformation. Positive interference
    # excludes rigid release. This is not a force or material simulation.
    record["rigid_draw_mm3"] = {}
    for travel in [0.25, 1.0]:
        obstructions = [
            master.translate((0, 0, -travel)) ^ cavity,
            master ^ lid.translate((0, 0, -travel)),
        ]
        require(
            all(b.status() == md.Error.NoError for b in obstructions), "draw boolean"
        )
        record["rigid_draw_mm3"][str(travel)] = {
            name: sum(abs(piece.volume()) for piece in b.decompose())
            for name, b in zip(("cavity", "lid"), obstructions)
        }
    return record


def compare(previous, current):
    """List geometry evidence candidates only. Never grant acceptance."""

    def signatures(report):
        out = {}
        for code, tool in report["tools"].items():
            for key, digest in tool["pair_record_sha256"].items():
                index = tool["scope"] + "/" + key
                require(index not in out, "duplicate assignment")
                out[index] = (code, tool["source_mesh"], digest)
        return out

    old, new = signatures(previous), signatures(current)
    return {
        key: (
            "same nominal pair"
            if key in old and old[key] == new.get(key)
            else "review required"
        )
        for key in sorted(old.keys() | new.keys())
    }


def export(folder, releases, studies, previous=None):
    from edge_shields import block, write, member

    data = verify(releases)
    folder.mkdir()
    template = member(data["pairs"]["greco-roman-G04"], "Back")
    sleeve = block(-73, -71, -8, 73, 71, 18) - block(-68.3, -66.3, -9, 68.3, 66.3, 19)
    m = sleeve.to_mesh64()
    write(folder, "Common-sleeve", template, m.vert_properties, m.tri_verts)
    report = {
        "units": "mm",
        "scope": "nominal tooling study only",
        "held": HELD,
        "tools": {},
    }
    from back_registry import read

    registrations = {
        "space-age-" + r["id"]: r
        for r in read("catalog/space-age-renders.json")["frames"]
    }
    for code, raw in sources(data, releases, studies):
        print(code, flush=True)
        result = make(code, raw, folder, template)
        if code in ("D1", "CO-R3"):
            assignments = {
                k: r
                for k, r in data["edge_studies"]["assemblies"].items()
                if r["back_type"] == code
            }
            scope = "development"
        else:
            assignments = {k: r for k, r in data["pairs"].items() if r["back"] == code}
            scope = "current"
        result["scope"] = scope
        result["pair_record_sha256"] = {
            k: sha256(json.dumps(row, sort_keys=True).encode()).hexdigest()
            for k, row in assignments.items()
        }
        # Hash the referenced pose itself, not just its stable catalog path.
        for key in assignments.keys() & registrations.keys():
            render = registrations[key]
            pose = [
                assignments[key],
                render["print_to_installed_transforms_world_y_up"],
                render["photo_top_plane_installed_z_mm"],
                render["physical_photo_outline"],
                render.get("physical_photo_transform_world"),
            ]
            result["pair_record_sha256"][key] = sha256(
                json.dumps(pose, sort_keys=True).encode()
            ).hexdigest()
        if scope == "development":
            for k, row in assignments.items():
                model_hashes = data["edge_studies"]["model_xml_sha256"]
                files = {
                    v: model_hashes[v]
                    for field, v in row.items()
                    if field.endswith("_file") and v
                }
                result["pair_record_sha256"][k] = sha256(
                    json.dumps([row, files], sort_keys=True).encode()
                ).hexdigest()
        report["tools"][code] = result
    if previous:
        report["nominal_comparison"] = compare(json.loads(previous.read_text()), report)
    (folder / "Tooling.json").write_text(json.dumps(report, indent=2) + "\n")


if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("folder", type=Path)
    p.add_argument("--releases", type=Path)
    p.add_argument("--studies", type=Path)
    p.add_argument("--previous", type=Path)
    args = p.parse_args()
    export(args.folder, args.releases, args.studies, args.previous)
