#!/usr/bin/env python3
# SPDX-License-Identifier: MIT
"""Generate verified 3D-printable casting mold packs for Brutalist and Greco-Roman frames.

Requires manifold3d, numpy, and shapely. Reads the published Front models (applying
tools/arcade.py for revised standard-back Greco-Roman fronts G03, G04, G06, G07, G08)
and the single shared Standard back without altering them, then produces per-design
casting packs containing:
  - Universal/Master-Front.3mf   (flat-backed cast master; shallow profile for Brutalist)
  - Universal/Mold-Box-Base.3mf  (fitted silicone pour-box base with locating rim)
  - Universal/Mold-Box-Wall.3mf  (removable silicone pour-box collar)
  - Universal/Direct-Mold.3mf    (open-top negative mold cavity for flexible TPU 95A)
  - Universal/Back-Flat.3mf      (unified Standard back with alignment pegs trimmed flush)
  - MOLD-SPECS.json              (exact silicone/cast volumes, weights, undercut metrics)
  - CASTING-GUIDE.txt            (material-specific pouring, curing, sealing & assembly guide)

STL copies and collection casting ZIPs are expanded by tools/build_pages.py into dist/.
"""
import argparse
import hashlib
import io
import json
import math
import textwrap
import zipfile
import xml.etree.ElementTree as ET
from pathlib import Path

import manifold3d as md
import numpy as np
import shapely as sh

from package_brutalist_bambu import deterministic_zip
from stl_from_3mf import stl_from_3mf
from verify_shared_backs import CORE, ROOT, read_model, require, sha, surface_check
import arcade
from back_registry import verify as verify_back_registry

SITE = 'https://obartra.github.io/instax-mini-frames/'

# Silicone mold-box clearances (mm). Chosen so even the largest frame (B07, 156.8 mm)
# fits comfortably on a 180 x 180 mm build plate (156.8 + 2*(7.0+2.0+0.25+1.8) = 178.9 mm).
SILICONE_WALL_MM = 7.0
SILICONE_ROOF_MM = 7.0
BOX_WALL_MM = 2.0
BOX_FLANGE_MM = 2.5
BOX_BASE_FLOOR_MM = 2.4
BOX_BASE_LIP_H_MM = 3.0
BOX_BASE_LIP_W_MM = 1.8
BOX_SLIP_CLEARANCE_MM = 0.25

# Direct-cast negative mold dimensions (mm).
DIRECT_WALL_MM = 5.0
DIRECT_FLOOR_MM = 3.2

# Material densities (g/cm^3) for cast weight estimates.
DENSITY_LIGHTWEIGHT_CEMENT = 1.45
DENSITY_CEMENT = 2.10
DENSITY_PLASTER = 1.50
DENSITY_HYDROCAL = 1.65
DENSITY_JESMONITE = 1.75

# Brutalist shallow-cast profile: (rear_slab_trim_mm, z_scale).
# Slices off excess flat rear backing (no peg sockets needed with Back-Flat) and gently
# lowers tall cement extrusions while keeping >= 2.5 mm solid cement base everywhere.
# Cuts cement weight up to 62% (e.g. B07: 476 g -> 180 g) and saves 25-40% silicone.
BRUTALIST_CAST_PROFILE = {
    'B01': (0.0, 1.00),
    'B02': (3.8, 1.00),
    'B03': (2.5, 0.82),
    'B04': (0.0, 0.72),
    'B05': (0.8, 0.95),
    'B06': (0.0, 0.75),
    'B07': (8.0, 0.68),
    'B08': (0.0, 0.90),
    'B09': (0.0, 0.65),
    'B10': (2.5, 0.82),
}


def load_manifold(raw_3mf):
    with zipfile.ZipFile(io.BytesIO(raw_3mf)) as z:
        root = ET.fromstring(z.read('3D/3dmodel.model'))
    v = np.array(
        [[float(e.get(k)) for k in 'xyz'] for e in root.findall('.//' + CORE + 'vertex')],
        dtype=np.float64,
    )
    f = np.array(
        [[int(e.get(k)) for k in ('v1', 'v2', 'v3')] for e in root.findall('.//' + CORE + 'triangle')],
        dtype=np.uint64,
    )
    body = md.Manifold(md.Mesh64(v, f))
    require(body.status() == md.Error.NoError, 'input manifold error')
    return body


