# SPDX-License-Identifier: MIT
"""Lossless STL export must retain small faces and binary64 coordinates."""
import sys
from pathlib import Path
import tempfile
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'tools'))
from export_shared_fronts import write_stl
from verify_shared_backs import read_ascii_stl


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


if __name__ == '__main__':
    unittest.main()
