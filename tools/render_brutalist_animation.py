#!/usr/bin/env python3
# SPDX-License-Identifier: MIT
"""Render the frames of the Brutalist photo-loading animation (Perforated Panel).

Needs Blender's Python module (pip install bpy) and NumPy. Renders with Cycles on
the CPU from the published universal 3MF models; nothing in the repository changes.

Usage: python3 tools/render_brutalist_animation.py OUT_DIR [START END [FRAME_ID]]

FRAME_ID defaults to B06. Frame 0 of any design is its front view with the shared
sample photo, which is also how the cover images in website/media are made.

Frames inside a hold are not rendered; reuse the first frame of the hold. Then
composite each PNG over the page paper color #F6F4EE and encode, for example:
  ffmpeg -framerate 30 -i %04d.png -c:v libx264 -pix_fmt yuv420p -crf 23 \
         -movflags +faststart website/brutalist/media/B06-photo-insertion.mp4
The first frame is also the poster, media/B06-photo-insertion-poster.webp.
"""
import sys, io, json, math, zipfile
from pathlib import Path
import xml.etree.ElementTree as ET
import numpy as np
import bpy
from mathutils import Matrix, Vector

REPO = Path(__file__).resolve().parents[1]
OUT = Path(sys.argv[1]); START = int(sys.argv[2]) if len(sys.argv) > 2 else 0; END = int(sys.argv[3]) if len(sys.argv) > 3 else 480
FRAME_ID = sys.argv[4] if len(sys.argv) > 4 else 'B06'
PHOTO = REPO/'assets/brand/simulated-coastal-photo.png'
C = '{http://schemas.microsoft.com/3dmanufacturing/core/2015/02}'
FPS = 30; TOTAL = 480
PAPER = (246/255, 244/255, 238/255)

def srgb(c): return tuple(((v/12.92) if v <= 0.04045 else ((v+0.055)/1.055)**2.4) for v in c)

def read(name):
    with zipfile.ZipFile(ZIP) as z, zipfile.ZipFile(io.BytesIO(z.read(name))) as m:
        t = ET.fromstring(m.read('3D/3dmodel.model'))
    mesh = t.find('.//'+C+'mesh')
    v = np.array([[float(e.get(k)) for k in 'xyz'] for e in mesh.find(C+'vertices')])
    f = np.array([[int(e.get(k)) for k in ('v1', 'v2', 'v3')] for e in mesh.find(C+'triangles')])
    return v, f

def add_mesh(name, v, f, mat):
    me = bpy.data.meshes.new(name); me.from_pydata(v.tolist(), [], f.tolist()); me.update()
    ob = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(ob)
    me.materials.append(mat)
    return ob

def material(name, color, rough=0.75):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*srgb(color), 1); b.inputs['Roughness'].default_value = rough
    return m

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
models = json.loads((REPO/'catalog/brutalist.json').read_text())
model = next(f for f in models['designs'] if f['id'] == FRAME_ID)
ZIP = REPO/model['archive']
member = lambda part: next(m['name'] for m in model['members'] if m['name'].endswith(f'-{part}.3mf'))
fv, ff = read(member('Front')); bv, bf = read(member('Back'))
front_h = fv[:, 2].max(); back_h = bv[:, 2].max()
transforms = model.get('print_to_installed_transforms')
if transforms:
    def installed(v, part):
        t = np.array(transforms[part])
        return v @ t[:3, :3].T + t[:3, 3]
    fv = installed(fv, 'Front'); bv = installed(bv, 'Back')