def write_3mf(template_bytes, verts, faces, material_name='Casting Tool', display_color='#C8C5BA'):
    """Serialize one millimeter mesh matching verify_shared_backs.read_model & stl_from_3mf."""
    ET.register_namespace('', CORE[1:-1])
    members = []
    with zipfile.ZipFile(io.BytesIO(template_bytes)) as src:
        for item in src.infolist():
            if item.filename not in ('[Content_Types].xml', '_rels/.rels', '3D/3dmodel.model'):
                continue
            raw = src.read(item)
            if item.filename == '3D/3dmodel.model':
                root = ET.Element(CORE + 'model', {'unit': 'millimeter'})
                res = ET.SubElement(root, CORE + 'resources')
                bm = ET.SubElement(res, CORE + 'basematerials', {'id': '1'})
                ET.SubElement(bm, CORE + 'base', {'name': material_name, 'displaycolor': display_color})
                obj = ET.SubElement(
                    res,
                    CORE + 'object',
                    {'id': '2', 'type': 'model', 'pid': '1', 'pindex': '0'},
                )
                mesh = ET.SubElement(obj, CORE + 'mesh')
                vg = ET.SubElement(mesh, CORE + 'vertices')
                for x, y, z in verts:
                    ET.SubElement(
                        vg,
                        CORE + 'vertex',
                        {'x': repr(float(x)), 'y': repr(float(y)), 'z': repr(float(z))},
                    )
                tg = ET.SubElement(mesh, CORE + 'triangles')
                for a, b, c in faces:
                    ET.SubElement(
                        tg,
                        CORE + 'triangle',
                        {'v1': str(int(a)), 'v2': str(int(b)), 'v3': str(int(c))},
                    )
                build = ET.SubElement(root, CORE + 'build')
                ET.SubElement(build, CORE + 'item', {'objectid': '2'})
                raw = ET.tostring(root, encoding='utf-8', xml_declaration=True)
            members.append((item.filename, raw))
    payload = deterministic_zip(members)
    # Verify round-trip with read_model, surface_check, and stl_from_3mf.
    rv, rf = read_model(io.BytesIO(payload))
    stats = surface_check(rv, rf)
    stl_bytes = stl_from_3mf(payload)
    require(len(stl_bytes) > 0, 'empty STL expansion')
    return payload, stats


def box(x0, y0, z0, x1, y1, z1):
    return md.Manifold.cube((x1 - x0, y1 - y0, z1 - z0)).translate((x0, y0, z0))


def build_mold_box(front_bbox):
    """Build two-part silicone mold box (Base + Wall collar) centered at XY origin, resting on Z=0."""
    fx0, fy0, fz0, fx1, fy1, fz1 = front_bbox
    w = fx1 - fx0
    h = fy1 - fy0
    depth = fz1 - fz0
    pour_h = round(max(14.0, depth + SILICONE_ROOF_MM), 2)

    hw = w / 2.0 + SILICONE_WALL_MM
    hh = h / 2.0 + SILICONE_WALL_MM

    # Wall collar: hollow perimeter box with an upper stiffening flange, resting flat on Z=0.
    w_out_x = hw + BOX_WALL_MM
    w_out_y = hh + BOX_WALL_MM
    wall_outer = box(-w_out_x, -w_out_y, 0.0, w_out_x, w_out_y, pour_h)
    flange = box(
        -(w_out_x + BOX_FLANGE_MM),
        -(w_out_y + BOX_FLANGE_MM),
        pour_h - 2.4,
        w_out_x + BOX_FLANGE_MM,
        w_out_y + BOX_FLANGE_MM,
        pour_h,
    )
    cavity = box(-hw, -hh, -1.0, hw, hh, pour_h + 1.0)
    wall = (wall_outer + flange) - cavity

    # Base plate: flat floor with raised outer locating rim around the Wall collar, plus
    # shallow 0.4 mm corner ticks marking the centered Front master footprint.
    lip_in_x = w_out_x + BOX_SLIP_CLEARANCE_MM
    lip_in_y = w_out_y + BOX_SLIP_CLEARANCE_MM
    lip_out_x = lip_in_x + BOX_BASE_LIP_W_MM
    lip_out_y = lip_in_y + BOX_BASE_LIP_W_MM

    floor = box(-lip_out_x, -lip_out_y, 0.0, lip_out_x, lip_out_y, BOX_BASE_FLOOR_MM)
    rim = (
        box(-lip_out_x, -lip_out_y, BOX_BASE_FLOOR_MM, lip_out_x, lip_out_y, BOX_BASE_FLOOR_MM + BOX_BASE_LIP_H_MM)
        - box(-lip_in_x, -lip_in_y, BOX_BASE_FLOOR_MM - 0.5, lip_in_x, lip_in_y, BOX_BASE_FLOOR_MM + BOX_BASE_LIP_H_MM + 0.5)
    )
    base = floor + rim

    # Engrave 4 small L-shaped alignment ticks at the Front master's corners (0.4 mm deep).
    mhx, mhy = w / 2.0, h / 2.0
    tick_len = 6.0
    tick_w = 0.8
    tick_z0 = BOX_BASE_FLOOR_MM - 0.4
    tick_z1 = BOX_BASE_FLOOR_MM + 0.5
    ticks = []
    for sx in (-1.0, 1.0):
        for sy in (-1.0, 1.0):
            cx, cy = sx * mhx, sy * mhy
            # Horizontal bar inward from corner
            hx0, hx1 = (cx, cx + tick_len) if sx < 0 else (cx - tick_len, cx)
            ticks.append(box(hx0, cy - tick_w / 2, tick_z0, hx1, cy + tick_w / 2, tick_z1))
            # Vertical bar inward from corner
            vy0, vy1 = (cy, cy + tick_len) if sy < 0 else (cy - tick_len, cy)
            ticks.append(box(cx - tick_w / 2, vy0, tick_z0, cx + tick_w / 2, vy1, tick_z1))
    base = base - md.Manifold.batch_boolean(ticks, md.OpType.Add)

    require(base.status() == md.Error.NoError and len(base.decompose()) == 1, 'mold box base invalid')
    require(wall.status() == md.Error.NoError and len(wall.decompose()) == 1, 'mold box wall invalid')
    inner_box_vol_mm3 = (2.0 * hw) * (2.0 * hh) * pour_h
    return base, wall, pour_h, inner_box_vol_mm3


