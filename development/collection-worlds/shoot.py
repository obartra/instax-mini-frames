import bpy as b, math, os,sys
from mathutils import Vector
from math import sin,cos,pi
b.ops.wm.read_factory_settings(use_empty=True)
s=b.context.scene
s.render.engine='CYCLES'
s.render.resolution_x=1440;s.render.resolution_y=1080;s.render.resolution_percentage=int(os.getenv('PCT','75'))
s.cycles.samples=int(os.getenv('SPP','4'));s.cycles.use_denoising=False;s.cycles.max_bounces=4;s.cycles.caustics_reflective=False;s.cycles.caustics_refractive=False;s.cycles.sample_clamp_indirect=6
s.render.use_persistent_data=True;s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGB'
s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast'
def loc(x,y,z):return x,-z,y
def mat(name,col,m=0,r=.28,em=0,grain=0):
 a=b.data.materials.new(name);a.use_nodes=True;n=a.node_tree.nodes;l=a.node_tree.links;p=n.get('Principled BSDF')
 p.inputs['Base Color'].default_value=(*col,1);p.inputs['Roughness'].default_value=r;p.inputs['Metallic'].default_value=m
 p.inputs['Coat Weight'].default_value=.3
 if em:p.inputs['Emission Color'].default_value=(*col,1);p.inputs['Emission Strength'].default_value=em
 if grain:
  t=n.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=grain;t.inputs['Detail'].default_value=2
  bump=n.new('ShaderNodeBump');bump.inputs['Strength'].default_value=.18;bump.inputs['Distance'].default_value=.005
  l.new(t.outputs['Fac'],bump.inputs['Height']);l.new(bump.outputs['Normal'],p.inputs['Normal'])
 return a
c=mat('vanilla',(.91,.68,.4),.14,.21,0,210);gold=mat('gold',(.82,.42,.13),.95,.19);silver=mat('nickel',(.75,.76,.8),.98,.13);red=mat('lacquer',(.42,.031,.005),.32,.22,0,190);black=mat('bakelite',(.017,.008,.005),.18,.31);light=mat('bulbs',(1,.45,.12),0,.18,5);ember=mat('amber',(1,.088,.003),0,.2,2);table=mat('steel',(.34,.24,.16),.84,.245,0,1000)
def apply(a):
 o=b.context.object;o.data.materials.append(a);return o
def box(a,w,h,d,x,y,z,r=.03):
 b.ops.mesh.primitive_cube_add(size=1,location=loc(x,y,z));o=apply(a);o.dimensions=w,d,h;b.ops.object.transform_apply(location=False,rotation=False,scale=True)
 md=o.modifiers.new('edge','BEVEL');md.width=r;md.segments=10;md.harden_normals=True
 o.modifiers.new('Normals','WEIGHTED_NORMAL')
 return o
def cyl(a,r,h,x,y,z,front=False):
 b.ops.mesh.primitive_cylinder_add(vertices=96,radius=r,depth=h,location=loc(x,y,z),rotation=(pi/2 if front else 0,0,0));o=apply(a)
 md=o.modifiers.new('edge','BEVEL');md.width=min(.025,h*.21);md.segments=4;md.harden_normals=True
 return o
def tor(a,r,d,x,y,z,front=True):
 b.ops.mesh.primitive_torus_add(major_segments=96,minor_segments=10,major_radius=r,minor_radius=d,location=loc(x,y,z),rotation=(pi/2 if front else 0,0,0));o=apply(a)
 for p in o.data.polygons:p.use_smooth=True
 return o
def ball(a,x,y,z,w,h,d):
 b.ops.mesh.primitive_uv_sphere_add(segments=48,ring_count=24,location=loc(x,y,z));o=apply(a);o.scale=w,d,h
 for p in o.data.polygons:p.use_smooth=True
 return o
def area(x,y,z,w,h,power,col):
 b.ops.object.light_add(type='AREA',location=loc(x,y,z));o=b.context.object;o.data.energy=power;o.data.color=col;o.data.shape='RECTANGLE';o.data.size=w;o.data.size_y=h
 o.rotation_euler=(-o.location).to_track_quat('-Z','Y').to_euler()
def text(txt,x,y,z,size,material,slant=0):
 b.ops.object.text_add(location=loc(x,y,z),rotation=(pi/2,0,0));o=apply(material);d=o.data;d.body=txt;d.align_x='CENTER';d.align_y='CENTER';d.size=size;d.shear=slant;d.extrude=.007;d.bevel_depth=.002;d.space_character=1.13
