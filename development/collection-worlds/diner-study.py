"""Run blender -b -t 8 -P diner-study.py from the site root."""
import bpy as b,os,struct,math,random
from math import pi,sin,cos,radians
from mathutils import Vector
b.ops.wm.read_factory_settings(use_empty=True)
s=b.context.scene
s.render.engine='CYCLES'
s.cycles.samples=int(os.getenv('SAMPLES','5'))
s.cycles.max_bounces=1
s.cycles.use_light_tree=True
s.cycles.sample_clamp_indirect=2
s.cycles.use_denoising=False
s.render.resolution_percentage=100
s.render.image_settings.file_format='JPEG'
s.render.image_settings.quality=94
s.view_settings.view_transform='AgX'
s.world=b.data.worlds.new('Ambient')
s.world.color=(.13,.16,.24)
def mat(name,c,metal=0,glow=0):
 m=b.data.materials.new(name);m.use_nodes=True
 p=m.node_tree.nodes.get('Principled BSDF')
 p.inputs['Base Color'].default_value=(*c,1)
 p.inputs['Roughness'].default_value=.36
 p.inputs['Metallic'].default_value=metal
 m.cycles.emission_sampling='NONE'
 if glow:
  p.inputs['Emission Color'].default_value=(*c,1)
  p.inputs['Emission Strength'].default_value=glow
 return m
shell=mat('Bone',(.72,.63,.48));trim=mat('Nickel',(.5,.48,.43),.74)
dark=mat('Graphite',(.028,.035,.045),.32);glass=mat('Deep sea',(.012,.046,.076),.25)
red=mat('Tomato',(.68,.079,.032));seat=mat('Persimmon',(.48,.055,.024))
mint=mat('Seafoam',(.13,.55,.52));amber=mat('Honey',(.95,.44,.088))
light=mat('Cove',(1,.67,.31),0,3);ice=mat('Horizon',(.24,.58,1),0,2)
sky=mat('Midnight',(.008,.024,.062),0,.4);ocean=mat('Limb',(.022,.155,.31),0,.8)
boards=mat('Counter',(.34,.33,.30),.53)
part='Room';groups={}
def add(o,m,bev=0):
 o.data.materials.append(m);groups.setdefault(part,[]).append(o)
 if bev:
  f=o.modifiers.new('Radius','BEVEL');f.width=bev;f.segments=4;f.harden_normals=True
 return o
def pos(a,r,z,x=0):return (sin(a)*r+cos(a)*x,cos(a)*r-sin(a)*x,z)
def block(a,r,z,w,d,h,m,bev=.04,x=0):
 b.ops.mesh.primitive_cube_add(size=1,location=pos(a,r,z,x),rotation=(0,0,-a))
 o=b.context.object;o.dimensions=(w,d,h);b.ops.object.transform_apply(location=False,rotation=False,scale=True)
 return add(o,m,bev)
def disc(a,r,z,rad,h,m,bev=.03,x=0,face=False):
 b.ops.mesh.primitive_cylinder_add(vertices=72,radius=rad,depth=h,location=pos(a,r,z,x),rotation=(pi/2 if face else 0,0,-a))
 return add(b.context.object,m,bev)
def geom(v,f,m,bev=0):
 data=b.data.meshes.new(m.name);data.from_pydata(v,[],f);data.update()
 o=b.data.objects.new(part,data);s.collection.objects.link(o)
 return add(o,m,bev)
def band(r,R,z,Z,m,a=0,span=360,bev=.025):
 full=span==360;n=max(6,int(span*.8));v=[];f=[]
 for i in range(n+int(not full)):
  t=a+radians(span)*(i/n-.5)
  v.extend(pos(t,r0,h) for r0,h in [(r,z),(R,z),(R,Z),(r,Z)])
 for i in range(n):
  j=(i+1)%n if full else i+1
  for k in range(4):
   l=(k+1)%4;f.append((4*i+k,4*j+k,4*j+l,4*i+l))
 if not full:f.extend([(0,1,2,3),tuple(range(4*n+3,4*n-1,-1))])
 return geom(v,f,m,bev)
def lamp(a,r,z,power,size,color):
 b.ops.object.light_add(type='AREA',location=pos(a,r,z));o=b.context.object
 o.data.energy=power;o.data.shape='DISK';o.data.size=size;o.data.color=color