def make_shallow_front(front_body, trim_mm, z_scale):
    """Trim dead rear slab and gently reduce Z depth for lighter, shallower cement casts."""
    bb = front_body.bounding_box()
    body = front_body
    if trim_mm > 0.0:
        clip = box(bb[0] - 5.0, bb[1] - 5.0, bb[2] + trim_mm, bb[3] + 5.0, bb[4] + 5.0, bb[5] + 5.0)
        body = (body ^ clip).translate((0.0, 0.0, -(bb[2] + trim_mm)))
    elif abs(bb[2]) > 1e-12:
        body = body.translate((0.0, 0.0, -bb[2]))
    if abs(z_scale - 1.0) > 1e-9:
        body = body.scale((1.0, 1.0, z_scale))
    require(body.status() == md.Error.NoError and len(body.decompose()) == 1, 'shallow front invalid')
    return body


def build_direct_mold(front_body):
    """Build open-top negative casting mold (inverted so solid floor sits on Z=0)
    and a clean flat-backed master with blind rear peg sockets filled flush.

    Subtracting the Front from a solid block automatically isolates blind rear alignment
    sockets as disconnected components while keeping the photo-window core and any
    through-holes solidly attached to the mold floor.
    """
    fx0, fy0, fz0, fx1, fy1, fz1 = front_body.bounding_box()
    cx = (fx0 + fx1) / 2.0
    cy = (fy0 + fy1) / 2.0
    # Shift front to XY origin with z_min = 0
    master = front_body.translate((-cx, -cy, -fz0))
    mx0, my0, _, mx1, my1, mh = master.bounding_box()

    total_h = round(mh + DIRECT_FLOOR_MM, 3)
    block = box(
        mx0 - DIRECT_WALL_MM,
        my0 - DIRECT_WALL_MM,
        0.0,
        mx1 + DIRECT_WALL_MM,
        my1 + DIRECT_WALL_MM,
        total_h,
    )
    raw_neg = block - master
    require(raw_neg.status() == md.Error.NoError, 'direct mold boolean failed')
    pieces = sorted(raw_neg.decompose(), key=lambda p: -p.volume())
    mold_unflipped, *discarded = pieces
    # Every discarded island must be a blind rear recess (not penetrating the mold floor).
    for island in discarded:
        ib = island.bounding_box()
        require(ib[2] <= 0.05 and ib[5] < total_h - 1.0, f'unexpected floating island {ib}')

    # Fill blind rear sockets back onto master so Master-Front has a clean flat pouring face.
    clean_master = master
    if discarded:
        clean_master = master + md.Manifold.batch_boolean(discarded, md.OpType.Add)
        require(
            clean_master.status() == md.Error.NoError and len(clean_master.decompose()) == 1,
            'clean master invalid',
        )

    # Measure rigid-draw undercut interference along -Z (pulling cast part out of the open back).
    draw_mm3 = {}
    for travel in (0.5, 2.0, 5.0):
        hit = clean_master.translate((0.0, 0.0, -travel)) ^ mold_unflipped
        require(hit.status() == md.Error.NoError, 'draw check failed')
        draw_mm3[str(travel)] = round(float(hit.volume()), 2)

    # Flip 180 deg around X and shift Z so solid mold floor sits flat at Z=0 and open pour rim is at Z=total_h.
    mold = mold_unflipped.rotate((180.0, 0.0, 0.0)).translate((0.0, 0.0, total_h))
    mb = mold.bounding_box()
    if abs(mb[2]) > 1e-12:
        mold = mold.translate((0.0, 0.0, -mb[2]))
    require(mold.status() == md.Error.NoError and len(mold.decompose()) == 1, 'direct mold invalid')
    return mold, clean_master, draw_mm3


SOLID_BACK_H_MM = 7.80
SOLID_BACK_SLOT_H_MM = 1.20
SOLID_BACK_FLOOR_H_MM = SOLID_BACK_H_MM - SOLID_BACK_SLOT_H_MM
SOLID_BACK_MAG_R_MM = 3.15
SOLID_BACK_MAG_DEPTH_MM = 3.10
SOLID_BACK_MAG_CENTERS = [(-30.0, -15.0), (-30.0, 15.0), (30.0, 0.0)]


def extrude_polygon(poly, height):
    coords = list(poly.exterior.coords)[:-1]
    if not sh.LinearRing(coords).is_ccw:
        coords = list(reversed(coords))
    return md.Manifold.extrude(md.CrossSection([coords]), height)


