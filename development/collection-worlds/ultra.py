"""Run blender -b -t 7 -P ultra.py from the project root."""
import json, pathlib, struct, zlib
import numpy as np
from mathutils import Matrix
from mathutils.bvhtree import BVHTree
from pathlib import Path
# Reuse the production prop dimensions and Cinema I lens.
source=Path('shoot.py').read_text()
exec(source.split('# Physical table')[0].replace('md.segments=10','md.segments=4').replace('vertices=96','vertices=56').replace('segments=96','segments=64'))
out=Path('dist/ultra');out.mkdir(exist_ok=True)
pack=Path('stage');pack.mkdir(exist_ok=True)
def section(name):
 global group
 group=b.data.collections.new(name);s.collection.children.link(group)
 b.context.view_layer.active_layer_collection=b.context.view_layer.layer_collection.children[name]
def export(name):
 b.ops.object.select_all(action='DESELECT')
 for obj in group.objects:
  if obj.type=='MESH':obj.select_set(True)
 b.ops.export_scene.gltf(filepath=str(out/(name+'.glb')),use_selection=True,export_apply=True,export_yup=True,export_texcoords=False,export_tangents=False)
section('Architecture')
seat=mat('oxblood',(.24,.016,.009),.05,.32)
wall=mat('walnut',(.049,.016,.011),.28,.34)
blue=mat('blue cove',(.12,.58,.9),0,.25,3)
# All coordinates in cabinet units. One unit corresponds to 160 mm.
box(black,34,.3,32,0,-6.45,0)
box(wall,34,.4,32,0,9,0)
for side in [-1,1]:
 box(wall,.5,16,32,side*15.95,1,0)
 box(wall,2,14,1,side*15,1,-12,.46)
 box(gold,.28,10,.4,side*14.1,2,-11.62,.12)
 for j in range(7):
  box(gold,.12,.15,26,side*(8+j),8.6,0)
 for z in [-7,1,9]:
  cyl(gold,.08,3,side*10,7.2,z)
  ball(red,side*10,5.65,z,1.18,.49,1.18)
  cyl(light,1.08,.095,side*10,5.42,z)
  tor(gold,1.1,.055,side*10,5.42,z,False)
# Window remains open to infinity. Never train on Earth or a moving prop.
box(wall,32,6,1,0,-3.55,-12.5)
box(wall,32,2,1,0,8,-12.5)
for y in [-.56,7]:
 box(gold,30,.42,.7,0,y,-11.9,.2)
 box(blue,29,.074,.095,0,y+(.21 if y<0 else -.21),-11.8)
for x in [-10.5,9.7]:
 box(wall,.8,8.2,.95,x,3.2,-12,.35).rotation_euler.y=-.15
 box(gold,.17,8.2,.16,x,3.2,-11.49,.07).rotation_euler.y=-.15
for i in range(47):
 x=(i-23)*.65
 box(seat,.645,3.55,1,x,-2.28,-10.84,.31)
box(gold,30,.13,.18,0,-.53,-10.85,.06)
box(seat,30,.86,3.7,0,-3.98,-9.75,.4)
box(black,30,2,3.3,0,-5.26,-10)
for x in [-11.8,11.8]:
 cyl(table,3.25,.19,x,-1.91,-5.5);tor(gold,3.23,.067,x,-1.91,-5.5,False)
 cyl(silver,.35,4.5,x,-4.1,-5.5)
