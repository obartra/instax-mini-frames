"""Check packed printer geometry, embedded texture and per-asset size limits."""
import hashlib, json
from io import BytesIO
from pathlib import Path
from struct import unpack_from
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
# Register additional garden-format housings here with their own reviewed limits.
HOUSINGS = [("dist/garden/printer.bin", 4900, 165388, 768),
            ("dist/garden/cast-printer.bin", 8000, 275000, 1024),
            ("dist/garden/tide-printer.bin", 8000, 725000, 2048)]


def check(data, triangles, byte_limit, texture_limit):
    if len(data) > byte_limit or len(data) < 8:
        raise ValueError("Invalid packet size or exceeded transfer budget")
    vertices, count = unpack_from("<II", data)
    if not 3 <= vertices <= 65536 or not 3 <= count <= triangles * 3 or count % 3:
        raise ValueError("Invalid mesh counts or exceeded triangle budget")
    start = 8 + 13 * vertices + vertices % 2
    end = start + 2 * count
    if end >= len(data) or max(unpack_from(f"<{count}H", data, start)) >= vertices:
        raise ValueError("Invalid index buffer")
    with Image.open(BytesIO(data[end:])) as texture:
        if texture.format != "WEBP" or max(texture.size) > texture_limit:
            raise ValueError("Unexpected texture format or resolution")
        texture.load()
        print(count // 3, "triangles,", len(data), "bytes,", texture.size)


if __name__ == "__main__":
    for name, *limits in HOUSINGS:
        print(name)
        check((ROOT / name).read_bytes(), *limits)

    source = json.loads((ROOT / "brutalist/printer.json").read_text())
    packet = (ROOT / "dist/garden/cast-printer.bin").read_bytes()
    if (source["generator"] != "Meshy" or not source["geometry_task_id"]
            or not source["texture_task_id"] or source["source_triangles"] <= source["final_triangles"]
            or source["final_triangles"] * 3 != unpack_from("<I", packet, 4)[0]
            or hashlib.sha256(packet).hexdigest() != source["packet_sha256"]):
        raise ValueError("Check Meshy provenance and rebuild the Brutalist printer")
    world = (ROOT / "dist/cast/world.mjs").read_text()
    if "asset(tide?'tide-printer':'cast-printer')" not in world or "gantry(bench,shell,dust)" not in world or (ROOT / "dist/cast/machine.webp").exists():
        raise ValueError("Mount the reduced Meshy shell and remove the placeholder")

    registry = json.loads((ROOT / "island/printers.json").read_text())
    worlds = json.loads((ROOT / "dist/worlds.json").read_text())
    if set(registry) != {world["id"] for world in worlds}:
        raise ValueError("Register each collection's Meshy housing")
    if len({r["task_id"] for r in registry.values()}) != len(registry):
        raise ValueError("Each collection needs its own housing")
    for world, rec in registry.items():
        buffers = []
        for path, digest in rec["assets"].items():
            raw = (ROOT / "dist" / path).read_bytes()
            if hashlib.sha256(raw).hexdigest() != digest:
                raise ValueError(f"Recheck {world} against the Meshy source before updating {path}")
            buffers.append(raw)
        total = sum(map(len, buffers))
        raw = buffers[0]
        vertices, count = unpack_from("<II", raw)
        if world in ("study", "rococo"):
            stride = 16 if world == "study" else 10
            start = 4 + vertices * stride
            count = (len(raw) - start) // 2
            if max(unpack_from(f"<{count}H", raw, start)) >= vertices:
                raise ValueError("Invalid housing indices")
            for texture in buffers[1:]:
                with Image.open(BytesIO(texture)) as image:
                    image.verify()
            limit = (36000, 965000) if world == "study" else (16000, 400000)
            if count > 3 * limit[0] or total > limit[1]:
                raise ValueError(f"{world} exceeds its reviewed budget")
        if (rec["generator"] != "Meshy" or not rec["task_id"] or not rec["source_sha256"]
                or count != rec["packed_triangles"] * 3 or total != rec["transfer_bytes"]
                or rec["source_triangles"] <= count // 3 or rec["albedo_correlation_64px"] < .99):
            raise ValueError(f"Invalid reduction record for {world}")

    # The live Kumiko carriage is installed separately. A second extruder
    # or fixed crossbar must never be present in the packed housing.
    import numpy as np
    raw = (ROOT / "dist/garden/printer.bin").read_bytes()
    vertices, count = unpack_from("<II", raw)
    offset = 8 + 9 * vertices + vertices % 2
    xyz = np.frombuffer(raw, "<i2", vertices*3, 8).reshape(-1, 3)/32767
    uv = np.frombuffer(raw, "<u2", vertices*2, offset).reshape(-1, 2)/65535
    start = offset + 4*vertices
    faces = np.frombuffer(raw, "<u2", count, start).reshape(-1, 3)
    low, high = xyz[faces].min(1), xyz[faces].max(1)
    if ((low[:,0] < .53) & (high[:,0] > -.53) & (low[:,1] < .47) & (high[:,1] > -.24)).any():
        raise ValueError("Kumiko carriage volume obstructed by static hardware")
    lid = faces[(low[:,1] > .475) & (high[:,1] < .55)]
    if not len(lid):
        raise ValueError("Missing cedar lid")
    with Image.open(BytesIO(raw[start+2*count:])) as texture:
        grain = np.asarray(texture.convert("L"))
        lo, hi = (uv[lid].min((0,1))*texture.size).astype(int), (uv[lid].max((0,1))*texture.size).astype(int)
        if grain[lo[1]:hi[1]+1, lo[0]:hi[0]+1].min() < 75:
            raise ValueError("Cedar lid samples a dark patch in the atlas")

    # Include the reusable rack when evaluating each mobile budget.
    rack = (ROOT / "dist/garden/reels.bin").read_bytes()
    n, count = unpack_from("<II", rack)
    roles = rack[8+9*n:8+10*n]
    if (len(rack) != 8+10*n+count*2 or count % 3 or set(roles) != set(range(6))
            or max(unpack_from(f"<{count}H", rack, 8+10*n)) >= n):
        raise ValueError("Invalid reel geometry or missing filament slots")
    for world, (_, triangles, byte_limit, _) in zip(("island", "brutalist", "greco-roman"), HOUSINGS):
        rec = registry[world]
        if rec["packed_triangles"] + count//3 > triangles or rec["transfer_bytes"] + len(rack) > byte_limit:
            raise ValueError(f"{world} printer and rack exceed budget")