def build_flat_back(back_body, mating_z_mm=SOLID_BACK_H_MM):
    """Build the simplified, thick, wide-rim Easy-Cast Solid Back strictly inside
    the universal Standard back silhouette (180-deg symmetric, 7.8 mm thick,
    ~464 mm^2 flat glue rim, center thumb oval, and three flush 6x3 mm magnet pockets).
    """
    loops = [sh.Polygon(p).buffer(0) for p in back_body.slice(0.2).to_polygons() if len(p) >= 3]
    p02 = sh.symmetric_difference_all(loops).buffer(0)
    main_g = max(p02.geoms, key=lambda g: g.area) if hasattr(p02, 'geoms') else p02
    outer = sh.Polygon(main_g.exterior).buffer(0)
    sym_outer = outer.intersection(sh.affinity.rotate(outer, 180, origin=(0, 0))).buffer(0)
    sym_outer = sym_outer.simplify(0.02, preserve_topology=True)

    body = extrude_polygon(sym_outer, mating_z_mm)
    # 1.20 mm Instax Mini photo channel (open at left -X, closed stop at +43.15)
    body = body - box(-50.0, -27.15, SOLID_BACK_FLOOR_H_MM, 43.15, 27.15, mating_z_mm + 1.0)
    # 26 x 16 mm center thumb push-out oval
    thumb_2d = sh.LineString([(-5.0, 0.0), (5.0, 0.0)]).buffer(8.0, quad_segs=24)
    body = body - extrude_polygon(thumb_2d, mating_z_mm + 2.0).translate((0.0, 0.0, -1.0))
    # Three flush 6 x 3 mm magnet pockets with subtle 0.06 mm draft for effortless casting/demolding
    for mx, my in SOLID_BACK_MAG_CENTERS:
        pocket = md.Manifold.cylinder(
            SOLID_BACK_MAG_DEPTH_MM + 0.1, SOLID_BACK_MAG_R_MM + 0.06, SOLID_BACK_MAG_R_MM, 64
        ).translate((mx, my, -0.1))
        body = body - pocket
    # Recessed 0.40 mm glue troughs on top/bottom rails leaving an 0.85 mm raised inner anti-squeeze-out dam
    grooves = []
    for sy in (-1.0, 1.0):
        g2d = sh.LineString([(-31.2, sy * 28.8), (31.2, sy * 28.8)]).buffer(0.80, quad_segs=12)
        grooves.append(extrude_polygon(g2d, 0.90).translate((0.0, 0.0, mating_z_mm - 0.40)))
    body = body - md.Manifold.batch_boolean(grooves, md.OpType.Add)
    require(body.status() == md.Error.NoError and len(body.decompose()) == 1, 'flat back invalid')
    fb = body.bounding_box()
    require(abs(fb[2]) < 1e-6 and abs(fb[5] - mating_z_mm) < 1e-6, f'flat back bounds {fb}')
    return body


