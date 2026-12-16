"""Exact-input cache for a single balcony's finished JPEG and WebP files.

Only pixels are reused. The caller still builds/checks CAD and validates
downloads and the website. A miss or damaged entry always renders normally.
"""
import hashlib
import json
import re
import shutil
import tempfile
from pathlib import Path

from PIL import Image


def digest(path):
    with Path(path).open("rb") as stream:
        return hashlib.file_digest(stream, "sha256").hexdigest()


def key_for(kit, configs, back, photo, implementation, runtime, conversion):
    """Fingerprint every mesh actually read and all resolved scene parameters."""
    kit = Path(kit)
    mesh_names = set()
    for config in configs:
        for scene in config["scenes"].values():
            mesh_names.update(name for name, _, _ in scene
                              if name not in ("Film", "Back") and not name.startswith("@"))
    payload = dict(
        schema=1, kit=kit.name, configs=configs,
        meshes={name: digest(kit / (name + ".stl")) for name in sorted(mesh_names)},
        back=digest(back), photo=digest(photo),
        implementation=[digest(path) for path in implementation],
        runtime=runtime, conversion=conversion,
    )
    return hashlib.sha256(json.dumps(payload, sort_keys=True, separators=(",", ":")).encode()).hexdigest()


def valid_image(path):
    with Image.open(path) as image:
        if image.format != {".jpg": "JPEG", ".webp": "WEBP"}[path.suffix]:
            raise ValueError(f"Unexpected image format: {path}")
        image.verify()


class RenderCache:
    def __init__(self, directory):
        self.directory = Path(directory)
        self.directory.mkdir(parents=True, exist_ok=True)
        self.used = set()
        self.hits = self.misses = 0

    def restore(self, key, outputs):
        """Check the complete manifest before copying any file."""
        self.used.add(key)
        entry = self.directory / key
        try:
            manifest = json.loads((entry / "manifest.json").read_text())
            if manifest["key"] != key or set(manifest["files"]) != set(outputs):
                raise ValueError("Wrong render manifest")
            for name in outputs:
                f = entry / name
                if digest(f) != manifest["files"][name]:
                    raise ValueError(f"Render digest mismatch: {name}")
                valid_image(f)
        except (OSError, ValueError, KeyError, TypeError, SyntaxError):
            self.misses += 1
            return False
        for name, target in outputs.items():
            target.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(entry / name, target)
        self.hits += 1
        return True

    def save(self, key, outputs):
        """Record all files together, publishing the manifest last."""
        self.used.add(key)
        with tempfile.TemporaryDirectory(dir=self.directory) as tmp:
            candidate = Path(tmp) / "complete"
            candidate.mkdir()
            files = {}
            for name, source in outputs.items():
                target = candidate / name
                shutil.copyfile(source, target)
                valid_image(target)
                files[name] = digest(target)
            (candidate / "manifest.json").write_text(json.dumps(
                dict(key=key, files=files), sort_keys=True) + "\n")
            entry = self.directory / key
            if entry.exists():
                shutil.rmtree(entry)
            candidate.rename(entry)

    def finish(self):
        for path in self.directory.iterdir():
            if path.is_dir() and re.fullmatch(r"[a-f0-9]{64}", path.name) and path.name not in self.used:
                shutil.rmtree(path)
        print(f"Balcony rendering: {self.hits} kits reused, {self.misses} kits rendered.")
