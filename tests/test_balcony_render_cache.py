"""Regression tests for exact per-kit rendering inputs and output parity."""
import copy
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools"))
sys.path.insert(0, str(ROOT / "development/mediterranean-balconies"))
from balcony_render_cache import RenderCache, key_for
import render


class RenderCacheTests(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)
        self.kit = self.root / "01-kit"
        self.kit.mkdir()
        self.mesh = self.kit / "Wall.stl"
        self.mesh.write_bytes(b"wall mesh")
        self.back = self.root / "Back.stl"
        self.back.write_bytes(b"back mesh")
        self.photo = self.root / "photo.png"
        self.photo.write_bytes(b"photo bytes")
        self.code = self.root / "render.py"
        self.code.write_text("renderer")
        self.configs = [dict(res=880, samples=32, top=64, cutout=False,
                             scenes={"Front": [["Wall", "ivory", [[1]]],
                                               ["Back", "black", [[1]]],
                                               ["Film", "photo", [[1]]],
                                               ["@3/1", "steel", [[1]]]]})]
        self.cache = RenderCache(self.root / "cache")
        self.outputs = {name: self.root / name for name in ("Front.jpg", "front.webp")}
        for path in self.outputs.values():
            Image.new("RGB", (10, 10), (23, 45, 67)).save(path)

    def key(self, configs=None, runtime=None, conversion=None):
        return key_for(self.kit, configs or self.configs, self.back, self.photo,
                       [self.code], runtime or ["Blender 4.3.2"], conversion or ["quality=90"])

    def test_exact_input_changes_and_other_kit_is_independent(self):
        key = self.key()
        (self.kit / "unreferenced.stl").write_bytes(b"new")
        other = self.root / "02-kit"
        other.mkdir()
        (other / "Wall.stl").write_bytes(b"changed")
        self.assertEqual(self.key(), key)
        for path in (self.mesh, self.back, self.photo, self.code):
            original = path.read_bytes()
            path.write_bytes(original + b" changed")
            self.assertNotEqual(self.key(), key)
            path.write_bytes(original)
        for field, value in (("res", 500), ("samples", 16), ("top", 65), ("cutout", True)):
            configs = copy.deepcopy(self.configs)
            configs[0][field] = value
            self.assertNotEqual(self.key(configs), key)
        for field, value in ((1, "black"), (2, [[2]])):
            configs = copy.deepcopy(self.configs)
            configs[0]["scenes"]["Front"][0][field] = value
            self.assertNotEqual(self.key(configs), key)
        self.assertNotEqual(self.key(runtime=["Blender 4.4"]), key)
        self.assertNotEqual(self.key(conversion=["quality=80"]), key)

    def test_cache_restore_matches_every_byte(self):
        key = self.key()
        self.cache.save(key, self.outputs)
        expected = {name: path.read_bytes() for name, path in self.outputs.items()}
        for p in self.outputs.values():
            p.unlink()
        self.assertTrue(self.cache.restore(key, self.outputs))
        self.assertEqual(expected, {name: path.read_bytes() for name, path in self.outputs.items()})

    def test_corruption_and_missing_output_never_restore_partial_files(self):
        key = self.key()
        self.cache.save(key, self.outputs)
        for name in ("Front.jpg", "front.webp"):
            self.cache.save(key, self.outputs)
            (self.cache.directory / key / name).write_bytes(b"corrupted")
            expected = {name: path.read_bytes() for name, path in self.outputs.items()}
            self.assertFalse(self.cache.restore(key, self.outputs))
            self.assertEqual(expected, {name: path.read_bytes() for name, path in self.outputs.items()})
        self.cache.save(key, self.outputs)
        (self.cache.directory / key / "front.webp").unlink()
        self.assertFalse(self.cache.restore(key, self.outputs))
        self.assertFalse(self.cache.restore(key, {"Front.jpg": self.outputs["Front.jpg"]}))

    def test_render_model_cached_path_is_byte_identical_and_skips_blender(self):
        import prepare_site as site

        def fake_renderer(script, number, *args):
            self.assertEqual(script, "render.py")
            source = Path(args[args.index("--output") + 1])
            source.mkdir(parents=True, exist_ok=True)
            if "--cutout" in args:
                for view in ("Front", "Three-quarter", "Side"):
                    image = Image.new("RGBA", (16, 16))
                    image.paste((50, 80, 120, 255), (3, 5, 12, 14))
                    image.save(source / (view + "-cut.png"))
            else:
                for view in site.VIEWS + ("Closed",):
                    Image.new("RGB", (16, 16), (50, 80, 120)).save(source / (view + ".jpg"))

        def populate(folder, cache=None, key=None):
            gallery = folder / "gallery"
            gallery.mkdir(parents=True)
            source = folder / "jpg"
            site.render_model(1, source, gallery, cache, key)
            return {name: path.read_bytes() for name, path in site.render_outputs(1, source, gallery).items()}

        with patch.object(site, "run", side_effect=fake_renderer) as run:
            uncached = populate(self.root / "uncached")
            cold = populate(self.root / "cold", self.cache, lambda number: self.key())
            self.assertEqual(run.call_count, 4)
            warm = populate(self.root / "warm", self.cache, lambda number: self.key())
            self.assertEqual(run.call_count, 4)
            self.assertEqual(uncached, cold)
            self.assertEqual(cold, warm)
            self.mesh.write_bytes(b"changed")
            changed = populate(self.root / "changed", self.cache, lambda number: self.key())
            self.assertEqual(run.call_count, 6)
            self.assertEqual(changed, warm)

    def test_cli_preserves_existing_modes_and_accepts_seed(self):
        import prepare_site as site

        with patch.object(site, "stage") as stage, patch.object(site, "stage_website") as website, patch.object(site, "seed_render_cache") as seed:
            site.main([])
            stage.assert_called_once_with(False, False)
            stage.reset_mock()
            site.main(["--presentation-only"])
            stage.assert_called_once_with(True, False)
            stage.reset_mock()
            site.main(["--design-revision"])
            stage.assert_called_once_with(False, True)
            site.main(["--stage-only"])
            website.assert_called_once_with()
            site.main(["--seed-render-cache"])
            seed.assert_called_once_with()
            with self.assertRaises(SystemExit) as error:
                site.main(["--stage-only", "--seed-render-cache"])
            self.assertEqual(error.exception.code, 2)

    def test_configuration_preserves_all_legacy_view_and_pose_choices(self):
        # Original CLI's pose selection and view defaults, including special
        # folded shutters in C02 and C05, must remain identical.
        from types import SimpleNamespace
        tops = (0, 64, 69, 64, 64, 64, 64, 64, 62)
        with patch.dict(sys.modules, {"architecture": SimpleNamespace(TOP=tops)}):
            with patch.object(render, "prepare", side_effect=lambda kit, v, a, f: [v, a, f]):
                for number in range(1, 9):
                    for cutout in (False, True):
                        views = ("Front", "Three-quarter", "Side") if cutout else None
                        expected_views = views or (render.VIEWS if number in (1, 2, 4, 5, 8) else render.VIEWS[:-1])
                        expected = {v: [v, 130, 7] if v == "Front" and number in (2, 5)
                                    else [v, 160, None] for v in expected_views}
                        result = render.configuration(number, self.kit, 880, 32, views, cutout)
                        self.assertEqual(result, dict(res=880, samples=32, top=tops[number],
                                                      cutout=cutout, scenes=expected))


if __name__ == "__main__":
    unittest.main()
