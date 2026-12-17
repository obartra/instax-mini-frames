import json, concurrent.futures, subprocess, zipfile, hashlib, os


def fetch(r):
    k = r["key"]
    p = "kits/" + k + ".zip"
    if not os.path.isfile(p):
        subprocess.run(
            [
                "curl",
                "-fsSL",
                "--retry",
                "3",
                "https://obartra.github.io/instax-mini-frames/downloads/"
                + r["portable"],
                "-o",
                p,
            ],
            check=True,
        )
    assert hashlib.sha256(open(p, "rb").read()).hexdigest() == r["sha"], k
    z = zipfile.ZipFile(p)
    checks = (
        z.read("MODEL-SHA256.txt").decode()
        if "MODEL-SHA256.txt" in z.namelist()
        else ""
    )
    for n in z.namelist():
        if checks and n.lower().endswith(".3mf"):
            assert hashlib.sha256(z.read(n)).hexdigest() in checks
    print(k, os.stat(p).st_size, flush=True)


with concurrent.futures.ThreadPoolExecutor(7) as e:
    list(e.map(fetch, json.load(open("cat.json"))["designs"]))
