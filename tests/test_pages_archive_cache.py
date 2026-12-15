"""Archive cache regression tests: hits, precise invalidation and corruption."""
import sys
import tempfile
import unittest
import zipfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tools"))
from pages_archive_cache import ArchiveCache


class ArchiveCacheTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.root = Path(self.tmp.name)
        self.src = self.root / "source.zip"
        self.output = self.root / "output.zip"
        self.code = self.root / "implementation.py"
        self.code.write_text("# original")
        self.folder = self.root / "cache"
        self.source(b"one")
        self.calls = 0

    def source(self, data):
        with zipfile.ZipFile(self.src, "w") as archive:
            archive.writestr("part", data)

    def build(self, target):
        self.calls += 1
        target.write_bytes(self.src.read_bytes())

    def run_cache(self, recipe="one", directory=True):
        cache = ArchiveCache(self.folder if directory else None, [self.code])
        cache.build(self.output, [self.src], [recipe], self.build)
        cache.finish()
        return cache

    def test_hit_and_output_identity(self):
        self.run_cache()
        expected = self.output.read_bytes()
        self.output.unlink()
        cache = self.run_cache()
        self.assertEqual((cache.hits, cache.misses, self.calls), (1, 0, 1))
        self.assertEqual(self.output.read_bytes(), expected)

    def test_invalidate_source_recipe_and_implementation(self):
        self.run_cache()
        self.source(b"two")
        self.assertEqual(self.run_cache().misses, 1)
        self.assertEqual(self.run_cache("different").misses, 1)
        self.code.write_text("# changed")
        self.assertEqual(self.run_cache("different").misses, 1)
        self.assertEqual(self.calls, 4)
        self.assertEqual(len(list(self.folder.glob("*.zip"))), 1)

    def test_corrupt_cache_rebuilt(self):
        self.run_cache()
        next(self.folder.glob("*.zip")).write_bytes(b"corrupt")
        self.assertEqual(self.run_cache().misses, 1)
        self.assertEqual(self.output.read_bytes(), self.src.read_bytes())

    def test_no_cache_for_release(self):
        self.run_cache()
        self.run_cache(directory=False)
        self.assertEqual(self.calls, 2)


if __name__ == "__main__":
    unittest.main()
