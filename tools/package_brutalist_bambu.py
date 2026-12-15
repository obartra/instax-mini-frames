#!/usr/bin/env python3
# SPDX-License-Identifier: MIT
"""Package Brutalist Bambu Studio projects and printer settings from the frozen models.

Standard library only. Reads the universal 3MF models already published under
website/downloads/files and wraps the same geometry as editable, unsliced Bambu
Studio projects, the way the Space Age projects are packaged. Nothing is sliced,
no G-code is cached and no CAD is changed.

Usage: python3 tools/package_brutalist_bambu.py
"""
from io import BytesIO
from pathlib import Path
import copy, hashlib, json, re, zipfile
import xml.etree.ElementTree as ET
from pack_notes import notes, settings_notes

ROOT = Path(__file__).resolve().parents[1]
WEB = ROOT / 'website'
DL = WEB / 'downloads'
SITE = 'https://obartra.github.io/instax-mini-frames/'
CORE = '{http://schemas.microsoft.com/3dmanufacturing/core/2015/02}'
# Retained official P2S / Generic PLA settings, independent of any public design.
TEMPLATE = Path('development/bambu/project-settings.json')
COLOR = '#B8B8AC'
PLATE_CENTER = (128.0, 128.0)
STAMP = (2026, 12, 11, 0, 0, 0)

COMMON = {'initial_layer_print_height': '0.20', 'sparse_infill_density': '15%',
          'sparse_infill_pattern': 'gyroid', 'detect_overhang_wall': '1', 'enable_support': '0',
          'enable_prime_tower': '0', 'raft_layers': '0', 'brim_type': 'no_brim',
          'print_sequence': 'by layer', 'elefant_foot_compensation': '0.15'}
# These are the exact process overrides used for the qualified standard pairs.
# Solid Front infill anchors later courses; zero elephant-foot compensation
# preserves the first-course retaining lips. The Back uses its separate process.
PROCESS = {
    'Front': {'layer_height': '0.16', **COMMON, 'sparse_infill_density': '100%',
              'sparse_infill_pattern': 'zig-zag', 'elefant_foot_compensation': '0',
              'wall_loops': '3', 'top_shell_layers': '6',
              'bottom_shell_layers': '4', 'top_shell_thickness': '1.0', 'bottom_shell_thickness': '0'},
    'Back': {'layer_height': '0.20', **COMMON, 'wall_loops': '2', 'top_shell_layers': '9',
             'bottom_shell_layers': '7', 'top_shell_thickness': '0.8', 'bottom_shell_thickness': '0'},
}

sha = lambda b: hashlib.sha256(b).hexdigest()
slug = lambda s: re.sub('[^a-z0-9]+', '-', s.lower()).strip('-')
short = lambda machine: machine.removeprefix('Bambu Lab ').removesuffix(' 0.4 nozzle')


def deterministic_zip(members):
    out = BytesIO()
    with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        for name, data in members:
            info = zipfile.ZipInfo(name, date_time=STAMP)
            info.compress_type = zipfile.ZIP_DEFLATED
            info.external_attr = 0o644 << 16
            z.writestr(info, data, compresslevel=9)
    return out.getvalue()


def mesh_identity(model_xml):
    """Hash of the vertex and triangle arrays, independent of metadata and placement."""
    start = model_xml.index(b'<mesh>'); end = model_xml.index(b'</mesh>')
    return sha(model_xml[start:end])


def align_template_inheritance(cfg):
    """Keep ancestry for the process, active filaments and printer, in that order.

    The retained template can contain ancestry for an unused second filament.
    Bambu Studio's CLI uses this array to index filament_settings_id, so leaving
    that extra entry in a one-filament project crashes before model import.
    """
    count = len(cfg['filament_settings_id'])
    groups = cfg['inherits_group']
    if count < 1 or not isinstance(groups, list) or len(groups) < count + 2:
        raise ValueError('incomplete process / filament / printer ancestry')
    cfg['inherits_group'] = [groups[0], *groups[1:count + 1], groups[-1]]


