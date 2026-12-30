from pathlib import Path
import base64
src=Path('louvre/view.html').read_text().replace('/*MODEL*/',Path('louvre/world.js').read_text())
src=src.replace('/*GLASS*/',Path('louvre/glass.js').read_text()).replace('/*SHUTTER*/',Path('louvre/shutter.js').read_text())
engine=Path('dist/study/atelier.js').read_text().split('\n',1)[1]
import sys
for standalone in ([False] if "--site-only" in sys.argv else [False,True]):
 s=src.replace('/*ENGINE*/',engine)
 for key,f,m in [('CONSOLE','study/salon2.jpg','jpeg'),('PALACE','study/palais.jpg','jpeg'),('WALL','study/salon0.jpg','jpeg'),('DOOR','study/salon1.jpg','jpeg'),('FRAME','study/salon3.jpg','jpeg'),('DAY','study/louvre.jpg','jpeg'),('NIGHT','study/louvre.png','png')]:
  s=s.replace('/*'+key+'*/','data:image/'+m+';base64,'+base64.b64encode(Path('dist/'+f).read_bytes()).decode() if standalone else './'+f)
 Path('/mnt/data/Louvre-Flight.html' if standalone else 'dist/louvre.html').write_text(s)
