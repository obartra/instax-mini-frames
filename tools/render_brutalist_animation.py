#!/usr/bin/env python3
# SPDX-License-Identifier: MIT
"""Render the frames of the Brutalist photo-loading animation (Perforated Panel).

Needs bpy, NumPy, Shapely, trimesh, mapbox-earcut and manifold3d. Renders with Cycles on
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
import sys, io, json, math, zipfile, hashlib
from pathlib import Path
import xml.etree.ElementTree as ET
import numpy as np
import bpy
from mathutils import Matrix, Vector
from shapely.geometry import Point, box as plan_box
from shapely.affinity import scale
import trimesh
import manifold3d as mf

REPO = Path(__file__).resolve().parents[1]
OUT = Path(sys.argv[1]); START = int(sys.argv[2]) if len(sys.argv) > 2 else 0; END = int(sys.argv[3]) if len(sys.argv) > 3 else 480
FRAME_ID = sys.argv[4] if len(sys.argv) > 4 else 'B06'
PHOTO = REPO/'assets/brand/simulated-coastal-photo.png'
C = '{http://schemas.microsoft.com/3dmanufacturing/core/2015/02}'
FPS = 30; TOTAL = 480
PAPER = (246/255, 244/255, 238/255)

def srgb(c): return tuple(((v/12.92) if v <= 0.04045 else ((v+0.055)/1.055)**2.4) for v in c)
def sha(data): return hashlib.sha256(data).hexdigest()

def read(name):
    with zipfile.ZipFile(ZIP) as z:
        payload = z.read(name)
    with zipfile.ZipFile(io.BytesIO(payload)) as m:
        t = ET.fromstring(m.read('3D/3dmodel.model'))
    mesh = t.find('.//'+C+'mesh')
    v = np.array([[float(e.get(k)) for k in 'xyz'] for e in mesh.find(C+'vertices')])
    f = np.array([[int(e.get(k)) for k in ('v1', 'v2', 'v3')] for e in mesh.find(C+'triangles')])
    return v, f, sha(payload)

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
member = lambda part: f'Universal/{part}.3mf'
fv, ff, front_sha = read(member('Front')); bv, bf, back_sha = read(member('Back'))
library = json.loads((REPO/'development/shared-backs/brutalist-standard/fronts.json').read_text())
reference = next(f for f in library['fronts'] if f['id'] == FRAME_ID)
assert front_sha == reference['sha256'] and back_sha == library['back_3mf_sha256'], 'Unreviewed model pair'
front_h = fv[:, 2].max(); back_h = bv[:, 2].max()
transforms = model.get('print_to_installed_transforms')
assert transforms == reference['print_to_installed_transforms'], 'Changed assembly registration'
tf = np.array(transforms['Front']); tb = np.array(transforms['Back'])
expected_back = tf.copy(); expected_back[2, 3] -= 6.4
assert np.array_equal(tb, expected_back), 'Changed standard installed pose'
def installed(v): return v @ tf[:3, :3].T + tf[:3, 3]

# Qualified insertion-clearance witness, displayed only. The production Back is
# immutable. Hold this full clearance flex while the photo is seated or moving;
# intermediate elastic states and forces are not simulated or qualified here.
rest = bv.copy(); rest[:, 2] -= 6.4
def checked(solid):
    assert solid.status() == mf.Error.NoError, solid.status()
    return solid
def solid(vertices, faces):
    return checked(mf.Manifold(mf.Mesh64(np.ascontiguousarray(vertices, dtype='float64'),
                                       np.ascontiguousarray(faces, dtype='uint64'))))
def union(items): return checked(mf.Manifold.batch_boolean(list(items), mf.OpType.Add))
def extrude(plan):
    if plan.geom_type == 'MultiPolygon': return union(extrude(p) for p in plan.geoms)
    assert plan.geom_type == 'Polygon' and plan.is_valid and not plan.is_empty
    m = trimesh.creation.extrude_polygon(plan, 15, engine='earcut')
    m.apply_translation([0, 0, -6.5])
    return solid(m.vertices, m.faces)
bi = solid(rest, bf)
moats = []; pieces = []; flex_records = []
for sx in (-1, 1):
    for sy in (-1, 1):
        tip = scale(Point(sx*11.5, sy*27.65).buffer(1, quad_segs=32), 1.15, .8)
        beam = plan_box(sx*18.5-7.5, sy*27.9-.4, sx*18.5+7.5, sy*27.9+.4)
        region = beam.union(tip).buffer(.65, quad_segs=24).intersection(plan_box(-25.8, -100, 25.8, 100))
        cut = extrude(region); free = checked(bi ^ cut); moats.append(cut)
        if sx > 0:
            beamclip = extrude(plan_box(11.5, -100, 25.8, 100))
            tipclip = extrude(plan_box(-100, -100, 11.5, 100))
        else:
            beamclip = extrude(plan_box(-25.8, -100, -11.5, 100))
            tipclip = extrude(plan_box(-11.5, -100, 100, 100))
        shear = np.eye(4)[:3]; shear[1, 0] = -sy*sx*.35/14.3; shear[1, 3] = sy*.35*25.8/14.3
        pieces.extend([(free ^ beamclip).transform(shear), (free ^ tipclip).translate([0, sy*.35, 0])])
        flex_records.append({'sx': sx, 'sy': sy, 'region_wkt': region.wkt,
                             'beam_affine_3x4': shear.tolist(), 'tip_translation_mm': [0, sy*.35, 0]})
fixed = checked(bi - union(moats)); full_loaded = union([fixed, *pieces])
q = full_loaded.to_mesh64(); loaded = np.asarray(q.vert_properties[:, :3]); loaded_faces = np.asarray(q.tri_verts, dtype=np.int64)
# This is the complete nominal sweep, including every intermediate translation.
# No finite residual is discarded to make a displayed loading route look clear.
nominal_sweep = trimesh.creation.box([400, 54, .9])
nominal_sweep.apply_translation([-157, 0, -.75])  # X[-357,43], Z[-1.2,-.3]
assert len((full_loaded ^ solid(nominal_sweep.vertices, nominal_sweep.faces)).to_mesh64().tri_verts) == 0, 'Loaded witness obstructs sheet sweep'
assert np.min(fv[:, 2]) >= 0, 'Front intersects nominal sheet height'
fv = installed(fv); bv = installed(loaded); bf = loaded_faces
frames = json.loads((REPO/'website/brutalist/frames.json').read_text())
rec = next(f for f in frames if f['id'] == FRAME_ID)
assert rec['back'] == 'standard' and rec['model_sources'] == {'Front_3mf_sha256': front_sha, 'Back_3mf_sha256': back_sha}
cam_rec = rec['views']['Front']
(x0, y0), (x1, y1) = cam_rec['camera']['bounds_mm']; mmpx = (x1-x0)/760
to_mm = lambda p: (x0 + p[0]*mmpx, y1 - p[1]*mmpx)
sheet = installed(np.array([[-43., -27., 0.], [43., -27., 0.], [43., 27., 0.], [-43., 27., 0.]]))[:, :2]
image = installed(np.array([[-38., -23., 0.], [24., -23., 0.], [24., 23., 0.], [-38., 23., 0.]]))[:, :2]
photo_z = -.3
sx0, sy0 = sheet.min(0); sx1, sy1 = sheet.max(0); ix0, iy0 = image.min(0); ix1, iy1 = image.max(0)

clay = material('clay', (0xB8/255, 0xB8/255, 0xAC/255))
front = add_mesh('front', fv, ff, clay); back = add_mesh('back', bv, bf, clay)

# Instax sheet: white card with the picture area textured, pale back.
T = 0.9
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
TILT = math.radians(12)
entry = {'right': (1, 0), 'left': (-1, 0), 'top': (0, 1), 'bottom': (0, -1)}[rec['loading']]
# Fit the close view to the frame, and the wide view to the frame plus the photo fully out.
fx0, fy0 = fv[:, 0].min(), fv[:, 1].min(); fx1, fy1 = fv[:, 0].max(), fv[:, 1].max()
CLOSE = x1-x0
TRAVEL = max(92., sx1-fx0+6 if entry[0] < 0 else fx1-sx0+6 if entry[0] > 0 else sy1-fy0+6 if entry[1] < 0 else fy1-sy0+6)
assert TRAVEL <= 200, 'Animation exceeds qualified 200 mm source slide'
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
    center = Vector(((x0+x1)/2, (y0+y1)/2, cz))
    cam.matrix_world = Matrix.Translation(center + pan) @ R @ Matrix.Translation((0, 0, 600))

OUT.mkdir(parents=True, exist_ok=True)
record = {'Front_3mf_sha256': front_sha, 'Back_3mf_sha256': back_sha,
          'universal_archive_sha256': sha(ZIP.read_bytes()), 'photo_sha256': sha(PHOTO.read_bytes()),
          'renderer_sha256': sha(Path(__file__).read_bytes()), 'frame_id': FRAME_ID,
          'production_meshes_changed': False, 'display_only_retainer_flex': flex_records,
          'loaded_Back_installed_before_collection_pose_vertices_sha256': sha(loaded.astype('<f8').tobytes()),
          'loaded_Back_display_faces_sha256': sha(loaded_faces.astype('<i8').tobytes()),
          'loaded_Back_display_counts': [len(loaded), len(loaded_faces)],
          'nominal_complete_left_sweep_source_intersection_empty': True,
          'loaded_witness_evidence_sha256': '86804292976b0de44af300a555de5fc97f83a24aa4a230eb2155c349a18a61d9',
          'fresh_Back_functional_evidence_sha256': '2516d2ee42f9d89c772ebf467a5cbfec3b441717a100b5d0fae1df8a7c1cfd65',
          'photo_thickness_mm': T, 'photo_Z_bounds_before_collection_pose_mm': [-1.2, -.3],
          'sheet_dimensions_mm': [86, 54], 'slide_travel_mm': TRAVEL,
          'photo_loading': rec['loading'], 'collection_transforms': transforms,
          'Front_camera': cam_rec['camera'], 'animation_FPS': FPS, 'animation_frames': TOTAL,
          'note': 'Kinematic illustration. Retainers are held in the documented insertion-clearance flex, including the seated photo; no physical spring response is simulated.'}
record_path = OUT/'ANIMATION-SOURCE-RECORD.json'
if record_path.exists(): assert json.loads(record_path.read_text()) == record, 'Changed render input; use a fresh output directory'
else: record_path.write_text(json.dumps(record, indent=2)+'\n')
HOLDS = [(0, 30), (180, 195), (262, 278), (338, 345), (474, 480)]
def canonical(f):
    for a, b in HOLDS:
        if a <= f <= b: return a
    return f
for f in range(START, END):
    target = OUT/f'f{f:04d}.png'
    if target.exists() or canonical(f) != f: continue
    pose(f); scene.render.filepath = str(target); bpy.ops.render.render(write_still=True)