frames = json.loads((REPO/'website/brutalist/frames.json').read_text())
rec = next(f for f in frames if f['id'] == FRAME_ID)
total_depth = rec['depth']
back_offset = -(total_depth - front_h)            # the back's pegs reach up into the front
if not transforms: bv = bv + np.array([0, 0, back_offset])
cam_rec = rec['views']['Front']
(x0, y0), (x1, y1) = cam_rec['camera']['bounds_mm']; mmpx = (x1-x0)/760
to_mm = lambda p: (x0 + p[0]*mmpx, y1 - p[1]*mmpx)
sheet = np.array([to_mm(p) for p in cam_rec['overlay']['sheet'][:4]]); image = np.array([to_mm(p) for p in cam_rec['overlay']['image'][:4]])
photo_z = cam_rec['camera']['photo_plane_z_mm']
sx0, sy0 = sheet.min(0); sx1, sy1 = sheet.max(0); ix0, iy0 = image.min(0); ix1, iy1 = image.max(0)

clay = material('clay', (0xB8/255, 0xB8/255, 0xAC/255))
front = add_mesh('front', fv, ff, clay); back = add_mesh('back', bv, bf, clay)

# Instax sheet: white card with the picture area textured, pale back.
T = 0.12
white = material('sheet', (0.985, 0.98, 0.965), 0.5)
def box(name, xa, ya, xb, yb, za, zb, mat):
    v = np.array([[xa, ya, za], [xb, ya, za], [xb, yb, za], [xa, yb, za], [xa, ya, zb], [xb, ya, zb], [xb, yb, zb], [xa, yb, zb]])
    f = np.array([[0, 2, 1], [0, 3, 2], [4, 5, 6], [4, 6, 7], [0, 1, 5], [0, 5, 4], [1, 2, 6], [1, 6, 5], [2, 3, 7], [2, 7, 6], [3, 0, 4], [3, 4, 7]])
    return add_mesh(name, v, f, mat)
card = box('card', sx0, sy0, sx1, sy1, photo_z - T, photo_z, white)
pm = bpy.data.materials.new('picture'); pm.use_nodes = True
tex = pm.node_tree.nodes.new('ShaderNodeTexImage'); tex.image = bpy.data.images.load(str(PHOTO))
bsdf = pm.node_tree.nodes['Principled BSDF']; bsdf.inputs['Roughness'].default_value = 0.35
pm.node_tree.links.new(tex.outputs['Color'], bsdf.inputs['Base Color'])
me = bpy.data.meshes.new('picture')
me.from_pydata([(ix0, iy0, photo_z+0.01), (ix1, iy0, photo_z+0.01), (ix1, iy1, photo_z+0.01), (ix0, iy1, photo_z+0.01)], [], [(0, 1, 2, 3)])
uv = me.uv_layers.new()
# Center-crop the portrait source to the landscape picture area.
iw, ih = tex.image.size; target = (ix1-ix0)/(iy1-iy0)
keep = min(1.0, (iw/ih)/target); m = (1-keep)/2 + 0.08   # nudge the crop down toward the water
m = max(0.0, min(1-keep, m))
quad = [(0, 1-m-keep), (1, 1-m-keep), (1, 1-m), (0, 1-m)]
for loop, q in zip(me.loops, quad): uv.data[loop.index].uv = q
me.materials.append(pm); me.update()
picture = bpy.data.objects.new('picture', me); bpy.context.collection.objects.link(picture)
picture.parent = card

# Pivot at the middle of the frame so the turn stays centered.
cx = (fv[:, 0].min()+fv[:, 0].max())/2; cy = (fv[:, 1].min()+fv[:, 1].max())/2; cz = (max(fv[:, 2].max(), bv[:, 2].max()) + min(fv[:, 2].min(), bv[:, 2].min()))/2
pivot = bpy.data.objects.new('pivot', None); bpy.context.collection.objects.link(pivot); pivot.location = (cx, cy, cz)
for ob in (front, back, card):
    ob.parent = pivot; ob.matrix_parent_inverse = Matrix.Translation((-cx, -cy, -cz))

cam_data = bpy.data.cameras.new('cam'); cam_data.type = 'ORTHO'; cam_data.clip_end = 2000
cam = bpy.data.objects.new('cam', cam_data); bpy.context.collection.objects.link(cam); scene.camera = cam

