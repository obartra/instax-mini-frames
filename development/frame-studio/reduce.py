from pathlib import Path
from zipfile import ZipFile
import io, json, hashlib, re, sys, numpy as np, meshoptimizer as mo
from ctypes import c_void_p as P, c_size_t as S, c_float as D, c_uint as U

algo = mo.simplifier.lib.meshopt_simplifyWithAttributes
algo.argtypes = [P, P, S, P, S, S, P, S, P, S, P, S, D, U, P]
algo.restype = S
sha = lambda x: hashlib.sha256(x).hexdigest()


def reduce(v, f, tol, cuts):
    if len(f) < 2000:
        return v, f
    lock = np.zeros(len(v), np.uint8)
    lock[np.r_[v.argmin(0), v.argmax(0)]] = 1
    for h in cuts:
        lock[abs(v[:, 2] - v[:, 2].min() - h) < 0.03] = 1
    out = np.empty(f.size, np.uint32)
    n = algo(
        out.ctypes.data,
        f.ctypes.data,
        f.size,
        v.ctypes.data,
        len(v),
        12,
        None,
        0,
        None,
        0,
        lock.ctypes.data,
        3,
        tol,
        mo.SIMPLIFY_ERROR_ABSOLUTE | mo.SIMPLIFY_LOCK_BORDER,
        None,
    )
    if n < 12:
        return v, f
    ids, inv = np.unique(out[:n], return_inverse=True)
    return v[ids], inv.reshape(-1, 3).astype("uint32")


def parse(raw):
    xml = ZipFile(io.BytesIO(raw)).read("3D/3dmodel.model")
    assert (
        not re.search(rb"<component [^>]*transform=", xml)
        and b"millimeter" in xml[:500]
    )
    for seg in xml.split(b"<mesh>")[1:]:
        seg = seg.split(b"</mesh>")[0]
        v = np.array(
            re.findall(rb'<vertex x="([^"]+)" y="([^"]+)" z="([^"]+)"', seg), "f"
        )
        f = np.array(
            re.findall(rb'<triangle v1="(\d+)" v2="(\d+)" v3="(\d+)"', seg), "uint32"
        )
        assert (
            len(v) == seg.count(b"<vertex ")
            and len(f) == seg.count(b"<triangle ")
            and f.max() < len(v)
        )
        yield v, f


def run(d):
    k = d["key"]
    p = Path("cache/" + k + ".json")
    if p.exists():
        return
    z = ZipFile("kits/" + k + ".zip")
    results = []
    for file in z.namelist():
        if not file.endswith(".3mf"):
            continue
        role = Path(file).stem
        raw = z.read(file)
        recipe = d["recipe"][role]
        levels = []
        if "after layer" in recipe:
            space = k.startswith("space")
            pitch = (
                0.08
                if space
                else json.loads(z.read("PRINT-SETTINGS.json"))["Other parts"][
                    "layer_height"
                ]
            )
            levels = [
                round((0.18 if space else 0.2) + (int(h) - 1) * pitch, 5)
                for h in re.findall(r"after layer (\d+)", recipe)
            ]
        colors = [x.split(" after layer")[0] for x in recipe.split(", then ")]
        for j, (v, f) in enumerate(parse(raw)):
            path = "cache/" + k + "-" + role + str(j) + ".npz"
            tol = (
                0.009
                if k == "space-age-R09"
                else (
                    0.018
                    if k.startswith("space")
                    else 0.032 if k.startswith("rococo") else 0.012
                )
            )
            a, b = reduce(v, f, tol, levels)
            np.savez(path, v=a, f=b)
            results.append(
                dict(
                    role=role,
                    idx=j,
                    file=file,
                    sha=sha(raw),
                    srcBytes=len(raw),
                    tri=len(f),
                    new=len(b),
                    file3d=path,
                    colors=(
                        [colors[0].split(" + ")[j]]
                        if k.startswith("kumiko") and role == "Front"
                        else colors
                    ),
                    levels=levels,
                )
            )
    p.write_text(json.dumps(results))
    print(k, sum(x["tri"] for x in results), sum(x["new"] for x in results), flush=True)


if __name__ == "__main__":
    for d in json.load(open("data.json"))["designs"]:
        if d["family"] in sys.argv[1:]:
            try:
                run(d)
            except Exception:
                raise
