from pathlib import Path
import struct
root=Path('dist/film')
with (root/'shot.bin').open('wb') as dst:
 for i in range(1,61):
  data=(root/('%02d.webp'%i)).read_bytes()
  assert data[8:12]==b'WEBP'
  dst.write(struct.pack('<I',len(data)))
  dst.write(data)
