# Run blender -b -t 3 -P greco/pack.py after node greco/decode.cjs.
import os
import bpy,bmesh,glob,struct,numpy as np
from pathlib import Path
out=bytearray()
total=0
root=os.environ.get('GRECO_TMP','/tmp/greco-assets/raw')
paths=sorted(glob.glob(root+'/greco-roman-G0[1-8]-[01].raw'))
assert len(paths)==16
for path in paths:
 data=Path(path).read_bytes()
 n,m=struct.unpack_from('<II',data)
 vertices=np.frombuffer(data,'<f4',n*3,8).reshape((-1,3))
 faces=np.frombuffer(data,'<u4',m*3,8+n*12).reshape((-1,3))
 mesh=bpy.data.meshes.new('structure')
 mesh.from_pydata(vertices.tolist(),[],faces.tolist())
 bm=bmesh.new();bm.from_mesh(mesh)
 bmesh.ops.remove_doubles(bm,verts=bm.verts[:],dist=.000009)
 bmesh.ops.dissolve_limit(bm,angle_limit=.005,verts=bm.verts[:],edges=bm.edges[:])
 bmesh.ops.triangulate(bm,faces=bm.faces[:])
 bm.to_mesh(mesh);bm.free()
 o=bpy.data.objects.new('frame',mesh);bpy.context.scene.collection.objects.link(o);bpy.context.view_layer.objects.active=o
 cap=16800 if '-0.raw' in path else 1800
 if len(mesh.polygons)>cap:
  mod=o.modifiers.new('view','DECIMATE');mod.ratio=cap/len(mesh.polygons)
  bpy.ops.object.modifier_apply(modifier='view')
 xyz=np.array([v.co[:] for v in mesh.vertices])
 indices=np.array([t.vertices[:] for t in mesh.loop_triangles],dtype='<u2')
 print(path,len(xyz),len(indices),xyz.min(axis=0),xyz.max(axis=0),flush=True)
 total+=len(indices)
 assert len(xyz)<65536 and abs(xyz).max()<.131 and len(indices)
 out.extend(struct.pack('<II',len(xyz),indices.size))
 out.extend(np.round(xyz*250000).astype('<i2').tobytes());out.extend(indices.tobytes())
 bpy.data.objects.remove(o,do_unlink=True)
assert total<=150000
(Path(os.environ.get('GRECO_OUT','dist/greco'))/'frames.bin').write_bytes(out)
print(len(out), total)