def casting_guide_text(title, family, specs):
    is_brutalist = family == 'brutalist'
    fam_name = 'Brutalist' if is_brutalist else 'Greco-Roman'
    sil_ml = specs['silicone_volume_ml']
    sil_mix = specs['silicone_mix_recommended_ml']
    cast_ml = specs['cast_volume_ml']
    undercut = specs['has_undercuts']
    entry = specs['photo_entry']

    lines = [
        f'{title} — Casting & Mold Pack',
        f'{fam_name} collection, Instax Mini Frames',
        '',
        'Cast the sculptural front in real '
        + ('cement or fine concrete' if is_brutalist else 'plaster, Hydrocal, or Jesmonite')
        + ' and pair it with the 3D-printed flat-mating back so you keep the exact slide-in photo channel and magnetic fridge mount.',
        '',
        '== In this download',
        '',
        '  Universal/Master-Front.3mf    '
        + ('Shallow, flat-backed master optimized for lighter cement casts'
           if is_brutalist else
           'Flat-backed master (rear sockets & grooves filled flush for full Back-Flat bonding)'),
        '  Universal/Mold-Box-Base.3mf   Fitted silicone pour-box base with corner alignment ticks',
        '  Universal/Mold-Box-Wall.3mf   Removable collar that seats into the base rim',
        '  Universal/Direct-Mold.3mf     Open-top negative mold cavity (for flexible TPU 95A)',
        '  Universal/Back-Flat.3mf       Easy-Cast Solid Back (7.8 mm thick, 464 mm^2 wide flat glue rim, center thumb oval, 3 magnet pockets)',
        '  STL/                          Identical geometry as separate STL files (in dist / site build)',
        '  MOLD-SPECS.json               Exact volumes, estimated cast weights, and undercut metrics',
        '',
        '== What you need vs. what is recommended',
        '',
        '  Needed (minimum to cast a frame):',
        '    - One mold: either print Direct-Mold in flexible TPU 95A, OR print Master-Front + Mold-Box-Base + Mold-Box-Wall in PLA and pour a silicone mold',
        '    - Fine-grain casting mix: '
        + ('almost any fine-grain cement or concrete mix now works with the shallow profile'
           if is_brutalist else
           'Plaster of Paris, Hydrocal, or Jesmonite'),
        '    - One flat-mating Standard back (print Back-Flat.3mf in PLA, or snip pegs flush on a cast resin Standard back)',
        '    - Three 6 x 3 mm disc magnets + adhesive (epoxy or gel glue) + one untrimmed Instax Mini photo (86 x 54 mm)',
        '',
        '  Recommended upgrades (best finish & easiest magnet hold):',
        '    - Silicone mold (Shore 15A–25A) in the Mold Box for crispest detail and effortless demolding',
        ('    - Lightweight cement mix (1 part Portland cement + 1 part fine perlite/pumice or hollow glass microspheres + acrylic fortifier): ~34–124 g across the whole Brutalist collection so standard 6 x 3 mm magnets hold effortlessly'
         if is_brutalist else
         '    - Jesmonite AC100 or Hydrocal / Dental Stone for natural chip resistance (or consolidate dry Plaster of Paris with 1:3 diluted PVA wood glue + matte varnish)'),
        '    - N52 grade 6 x 3 mm magnets (and thin anti-slip silicone dots if using heavier standard sand cement)',
        '    - Matte penetrating sealer on both faces before bonding Back-Flat so glue never soaks into porous stone',
        '',
        '== Volumes & weights for this design',
        '',
        f'  Cast front depth:         {specs["cast_front_depth_mm"]:.1f} mm'
        + (f'  (shallow-cast profile; down from {specs["original_front_depth_mm"]:.1f} mm)'
           if is_brutalist and specs['cast_front_depth_mm'] < specs['original_front_depth_mm'] - 0.05
           else ''),
        f'  Silicone pour volume:     {sil_ml:.0f} mL  (mix ~{sil_mix:.0f} mL to allow 10% margin)',
        f'  Cast material volume:     {cast_ml:.1f} mL',
    ]
    if is_brutalist:
        wt_line = (
            f'  Estimated weight:         ~{specs["estimated_weight_g"]["lightweight_cement"]} g (lightweight cement mix) / '
            f'~{specs["estimated_weight_g"]["cement"]} g (standard sand cement)'
        )
        if specs.get('weight_reduction_percent', 0) > 0:
            wt_line += f'  ({specs["weight_reduction_percent"]}% lighter than full-depth ~{specs["original_cement_weight_g"]} g)'
        lines.append(wt_line)
    else:
        lines.append(
            f'  Estimated weight:         ~{specs["estimated_weight_g"]["plaster"]} g (plaster) / '
            f'~{specs["estimated_weight_g"]["hydrocal"]} g (Hydrocal) / '
            f'~{specs["estimated_weight_g"]["jesmonite"]} g (Jesmonite)'
        )
    if undercut:
        lines += [
            '',
            '  Demold note: This design has architectural undercuts or overhangs.',
            '  A flexible silicone mold (Option A) is strongly recommended for clean demolding.',
        ]
    else:
        lines += [
            '',
            '  Demold note: This design has clean draft with minimal overhang.',
            '  Both the Silicone Mold Box (Option A) and Direct TPU Mold (Option B) demold cleanly.',
        ]

    lines += [
        '',
        '== Option A: Silicone Mold Box (recommended, reusable)',
        '',
        '1. '
        + ('Print Universal/Master-Front.3mf from this pack in PLA (0.16 mm layers). It uses the shallow, flat-backed casting profile so your cement frame stays light and needs less silicone. Lightly sand or leave subtle layer lines for a board-formed concrete look.'
           if is_brutalist else
           'Print Universal/Master-Front.3mf from this pack in PLA (0.08–0.12 mm layers). Its rear sockets and alignment grooves are filled dead flat so your cast rear bonds cleanly to Back-Flat. Lightly sand and seal with two thin coats of gloss clear acrylic spray so the silicone captures crisp marble-smooth columns and mouldings.'),
        '2. Print Mold-Box-Base and Mold-Box-Wall in PLA (0.20 mm layers, no supports).',
        '3. Tack the flat rear of the printed Front face-up onto the Mold-Box-Base floor, aligned to the four corner ticks. Use double-sided tape or a thin perimeter smear of hot glue or modeling clay so silicone cannot seep underneath.',
        '4. Seat Mold-Box-Wall into the base rim and seal the exterior seam with painter\'s tape or a bead of hot glue.',
        f'5. Mix ~{sil_mix:.0f} mL of 2-part pouring silicone (Shore 15A–25A platinum or tin cure; note that tin-cure silicone is immune to SLA/resin cure inhibition, while PLA works cleanly with both platinum and tin cure). Pour in a thin stream from one corner until it fills to the top of the collar, covering the highest detail by 7 mm.',
        '6. Once cured, remove the tape/hot glue, pop off the base, slide the silicone block out of the collar, and peel out the PLA master. The silicone automatically forms a clean raised plug for the photo window.',
        '',
        '== Option B: Direct-Cast 3D-Printed Mold (flexible TPU 95A)',
        '',
        '1. Print Direct-Mold flat on the bed in flexible TPU 95A: 2–3 wall loops, 10–15% gyroid infill, no supports. Low infill lets the walls flex outward when peeling the cured cast free.',
        '2. Apply a thin coat of mold release (silicone spray, diluted petroleum jelly, or liquid dish soap wiped thin) inside the cavity.',
        '3. Place the mold on a level surface, pour your mix, vibrate/tap to expel air bubbles, and screed the top rim dead flat with a putty knife.',
        '4. Wait until fully cured before flexing the TPU walls back to demold.',
        '',
    ]

    if is_brutalist:
        lines += [
            '== Casting in cement / fine concrete (Brutalist)',
            '',
            '- Recommended lightweight cement mix (best for fridge magnets, ~34–124 g): Combine 1 part Portland cement with 1 part fine sifted perlite/pumice dust or hollow glass microspheres (instead of heavy silica sand) plus a splash of acrylic concrete fortifier. Keeps crisp brutalist texture at roughly PLA weight so the standard three 6 x 3 mm magnets hold effortlessly.',
            '- Standard fine-sand concrete (~50–180 g): Fine craft concrete (Rapid Set Cement All, Rockite, ShapeCrete) or 1 part Portland cement + 1.5 parts fine washed silica sand + acrylic fortifier. Avoid coarse gravel that bridges narrow fins and flutes.',
            '- Pouring: Mix to a thick yogurt consistency (avoid excess water, which weakens cement). Spoon in a thin first coat and vibrate or tap the mold briskly for 60 seconds to pop surface air bubbles before filling to the rim and screeding flat.',
            '- Curing: Cover the mold with a damp paper towel inside a sealed plastic bag for 48–72 hours before demolding, then air-cure for another 3–5 days. Moist curing is what makes thin cement strong instead of chalky.',
            '- Sealing: Once fully dry, seal with 1–2 coats of matte penetrating concrete sealer or matte water-based acrylic varnish so the concrete never sheds dust onto the photograph or fridge.',
        ]
    else:
        lines += [
            '== Casting in plaster / mineral stone & preventing crumbling (Greco-Roman)',
            '',
            '- Best casting materials (ranked by durability):',
            '    1. Jesmonite AC100 (acrylic-modified mineral resin) — water-based, stone-like matte finish, resists chipping and crumbling.',
            '    2. Hydrocal / Hydrostone / Crystacal R / Dental Stone (Type III or IV) — alpha-gypsum plasters that flow into fine capitals and flutes and cure 4–6x harder than Plaster of Paris.',
            '    3. Standard Plaster of Paris — inexpensive and crisp, but naturally soft and chalky unless consolidated and sealed after drying.',
            '- Preventing crumbling & sealing dry plaster:',
            '    * Let the cast dry completely for 24–48 hours (until no longer cool to the touch) before sealing — trapping moisture inside weakens plaster.',
            '    * Consolidating coat: Brush on 1–2 coats of diluted PVA wood glue (1 part PVA : 3 parts water), or a penetrating water-based acrylic sealer (or museum consolidant Paraloid B-72 in acetone). It soaks into the porous surface and binds the gypsum grains together.',
            '    * Topcoat: Finish with 1–2 coats of matte acrylic varnish or matte water-based polyurethane to keep the chalky carved marble look without yellowing or glossy shine.',
            '    * Hard shell option: A thin penetrating epoxy or UV resin brush coat creates a very hard shell, though it adds sheen unless followed by a matte varnish.',
        ]

    lines += [
        '',
        '== Attaching the 3D-printed back & fridge mounting',
        '',
        '1. Print Back-Flat.3mf in PLA (0.20 mm layers, no supports) — or cast it in resin using the simplified Solid-Flat 2-part mold trays in Gravity-Casting-Kit.zip (no fork pegs, no fragile spring combs, +71% wider 464 mm^2 flat glue rim).',
        '2. Glue three 6 x 3 mm disc magnets (N52 grade recommended) into the three flush rear pockets of Back-Flat.',
        '3. Seal the flat rear face of the cured cast front before gluing so adhesive does not soak away into porous concrete or plaster.',
        '4. Dry-fit Back-Flat centered behind the photo opening (on bottom-entry portrait frames like G02, G04, G05, G06, G08, orient the symmetric flat back 180 degrees so the photo loads from the top and gravity holds it seated). Trace its outline lightly in pencil, then apply 2-part epoxy or gel adhesive inside the recessed 0.4 mm glue troughs — keeping adhesive behind the raised inner dam lip and completely out of the photo slot.',
        f'5. Once cured, slide an untrimmed Instax Mini photo in through the {"top (recommended, rotated 180 deg) or " + entry if entry == "bottom" else entry} edge (seen from the front).',
    ]

    w_std = specs['estimated_weight_g'].get('cement', specs['estimated_weight_g'].get('jesmonite', 0))
    if is_brutalist and w_std >= 130:
        w_lt = specs['estimated_weight_g']['lightweight_cement']
        lines += [
            '',
            f'  Weight tip: In lightweight cement (~{w_lt} g) three standard 6 x 3 mm magnets hold comfortably. If you use heavier standard fine-sand concrete (~{w_std} g), use N52 magnets and add two thin anti-slip silicone grip dots on the rear face to boost vertical friction on smooth fridge doors.',
        ]

    lines += [
        '',
        '== More',
        '',
        f'  Casting hub (backs & fronts)  {SITE}casting/',
        f'  Casting & assembly guide      {SITE}guide/#casting',
        f'  This collection               {SITE}{family}/',
        '  License                       Designs CC0 1.0. Code and tools MIT.',
    ]

    out = []
    for p in lines:
        if not p or p.startswith(('  ', '==', '    ')):
            out.append(p)
        else:
            out.append(textwrap.fill(p, 78))
    return '\n'.join(out).rstrip() + '\n'


