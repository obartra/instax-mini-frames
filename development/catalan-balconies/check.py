"""Check the supplied production meshes in the coordinates recorded with the kit."""

import json
from functools import lru_cache
from itertools import combinations, product

import fcl
import numpy as np

from geometry import HERE, M, indexed, mesh3mf, move, placed, union
from shutters import BORES, motion


def stl(path):
    dtype = [("normal", "<3f4"), ("points", "<f4", (3, 3)), ("tag", "<u2")]
    buf = path.read_bytes()
    triangles = np.frombuffer(buf, dtype=dtype, offset=84)
    assert len(triangles) == int.from_bytes(buf[80:84], "little")
    v, indices = np.unique(triangles["points"].reshape(-1, 3), axis=0, return_inverse=True)
    return indexed(v, indices.reshape(-1, 3))


@lru_cache(None)
def pair(stem, count=1):
    a = mesh3mf(stem.with_suffix(".3mf"))
    b = stl(stem.with_suffix(".stl"))
    for part in (a, b):
        assert len(part.decompose()) == count, stem
        assert abs(part.bounding_box()[2]) < 1e-5, stem
    assert a.num_tri() == b.num_tri() and abs(a.volume() - b.volume()) < max(
        0.0001, a.volume() * 0.00001
    ), stem
    return a


def read_kit(path):
    out = []
    for row in json.loads((path / "assembly.json").read_text())["parts"]:
        pose = np.array(row["print_to_frame"])
        assert np.allclose(pose[:3, :3].T @ pose[:3, :3], np.eye(3))
        assert np.isclose(np.linalg.det(pose[:3, :3]), 1)
        out.append((row["part"], row["group"], placed(pair(path / row["part"]), pose)))
    return out


def bvh(part):
    m = part.to_mesh64()
    b = fcl.BVHModel()
    b.beginModel(len(m.tri_verts), len(m.vert_properties))
    b.addSubModel(np.array(m.vert_properties[:, :3]), np.array(m.tri_verts, dtype="int32"))
    b.endModel()
    return fcl.CollisionObject(b)


def travel(items, max_angle=165):
    # Check every rigid mate for actual solid interference, including containment.
    for (na, ga, a), (nb, gb, b) in combinations(items, 2):
        hit = a ^ b
        assert hit.volume() < 1e-7, (na, nb, hit.volume(), hit.bounding_box())
    # FCL measures triangle distances directly on the final meshes. Cache the
    # local bounding volume trees and move them rigidly through the fold.
    objects = [bvh(p) for _, _, p in items]
    candidates = [
        (a, b) for a, b in combinations(range(len(items)), 2) if items[a][1] != items[b][1]
    ]
    corners = []
    for _, _, p in items:
        bb = np.array(p.bounding_box()).reshape((2, 3))
        corners.append(np.array(list(product(*bb.T))))
    worst = (float("inf"),)
    obstacle = (float("inf"),)
    moving = [
        (g, np.array(p.to_mesh64().vert_properties)[:, :3]) for _, g, p in items if g != "fixed"
    ]
    mid_gap = float("inf")
    for i in range(max_angle + 1):
        poses = {g: motion(g, i) for _, g, _ in items}
        for obj, (_, g, _) in zip(objects, items):
            m = poses[g]
            obj.setTransform(fcl.Transform(m[:3, :3].copy(), m[:3, 3].copy()))
        # The two sides can be operated independently. Each stays on its
        # own side of the centre plane throughout this opening sequence.
        for group, vertices in moving:
            m = poses[group]
            x = vertices @ m[0, :3] + m[0, 3]
            mid_gap = min(mid_gap, float(-x.max() if group.startswith("L") else x.min()))
        limits = []
        for c, (_, g, _) in zip(corners, items):
            m = poses[g]
            v = c @ m[:3, :3].T + m[:3, 3]
            limits.append((v.min(axis=0), v.max(axis=0)))
        for a, b in candidates:
            cutoff = (
                4
                if items[a][0] in ("Ironwork", "Return") or items[b][0] in ("Ironwork", "Return")
                else 0.65
            )
            if np.any(limits[a][0] > limits[b][1] + cutoff) or np.any(
                limits[b][0] > limits[a][1] + cutoff
            ):
                continue
            na, ga, _ = items[a]
            nb, gb, _ = items[b]
            gap = fcl.distance(objects[a], objects[b], fcl.DistanceRequest(), fcl.DistanceResult())
            if cutoff == 4:
                obstacle = min(obstacle, (gap, i, na, nb))
            if gap < 1e-6:
                raise ValueError(f"{na} meets {nb} at {i}°")
            if not (na.startswith("Pin") or nb.startswith("Pin")):
                worst = min(worst, (gap, i, na, nb))
    print("Minimum running gap (mm), degrees and parts:", worst)
    assert worst[0] >= 0.5 - 1e-6 and mid_gap >= 0.25
    if len(obstacle) > 1:
        print(f"Minimum gap across centre {2 * mid_gap:.3f} mm. Railing clearance", obstacle)