def process_preset(title, part, machine, parent):
    """Use the machine's Standard parent and explicit qualified part overrides."""
    return {'type': 'process', 'name': f'{title} {part} @ {short(machine)}',
            'inherits': parent, 'from': 'User', 'is_custom_defined': '1', 'version': '2.0.0.0',
            'compatible_printers': [machine], **PROCESS[part]}


def project(raw, title, part, template, machines, *, review=None):
    with zipfile.ZipFile(BytesIO(raw)) as z:
        model = z.read('3D/3dmodel.model')
        content_types = z.read('[Content_Types].xml'); rels = z.read('_rels/.rels')
    tree = ET.fromstring(model)
    assert tree.attrib['unit'] == 'millimeter'
    meshes = tree.findall('.//' + CORE + 'mesh'); assert len(meshes) == 1
    xs, ys, zs = zip(*((float(v.get('x')), float(v.get('y')), float(v.get('z'))) for v in meshes[0].iter(CORE + 'vertex')))
    assert review is not None or abs(min(zs)) < 1e-6, 'the part must rest on the plate'
    size = (max(xs) - min(xs), max(ys) - min(ys), max(zs) - min(zs))
    # Every supported printer has at least a 180 mm square plate (A1 mini).
    assert max(size[:2]) < (250 if review is not None else 175), (title, part, size)
    dx = PLATE_CENTER[0] - (max(xs) + min(xs)) / 2; dy = PLATE_CENTER[1] - (max(ys) + min(ys)) / 2
    mesh_object = next(o for o in tree.iter(CORE + 'object') if o.find(CORE + 'mesh') is not None).get('id')
    items = tree.findall('.//' + CORE + 'item'); assert len(items) == 1
    build_object = items[0].get('objectid')
    before = mesh_identity(model)
    position = f'{dx:.6f} {dy:.6f} 0' if review is None else f'{dx:.14g} {dy:.14g} {-min(zs):.14g}'
    placed, count = re.subn(rb'<item objectid="' + build_object.encode() + rb'"\s*/>',
                            f'<item objectid="{build_object}" transform="1 0 0 0 1 0 0 0 1 {position}" printable="1"/>'.encode(), model)
    assert count == 1
    placed = placed.replace(b'<resources>', b'<metadata name="Application">BambuStudio-02.09.02.65</metadata><metadata name="BambuStudio:3mfVersion">1</metadata><resources>', 1)
    assert mesh_identity(placed) == before
    cfg = copy.deepcopy(template)
    cfg.update(PROCESS['Back' if review is not None and part == 'Insert' else part])
    if review is not None:
        cfg.update(review)
    cfg.update(filament_colour=[COLOR], print_settings_id=f'{title} {part}', print_compatible_printers=machines)
    assert len(cfg['filament_settings_id']) == 1
    align_template_inheritance(cfg)
    name = f'{title} {part}'
    meta = ET.Element('config'); obj = ET.SubElement(meta, 'object', id=build_object)
    data = lambda e, k, v: ET.SubElement(e, 'metadata', key=k, value=str(v))
    data(obj, 'name', name); data(obj, 'extruder', 1)
    p = ET.SubElement(obj, 'part', id=mesh_object, subtype='normal_part')
    data(p, 'name', name); data(p, 'extruder', 1); data(p, 'matrix', '1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 1')
    plate = ET.SubElement(meta, 'plate'); data(plate, 'plater_id', 1); data(plate, 'plater_name', name)
    inst = ET.SubElement(plate, 'model_instance'); data(inst, 'object_id', build_object); data(inst, 'instance_id', 0); data(inst, 'identify_id', 100)
    members = [('[Content_Types].xml', content_types), ('_rels/.rels', rels), ('3D/3dmodel.model', placed),
               ('Metadata/project_settings.config', json.dumps(cfg, indent=2).encode()),
               ('Metadata/model_settings.config', ET.tostring(meta, encoding='utf-8', xml_declaration=True)),
               ('Metadata/custom_gcode_per_layer.xml', b'<?xml version="1.0"?><custom_gcodes/>'),
               ('Metadata/filament_sequence.json', json.dumps({'plate_1': {'nozzle_sequence': [0], 'optimal_assignment': [0], 'sequence': [1]}}).encode())]
    for member_name, body in members:
        assert b'/Users/' not in body and b'/tmp/' not in body, member_name
    return deterministic_zip(members), {'mesh_sha256': before, 'size_mm': [round(v, 3) for v in size]}