# Physical table and polished base
cyl(table,8.9,.22,0,-1.85,-1.5);tor(silver,8.89,.07,0,-1.8,-1.5,False);box(black,40,1,40,0,-3.95,0,.2)
if not os.getenv('EMPTY_DINER'):
 box(black,2.53,.18,1.17,0,-1.65,-.01,.08);box(silver,2.66,.15,1.25,0,-1.54,-.025,.074)
 box(red,2.74,3.21,1.17,0,.016,-.14,.44)
 box(silver,2.79,3.31,.89,0,.04,-.05,.4)
 box(c,2.73,3.29,.87,0,.04,.005,.4)
 box(gold,2.51,3.12,.59,0,.05,.18,.28)
 box(red,2.45,3.05,.54,0,.05,.215,.25)
 box(black,2.29,2.92,.46,0,.05,.27,.22)
 box(silver,2.2,2.155,.29,0,.112,.377,.14)
 box(black,2.13,2.09,.25,0,.11,.408,.123)
 text('SPACE AGE',0,1.329,.504,.199,light,.23)
 for sign in [-1,1]:
  for j in [-1,0,1]:box(gold,.215-.04*abs(j),.014,.018,sign*.85,1.332+.046*j,.501,.006)
  box(light,.034,2.44,.052,sign*1.157,.027,.469,.016)
  for i in range(10):box(black,.055,.048,.57,sign*1.351,-.98+.087*i,-.153,.023)
  for j in [-1,1]:
   cyl(silver,.035,.023,sign*.986,.109+j*.949,.533,True)
   box(black,.047,.006,.005,sign*.986,.109+j*.949,.545,.002).rotation_euler.y=.5
  for j in range(3):box(gold,.025,2.53,.024,sign*(1.2+.028*j),.042,.422-j*.02,.011)
 box(gold,2.18,.535,.16,0,-1.191,.438,.08);box(black,2.12,.492,.15,0,-1.191,.458,.072)
 for j in range(4):tor(gold,.75+j*.038,.005,0,.24,.536)
# Mushroom lamp, sugar canister, espresso cup and saucer
def mushroom(x,z,h):
 cyl(silver,.62,.085,x,-1.69,z);cyl(gold,.105,h,x,h/2-1.7,z)
 ball(gold,x,h-1.68,z,.94,.59,.94);cyl(black,.96,.075,x,h-1.73,z);cyl(light,.919,.053,x,h-1.79,z)
 tor(gold,.91,.035,x,h-1.818,z,False)
 b.ops.object.light_add(type='POINT',location=loc(x,h-1.99,z));o=b.context.object;o.data.energy=80;o.data.color=(1,.38,.11);o.data.shadow_soft_size=.6
mushroom(-3.05,-.36,2.29)
mushroom(4.26,-2.61,2.74)
for x,z in [(2.6,1.08),(-3.7,1.46)]:
 cyl(c,.82,.068,x,-1.69,z);tor(gold,.79,.012,x,-1.654,z,False)
 ball(c,x,-1.36,z,.491,.324,.491);cyl(c,.49,.235,x,-1.26,z);tor(gold,.474,.014,x,-1.137,z,False);cyl(black,.451,.018,x,-1.136,z)
 tor(c,.18,.048,x+.484,-1.36,z)
for x in [1.92,2.5]:
 cyl(silver,.196,.79,x,-1.34,-.59);ball(gold,x,-.96,-.59,.202,.145,.202)
for i in range(31):box(matseat if i else (matseat:=mat('leather',(.19,.014,.009),.04,.4,0,140)),.669,5.2,.67,5.7,-1.12,-12+i*.68,.32)
img=b.data.images.load(os.path.abspath('dist/booth.webp'))
world=b.data.worlds.new('env');s.world=world;world.use_nodes=True
n=world.node_tree.nodes;env=n.new('ShaderNodeTexEnvironment');env.image=img;world.node_tree.links.new(env.outputs[0],n['Background'].inputs[0]);n['Background'].inputs[1].default_value=.65
a=mat('backdrop',(0,0,0));n=a.node_tree.nodes;l=a.node_tree.links;tx=n.new('ShaderNodeTexImage');tx.image=img
e=n.new('ShaderNodeEmission');e.inputs[1].default_value=1.31;l.new(tx.outputs[0],e.inputs[0]);l.new(e.outputs[0],n['Material Output'].inputs[0])
b.ops.mesh.primitive_plane_add(size=2,location=loc(10,-8.52,-14),rotation=(pi/2,0,0));back=apply(a);back.scale=(39,22,1)
area(-3.5,4.2,4,1.1,4.5,480,(1,.67,.41));area(4,2,2,.6,4,240,(1,.57,.26));area(.2,3.4,-2.2,4,.8,600,(.46,.67,1));area(0,4,5,3,1,95,(1,.85,.64))
b.ops.object.camera_add();cam=b.context.object;s.camera=cam;cam.data.sensor_fit='VERTICAL';cam.data.sensor_height=32;cam.data.lens=32;cam.data.dof.use_dof=True;cam.data.dof.aperture_fstop=.22
intensity=0
for i in map(int,sys.argv[sys.argv.index('--')+1:]):
 u=i/60;t=u*u*(3-2*u);arc=sin(pi*t)
 cam.location=loc(-6.35*(1-t)+1.23*arc,1.87*(1-t)-.55*arc,8.95-2.55*t-.65*arc)
 target=Vector(loc(0,0,0));cam.rotation_euler=(target-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.dof.focus_distance=cam.location.length-.56
 if os.getenv("EMPTY_DINER"):
  s.render.image_settings.file_format="WEBP";s.render.image_settings.quality=90
  s.render.filepath=os.path.abspath("dist/film/empty.webp")
 else:s.render.filepath='/tmp/cine/%02d.png'%i
 b.ops.render.render(write_still=True)
