import bpy as b,struct,json,os,math
from mathutils import Vector
from pathlib import Path
root=Path(os.getcwd())/'dist'
b.ops.wm.read_factory_settings(use_empty=True)
s=b.context.scene;s.render.engine='CYCLES';s.cycles.samples=20;s.cycles.use_denoising=False;s.cycles.max_bounces=3
s.render.resolution_x=432;s.render.resolution_y=352;s.render.resolution_percentage=100
s.render.film_transparent=True;s.render.image_settings.file_format='WEBP';s.render.image_settings.color_mode='RGBA';s.render.image_settings.quality=93
s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast'
s.world=b.data.worlds.new('Fill');s.world.color=(.42,.37,.33)
def point(o):o.rotation_euler=(-o.location).to_track_quat('-Z','Y').to_euler()
b.ops.object.camera_add(location=(94,-157,720));cam=b.context.object;s.camera=cam;cam.data.type='ORTHO';cam.rotation_euler=(.21,.13,0)
for x,y,z,w,p in [(-135,220,240,215,1450000),(215,20,155,125,600000),(-190,-160,30,80,290000)]:
 b.ops.object.light_add(type='AREA',location=(x,y,z));o=b.context.object;o.data.energy=p;o.data.size=w;o.data.shape='DISK';point(o)
def mat(name):
 m=b.data.materials.new(name);m.use_nodes=True
 return m,m.node_tree.nodes.get('Principled BSDF')
m,bs=mat('Enamel');bs.inputs['Roughness'].default_value=.26
photos=[]
for path in ['coast','holiday']:
 a,sh=mat(path);tree=a.node_tree;tx=tree.nodes.new('ShaderNodeTexImage');tx.image=b.data.images.load(str(root/(path+'.webp')));tree.links.new(tx.outputs['Color'],sh.inputs['Base Color']);sh.inputs['Roughness'].default_value=.53;photos.append(a)
for i,f in enumerate(json.loads((root/'frames.json').read_text())):
 name='%02d'%(i+1);data=(root/(name+'.bin')).read_bytes();n=struct.unpack_from('<I',data)[0]
 pts=[Vector(v)/100 for v in struct.iter_unpack('<hhh',data[4:4+n*6])]
 mesh=b.data.meshes.new(name);mesh.from_pydata(pts,[],list(struct.iter_unpack('<HHH',data[4+n*6:])))
 frame=b.data.objects.new(name,mesh);s.collection.objects.link(frame)
 for p in mesh.polygons:p.use_smooth=True
 lo=Vector(map(min,zip(*pts)));hi=Vector(map(max,zip(*pts)));size=hi-lo
 frame.location=-(hi+lo)/2
 shade,shader=mat('PLA'+name)
 tree=shade.node_tree
 get=tree.nodes.new('ShaderNodeTexCoord')
 sep=tree.nodes.new('ShaderNodeSeparateXYZ')
 tree.links.new(get.outputs['Object'],sep.inputs[0])
 def color(h):return [pow(int(h[k:k+2],16)/255,2.2) for k in (1,3,5)]+[1.]
 previous=None
 for j,h in enumerate(f['levels']):
  fac=tree.nodes.new('ShaderNodeMath');fac.operation='GREATER_THAN';fac.inputs[1].default_value=h
  tree.links.new(sep.outputs['Z'],fac.inputs[0])
  mix=tree.nodes.new('ShaderNodeMixRGB')
  tree.links.new(fac.outputs[0],mix.inputs[0])
  if previous:tree.links.new(previous,mix.inputs[1])
  else:mix.inputs[1].default_value=color(f['palette'][0])
  mix.inputs[2].default_value=color(f['palette'][j+1])
  previous=mix.outputs[0]
 tree.links.new(previous,shader.inputs['Base Color'])
 shader.inputs['Roughness'].default_value=.34
 mesh.materials.append(shade)
 mesh.set_sharp_from_angle(angle=math.radians(42))
 portrait=f['photo'][3]>f['photo'][2]
 b.ops.mesh.primitive_plane_add(size=1,location=(frame.location.x,frame.location.y,frame.location.z+f["photoZ"]-.02))
 photo=b.context.object;photo.scale=(46,62,1) if portrait else (62,46,1);photo.data.materials.append(photos[int(portrait)])
 cam.data.ortho_scale=max(size.x*1.11,size.y*1.38)
 s.render.filepath=str(root/'rack'/(name+'.webp'));b.ops.render.render(write_still=True)
 for ob in [photo,frame]:b.data.objects.remove(ob,do_unlink=True)