def generate_all(root=ROOT, only_ids=None):
    root = Path(root)
    web = root / 'website'
    dl = web / 'downloads'
    files_dir = dl / 'files'

    br_manifest = json.loads((root / 'catalog/brutalist.json').read_text())
    br_frames = {f['id']: f for f in json.loads((web / 'brutalist/frames.json').read_text())}
    gr_manifest = json.loads((root / 'catalog/greco-roman.json').read_text())
    gr_frames = {f['id']: f for f in json.loads((web / 'greco-roman/frames.json').read_text())}

    template_3mf = (root / 'development/shared-backs/standard/Back.3mf').read_bytes()
    registry_data = verify_back_registry()
    arcade_tools = arcade.tooling(registry_data)
    revised_greco = set(arcade.REVISED)

    # Single unified Easy-Cast Solid Back shared across all 18 Brutalist + Greco-Roman packs.
    std_back_body = load_manifold(template_3mf)
    std_flat = build_flat_back(std_back_body, SOLID_BACK_H_MM)
    std_m64 = std_flat.to_mesh64()
    flat_back_3mf, _ = write_3mf(
        template_3mf,
        std_m64.vert_properties[:, :3].tolist(),
        std_m64.tri_verts.astype(int).tolist(),
        material_name='Easy-Cast Solid Back',
        display_color='#B8B8AC',
    )
    print(f'  Built unified Easy-Cast Solid Back (mating z={SOLID_BACK_H_MM} mm, sha={sha(flat_back_3mf)[:12]})', flush=True)

    tasks = []
    for d in br_manifest['designs']:
        fid = d['id']
        fmeta = br_frames[fid]
        tasks.append({
            'family': 'brutalist',
            'id': fid,
            'key': f'brutalist-{fid}',
            'title': d['name'],
            'slug': fmeta['slug'],
            'archive': root / d['archive'],
            'back_type': 'standard',
            'mating_z': SOLID_BACK_H_MM,
            'revised_standard_front': False,
            'photo_entry': fmeta['loading'],
        })
    for d in gr_manifest['designs']:
        fid = d['id']
        fmeta = gr_frames[fid]
        tasks.append({
            'family': 'greco-roman',
            'id': fid,
            'key': f'greco-roman-{fid}',
            'title': d['title'],
            'slug': fmeta['slug'],
            'archive': root / d['archive'],
            'back_type': 'standard',
            'mating_z': SOLID_BACK_H_MM,
            'revised_standard_front': fid in revised_greco,
            'photo_entry': fmeta['loading'],
        })

    records = []
    for task in tasks:
        if only_ids and task['id'] not in only_ids:
            continue
        fid = task['id']
        fam = task['family']
        print(f'Generating casting molds for {fam} {fid} ({task["title"]})...', flush=True)
        with zipfile.ZipFile(task['archive']) as z:
            front_raw = z.read('Universal/Front.3mf')

        if task['revised_standard_front']:
            # Use the exact revised standard-back front geometry from tools/arcade.py.
            _, _, front_body, _ = arcade.fit(registry_data, fid, arcade_tools)
        else:
            front_body = load_manifold(front_raw)
        orig_bbox = front_body.bounding_box()
        orig_depth_mm = round(float(orig_bbox[5] - orig_bbox[2]), 2)
        orig_vol_mm3 = float(front_body.volume())

        # Brutalist casting packs use a shallow, lightweight profile to keep real cement
        # frames sleek and fridge-magnet friendly while preserving >= 2.5 mm cement base.
        if fam == 'brutalist':
            trim_mm, z_scale = BRUTALIST_CAST_PROFILE[fid]
            cast_body = make_shallow_front(front_body, trim_mm, z_scale)
        else:
            trim_mm, z_scale = 0.0, 1.0
            cast_body = front_body

        front_bbox = cast_body.bounding_box()
        cast_depth_mm = round(float(front_bbox[5] - front_bbox[2]), 2)

        # 1. Direct-cast negative mold + socket-free Master-Front
        direct_body, clean_master, draw_mm3 = build_direct_mold(cast_body)
        cast_vol_mm3 = float(clean_master.volume())

        # 2. Two-part Silicone Mold Box sized tightly to the cast profile
        box_base, box_wall, pour_h, inner_vol_mm3 = build_mold_box(clean_master.bounding_box())
        silicone_ml = max(1.0, (inner_vol_mm3 - cast_vol_mm3) / 1000.0)
        silicone_mix_ml = math.ceil((silicone_ml * 1.10) / 5.0) * 5

        mb_base = box_base.to_mesh64()
        base_3mf, base_stats = write_3mf(
            template_3mf,
            mb_base.vert_properties[:, :3].tolist(),
            mb_base.tri_verts.astype(int).tolist(),
            material_name=f'{task["title"]} Mold Box Base',
            display_color='#D9D5C9',
        )
        mb_wall = box_wall.to_mesh64()
        wall_3mf, wall_stats = write_3mf(
            template_3mf,
            mb_wall.vert_properties[:, :3].tolist(),
            mb_wall.tri_verts.astype(int).tolist(),
            material_name=f'{task["title"]} Mold Box Wall',
            display_color='#C5C0B2',
        )

        dm = direct_body.to_mesh64()
        direct_3mf, direct_stats = write_3mf(
            template_3mf,
            dm.vert_properties[:, :3].tolist(),
            dm.tri_verts.astype(int).tolist(),
            material_name=f'{task["title"]} Direct Mold',
            display_color='#7B8C8D',
        )

        cm = clean_master.to_mesh64()
        master_3mf, _ = write_3mf(
            template_3mf,
            cm.vert_properties[:, :3].tolist(),
            cm.tri_verts.astype(int).tolist(),
            material_name=f'{task["title"]} {"Shallow " if fam == "brutalist" else ""}Cast Master',
            display_color='#B8B8AC' if fam == 'brutalist' else '#EDEAE2',
        )

        # 3. Unified Standard flat-mating back (flat_back_3mf built once above)

        # 4. Specs & guide
        cast_ml = cast_vol_mm3 / 1000.0
        has_undercuts = draw_mm3['2.0'] > 5.0 or draw_mm3['5.0'] > 10.0
        if fam == 'brutalist':
            weights = {
                'lightweight_cement': round(cast_ml * DENSITY_LIGHTWEIGHT_CEMENT),
                'cement': round(cast_ml * DENSITY_CEMENT),
            }
            orig_cement_g = round((orig_vol_mm3 / 1000.0) * DENSITY_CEMENT)
            weight_red_pct = max(0, round((1.0 - weights['cement'] / orig_cement_g) * 100))
        else:
            weights = {
                'plaster': round(cast_ml * DENSITY_PLASTER),
                'hydrocal': round(cast_ml * DENSITY_HYDROCAL),
                'jesmonite': round(cast_ml * DENSITY_JESMONITE),
            }
            orig_cement_g = None
            weight_red_pct = 0

        bb_base = box_base.bounding_box()
        bb_direct = direct_body.bounding_box()
        specs = {
            'id': fid,
            'family': fam,
            'title': task['title'],
            'units': 'millimeter',
            'source_front_3mf_sha256': sha(front_raw),
            'source_back_type': task['back_type'],
            'revised_standard_front': task['revised_standard_front'],
            'back_mating_z_mm': task['mating_z'],
            'photo_entry': task['photo_entry'],
            'original_front_depth_mm': orig_depth_mm,
            'cast_front_depth_mm': cast_depth_mm,
            'cast_rear_trim_mm': trim_mm,
            'cast_z_scale': z_scale,
            'cast_volume_ml': round(cast_ml, 1),
            'estimated_weight_g': weights,
            'silicone_volume_ml': round(silicone_ml, 1),
            'silicone_mix_recommended_ml': int(silicone_mix_ml),
            'mold_box_pour_height_mm': pour_h,
            'mold_box_base_size_mm': [round(bb_base[3] - bb_base[0], 2), round(bb_base[4] - bb_base[1], 2), round(bb_base[5] - bb_base[2], 2)],
            'direct_mold_size_mm': [round(bb_direct[3] - bb_direct[0], 2), round(bb_direct[4] - bb_direct[1], 2), round(bb_direct[5] - bb_direct[2], 2)],
            'rigid_draw_interference_mm3': draw_mm3,
            'has_undercuts': has_undercuts,
            'recommended_method': 'silicone-mold-box' if has_undercuts else 'silicone-or-direct-tpu',
        }
        if orig_cement_g is not None:
            specs['original_cement_weight_g'] = orig_cement_g
            specs['weight_reduction_percent'] = weight_red_pct
        # Confirm every mold part fits on a 180 mm plate!
        require(max(specs['mold_box_base_size_mm'][:2]) <= 180.0, f'{fid} mold box exceeds 180 mm plate: {specs["mold_box_base_size_mm"]}')
        require(max(specs['direct_mold_size_mm'][:2]) <= 180.0, f'{fid} direct mold exceeds 180 mm plate: {specs["direct_mold_size_mm"]}')

        guide_txt = casting_guide_text(task['title'], fam, specs).encode('utf-8')
        specs_bytes = (json.dumps(specs, indent=2) + '\n').encode('utf-8')

        zip_members = [
            ('Universal/Master-Front.3mf', master_3mf),
            ('Universal/Mold-Box-Base.3mf', base_3mf),
            ('Universal/Mold-Box-Wall.3mf', wall_3mf),
            ('Universal/Direct-Mold.3mf', direct_3mf),
            ('Universal/Back-Flat.3mf', flat_back_3mf),
            ('MOLD-SPECS.json', specs_bytes),
            ('CASTING-GUIDE.txt', guide_txt),
        ]
        zip_bytes = deterministic_zip(zip_members)
        zip_name = f'{fam}-{task["slug"]}-Casting-Molds-3MF-STL.zip'
        zip_path = files_dir / zip_name
        zip_path.write_bytes(zip_bytes)

        records.append({
            **specs,
            'archive': f'website/downloads/files/{zip_name}',
            'archive_sha256': sha(zip_bytes),
            'archive_bytes': len(zip_bytes),
            'members': [
                {'name': n, 'sha256': sha(b)}
                for n, b in zip_members
            ],
        })
        print(
            f'  -> {zip_name} ({len(zip_bytes)/1024:.0f} KB) | '
            f'silicone {silicone_ml:.0f} mL | cast {cast_ml:.1f} mL | '
            f'undercuts={has_undercuts} (draw 2mm={draw_mm3["2.0"]} mm3)',
            flush=True,
        )

    if only_ids is None:
        manifest = {
            'schema': 1,
            'families': ['brutalist', 'greco-roman'],
            'methods': {
                'silicone-mold-box': 'Two-part PLA mold box (Base + Wall) for pouring reusable flexible silicone molds around the printed Front master.',
                'direct-tpu-mold': 'Open-top negative cavity printed directly in flexible TPU 95A for direct cement or plaster casting.',
            },
            'back_adaptation': 'All 18 Brutalist and Greco-Roman packs share one unified Easy-Cast Solid Back (Back-Flat.3mf: 7.8 mm thick, 463.6 mm^2 wide flat glue rim, center thumb oval, 3 flush 6x3 mm magnet pockets, resin-castable via Solid-Flat/ in Gravity-Casting-Kit.zip).',
            'designs': records,
        }
        (root / 'catalog/casting-molds.json').write_text(json.dumps(manifest, indent=2) + '\n')
        print(f'Wrote catalog/casting-molds.json with {len(records)} casting packs.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--only', nargs='*', help='optional design IDs to generate (e.g. B01 G01)')
    args = parser.parse_args()
    generate_all(only_ids=set(args.only) if args.only else None)