boothAxes=[0,2*pi/3,-2*pi/3]
axes=[radians(-6),radians(64),radians(-92)]
# Fixed eye, counter and station geometry. Raise the perimeter dining
# deck so that the entire tabletop clears the far lip of the counter.
outer=26
table=21.3
deck=1.32
top=-2.82+deck
assert (top-.24)/(table-2.07)>-1.74/7.6
disc(0,0,-5.65,29,.22,dark)
band(17,27,-5.55,-5.54+deck,dark)
for step in range(3):
 r=14.6+step*.8
 band(r,r+.81,-5.55,-5.54+deck*(step+1)/4,boards)
band(outer,27,-5.55,-.1,shell);band(25.62,26.6,-.31,-.05,trim)
band(25.85,26.1,-.05,.035,light)
for a in boothAxes:
 for sign in [-1,1]:
  t=a+sign*radians(31)
  band(22,25.5,-5.54+deck,-4.34+deck,dark,t,39,.13)
  band(21.65,25.7,-4.36+deck,-3.58+deck,seat,t,40,.28)
  band(24.62,25.8,-4.09+deck,-1.69+deck,seat,t,40,.32)
  band(24.69,25.72,-1.71+deck,-1.64+deck,trim,t,39)
  for off in [-9,9]:
   q=t+radians(off)
   disc(q,table,-5.45+deck,1.03,.18,trim)
   disc(q,table,-4.20+deck,.24,2.57,trim)
   disc(q,table,top-.23,1.84,.16,dark,.055)
   disc(q,table,top-.14,2.07,.14,trim,.05)
   disc(q,table,top,2.06,.2,shell,.085)
 # A single panoramic window. Only the entrance interrupts the view.
 if a==0:
  part="Hatch"
  block(pi,25.7,.78,6.8,1.5,10,shell,.55)
  block(pi,24.93,-.48,5.65,.38,7.45,dark,.18)
  for side in [-1,1]:
   block(pi,24.69,-.48,2.64,.22,7.08,trim,.1,side*1.35)
   block(pi,24.53,.42,1.42,.21,2.23,glass,.1,side*1.35)
  block(pi,24.61,3.68,3.5,.14,.2,light,.07)
  part="Room"
 lamp(a,3.8,5.2,560,6,(1,.68,.39))
 for side in (-1,1):lamp(a+side*radians(31),21,6.9,330,7,(1,.63,.36))
part='Sky'
# The moving stellar disc is rendered in view.js. Bake only its daylight.
az=radians(22.5)
b.ops.object.light_add(type='SUN',location=pos(az,46,7.04))
sun=b.context.object
sun.rotation_euler=(-sun.location).to_track_quat('-Z','Y').to_euler()
sun.data.angle=.075;sun.data.energy=6.5
sun.data.color=(1,.89,.72)
# Soft reflected light from the gas giant entering through the window, fixed to the room.
b.ops.object.light_add(type='AREA',location=pos(axes[0],17,1.4))
bounce=b.context.object
bounce.rotation_euler=(-bounce.location).to_track_quat('-Z','Y').to_euler()
bounce.data.color=(.28,.92,.86);bounce.data.size=14

# The painted sky must never cast a cylindrical shadow over the room.
backdrop=band(240,241,-120,132,sky)
backdrop.visible_shadow=False
# Broad secondary light reflected up from the sunlit counter and ceiling.
b.ops.object.light_add(type='AREA',location=(0,0,4.9))
diffuse=b.context.object
diffuse.data.size=12
diffuse.data.color=(.84,.95,1)
diffuse.hide_render=True
# A banded giant with an inclined equatorial ring system.
center=Vector(pos(axes[0],123,-8))
axis=Vector((.22,-.24,1)).normalized().to_track_quat('Z','Y')
belts=[mat('Jade',(.04,.42,.38),0,.8),mat('Opal',(.36,.88,.74),0,.85),
       mat('Ink',(.025,.16,.21),0,.7),mat('Amber',(.83,.46,.24),0,.7)]