export('room')
room=group
section('Live counter')
cyl(table,6.4,.22,0,-1.85,-.85);tor(silver,6.39,.07,0,-1.8,-.85,False)
cyl(black,6.38,.21,0,-2.06,-.85);tor(ember,6.37,.03,0,-2.06,-.85,False)
cyl(silver,.72,4.3,0,-4.25,-.85)
exec(source[source.index('def mushroom'):source.index('for i in range(31)')].replace('(-3.7,1.46)','(-3.7,1.46)'))
export('counter')
section('Registration only - hide for live machine')
exec(source[source.index("if not os.getenv('EMPTY_DINER')"):source.index('# Mushroom')])
section('Lighting and track')
exec(source[source.index('img=b.data'):source.index("a=mat('backdrop'")])
exec(source[source.index('area(-3.5'):source.index('intensity=0')])
cam.data.dof.use_dof=False
s.render.resolution_x=1280;s.render.resolution_y=720;s.render.resolution_percentage=100
s.render.fps=30;s.frame_start=1;s.frame_end=61;s.unit_settings.scale_length=.16
views=[]
rot=Matrix.Rotation(-pi/2,3,'X')
for i in range(61):
 u=i/60;t=u*u*(3-2*u);arc=sin(pi*t)
 cam.location=loc(-6.35*(1-t)+1.23*arc,1.87*(1-t)-.55*arc,8.95-2.55*t-.65*arc)
 cam.rotation_euler=(-cam.location).to_track_quat('-Z','Y').to_euler()
 cam.keyframe_insert('location',frame=i+1);cam.keyframe_insert('rotation_euler',frame=i+1)
 q=(rot@cam.rotation_euler.to_matrix()).to_quaternion()
 views.append(dict(intrinsics=dict(fx=720,fy=720,cx=640,cy=360,width=1280,height=720),extrinsics=dict(position=list(rot@cam.location*.16),quaternion=[q.x,q.y,q.z,q.w],coordinateSystem='rub')))
s.frame_set(61)
b.ops.file.pack_all()
b.ops.wm.save_as_mainfile(filepath=str(pack.absolute()/'Orbital.blend'),compress=True)
(pack/'track.json').write_text(json.dumps(views))
# Rasterize only the environment using an evaluated BVH. Rays have optical z = -1.
deps=b.context.evaluated_depsgraph_get()
verts=[];faces=[]
for o in room.objects:
 mesh=o.evaluated_get(deps).data
 offset=len(verts);verts.extend([o.matrix_world@v.co for v in mesh.vertices])
 faces.extend([tuple(offset+j for j in p.vertices) for p in mesh.polygons])
tree=BVHTree.FromPolygons(verts,faces)
for i in [60,0,15,30,45,54]:
 s.frame_set(i+1)
 origin=cam.location.copy();R=cam.rotation_euler.to_matrix();axis=R@Vector((0,0,-1))
 rays=[R@Vector(((x-639.5)/720,0,0)) for x in range(1280)]
 depth=np.zeros((720,1280),dtype='<f')
 for y in range(720):
  row=R@Vector((0,(359.5-y)/720,-1))
  for x,v in enumerate(rays):
   hit=tree.ray_cast(origin,row+v)[0]
   if hit is not None:depth[y,x]=(hit-origin).dot(axis)*.16
 assert .1<depth.max()<10 and np.count_nonzero(depth)>10000
 # Linear scanline EXR, one 32-bit float Y channel, no compression.
 def attr(n,t,d):return n.encode()+b'\0'+t.encode()+b'\0'+struct.pack('<I',len(d))+d
 rect=struct.pack('<4i',0,0,1279,719)
 header=struct.pack('<II',20000630,2)+attr('channels','chlist',b'Y\0'+struct.pack('<4i',2,0,1,1)+b'\0')+attr('compression','compression',b'\0')+attr('dataWindow','box2i',rect)+attr('displayWindow','box2i',rect)+attr('lineOrder','lineOrder',b'\0')+attr('pixelAspectRatio','float',struct.pack('<f',1))+attr('screenWindowCenter','v2f',bytes(8))+attr('screenWindowWidth','float',struct.pack('<f',1))+b'\0'
 with (pack/f'depth-{i}.exr').open('wb') as f:
  f.write(header)
  for y in range(720):f.write(struct.pack('<Q',len(header)+720*8+y*5128))
  for y,row in enumerate(depth):f.write(struct.pack('<ii',y,5120)+row.tobytes())
 (pack/f'camera-{i}.json').write_text(json.dumps(views[i],indent=2))
 print(i,depth.max(),flush=True)