def pins(path):
    for pin in json.loads((path / "assembly.json").read_text())["stock"]:
        if pin["part"].startswith("Pin"):
            assert pin["diameter"] == 1.75
            cylinder = M.cylinder(pin["length"], pin["diameter"] / 2, quality=64)
            yield pin["part"], pin["group"], placed(cylinder, np.array(pin["end_to_frame"]))


def hinge():
    parts = read_kit(HERE / "hinge")
    pair(HERE / "hinge/Hinge-test", len(parts))
    for bore in BORES:
        group = [p for p in parts if p[0].endswith(str(round(100 * bore)))]
        assert len(group) == 3
        stock = [p for p in pins(HERE / "hinge") if p[0].endswith(str(round(100 * bore)))]
        assert len(stock) == 2
        travel([*group, *stock])


def b2(items):
    import manifold3d as mf
    from shapely import Point, box, orient_polygons
    from shapely.affinity import scale

    import architecture as a

    rear = placed(mesh3mf(a.SHARED / "B2/Back.3mf"), move(z=-6.4))
    wall = items[0][2]
    back = placed(rear, a.PORTRAIT)
    control = (a.blank() ^ back).volume()
    assert control > 1 and (wall ^ back).is_empty()
    # All four socket ceilings retain a solid cover, including under scores.
    for x, y, _ in a.B2["peg_sites_installed_mm"]:
        roof = M.cube((2.4, 4.3, 0.80)).translate((-y - 1.2, x - 2.15, 1.9))
        assert (roof - wall).volume() < 1e-7
    # Verify an uninterrupted mask under the whole border excursion.
    outside = M.cube((61, 87.6, 0.6)).translate((-30.5, -43.8, 0))
    aperture = M.cube((45.7, 61.7, 2)).translate((-22.85, -23.85, -0.5))
    required = outside - aperture - union(a.cutters())
    assert (required - wall).volume() < 1e-7

    # Reproduce the repository's loaded-spring witness in installed landscape
    # coordinates. Only the four flexible fingers move for nominal film.
    def prism(poly):
        return (
            mf.CrossSection([np.array(orient_polygons(poly).exterior.coords)[:-1]])
            .extrude(15)
            .translate((0, 0, -6.5))
        )

    cutouts = []
    flex = []
    for sx in (-1, 1):
        for sy in (-1, 1):
            tip = scale(Point(sx * 11.5, sy * 27.65).buffer(1, quad_segs=32), 1.15, 0.8)
            bar = box(sx * 18.5 - 7.5, sy * 27.9 - 0.4, sx * 18.5 + 7.5, sy * 27.9 + 0.4)
            boundary = box(-25.8, -100, 25.8, 100)
            cut = prism(bar.union(tip).buffer(0.65, quad_segs=24).intersection(boundary))
            cutouts.append(cut)
            free = rear ^ cut
            outer = prism(box(11.5, -100, 25.8, 100) if sx > 0 else box(-25.8, -100, -11.5, 100))
            shear = np.eye(4)[:3]
            shear[1, 0] = -sy * sx * 0.35 / 14.3
            shear[1, 3] = sy * 0.35 * 25.8 / 14.3
            flex.extend(
                [(free ^ outer).transform(shear), (free - outer).translate((0, sy * 0.35, 0))]
            )
    loaded = union([rear - union(cutouts), *flex])
    sheet = M.cube((400, 54, 0.9)).translate((-357, -27, -1.2))
    assert (loaded ^ sheet).is_empty()
    for name, _, p in items:
        assert (p ^ placed(sheet, a.PORTRAIT)).is_empty(), name
        assert (p ^ back).volume() < 1e-7, name
    print(f"B2 fit 0 mm³, positive control {control:.3f} mm³. Bottom loading clear.")


def design():
    from build import DESIGN

    parts = read_kit(DESIGN)
    b2(parts)
    stock = list(pins(DESIGN))
    assert len(stock) == 8
    travel([*parts, *stock])


if __name__ == "__main__":
    hinge()
    design()