b.ops.mesh.primitive_uv_sphere_add(segments=160,ring_count=128,radius=54,location=center)
planet=add(b.context.object,belts[0]);planet.rotation_euler=axis.to_euler()
for m in belts[1:]:planet.data.materials.append(m)
for p in planet.data.polygons:
 h=p.center.z
 p.use_smooth=True
 p.material_index=1 if 9<h<12 or 17<h<19 or 28<h<33 else 3 if 20<h<22 else 2 if 4<h<7 or 14<h<16 or 26<h<27 else 0
for r,R,m in [(58,65,belts[3]),(66,76,belts[1]),(78,79,belts[1]),(82,89,belts[3])]:
 ring=band(r,R,-.16,.16,m)
 ring.location=center;ring.rotation_euler=axis.to_euler();ring.visible_shadow=False
planet.visible_shadow=False
random.seed(17)
for j in range(82):
 a=random.random()*2*pi
 disc(a,215,random.uniform(2,56),random.uniform(.09,.24),.03,ice,0,face=True)

part='Ceiling'
disc(0,0,9.75,29,.35,shell)
for r,R,z,h,m in [(17.6,18.6,4.3,2.4,shell),(17.48,17.9,4.28,.16,trim),(16.7,17.75,4.75,1.9,shell),(16.45,16.78,4.87,.22,light),(14,16.48,5.25,1.37,shell),(8,13.98,5.9,.7,dark),(9.7,10.02,5.85,.09,light),(3.4,7.98,5.35,1.3,shell),(3.5,3.9,5.26,.13,light)]:
 if r>=14:band(r*1.45,R*1.45,z*1.45,(z+h)*1.45,m,bev=.075)
 elif r==8:band(8,20.3,5.9,9.63,m,bev=.055)
 else:band(r,R,z,z+h,m,bev=.055)
part='Counter'
# One unbroken arc with parallel returns, wide enough to step through.
# A wedge cut would pinch the aisle at the eye and flare at the outer rim.
def counter(inner,outer,z,Z,m,bevel,half=1.75):
 n=288;v=[];f=[]
 for i in range(n+1):
  for r,h in [(inner,z),(outer,z),(outer,Z),(inner,Z)]:
   a=(pi-math.asin(half/r))*(2*i/n-1)
   v.append(pos(a,r,h))
 for i in range(n):
  for k in range(4):
   l=(k+1)%4;f.append((4*i+k,4*i+l,4*i+4+l,4*i+4+k))
 f.extend([(3,2,1,0),tuple(range(4*n,4*n+4))])
 return geom(v,f,m,bevel)
counter(2.65,7.6,-2.14,-1.74,boards,.15)
counter(2.89,7.37,-5.54,-2.13,dark,.2,1.96)
counter(2.64,2.68,-2.01,-1.94,light,.013,1.81)
counter(7.56,7.61,-2.02,-1.93,trim,.016,1.81)
part='Printer'
floor=-1.74
def machine(a,prefix,w,d,h,m):
 data=open('dist/'+prefix+'housing.bin','rb').read();n=struct.unpack_from('<I',data)[0]
 raw=list(struct.iter_unpack('<hhh10x',data[4:4+16*n]));bounds=[(min(c),max(c)) for c in zip(*raw)]
 def point(pt):
  x,y,z=[(v-lo)/(hi-lo)-.5 for v,(lo,hi) in zip(pt,bounds)]
  return pos(a,6.4-z*d,floor+(y+.5)*h,x*w)
 geom([point(p) for p in raw],list(struct.iter_unpack('<HHH',data[4+16*n:])),m)
a=axes[1];machine(a,'',3.28,2.34,2.51,shell)
block(a,6.28,-.99,2.55,1.88,.102,dark)
for x,c in [(-.5,red),(.5,mint)]:
 disc(a,6.42,1.36,.38,.68,c,x=x)
 for z in (1.01,1.71):disc(a,6.42,z,.44,.08,dark,x=x)
part='Files'
a=axes[2];machine(a,'receiver-',3.16,1.55,3.45,shell)
block(a,5.6,.08,2.72,.21,2.81,dark,.1)
for i,c in enumerate([mint,amber]):block(a,5.42,-.93+i*.48,2.4,.2,.4,c,.075)
for z in (.24,.75):
 for x in (-.61,.61):block(a,5.43,z,1.16,.19,.42,amber if x<0 else trim,.06,x)
