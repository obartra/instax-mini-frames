import hashlib
import zipfile as z, io, numpy as np, sys, json
from pathlib import Path

# height in bed coordinates, chosen destination layer tops and pause schedule
cfg = {
    "R08": ([9.5, 11.544, 12.044], [137, 143, 168], [144]),
    "R09": ([5.5, 7.22, 8.4, 8.642, 8.78], [83, 94, 97, 99, 111], [47, 97]),
    "R01": ([5.35, 5.562, 6.627, 7.064], [68, 78, 83, 110], [78, 83]),
}


def top(i):
    return round(0.1 + 0.08 * i, 4)


def build(k):
    ref = z.ZipFile("../kits/" + k + ".zip").read("Front.3mf")
    Path(k + ".3mf").write_bytes(ref)
    inp = z.ZipFile(io.BytesIO(ref))
    for s in ["-opt", "-light", "-hybrid"]:
        a = np.load("../" + k + ("-hybrid" if s == "-opt" else s) + ".npz")
        v, f = a["v"], a["f"]
        if s == "-opt":
            if k == "R01":
                # Specific to this indexed loft. Stop on a different vertex order.
                assert (
                    hashlib.sha256(v.tobytes() + f.tobytes()).hexdigest()
                    == "f0b1b51a961712ebfd24de3aa4c4bc9c8c2ac55659577701751c4d2abfc2c61b"
                )
                v[[26037, 168159, 168179], 0] += 0.00002
                v[[31163, 213120, 213121, 213123, 213124], 0] -= 0.00002
                v[[93775, 93778], 1] -= 0.00002
                v[204530, 1] += 0.00002
                v[204530, 0] += 0.00004
            zs, layers, swaps = cfg[k]
            lo = v[:, 2].min()
            h = v[:, 2] - lo
            src = zs + [h.max()]
            dst = [zs[0]] + list(map(top, layers))
            assert np.all(np.diff(dst) > 0)
            mask = h > zs[0]
            v[mask, 2] = lo + np.interp(h[mask], src, dst)
            print(k, src, dst, swaps, flush=True)
            np.savez(k + s, v=v, f=f)
            c = json.load(open("../colors.json"))[k]
            for i, change in zip(swaps, c["changes"]):
                change.update(
                    after_completed_layer=i,
                    completed_layer_top_mm=top(i),
                    first_new_layer_top_mm=top(i + 1),
                    render_boundary_mm=round(top(i) + 0.02, 4),
                )
            c["source_min_z_mm"] = float(lo)
            c.pop("source_back_sha256", None)
        with z.ZipFile(k + s + ".3mf", "w", z.ZIP_DEFLATED, compresslevel=3) as out:
            for path in inp.namelist():
                blob = inp.read(path)
                if path == "3D/3dmodel.model":
                    before, after = (
                        blob.split(b"<vertices>")[0],
                        blob.split(b"</triangles>")[1],
                    )
                    blob = (
                        before
                        + b"<vertices>"
                        + b"".join(
                            b'<vertex x="%.16g" y="%.16g" z="%.16g" />' % tuple(p)
                            for p in v
                        )
                        + b"</vertices><triangles>"
                        + b"".join(
                            b'<triangle v1="%d" v2="%d" v3="%d" />' % tuple(p)
                            for p in f
                        )
                        + b"</triangles>"
                        + after
                    )
                out.writestr(path, blob)
        if s == "-opt":
            c["source_front_sha256"] = hashlib.sha256(
                Path(k + s + ".3mf").read_bytes()
            ).hexdigest()
            Path(k + "-plan.json").write_text(json.dumps(c, indent=2) + "\n")


if __name__ == "__main__":
    for k in sys.argv[1:]:
        build(k)