def light(name, kind, energy, rot, **kw):
    d = bpy.data.lights.new(name, kind); d.energy = energy
    for k, v in kw.items(): setattr(d, k, v)
    o = bpy.data.objects.new(name, d); bpy.context.collection.objects.link(o); o.rotation_euler = rot
    return o
light('key', 'SUN', 2.1, (math.radians(38), math.radians(-28), 0), angle=math.radians(12))
light('fill', 'SUN', 0.45, (math.radians(-25), math.radians(35), 0), angle=math.radians(40))
world = bpy.data.worlds.new('w'); world.use_nodes = True; scene.world = world
world.node_tree.nodes['Background'].inputs['Color'].default_value = (1, 1, 1, 1)
world.node_tree.nodes['Background'].inputs['Strength'].default_value = 0.42

scene.render.engine = 'CYCLES'; scene.cycles.device = 'CPU'; scene.cycles.samples = 10; scene.render.use_persistent_data = True
scene.cycles.use_denoising = True; scene.cycles.max_bounces = 3; scene.cycles.use_adaptive_sampling = True
scene.render.resolution_x = scene.render.resolution_y = 720; scene.render.film_transparent = True
scene.view_settings.view_transform = 'Standard'; scene.render.image_settings.file_format = 'PNG'
scene.render.image_settings.color_mode = 'RGBA'; 

ease = lambda t: t*t*(3-2*t)
def seg(f, a, b): return ease(min(1, max(0, (f-a)/(b-a))))
TRAVEL = 92.0; TILT = math.radians(12)
entry = {'right': (1, 0), 'left': (-1, 0), 'top': (0, 1), 'bottom': (0, -1)}[rec['loading']]
# Fit the close view to the frame, and the wide view to the frame plus the photo fully out.
fx0, fy0 = fv[:, 0].min(), fv[:, 1].min(); fx1, fy1 = fv[:, 0].max(), fv[:, 1].max()
CLOSE = max(fx1-fx0, fy1-fy0)*1.15
ux0 = min(fx0, sx0+entry[0]*TRAVEL); ux1 = max(fx1, sx1+entry[0]*TRAVEL)
uy0 = min(fy0, sy0+entry[1]*TRAVEL); uy1 = max(fy1, sy1+entry[1]*TRAVEL)
WIDE = max(ux1-ux0, uy1-uy0)*1.14
PAN = (cx-(ux0+ux1)/2, (uy0+uy1)/2-cy)                # the turn mirrors x about the pivot

def pose(f):
    zoom = seg(f, 30, 105) - seg(f, 420, 474)
    turn = seg(f, 105, 180) + seg(f, 345, 420)        # 0..1 (rear) ..2 (front again)
    slide = seg(f, 195, 262) - seg(f, 278, 338)
    rear = seg(f, 105, 180) - seg(f, 345, 420)
    pivot.rotation_euler = (0, math.pi*turn, 0)
    card.location = (entry[0]*TRAVEL*slide, entry[1]*TRAVEL*slide, 0)
    cam_data.ortho_scale = CLOSE + (WIDE-CLOSE)*zoom
    pan = Vector((PAN[0]*rear, PAN[1]*rear, 0))
    tilt = TILT*zoom                                   # a slight look from above while pulled back
    R = Matrix.Rotation(tilt, 4, 'X')
    cam.matrix_world = Matrix.Translation(Vector((cx, cy, cz)) + pan) @ R @ Matrix.Translation((0, 0, 600))

OUT.mkdir(parents=True, exist_ok=True)
HOLDS = [(0, 30), (180, 195), (262, 278), (338, 345), (474, 480)]
def canonical(f):
    for a, b in HOLDS:
        if a <= f <= b: return a
    return f
for f in range(START, END):
    target = OUT/f'f{f:04d}.png'
    if target.exists() or canonical(f) != f: continue
    pose(f); scene.render.filepath = str(target); bpy.ops.render.render(write_still=True)