def package(root=ROOT, design_ids=None):
    web = root / 'website'; dl = web / 'downloads'
    manifest_path = root / 'catalog/brutalist.json'; manifest = json.loads(manifest_path.read_text())
    frames = {f['id']: f for f in json.loads((web / 'brutalist/frames.json').read_text())}
    catalog = json.loads((dl / 'catalog.json').read_text())
    inherits = {m: v['Back'] for m, v in json.loads((root / 'catalog/printer-matrix.json').read_text())['models'].items()}
    machines = catalog['models']; assert machines == list(inherits) and len(machines) == 16
    template = json.loads((root / TEMPLATE).read_text())
    assert len(template['filament_colour']) == 1 and template['printer_settings_id'] == 'Bambu Lab P2S 0.4 nozzle'
    for record in manifest['designs']:
        sid = record['id']
        if design_ids is not None and sid not in design_ids: continue
        frame = frames[sid]; title = record['name']; ident = frame['slug']
        with zipfile.ZipFile(root / record['archive']) as z:
            sources = {part: z.read(f'Universal/{part}.3mf') for part in ('Front', 'Back')}
        presets = {}
        for part in ('Front', 'Back'):
            for machine in machines:
                presets[(part, machine)] = json.dumps(
                    process_preset(title, part, machine, inherits[machine]), indent=2).encode()
        members = []; projects = {}
        for part in ('Front', 'Back'):
            data, facts = project(sources[part], title, part, template, machines)
            members.append((part + '.3mf', data)); projects[part] = {'sha256': sha(data), **facts}
        members += [(f'Bambu-Settings/{part}-{short(machine).replace(" ", "-")}.json', body) for (part, machine), body in presets.items()]
        members += [('README.txt', notes(title, 'brutalist', 'bambu', True, 1, PROCESS, frame['loading'], True).encode()), ('PRINT-SETTINGS.json', json.dumps(PROCESS, indent=2).encode())]
        archive = deterministic_zip(members)
        name = f'brutalist-{ident}-Bambu-3MF.zip'; (dl / 'files' / name).write_bytes(archive)
        folder = dl / 'settings' / f'brutalist-{sid}'; folder.mkdir(parents=True, exist_ok=True)
        for machine in machines:
            model = short(machine).replace(' ', '-')
            (folder / (slug(machine) + '.zip')).write_bytes(deterministic_zip(
                [(f'{part}-{model}.json', presets[(part, machine)]) for part in ('Front', 'Back')] + [('README.txt', settings_notes(title, 'brutalist', machine, True).encode())]))
        record['bambu'] = {'archive': f'website/downloads/files/{name}', 'archive_sha256': sha(archive), 'projects': projects,
                           'process_settings': PROCESS, 'printer_settings': f'website/downloads/settings/brutalist-{sid}/',
                           'sliced': False, 'geometry_identical_to_universal_3mf': True}
        row = next(r for r in catalog['designs'] if r['family'] == 'brutalist' and r['id'] == sid)
        row['bambu'] = f'files/{name}'; row['settings'] = f'settings/brutalist-{sid}/'; row.pop('format_note', None)
    manifest['bambu_scope'] = 'Editable Bambu Studio projects wrapping the unchanged universal 3MF geometry, with process presets for 16 Bambu printers.'
    catalog['collections']['brutalist']['bambu'] = {'url': 'collections/brutalist-Collection-Bambu-3MF.zip'}
    manifest_path.write_text(json.dumps(manifest, indent=2) + '\n')
    for path in (dl / 'catalog.json', root / 'catalog/collections.json'):
        path.write_text(json.dumps(catalog, indent=2) + '\n')
    print(f'Packaged {len(frames)} Brutalist pairs as {2*len(frames)} Bambu Studio projects, {len(frames)*len(machines)} printer settings packs')


if __name__ == '__main__':
    package()
