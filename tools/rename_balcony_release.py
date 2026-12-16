"""One-time rename of the verified, staged balcony collection."""
from pathlib import Path
from hashlib import sha256
import re
import subprocess
from zipfile import ZipFile
import json

ROOT = Path.cwd()
OLD = "catalan-balconies"
NEW = "mediterranean-balconies"
MESHES = (".stl", ".3mf")
TEXT = {".py", ".md", ".json", ".html", ".js", ".css", ".xml", ".yml", ".yaml", ".txt", ".svg"}
TEMP = {"tools/rename_balcony_release.py", "tools/balcony-review-final.yml",
        ".github/workflows/balcony-review.yml"}


def meshes(slug):
    base = ROOT / "development" / slug
    return {str(p.relative_to(base)): sha256(p.read_bytes()).hexdigest()
            for p in base.rglob("*") if p.is_file() and p.suffix.lower() in MESHES}


def packages(slug):
    result = {}
    for p in sorted((ROOT / "website/downloads/files").glob(slug + "-*.zip")):
        with ZipFile(p) as z:
            assert z.testzip() is None
            result[p.name.removeprefix(slug)] = {n: sha256(z.read(n)).hexdigest()
                                                  for n in z.namelist() if Path(n).suffix.lower() in MESHES}
    assert len(result) == 8
    return result


def rename_text(s):
    # The branch is a private review identifier, not a public route.
    token = "!!KEEP_DRAFT_BRANCH!!"
    s = s.replace("codex/" + OLD, token)
    for a,b in (
        (OLD, NEW), ("catalan-balcony", "mediterranean-balcony"),
        ("Catalan Balconies", "Mediterranean Balconies"),
        ("Catalan balconies", "Mediterranean balconies"),
        ("Catalan Balcony", "Mediterranean Balcony"),
        ("Catalan balcony", "Mediterranean balcony"),
        ("Catalan façades", "Sitges-inspired facades"),
        ("Catalan facades", "Sitges-inspired facades"),
        ("<span>Catalan</span> <span>Balconies</span>", "<span>Mediterranean</span> <span>Balconies</span>"),
        ("inspired by the streets of Catalonia.", "inspired by the balconies of Sitges."),
    ):
        s = s.replace(a,b)
    return s.replace(token,"codex/" + OLD)


def main():
    before = meshes(OLD)
    old_packages = packages(OLD)
    paths = subprocess.check_output(["git","ls-files","-z"]).decode().split("\0")
    for path in filter(None,paths):
        if path in TEMP:
            continue
        p = ROOT / path
        if not p.is_file():
            raise ValueError(path)
        newpath = path.replace(OLD, NEW).replace("catalan-balcony", "mediterranean-balcony")
        q = ROOT / newpath
        if q != p:
            q.parent.mkdir(parents=True, exist_ok=True)
            assert not q.exists(), q
            p.rename(q)
        if q.suffix in TEXT:
            s = q.read_text()
            t = rename_text(s)
            if s != t:
                q.write_text(t)
    # User's chosen short description, applied at its source as well as current HTML.
    home = ROOT / "website/index.html"
    s = home.read_text()
    s = s.replace("Wrought iron, shutters and ceramic tiles. Your photo becomes the view through the doorway.",
                  "Inspired by the balconies of Sitges.")
    home.write_text(s)
    prep = ROOT / "development" / NEW / "prepare_site.py"
    s = prep.read_text().replace("Wrought iron, shutters and ceramic tiles. '", "Inspired by the balconies of Sitges.'")
    s = s.replace("                'Your photo becomes the view through the doorway.</p><a class=\"button panel-cta\" '",
                  "                '</p><a class=\"button panel-cta\" '")
    prep.write_text(s)
    # Use American English in metadata, in addition to the existing body-copy normalization.
    page = ROOT / "website" / NEW / "index.html"
    s = page.read_text().replace("filament colours", "filament colors")
    page.write_text(s)
    for old in (ROOT / "website" / OLD, ROOT / "development" / OLD):
        if old.exists():
            for d in sorted(old.rglob("*"), key=lambda p: len(p.parts), reverse=True):
                if d.is_dir():
                    d.rmdir()
            old.rmdir()
    assert before == meshes(NEW), "CAD mesh bytes changed during rename"
    subprocess.run(["python",str(prep),"--stage-only"],check=True)
    subprocess.run(["python","tools/balcony_downloads.py"],check=True)
    assert old_packages == packages(NEW), "Download mesh members changed"
    assert not list((ROOT / "website/downloads/files").glob(OLD+"-*.zip"))
    assert not (ROOT/"website"/OLD).exists()
    assert not (ROOT/"development"/OLD).exists()
    assert not (ROOT/"catalog"/(OLD+".json")).exists()
    print(f"PASS: {len(before)} identical CAD input files; {sum(map(len,old_packages.values()))} identical packaged mesh members; 8 renamed kits")


if __name__=="__main__":
    main()
