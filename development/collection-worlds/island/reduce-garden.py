"""Run in Blender background mode with --python island/reduce-garden.py -- PATH_TO_EXPORTS. Preserve UV seams."""
from pathlib import Path
import sys, bpy, bmesh, numpy as np
folder=Path(sys.argv[-1])
budgets=[('peak',930),('rock',154),('lantern',894),('tree',2500)]
if '--cast-printer' in sys.argv:budgets=[('cast-printer',5300)]
if '--tide-printer' in sys.argv:budgets=[('tide-printer',5000)]
for name,budget in ([('printer',2270)] if '--printer' in sys.argv else budgets):
 data=np.load(folder/(name+'-mesh.npz'))
 geo=bpy.data.meshes.new(name)
 geo.from_pydata(data['pos'].tolist(),[],data['idx'].reshape(-1,3).tolist())
 layer=geo.uv_layers.new()
 layer.data.foreach_set('uv',data['uv'][data['idx'].ravel()].astype('f').ravel())
 bm=bmesh.new();bm.from_mesh(geo)
 bmesh.ops.remove_doubles(bm,verts=list(bm.verts),dist=.00002)
 bm.to_mesh(geo);bm.free()
 ob=bpy.data.objects.new(name,geo)
 bpy.context.collection.objects.link(ob)
 mod=ob.modifiers.new('Simplify','DECIMATE');mod.ratio=budget/len(geo.polygons);mod.use_collapse_triangulate=True
 baked=ob.evaluated_get(bpy.context.evaluated_depsgraph_get()).data
 rows=np.array([(*baked.vertices[v.vertex_index].co,*baked.vertices[v.vertex_index].normal,*baked.uv_layers.active.data[v.index].uv) for v in baked.loops])
 verts,indices=np.unique(rows.round(6),axis=0,return_inverse=True)
 np.savez(folder/(name+'-small.npz'),pos=verts[:,:3],norm=verts[:,3:6],uv=verts[:,6:],idx=indices.ravel())
