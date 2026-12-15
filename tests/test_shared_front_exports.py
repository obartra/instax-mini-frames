# SPDX-License-Identifier: MIT
"""Lossless STL export must retain small faces and binary64 coordinates."""
import sys
import importlib.util
from pathlib import Path
import tempfile
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'tools'))
from export_shared_fronts import write_stl
from verify_shared_backs import read_ascii_stl

ROOT = Path(__file__).resolve().parents[1]
BUNDLE = ROOT / 'development/shared-backs/brutalist-standard/source-patches'
spec = importlib.util.spec_from_file_location('standard_patch_test', BUNDLE / 'regenerate.py')
patch = importlib.util.module_from_spec(spec)
spec.loader.exec_module(patch)


class SharedFrontExportTests(unittest.TestCase):
    def test_roundtrip_retains_sub_float32_triangle(self):
        # Rounding to binary32 would merge these coordinates and erase a face.
        vertices = [(30.0, 27.0, 0.0), (30.000000000000004, 27.0, 0.0),
                    (30.0, 27.000000000000004, 0.4), (-2.8, 1.9, 8.0)]
        faces = [(0, 1, 2), (3, 2, 1)]
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / 'Front.stl'
            write_stl(path, vertices, faces, 'precision-control')
            self.assertEqual(read_ascii_stl(path),
                             [tuple(vertices[i] for i in face) for face in faces])

    def test_patch_reader_preserves_negative_zero(self):
        vertices = [(-0.0, 0.0, 0.0), (1.0, 0.0, 0.0), (0.0, 1.0, 0.0)]
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / 'minimal.3mf'
            patch.write_3mf(path, vertices, [(0, 1, 2)], 'signed-zero-control')
            actual, faces = patch.read_3mf(path.read_bytes())
            self.assertEqual(patch.digest_vertices(actual), patch.digest_vertices(vertices))
            self.assertEqual(faces, [[0, 1, 2]])

    def test_patch_export_preserves_an_existing_stl(self):
        with tempfile.TemporaryDirectory() as folder:
            out = Path(folder)
            existing = out / 'B01-Front.stl'
            existing.write_bytes(b'keep this user file')
            with self.assertRaises(FileExistsError):
                patch.regenerate(ROOT, BUNDLE, 'B01', out, stl=True)
            self.assertEqual(existing.read_bytes(), b'keep this user file')
            self.assertFalse((out / 'B01-Front.3mf').exists())

    def test_patch_export_refuses_dangling_output_symlinks(self):
        for extension in ('3mf', 'stl'):
            with self.subTest(extension=extension), tempfile.TemporaryDirectory() as folder:
                base = Path(folder)
                out = base / 'output'
                out.mkdir()
                outside = base / ('outside.' + extension)
                link = out / ('B01-Front.' + extension)
                link.symlink_to(outside)
                with self.assertRaises(FileExistsError):
                    patch.regenerate(ROOT, BUNDLE, 'B01', out, stl=True)
                self.assertTrue(link.is_symlink())
                self.assertFalse(outside.exists())


if __name__ == '__main__':
    unittest.main()
