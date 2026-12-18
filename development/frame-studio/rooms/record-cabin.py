"""Optional offline capture. Run after build.sh with Playwright Chromium installed.

From frame-studio, run python rooms/record-cabin.py PATH_TO_BUILT_SITE.
The published page uses only the resulting WebP strips and the original plates.
"""
import argparse
import base64
import json
import re
import shutil
import subprocess
import threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from tempfile import TemporaryDirectory

from playwright.sync_api import sync_playwright

rooms = Path(__file__).resolve().parent
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("site", type=Path)
parser.add_argument("--chromium")
args = parser.parse_args()
tour = (args.site / "tour.html").read_text()
frames = json.loads(re.search(r"const frames=(.+);", tour)[1])
frame = next(item for item in frames if item["key"] == "space-age-R08")

with TemporaryDirectory() as directory:
    stage = Path(directory)
    (stage / "gallery").mkdir()
    shutil.copy(args.site / "gallery/space-age-R08.glb", stage / "gallery")
    shutil.copy(rooms / "holiday.webp", stage)
    subprocess.run(["node", rooms / "cabin-build.mjs", stage], check=True)
    subprocess.run([rooms.parent / "node_modules/.bin/esbuild", rooms / "cabin-record.mjs",
                    "--bundle", "--loader:.wasm=base64", "--minify", f"--outfile={stage}/bake.js"], check=True)
    (stage / "index.html").write_text(
        f"<script>window.apollo={json.dumps(frame)}</script><script src=bake.js></script>")
    handler = partial(SimpleHTTPRequestHandler, directory=directory)
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server, sync_playwright() as pw:
        threading.Thread(target=server.serve_forever, daemon=True).start()
        try:
            browser = pw.chromium.launch(executable_path=args.chromium, args=["--enable-unsafe-swiftshader"])
            page = browser.new_page()
            page.goto(f"http://127.0.0.1:{server.server_port}/")
            page.wait_for_function("!!window.record")
            for i in range(43):
                data = page.evaluate("i=>record(i)", i)
                (stage / f"{i}.png").write_bytes(base64.b64decode(data))
            browser.close()
        finally:
            server.shutdown()
    subprocess.run(["node", rooms / "cabin-pack.mjs", stage, rooms / "reel"], check=True)
