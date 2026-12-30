"""Restore the two large review reels locally without touching the live site."""
from hashlib import sha256
from pathlib import Path

root = Path(__file__).resolve().parent
expected = {
    'Brutalist.mp4': '6e61c15af22138e9b5cbc23e08136e0f90c3f387ff176be617caf2a71313cd63',
    'orb-dives.mp4': '79be9b625c88b7c992c58990969e4a5df40d492841ccba6c01e2b24430ee333f',
}
for name, digest in expected.items():
    target = root / 'public' / name
    if target.exists():
        if sha256(target.read_bytes()).hexdigest() != digest:
            raise SystemExit(f'Refusing to overwrite modified {name}')
    else:
        parts = sorted((root / 'review-media').glob(name + '.*'))
        data = b''.join(part.read_bytes() for part in parts)
        if sha256(data).hexdigest() != digest:
            raise SystemExit(f'Incomplete or corrupt parts for {name}')
        target.write_bytes(data)
    print(f'Verified {name}')
