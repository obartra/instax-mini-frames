from pathlib import Path
import sys,hashlib,zipfile,re,json,shutil,numpy as np,fast_simplification as fs
source=Path(sys.argv[1]);web=source/'website/space-age';out=Path('dist')
frames=json.loads((out/'frames.json').read_text())
for i,(r,f) in enumerate(zip(json.loads((web/'frames.json').read_text()),frames),1):
 assert r['title']==f['title']
 c=r['colorPlan'];p=source/'development/shared-backs/space-age'/(r['id']+'-Front.3mf')
 assert hashlib.sha256(p.read_bytes()).hexdigest()==c['source_front_sha256']
 b=zipfile.ZipFile(p).read('3D/3dmodel.model')
 v=np.array(re.findall(rb'<vertex x="([^"]+)" y="([^"]+)" z="([^"]+)"',b),float)
 faces=np.array(re.findall(rb'<triangle v1="(\d+)" v2="(\d+)" v3="(\d+)"',b),np.int32)
 # Retain straight seams and avoid repeated edge collapses near the lip.
 points,idx=fs.simplify(v,faces,target_count=min(len(faces),54000),agg=4)
 assert len(points)<65536
 with (out/('%02d.bin'%i)).open('wb') as dst:
  np.array([len(points)],'<u4').tofile(dst);np.round(points*100).astype('<i2').tofile(dst);idx.astype('<u2').tofile(dst)
 f.pop('swatch',None)
 f.update(palette=[c['initial_color']]+[x['color'] for x in c['changes']],levels=[round(c['source_min_z_mm']+x['render_boundary_mm'],4) for x in c['changes']],after=[x['after_completed_layer'] for x in c['changes']],loading=r['loading'],description=r['about'],photoZ=r['photoMetrics']['photo_source_z_mm'],sourceTriangles=len(faces),triangles=len(idx))
 print(i,len(faces),len(idx),v.min(0),v.max(0),f['levels'],flush=True)
(out/'frames.json').write_text(json.dumps(frames,indent=1)+'\n')
