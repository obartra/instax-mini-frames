from reduce import *
from embreex import rtcore_scene
from embreex.mesh_construction import TriangleMesh


def check(v, f, a, b):
    # Orthographic camera grid tied to each individual print component.
    if len(f) == len(b) and np.array_equal(v, a):
        return [0, 0, 0]
    lo, hi = v.min(0), v.max(0)
    center = (lo + hi) / 2
    axis = np.arange(240) / 240 - 0.5
    xy = np.stack(np.meshgrid(axis, axis), -1).reshape(-1, 2) * np.linalg.norm(hi - lo)

    def depths(x, t):
        sc = rtcore_scene.EmbreeScene()
        geo = TriangleMesh(sc, x[t])
        out = []
        for z in np.array(
            [
                [0, 0, 1],
                [0.6, 0.25, 1],
                [-0.6, 0.25, 1],
                [0, -1, 0.25],
                [0, 0, -1],
                [1, 0, 0.05],
            ],
            "f",
        ):
            z /= np.linalg.norm(z)
            u = np.cross([0, 1, 0], z)
            u /= np.linalg.norm(u)
            o = (center + z * 300 + xy @ np.array([u, np.cross(z, u)])).astype("f")
            h = sc.run(o, np.broadcast_to(-z, o.shape).astype("f"), output=1)
            out.append(np.where(h["primID"] >= 0, h["tfar"], 0))
        return np.stack(out)

    x, y = depths(v, f), depths(a, b)
    dif = np.abs(x - y)
    m = (x > 0) & (y > 0)
    return [
        round(
            float(
                np.max(
                    np.sum((x > 0) != (y > 0), axis=1) / np.maximum(1, (x > 0).sum(1))
                )
            ),
            6,
        ),
        round(float(np.percentile(dif[m], 99)), 5) if m.any() else 0,
        int(np.sum((dif > 0.2) & m)),
    ]


for d in json.load(open("data.json"))["designs"]:
    k = d["key"]
    if d["family"] not in sys.argv[1:]:
        continue
    p = Path("cache/" + k + ".json")
    q = Path("cache/" + k + ".qa")
    if q.exists() or not p.exists():
        continue
    rows = json.loads(p.read_text())
    z = ZipFile("kits/" + k + ".zip")
    for file in dict.fromkeys(x["file"] for x in rows):
        for j, (v, f) in enumerate(parse(z.read(file))):
            r = next(x for x in rows if x["file"] == file and x["idx"] == j)
            a = np.load(r["file3d"])
            res = check(v, f, a["v"], a["f"])
            r["test"] = res
            if res[0] > 0.004 or res[1] > 0.15:
                print(k, file, j, res, "retain", flush=True)
                np.savez(r["file3d"], v=v, f=f)
                r["new"] = len(f)
                r["retained"] = True
    q.write_text(json.dumps(rows))
    print(k, "ok", flush=True)