part='Jukebox'
a=axes[0]
block(a,6.4,-1.62,2.56,1,.24,dark,.09)
block(a,6.4,.02,2.72,1,3.32,red,.36)
block(a,5.98,.02,2.48,.29,3.15,shell,.14)
block(a,5.83,.02,2.34,.2,3,dark,.10)
for i,(rad,col) in enumerate([(1.05,amber),(.98,glass),(.7,mint),(.43,shell)]):disc(a,5.72-i*.08,.19,rad,.14,col,face=True)
for j in range(5):block(a,5.58,-1.17,.388,.23,.33,[amber,red,amber,amber,mint][j],.063,(j-2)*.452)
# Rigidly translate each complete assembly toward the seated viewer.
for group,a in zip(['Jukebox','Printer','Files'],axes):
 for obj in groups[group]:obj.location-=Vector(pos(a,1.25,0))
b.ops.object.camera_add(location=(0,0,0));cam=s.camera=b.context.object;cam.data.clip_end=500
def render(name,width,height):
 s.render.resolution_x=width;s.render.resolution_y=height
 s.render.filepath=os.path.abspath('dist/study/'+name+'.jpg');b.ops.render.render(write_still=True)
def hide(*names):
 for g,objs in groups.items():
  for o in objs:o.hide_render=g in names
cam.data.type='ORTHO';cam.data.ortho_scale=63
cam.location=(0,-44,68);cam.rotation_euler=(-cam.location).to_track_quat('-Z','Y').to_euler()
hide('Sky','Ceiling')
layers=os.getenv('LAYERS')
if not layers and not os.getenv('SKIP_PLAN'):
 sun.hide_render=True;render('plan',1120,940)
cam.location=(0,0,0);cam.rotation_euler=(pi/2,0,0)
cam.data.type='PANO';cam.data.panorama_type='EQUIRECTANGULAR'
width=int(os.getenv('WIDTH','2048'))
for night in [False,True]:
 if night and os.getenv("DAY_ONLY"):continue
 sun.hide_render=night
 s.world.color=(.035,.048,.095) if night else (.25,.29,.38)
 s.view_settings.exposure=0 if night else 1.25
 diffuse.hide_render=night
 diffuse.data.energy=1700
 bounce.data.energy=210 if night else 2700
 for obj in s.objects:
  if obj.type=='LIGHT' and obj.data.type=='AREA' and obj not in (bounce,diffuse):
   obj.data.energy=(910 if obj.data.size==6 else 860) if night else (425 if obj.data.size==6 else 295)
 for m in belts:m.node_tree.nodes.get("Principled BSDF").inputs["Emission Strength"].default_value=.13 if night else .8
 for m,energy in [(sky,.4 if night else 3.2),(light,6 if night else .55),(ice,1.1 if night else 2.5),(ocean,.25 if night else 1.1)]:
  m.node_tree.nodes.get('Principled BSDF').inputs['Emission Strength'].default_value=energy
 if layers:
  # Keep the room in reflections and indirect lighting only.
  import subprocess
  hide()
  for name,objects in groups.items():
   for obj in objects:obj.visible_camera=name not in ('Room','Ceiling','Sky')
  s.render.film_transparent=True
  s.render.image_settings.file_format='PNG'
  s.render.image_settings.color_mode='RGBA'
  s.render.resolution_x=width;s.render.resolution_y=width//2
  target='dist/study/deck'+('-night' if night else '')
  s.render.filepath=os.path.abspath(target+'.png')
  b.ops.render.render(write_still=True)
  subprocess.run(['convert',target+'.png','-channel','RGB','-blur','0x0.72','+channel','-quality','95',target+'.webp'],check=True)
  os.remove(target+'.png')
  continue
 for mode,hidden in [('layout',()),('room',('Jukebox','Printer','Files','Counter'))]:
  hide(*hidden)
  name=mode+('-night' if night else '')
  render(name,width,width//2)
  # Edge-preserving denoise for minimal Cycles installations without OIDN.
  import subprocess
  path=s.render.filepath
  subprocess.run(['ffmpeg','-threads','2','-loglevel','error','-y','-i',path,'-vf','gblur=sigma=.9,bilateral=sigmaS=3:sigmaR=.15:planes=7,eq=gamma=1.13','-q:v','2',path+'.jpg'],check=True)
  os.replace(path+'.jpg',path)
