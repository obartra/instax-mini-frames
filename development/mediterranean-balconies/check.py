"""Audit the exported meshes and poses, independent of the CAD construction history."""

import argparse
import hashlib
import json
from functools import lru_cache
from itertools import combinations, product

import fcl
import manifold3d as mf
import numpy as np
from shapely import Point, box, orient_polygons
from shapely.affinity import scale

from geometry import HERE, SHARED, M, indexed, mesh3mf, move, placed, turn, union
from shutters import BORES, motion

EPS = 1e-7
PORTRAIT = turn("z", 90)
PIN_RADIUS = 0.45
END_ANGLE = 160


def stl(path):
    dtype = [("normal", "<3f4"), ("points", "<f4", (3, 3)), ("tag", "<u2")]
    buf = path.read_bytes()
    triangles = np.frombuffer(buf, dtype=dtype, offset=84)
    assert len(triangles) == int.from_bytes(buf[80:84], "little")
    p = triangles["points"]
    assert np.all(np.isfinite(p))
    area = np.cross(p[:, 1] - p[:, 0], p[:, 2] - p[:, 0])
    assert np.all(np.sum(area * triangles["normal"], axis=1) > 0), path
    v, indices = np.unique(p.reshape(-1, 3), axis=0, return_inverse=True)
    faces = indices.reshape(-1, 3)
    # Test the raw triangle soup after exact float32 welding. No repair.
    e = (faces * len(v) + np.roll(faces, -1, axis=1)).ravel()
    assert len(np.unique(e)) == len(e), f"Repeated edge in {path}"
    assert np.array_equal(np.sort(e), np.sort(e % len(v) * len(v) + e // len(v))), (
        f"Boundary in {path}"
    )
    return indexed(v, faces)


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
    assert np.allclose(a.bounding_box(), b.bounding_box(), rtol=0, atol=1e-5), stem
    return a


def rigid(matrix):
    pose = np.array(matrix, dtype=float)
    assert pose.shape == (4, 4) and np.allclose(pose[3], (0, 0, 0, 1))
    assert np.allclose(pose[:3, :3].T @ pose[:3, :3], np.eye(3))
    assert np.isclose(np.linalg.det(pose[:3, :3]), 1)
    return pose


def read_kit(path):
    record = json.loads((path / "assembly.json").read_text())
    assert record["units"] == "mm"
    names = {row["part"] for row in record["parts"]}
    if path.name == "hinge":
        names.add("Hinge-test")
    for ext in ("*.stl", "*.3mf"):
        assert names == {file.stem for file in path.glob(ext)}, ("Missing or stale mesh", path, ext)
    parts = []
    for row in record["parts"]:
        name = row["part"]
        assert row["color"], name
        pose = rigid(row["print_to_frame"])
        parts.append((name, row["group"], placed(pair(path / name), pose)))
    return parts


def stock(path):
    for row in json.loads((path / "assembly.json").read_text())["stock"]:
        if row["part"].startswith("Pin"):
            assert row["diameter"] == PIN_RADIUS * 2
            pose = rigid(row["end_to_frame"])
            assert np.isclose(abs(pose[1, 2]), 1)
            yield row["part"], row["group"], pose, row["length"]


def pin_solid(pose, length, radius):
    # Use a circumscribed polygon enclosing the steel pin.
    return placed(M.cylinder(length, radius / np.cos(np.pi / 48), quality=48), pose)


def bounds(solid):
    return np.array(solid.bounding_box()).reshape(2, 3)


def volume_test(a, b, label):
    lo, hi = bounds(a)
    bot, top = bounds(b)
    if np.any(hi <= bot + 1e-9) or np.any(top <= lo + 1e-9):
        return
    hit = a ^ b
    assert hit.status() == mf.Error.NoError and hit.volume() < EPS, (
        label,
        hit.volume(),
        hit.bounding_box(),
    )


def pins(parts, rods):
    result = []
    axial = not any(n.startswith("Pivot-") for n, _, _ in parts)
    for name, group, pose, length in rods:
        # New folds assemble on the bench. Only the jamb pins pass through the wall.
        # The insertion witness fills the whole approach in one solid.
        approach = pin_solid(pose, length + 90, PIN_RADIUS)
        gauge = pin_solid(pose, length, PIN_RADIUS + 0.04)
        for other, g, p in parts:
            if (g != "fixed" and not other.startswith("Pivot")) or (axial and other == "Wall" and name.startswith("Pin-jamb")):
                volume_test(approach, p, ("Pin entry", name, other))
            volume_test(gauge, p, ("Radial pin clearance", name, other))
        pin = pin_solid(pose, length, PIN_RADIUS)
        # Only the inward stop is blind in the axial-entry version.
        for sign in ([-int(pose[1, 2])] if axial else [-1, 1]):
            shifted = pin.translate((0, 0.6 * sign, 0))
            assert any((shifted ^ p).volume() > 0.001 for _, _, p in parts), (
                name,
                "open pin end",
                sign,
            )
        result.append((name, group, pin))
    return result


def bvh(part):
    m = part.to_mesh64()
    b = fcl.BVHModel()
    b.beginModel(len(m.tri_verts), len(m.vert_properties))
    b.addSubModel(np.array(m.vert_properties[:, :3]), np.array(m.tri_verts, dtype="int32"))
    b.endModel()
    return fcl.CollisionObject(b)


class MotionCheck:
    """Triangle distances at stepped angles. Test overlap separately at assembly."""

    def __init__(self, items):
        self.names, self.groups, solids = zip(*items)
        self.bodies = [bvh(p) for p in solids]
        self.vertices = [
            np.array(p.to_mesh64().vert_properties)[:, :3] if g != "fixed" else bounds(p)
            for _, g, p in items
        ]
        self.pins = {
            i: bounds(p).mean(axis=0)
            for i, (name, g, p) in enumerate(items)
            if name.startswith("Pin")
        }
        pairs = [
            (i, j)
            for i, j in combinations(range(len(items)), 2)
            if self.groups[i] != self.groups[j]
        ]
        self.a, self.b = np.array(pairs).T
        self.rail = np.array(
            [
                any(self.names[k].startswith(("Rail", "Post", "Return", "Ironwork")) for k in ij)
                for ij in pairs
            ]
        )
        self.limit = np.where(self.rail, 5.0, 0.8)
        self.worst = (float("inf"),)
        self.railing = (float("inf"),)
        self.mid = float("inf")
        self.cache = {}

    def pose(self, deg, fold=None, challenge=False):
        # Transform the final exported vertices to cull separated pairs using
        # tight axis-aligned bounds. Rotation is about the global vertical.
        nominal = not challenge
        mats = {g: motion(g, deg, fold) for g in set(self.groups)}
        limits = []
        for g, v, body in zip(self.groups, self.vertices, self.bodies):
            if g == "fixed":
                limits.append(v)
                continue
            m = mats[g]
            body.setTransform(fcl.Transform(m[:3, :3].copy(), m[:3, 3].copy()))
            moved = v @ m[:3, :3].T + m[:3, 3]
            lo, hi = moved.min(axis=0), moved.max(axis=0)
            limits.append((lo, hi))
            if nominal:
                # A side never enters the opposing half-space. This also
                # checks against operating the other side at a different time.
                self.mid = min(self.mid, -hi[0] if g.startswith("L") else lo[0])
        lo, hi = np.array(limits).transpose(1, 0, 2)
        a, b = self.a, self.b
        lower = np.maximum(lo[a] - hi[b], lo[b] - hi[a]).max(axis=1)
        for k in np.flatnonzero(lower < (self.limit if nominal else EPS)):
            i, j = a[k], b[k]
            ma, mb = mats[self.groups[i]], mats[self.groups[j]]
            idx = i if i in self.pins else j if j in self.pins else None
            if idx is not None:
                # The swept region of a round pin rotating about its own
                # axis is exactly the pin checked with the gauge at rest.
                center = self.pins[idx]
                if np.linalg.norm((ma - mb)[:3] @ np.append(center, 1)) < 1e-8:
                    continue
            rel = ma[:3, :3].T @ np.column_stack((mb[:3, :3], mb[:3, 3] - ma[:3, 3]))
            key = (i, j, rel.round(8).tobytes())
            if key not in self.cache:
                self.cache[key] = fcl.distance(
                    self.bodies[i], self.bodies[j], fcl.DistanceRequest(), fcl.DistanceResult()
                )
            gap = self.cache[key]
            pair = (self.names[i], self.names[j])
            if gap < EPS:
                if nominal:
                    raise ValueError(f"{pair} clash at {deg}° jamb, {fold}° fold")
                return pair
            if nominal:
                if self.rail[k]:
                    self.railing = min(self.railing, (gap, deg, *pair))
                if idx is None:
                    self.worst = min(self.worst, (gap, deg, *pair))
        return None

    def run(self, challenge):
        for deg in range(END_ANGLE + 1):
            self.pose(deg)
        if challenge:
            # A separate open pose keeps both faces visible from the front.
            # Open straight first. Only then move the intermediate hinge.
            for deg in range(END_ANGLE + 1):
                self.pose(deg, 0)
            for fold in range(1, 8):
                self.pose(130, fold)
            print("Straight to 160° clear. Display pose at 130° with 7° fold clear.")
            # Also check unfurling from the fully folded stack.
            for fold in range(180, -1, -1):
                self.pose(END_ANGLE, fold)
            print(f"Fold range 180° to 0° at {END_ANGLE}° jamb clear")
        distance, deg, *names = self.worst
        print(
            f"Minimum moving gap {distance:.3f} mm at {deg}° between {' and '.join(names)}. Centre {2 * self.mid:.3f} mm."
        )
        if np.isfinite(self.railing[0]):
            print("Railing clearance", self.railing)
        elif self.rail.any():
            print("Railing clearance at least 5 mm")
        assert self.mid >= 0.25 - EPS and self.worst[0] >= 0.5 - EPS, (self.worst, self.mid)
        if challenge:
            # Challenge off-path states separately. A jam at arbitrary angles
            # is different from interference during the specified sequence.
            jams = []
            for jamb, fold in product(range(0, END_ANGLE + 1, 10), range(0, 181, 10)):
                pair = self.pose(jamb, fold, challenge=True)
                if pair:
                    assert fold != 0 and not any(name.startswith("Rail") for name in pair), (
                        jamb,
                        fold,
                        pair,
                    )
                    jams.append((jamb, fold, pair))
            print(
                f"Independent angles at 10° steps: {len(jams)} clashes, "
                f"first {jams[:1]}, straight {next((j for j in jams if j[1] == 0), None)}"
            )


def travel(parts, rods, challenge=False):
    items = [*parts, *pins(parts, rods)]
    for (na, _, a), (nb, _, b) in combinations(items, 2):
        volume_test(a, b, (na, nb))
    if any(g != "fixed" for _, g, _ in items):
        MotionCheck(items).run(challenge)


def hinge():
    path = HERE / "hinge"
    parts = read_kit(path)
    pair(path / "Hinge-test", len(parts))
    for bore in BORES:
        suffix = f"-{round(bore * 100)}"
        group = [p for p in parts if p[0].endswith(suffix)]
        rods = [p for p in stock(path) if p[0].endswith(suffix)]
        assert len(group) == 4 and len(rods) == 2, (bore, len(group), len(rods))
        print(f"Coupon {bore:.2f}")
        travel(group, rods)


@lru_cache(None)
def standard():
    ref = json.loads((SHARED / "interfaces.json").read_text())
    entry = next(row for row in ref["types"] if row["id"] == "standard")
    info = entry["files"]["3mf"]
    model = SHARED / info["path"]
    assert hashlib.sha256(model.read_bytes()).hexdigest() == info["sha256"]
    rear = placed(mesh3mf(model), move(z=-6.4))

    # Loaded-spring witness from tools/render_brutalist_animation.py.
    # This checks film translation with the four fingers held open.
    def prism(poly):
        return (
            mf.CrossSection([np.array(orient_polygons(poly).exterior.coords)[:-1]])
            .extrude(15)
            .translate((0, 0, -6.5))
        )

    cutouts = []
    flex = []
    for sx, sy in product((-1, 1), repeat=2):
        tip = scale(Point(sx * 11.5, sy * 27.65).buffer(1, quad_segs=32), 1.15, 0.8)
        bar = box(sx * 18.5 - 7.5, sy * 27.9 - 0.4, sx * 18.5 + 7.5, sy * 27.9 + 0.4)
        cut = prism(
            bar.union(tip).buffer(0.65, quad_segs=24).intersection(box(-25.8, -100, 25.8, 100))
        )
        cutouts.append(cut)
        free = rear ^ cut
        outer = prism(box(11.5, -100, 25.8, 100) if sx > 0 else box(-25.8, -100, -11.5, 100))
        shear = np.eye(4)[:3]
        shear[1, 0] = -sy * sx * 0.35 / 14.3
        shear[1, 3] = sy * 0.35 * 25.8 / 14.3
        flex.extend([(free ^ outer).transform(shear), (free - outer).translate((0, sy * 0.35, 0))])
    loaded = union([rear - union(cutouts), *flex])
    sheet = M.cube((400, 54, 0.9)).translate((-357, -27, -1.2))
    assert (loaded ^ sheet).is_empty()
    return entry, placed(rear, PORTRAIT), placed(sheet, PORTRAIT)


def interface(number, parts):
    import architecture as a

    ref, back, sheet = standard()
    wall = parts[0][2]
    control = (a.blank(number) ^ back).volume()
    assert control > 1 and (wall ^ back).is_empty(), (control, (wall ^ back).volume())
    socket = mesh3mf(SHARED / "canonical-snap/Socket.3mf")
    voids = []
    for x, y, _ in ref["peg_sites_installed_mm"]:
        slot = placed(socket, PORTRAIT @ move(x, y, -2.8))
        voids.append(slot)
        # Retaining lips and .80 mm perimeter, plus at least .90 mm of
        # continuous material over the full rectangular peg footprint.
        housing = M.cube((4.0, 5.9, 1.9)).translate((-y - 2.0, x - 2.95, 0))
        roof = M.cube((2.4, 4.3, 0.90)).translate((-y - 1.2, x - 2.15, 1.9))
        assert (housing - slot - wall).volume() < EPS, ("Socket lip", x, y)
        assert (roof - wall).volume() < EPS, ("Socket roof", x, y)
    for suffix in ("GuidePocket", "FrontMark"):
        p = SHARED / f"brutalist-standard/source-patches/engineering/standard-{suffix}.3mf"
        voids.append(placed(mesh3mf(p), PORTRAIT))
    cuts = union(voids)
    assert (cuts ^ wall).volume() < EPS, "Missing guide, mark or socket detail"
    # Keep the entire back hidden, including the union of the possible
    # film-border locations when the film moves 0.15 mm either way.
    outside = M.cube((61, 87.6, 0.6)).translate((-30.5, -43.8, 0))
    picture = M.cube((45.7, 61.7, 2)).translate((-22.85, -23.85, -0.5))
    assert (outside - picture - cuts - wall).volume() < EPS, "Exposed border"
    assert (wall ^ a.aperture(number)).volume() < EPS, "Blocked aperture"
    for name, _, p in parts:
        assert (p ^ sheet).is_empty(), name
        volume_test(p, back, (name, "standard"))
        assert p.bounding_box()[2] >= -EPS, name
    print(f"Standard fit 0 mm³, control {control:.3f} mm³. Bottom loading clear.")


def play(parts, folding):
    """Apply both axial extremes with shafts cut 0.05 mm shorter than specified."""
    for direction in (-1, 1):
        moved = []
        for name, group, p in parts:
            # 7.08 - 6.80 at the jamb, plus 6.80 - 6.55 at the fold.
            drift = 0 if group == "fixed" else 0.28 if group.endswith("root") else 0.53
            moved.append((name, group, p.translate((0, direction * drift, 0))))
        test = MotionCheck(moved)
        for angle in range(END_ANGLE + 1):
            test.pose(angle)
            if folding:
                test.pose(angle, 0)
        if folding:
            for fold in range(181):
                test.pose(END_ANGLE, fold)
            for fold in range(1, 8):
                test.pose(130, fold)
        print("Axial limit", direction, "minimum", round(test.worst[0], 3), "mm")
        assert test.worst[0] > EPS and test.mid > EPS


def slab_profile(slab):
    """Check that a shrinking moulding supports the next course on every edge."""
    # Start above the 3.25 mm registration tongues and railing seats. Sample
    # layer centres on the 0.20 + n * 0.12 mm stack used for these parts.
    # Allow a partial bead of outward shift at a fillet, but no ledge in air.
    below = slab.slice(3.26)
    for height in np.arange(3.38, slab.bounding_box()[5], 0.12):
        section = slab.slice(height)
        unsupported = section - below.offset(0.26)
        assert unsupported.area() < 0.001, ("Unsupported slab rim", height, unsupported.area())
        below = section


def design(number, stress=False):
    from build import directory

    path = directory(number)
    parts = read_kit(path)
    if number in (1, 2):
        wall = pair(path / "Wall")
        assert abs(wall.bounding_box()[5] - 36.5) < 0.001
        # The molded deck remains contiguous all the way to its front lip.
        for z in np.arange(8.0,36.4,0.12):
            assert wall.slice(float(z)).area() > 200
        if number == 2:
            disc = mf.CrossSection.circle(5.25,96).translate((0,54.75))
            assert len((disc - wall.slice(3.88)).decompose()) == 16
    elif number == 3:
        items = {name: m for name, group, m in parts}
        assert "Awning-bar" not in items
        for name, sign in (("Arm-L", -1), ("Arm-R", 1)):
            arm = items[name]
            for offset in np.arange(0, 3, 0.15):
                assert arm.translate((sign * offset, 0, 0)).min_gap(items["Awning"], .24) > .18
        # The white strip spans the wall immediately below the awning slot.
        strip = mf.Manifold.cube((71, 1.8, 1.8), True).translate((0, 48.88, 4.1))
        assert (strip - items["Wall"]).volume() < 1e-5
    elif number in (6, 7):
        wall = pair(path / "Wall")
        assert wall.bounding_box()[5] >= 18.49
        # The projecting slab is part of the face-up wall.
        below = wall.slice(7.7)
        for z in np.arange(7.82, 18.5, 0.12):
            now = wall.slice(float(z))
            assert (now - below.offset(0.26)).area() < 0.001, z
            below = now
    elif number != 8:
        slab_profile(pair(path / "Slab"))
    assert parts[0][0] == "Wall"
    record = json.loads((path / "assembly.json").read_text())
    if number == 3 and record.get("geometry_revision") == "single-piece-awning-v1":
        canopy = pair(path / "Awning")
        assert sum(p["part"] == "Awning" for p in record["parts"]) == 1
        assert not any(p["part"] == "Awning-stripe" for p in record["parts"])
        assert not (path / "Awning-stripe.3mf").exists()
        height = canopy.bounding_box()[5]
        assert abs(height - 64.44) < 0.001, height
        area = canopy.slice(0.10).area()
        assert abs(area - 56.95) < 0.15, area
        for z in np.arange(0.22, height, 0.12):
            section = canopy.slice(float(z))
            assert abs(section.area() - area) < 0.01, (z, section.area())
        assert abs(canopy.volume() - height * area) < 0.1
        print("One continuous 64.44 mm awning, constant end-on print section and sleeve")
    (back,) = [row for row in record["stock"] if row["part"] == "standard"]
    assert (path / back["source"]).resolve() == (SHARED / "standard/Back.3mf").resolve()
    assert np.array_equal(rigid(back["print_to_frame"]), PORTRAIT @ move(z=-6.4))
    rods = list(stock(path))
    print(path.name, len(parts), "pieces,", len(rods), "pins")
    interface(number, parts)
    assert len(rods) == (8 if number in (2, 5) else 4 if number in (1, 4, 8) else 0)
    travel(parts, rods, number in (2, 5))
    if stress and rods:
        play(parts, number in (2, 5))
    print(f"{path.name} passed")
    pair.cache_clear()


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Mesh checks require assertions. Run Python without -O.")
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("designs", type=int, choices=range(1, 9), nargs="*")
    parser.add_argument("--play", action="store_true", help="Also check the limits of axial play")
    args = parser.parse_args()
    if not args.designs:
        hinge()
    for index in args.designs or range(1, 9):
        design(index, args.play)
