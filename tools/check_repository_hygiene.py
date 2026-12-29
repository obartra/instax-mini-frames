#!/usr/bin/env python3
"""Check repository inputs without deleting files or rewriting model packages.

This is a conservative reference check, not a browser dependency graph. Text
references anywhere in the repository retain an asset. Gallery cutouts are
derived at runtime from the corresponding original WebP path.
"""
from pathlib import Path
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
TEXT = {'.md', '.json', '.html', '.js', '.css', '.py', '.yml', '.yaml',
        '.txt', '.xml', '.svg'}
ASSETS = {'.png', '.jpg', '.jpeg', '.webp', '.mp4', '.woff2', '.svg',
          '.js', '.css'}
TRANSIENT_DIRS = {'__pycache__', '.venv', 'node_modules', '.pytest_cache',
                  '.ruff_cache', '.ci-source-baseline'}
TRANSIENT_ROOTS = {'build', 'dist', 'output', 'tmp'}
TRANSIENT_SUFFIXES = {'.pyc', '.pyo', '.log', '.tmp', '.blend1', '.bak'}


def files():
    result = subprocess.run(
        ['git', 'ls-files', '-z', '--cached', '--others', '--exclude-standard'],
        cwd=ROOT, check=True, stdout=subprocess.PIPE)
    return sorted({Path(p) for p in result.stdout.decode().split('\0')
                   if p and (ROOT / p).is_file()})


def check(paths):
    errors = []
    texts = {p: (ROOT / p).read_text(errors='replace')
             for p in paths if p.suffix.lower() in TEXT}
    for p in paths:
        if (p.parts[0] in TRANSIENT_ROOTS
                or set(p.parts) & TRANSIENT_DIRS
                or p.suffix.lower() in TRANSIENT_SUFFIXES
                or p.name == '.DS_Store' or p.name.endswith('~')):
            errors.append(f'interim file in repository: {p}')
        if p.parts[0] != 'website' or p.suffix.lower() not in ASSETS:
            continue
        if any(p.name in text for source, text in texts.items() if source != p):
            continue
        # Existing galleries derive these paths when changing collection view.
        gallery = Path(*p.parts[:2]) / 'gallery.js'
        original = p.with_name(p.name.removesuffix('-cut.webp') + '.webp')
        if (p.name.endswith('-cut.webp') and original in paths
                and 'cutSrc' in texts.get(gallery, '')
                and any(original.name in text for source, text in texts.items()
                        if source != original)):
            continue
        errors.append(f'unreferenced website asset: {p}')
    return errors


if __name__ == '__main__':
    if sys.argv[1:] == ['--tracked']:
        # Sparse CI has every tracked path in the index, but only reads
        # text contents. A missing text input must fail the check.
        paths = [Path(p) for p in subprocess.check_output(
            ['git', 'ls-files', '--cached', '-z'], cwd=ROOT).decode().split('\0') if p]
    else:
        paths = files()
    errors = check(paths)
    if errors:
        print('\n'.join(errors), file=sys.stderr)
        raise SystemExit(1)
    print(f'PASS: {len(paths)} repository files; no interim files or '
          'unreferenced website media, scripts or styles.')
