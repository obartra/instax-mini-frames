"""Regression controls for cleanup without removing runtime gallery assets."""
from pathlib import Path
import sys
import tempfile
import unittest
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'tools'))
import check_repository_hygiene as hygiene


class RepositoryHygieneTests(unittest.TestCase):
    def test_dynamic_nested_gallery_cutouts_survive(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            inputs = {
                'website/rococo/gallery.js': 'const cutSrc=s=>s;',
                'website/rococo/frames.json': '{"src":"media/unified/front.webp"}',
                'website/rococo/index.html': '<script src="gallery.js"></script>',
                'website/rococo/media/unified/front.webp': '',
                'website/rococo/media/unified/front-cut.webp': '',
            }
            paths = [Path(p) for p in inputs]
            for name, content in inputs.items():
                target = root / name
                target.parent.mkdir(parents=True, exist_ok=True)
                target.write_text(content)
            with patch.object(hygiene, 'ROOT', root):
                self.assertEqual(hygiene.check(paths), [])
                orphan = Path('website/rococo/media/old.webp')
                (root / orphan).write_bytes(b'old')
                self.assertEqual(hygiene.check(paths + [orphan]),
                                 [f'unreferenced website asset: {orphan}'])

    def test_tracked_interim_outputs_are_rejected(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            paths = [Path('dist/frame.zip'), Path('tools/__pycache__/job.pyc'),
                     Path('output/trial.blend1')]
            with patch.object(hygiene, 'ROOT', root):
                self.assertEqual(hygiene.check(paths),
                                 [f'interim file in repository: {p}' for p in paths])

    def test_cutout_without_runtime_original_is_not_implicitly_kept(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            orphan = Path('website/kumiko/media/old-cut.webp')
            with patch.object(hygiene, 'ROOT', root):
                self.assertEqual(hygiene.check([orphan]),
                                 [f'unreferenced website asset: {orphan}'])
