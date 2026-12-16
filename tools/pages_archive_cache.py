#!/usr/bin/env python3
"""Cache only deterministic download assembly, never validation results.

A hit must match the complete ordered input ZIP bytes, recipe, Python/zlib,
and implementation. Verify both the saved digest and ZIP CRC before reuse.
Without an explicit cache directory, build everything from scratch.
"""
import hashlib
import json
import re
import shutil
import sys
import zipfile
import zlib
from pathlib import Path


def digest(path):
    with Path(path).open("rb") as stream:
        return hashlib.file_digest(stream, "sha256").hexdigest()


class ArchiveCache:
    def __init__(self, directory, implementation):
        self.directory = Path(directory) if directory else None
        self.used = set()
        self.hits = self.misses = 0
        if self.directory:
            self.directory.mkdir(parents=True, exist_ok=True)
            self.version = [sys.version, zlib.ZLIB_VERSION, zlib.ZLIB_RUNTIME_VERSION,
                            *[digest(p) for p in implementation]]

    def build(self, target, sources, recipe, builder):
        target = Path(target)
        if self.directory is None:
            builder(target)
            return
        inputs = [self.version, recipe, [digest(p) for p in sources]]
        key = hashlib.sha256(json.dumps(inputs, ensure_ascii=True,
                                        separators=(",", ":")).encode()).hexdigest()
        self.used.add(key)
        archive = self.directory / (key + ".zip")
        checksum = self.directory / (key + ".sha256")
        try:
            if digest(archive) == checksum.read_text().strip():
                with zipfile.ZipFile(archive) as saved:
                    if saved.testzip() is None:
                        shutil.copyfile(archive, target)
                        self.hits += 1
                        return
        except (OSError, ValueError, zipfile.BadZipFile, RuntimeError):
            # An absent, obsolete or damaged entry is a normal cache miss.
            pass
        builder(target)
        with zipfile.ZipFile(target) as built:
            if built.testzip() is not None:
                raise ValueError(f"Invalid generated archive: {target}")
        # Publish the checksum last so an interrupted build cannot be reused.
        checksum.unlink(missing_ok=True)
        shutil.copyfile(target, archive)
        checksum.write_text(digest(archive) + "\n")
        self.misses += 1

    def finish(self):
        if self.directory is None:
            return
        # A prefix restore may contain stale keys. Bound the next cache
        # snapshot to artifacts actually used to build this site.
        for path in self.directory.iterdir():
            if re.fullmatch(r"[0-9a-f]{64}\.(zip|sha256)", path.name):
                if path.stem not in self.used:
                    path.unlink()
        print(f"Download assembly: {self.hits} cache hits, {self.misses} rebuilt.")
