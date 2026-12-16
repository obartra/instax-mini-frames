#!/usr/bin/env python3
"""Check the Space Age gallery, physical photo registration and back identities."""
from collections import Counter
import hashlib
from html.parser import HTMLParser
import json
import math
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]


# Keep public IDs stable when designs leave the collection.
ACTIVE_IDS = frozenset(f'R{i:02}' for i in range(1, 16))


def verify_render_rebind(record, pair_sha256):
    rebind = record.get('render_metadata_rebind')
    if rebind is None:
        return
    assert set(rebind) == {'rendered_pair_sha256', 'current_pair_sha256', 'scope'}
    assert rebind['current_pair_sha256'] == pair_sha256
    assert re.fullmatch('[a-f0-9]{64}', rebind['rendered_pair_sha256'])
    assert rebind['rendered_pair_sha256'] != pair_sha256
    assert isinstance(rebind['scope'], str) and rebind['scope'].strip()


def verify_photo_metrics(frame, part_hashes, metrics_sha256):
    metric = frame['photoMetrics']
    assert set(metric) == {'method', 'metrics_source_sha256', 'source_pair_sha256',
                           'source_front_sha256', 'photo_source_z_mm', 'visible_area_mm2',
                           'image_area_mm2', 'visible_percent', 'hole_outside_image_mm2',
                           'external_size_mm'}
    assert metric['method'] == 'actual_source_above_photo_orthographic_aperture'
    assert metric['metrics_source_sha256'] == metrics_sha256
    assert metric['source_pair_sha256'] == frame['pair_sha256']
    assert metric['source_front_sha256'] == part_hashes['Front']
    assert math.isfinite(metric['photo_source_z_mm'])
    area, image = metric['visible_area_mm2'], metric['image_area_mm2']
    assert math.isfinite(area) and image == 62 * 46 and 0 < area <= image
    assert metric['hole_outside_image_mm2'] == 0
    assert abs(metric['visible_percent'] - 100 * area / image) < 1e-8
    assert metric['visible_percent'] == frame['visible']
    assert metric['external_size_mm'] == frame['size']


CANONICAL_LABELS = {'standard': 'standard',
                    None: 'Matching custom back'}


def back_label(code, shared_custom_back_id=None):
    if shared_custom_back_id is not None:
        assert code is None and shared_custom_back_id == 'C1'
        return 'Shared custom back'
    return CANONICAL_LABELS[code]


def verify_rigid_rotation(rotation):
    """Reject scale, shear and reflection of an immutable source payload."""
    assert len(rotation) == 3 and all(len(row) == 3 for row in rotation)
    assert all(math.isfinite(x) for row in rotation for x in row)
    for i in range(3):
        for j in range(3):
            dot = sum(rotation[k][i] * rotation[k][j] for k in range(3))
            assert abs(dot - (1. if i == j else 0.)) < 1e-12, 'Non-rigid rotation'
    a, b, c = rotation
    determinant = (a[0]*(b[1]*c[2]-b[2]*c[1])
                   - a[1]*(b[0]*c[2]-b[2]*c[0])
                   + a[2]*(b[0]*c[1]-b[1]*c[0]))
    assert abs(determinant - 1.) < 1e-12, 'Reflected rotation'


def verify_rigid_pose(pose):
    assert len(pose) == 4 and all(len(row) == 4 for row in pose)
    assert all(math.isfinite(x) for row in pose for x in row)
    assert pose[3] == [0., 0., 0., 1.]
    verify_rigid_rotation([row[:3] for row in pose[:3]])


def physical_photo_pose(record):
    """Validate a rigid photo placement, preserving the unscaled print size."""
    plane = record['photo_top_plane_installed_z_mm']
    assert math.isfinite(plane)
    pose = record.get('physical_photo_transform_world', [
        [1., 0., 0., 0.], [0., 1., 0., 0.],
        [0., 0., 1., plane], [0., 0., 0., 1.]])
    verify_rigid_pose(pose)
    assert pose[2][:3] == [0., 0., 1.]
    assert pose[0][2] == pose[1][2] == 0. and pose[2][3] == plane
    a, b, c, d = pose[0][0], pose[0][1], pose[1][0], pose[1][1]
    assert abs(a*a+c*c-1.) < 1e-12 and abs(b*b+d*d-1.) < 1e-12
    assert abs(a*b+c*d) < 1e-12 and abs(a*d-b*c-1.) < 1e-12
    return pose


def verify_physical_outline(outline):
    assert re.fullmatch('[a-f0-9]{64}', outline['trace_sha256'])
    assert outline['nominal_sheet_size_mm'] == [86., 54.]
    assert outline['nominal_image_size_mm'] == [62., 46.]
    corners = outline['untransformed_world_corners']
    assert set(corners) == {'sheet', 'image'}
    for kind, nominal in (('sheet', [54., 54., 86., 86.]),
                          ('image', [46., 46., 62., 62.])):
        points = corners[kind]
        assert len(points) == 4
        assert all(len(p) == 3 and all(math.isfinite(x) for x in p)
                   and p[2] == 0. for p in points)
        edges = [[points[(i+1) % 4][j] - points[i][j] for j in range(2)]
                 for i in range(4)]
        lengths = [math.hypot(*edge) for edge in edges]
        assert all(length > 0 for length in lengths), 'Degenerate photo outline'
        for i in range(4):
            dot = sum(edges[i][j]*edges[(i+1) % 4][j] for j in range(2))
            assert abs(dot) / lengths[i] < 1e-9, 'Non-rectangular photo outline'
        sides = sorted(lengths)
        assert all(abs(actual-expected) < 1e-9
                   for actual, expected in zip(sides, nominal)), 'Scaled photo outline'
    # The photo window must remain inside the same physical sheet.
    sheet = corners['sheet']
    origin = sheet[0]
    axes = [[sheet[i][j]-origin[j] for j in range(2)] for i in (1, 3)]
    for point in corners['image']:
        for axis in axes:
            length = math.hypot(*axis)
            along = sum((point[j]-origin[j])*axis[j] for j in range(2))/length
            assert -1e-9 <= along <= length+1e-9, 'Image outside physical sheet'


def project_photo_overlay(corners, pose, view, raster_size=(760, 760)):
    """Project actual rigid sheet/image corners through the frozen camera."""
    lo, hi = view['bounds']
    assert len(lo) == len(hi) and len(lo) in (2, 3)
    assert all(math.isfinite(x) for point in (lo, hi) for x in point)
    assert all(hi[i] > lo[i] for i in range(2)), 'Invalid camera bounds'
    rotation, translation = view['rotation'], view['translation']
    verify_rigid_rotation(rotation)
    assert len(translation) == 3 and all(math.isfinite(x) for x in translation)
    assert len(raster_size) == 2 and all(type(x) is int and x > 0 for x in raster_size)
    result = {'raster_size': list(raster_size)}
    for kind in ('sheet', 'image'):
        assert len(corners[kind]) == 4
        points = []
        for original in corners[kind]:
            assert len(original) == 3 and all(math.isfinite(x) for x in original)
            world = [sum(pose[i][j]*original[j] for j in range(3)) + pose[i][3]
                     for i in range(3)]
            shown = [sum(rotation[i][j]*world[j] for j in range(3)) + translation[i]
                     for i in range(3)]
            points.append([round((shown[0]-lo[0])/(hi[0]-lo[0])*raster_size[0], 6),
                           round((hi[1]-shown[1])/(hi[1]-lo[1])*raster_size[1], 6)])
        result[kind] = points
    return result


def verify_photo_overlay(record, spec, render):
    """Bind the displayed outline to actual media placement and frozen camera."""
    outline = record['physical_photo_outline']
    verify_physical_outline(outline)
    overlay = spec['overlay']
    expected = project_photo_overlay(outline['untransformed_world_corners'],
                                     physical_photo_pose(record), render['camera'],
                                     overlay['raster_size'])
    for kind in ('sheet', 'image'):
        assert len(overlay[kind]) == 4
        assert all(len(p) == 2 and all(math.isfinite(x) for x in p)
                   for p in overlay[kind])
        assert all(abs(actual-wanted) < .005
                   for point, projected in zip(overlay[kind], expected[kind])
                   for actual, wanted in zip(point, projected)), 'Stale physical photo overlay'


def shared_custom_photo_entry(pose, local_side):
    axes = {'left': [-1., 0., 0.], 'right': [1., 0., 0.],
            'top': [0., 1., 0.], 'bottom': [0., -1., 0.]}
    assert local_side in axes
    axis = axes[local_side]
    world = [sum(pose[i][j]*axis[j] for j in range(3)) for i in range(3)]
    assert world[2] == 0. and all(x in (-1., 0., 1.) for x in world)
    assert sum(abs(x) for x in world) == 1.
    return (('right' if world[0] > 0 else 'left') if world[0]
            else ('top' if world[1] > 0 else 'bottom'))


def canonical_photo_entry(pose):
    """The immutable standard Back loads from source print -X."""
    vector = [-pose[0][0], -pose[1][0]]
    assert all(x in (-1., 0., 1.) for x in vector)
    assert sum(abs(x) for x in vector) == 1. and pose[2][0] == 0.
    return (('right' if vector[0] > 0 else 'left') if vector[0]
            else ('top' if vector[1] > 0 else 'bottom'))


def verify_canonical_priority(policy, frames, renders, root=ROOT):
    """Bind every current pair to reviewed priority and literal shared payloads."""
    base = root / 'development/shared-backs'
    reference = base / 'interfaces.json'
    assert hashlib.sha256(reference.read_bytes()).hexdigest() == policy['canonical_reference_sha256']
    types = {row['id']: row for row in json.loads(reference.read_text())['types']}
    assert set(types) == {'standard'}
    order = policy['preference_order']
    assert isinstance(order, list) and all(isinstance(code, str) for code in order), \
        'Invalid back priority order'
    assert len(order) == len(types) + 1 and len(set(order)) == len(order), \
        'Missing or repeated back priority entry'
    assert order[-1] == 'Matching custom back' and set(order[:-1]) == set(types), \
        'Unknown or misplaced back priority entry'
    choices = {row['id']: row for row in policy['frames']}
    assert len(choices) == len(policy['frames']) == len(frames) == len(ACTIVE_IDS)
    for frame in frames:
        fid = frame['id']
        choice = choices[fid]
        code = frame.get('backModelId')
        assert code in CANONICAL_LABELS, f'{fid}: obsolete shared-back alias'
        custom_id = frame.get('shared_custom_back_id')
        assert custom_id == choice.get('shared_custom_back_id'), fid
        assert frame['backModel'] == choice['back'] == back_label(code, custom_id), fid
        assert choice['canonical_back_type'] == code, fid
        render = renders[fid]
        plane = render['photo_top_plane_installed_z_mm']
        photo_pose = physical_photo_pose(render)
        poses = render['print_to_installed_transforms_world_y_up']
        assert set(poses) == {'Front', 'Back'}, fid
        for pose in poses.values():
            verify_rigid_pose(pose)
        assert [row[:3] for row in poses['Front'][:3]] == [[1., 0., 0.], [0., 1., 0.], [0., 0., 1.]], fid
        if 'photoMetrics' in frame:
            assert frame['photoMetrics']['photo_source_z_mm'] == plane - poses['Front'][2][3], fid
        adapter = render.get('site_renderer_adapter_sha256')
        if adapter is not None:
            assert re.fullmatch('[a-f0-9]{64}', adapter), fid
        identity = [[1., 0., 0., 0.], [0., 1., 0., 0.],
                    [0., 0., 1., 0.], [0., 0., 0., 1.]]
        explicit_pose = 'physical_photo_transform_world' in render
        if photo_pose != identity and (explicit_pose or fid != 'R08'):
            assert adapter is not None, f'{fid}: displaced physical photo needs the bounded renderer adapter'
        if explicit_pose:
            assert re.fullmatch('[a-f0-9]{64}', render['physical_photo_display_config_sha256']), fid
            verify_physical_outline(render['physical_photo_outline'])
        record = choice['selection_verification']
        assert set(record) == {'current_pair_sha256', 'current_front_sha256',
                               'current_back_sha256'}, fid
        views = {row['name']: row for row in renders[fid]['views']}
        hashes = {part: views[part]['source_part_sha256'][part]
                  for part in ('Front', 'Back')}
        assert record['current_pair_sha256'] == frame['pair_sha256'] == choice['pair_sha256'], fid
        assert record['current_front_sha256'] == hashes['Front'], fid
        assert record['current_back_sha256'] == hashes['Back'], fid
        assert choice['one_piece_back'] is True, fid
        assert choice['unchanged_shared_back'] is (code is not None), fid
        payload = choice['canonical_back_files']
        if code is None:
            assert payload is None, fid
            if custom_id:
                assert render['shared_custom_back_id'] == custom_id, fid
                entry = shared_custom_photo_entry(poses['Back'], render['shared_custom_entry_local'])
                assert frame['loading'] == entry, f'{fid}: stale shared custom loading edge'
        else:
            assert frame['loading'] == canonical_photo_entry(poses['Back']), f'{fid}: stale loading edge'
        if code is not None:
            assert set(payload) == {'3mf', 'stl'}, fid
            for kind in ('3mf', 'stl'):
                expected = types[code]['files'][kind]
                actual = hashlib.sha256((base / expected['path']).read_bytes()).hexdigest()
                assert actual == expected['sha256'] == payload[kind], f'{fid}: changed canonical {kind}'
            assert payload['3mf'] == hashes['Back'], f'{fid}: modified shared Back'
        required = set(types) if code is None else set(order[:order.index(code)])
        rejected = choice['rejected_options']
        assert isinstance(rejected, dict) and required <= set(rejected) <= set(types) - {code}, \
            f'{fid}: missing or extraneous priority exclusion'
        for reason in rejected.values():
            assert set(reason) == {'reason', 'evidence_sha256', 'current_pair_sha256'}, fid
            assert isinstance(reason['reason'], str) and reason['reason'].strip(), fid
            assert re.fullmatch('[a-f0-9]{64}', reason['evidence_sha256']), fid
            assert reason['current_pair_sha256'] == frame['pair_sha256'], f'{fid}: stale exclusion'

    families = policy.get('shared_custom_backs', {})
    observed = {}
    for frame in frames:
        family = frame.get('shared_custom_back_id')
        if family is not None:
            observed.setdefault(family, []).append(frame['id'])
    assert set(families) == set(observed), 'Stale shared custom family metadata'
    for family, ids in observed.items():
        info = families[family]
        assert family == 'C1' and len(ids) >= 2, 'Shared custom back requires at least two current users'
        assert info['member_ids'] == sorted(ids)
        assert re.fullmatch('[a-f0-9]{64}', info['source_back_sha256'])
        for fid in ids:
            assert choices[fid]['canonical_back_type'] is None
            assert choices[fid]['selection_verification']['current_back_sha256'] == info['source_back_sha256'], \
                f'{fid}: modified shared custom Back'


class Cards(HTMLParser):
    def __init__(self):
        super().__init__()
        self.cards = {}
        self.current = None

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == 'article' and 'data-id' in attrs:
            self.current = {'image': None, 'text': []}
            assert attrs['data-id'] not in self.cards, 'Duplicate static card'
            self.cards[attrs['data-id']] = self.current
        if self.current is not None and tag == 'img':
            self.current['image'] = attrs['src']

    def handle_data(self, data):
        if self.current is not None:
            self.current['text'].append(data)

    def handle_endtag(self, tag):
        if tag == 'article':
            self.current = None


def verify_download_selection(frames, downloads):
    """The current gallery must never offer a retired or unqualified model."""
    expected_ids = {frame['id'] for frame in frames}
    rows = [r for r in downloads['designs'] if r['family'] == 'space-age']
    download_frames = {r['id']: r for r in rows}
    assert len(rows) == len(download_frames) and download_frames.keys() == expected_ids, \
        'Gallery/download membership differs'
    pack = downloads['collections']['space-age']
    assert pack['count'] == pack['complete_pairs'] == len(frames)
    assert pack['availability'] == 'pending' and not pack['bambu'] and not pack['portable']
    for frame in frames:
        row = download_frames[frame['id']]
        assert row['title'] == frame['title'] and row['complete'] is True
        assert row['image'] == '../space-age/' + frame['views']['Front']['src']
        assert row['availability'] == 'pending' and row['status_note'].strip()
        assert not any(row[k] for k in ('bambu', 'portable', 'settings')), 'Premature printable release'


def verify_declared_photo_entry(frame, choice):
    assert choice['photo_entry'] in ('left', 'right', 'top', 'bottom')
    assert frame['loading'] == choice['photo_entry'], f"{frame['id']}: stale loading edge"


def verify(root=ROOT):
    collection = root / 'website/space-age'
    frames = json.loads((collection / 'frames.json').read_text())
    policy = json.loads((root / 'catalog/space-age.json').read_text())
    provenance = json.loads((root / 'catalog/space-age-renders.json').read_text())
    assert policy['color_method'] == provenance['color_method'] == 'whole_layer_color_swaps'
    expected_ids = ACTIVE_IDS
    assert {f['id'] for f in frames} == expected_ids and len(frames) == len(ACTIVE_IDS)
    assert len({f['title'] for f in frames}) == len(ACTIVE_IDS)
    metrics_sha256 = policy.get('aperture_metrics_sha256')
    assert isinstance(metrics_sha256, str) and re.fullmatch('[a-f0-9]{64}', metrics_sha256), \
        'Current gallery requires source-bound aperture metrics'
    assert provenance.get('aperture_metrics_sha256') == metrics_sha256
    measured_ids = {f['id'] for f in frames if 'photoMetrics' in f}
    assert measured_ids == expected_ids, 'All current frames require source-bound aperture metrics'
    assert policy['back_interface_revision'] == 'standard-v1'
    assert provenance['selection_sha256'] == policy['selection_sha256']
    assert provenance['selection_source_manifest_sha256'] == policy['selection_sha256']
    assert provenance['sample_photo_sha256'] == policy['sample_photo_sha256']
    photo = root / provenance['sample_photo_repository_path']
    assert hashlib.sha256(photo.read_bytes()).hexdigest() == policy['sample_photo_sha256']
    choices = {r['id']: r for r in policy['frames']}
    renders = {r['id']: r for r in provenance['frames']}
    cards = Cards()
    html = (collection / 'index.html').read_text()
    cards.feed(html)
    assert 'id="frame-data"' not in html, 'Duplicate embedded gallery data'
    assert len(choices) == len(policy['frames']) == len(ACTIVE_IDS)
    assert set(choices) == expected_ids
    assert len(renders) == len(provenance['frames']) == len(ACTIVE_IDS)
    assert set(renders) == set(cards.cards) == expected_ids
    verify_canonical_priority(policy, frames, renders, root)
    assets = {(a['id'], a['view']): a for a in policy['assets']}
    assert len(assets) == len(policy['assets']), 'Duplicate asset records'
    cutouts = {a['source']: a for a in policy['gallery_cutouts']}
    assert len(cutouts) == len(policy['gallery_cutouts']) == 3 * len(ACTIVE_IDS), 'Stale gallery cutouts'
    for source, derivative in cutouts.items():
        original = Path(source)
        assert derivative['path'] == original.with_name(original.stem + '-cut.webp').as_posix(), \
            'Gallery cutout does not match the runtime path'
        assert derivative['method'] == 'actual_mesh_and_rigid_photo_depth_mask'
        assert derivative['same_canvas'] and derivative['retained_RGB_exact']
        for path_key, hash_key in (('source', 'source_sha256'), ('path', 'sha256')):
            path = (root / derivative[path_key]).resolve()
            assert path.is_relative_to((collection / 'media').resolve())
            assert hashlib.sha256(path.read_bytes()).hexdigest() == derivative[hash_key]
    used = set()
    for frame in frames:
        fid = frame['id']
        choice = choices[fid]
        label = back_label(frame.get('backModelId'), frame.get('shared_custom_back_id'))
        assert frame['backModel'] == choice['back'] == label, fid
        assert frame['pair_sha256'] == choice['pair_sha256'], fid
        assert renders[fid]['pair_sha256'] == frame['pair_sha256'], f'{fid}: stale render provenance'
        verify_render_rebind(renders[fid], frame['pair_sha256'])
        card = cards.cards[fid]
        front_path = 'website/space-age/' + frame['views']['Front']['src']
        assert card['image'] == str(Path(cutouts[front_path]['path']).relative_to('website/space-age')), f'{fid}: stale static card'
        assert frame['title'] in ''.join(card['text']), f'{fid}: stale static name'
        assert ' × '.join(f'{x:.1f}' for x in frame['size']) + ' mm' in ''.join(card['text']), f'{fid}: stale static size'
        display_label = 'Custom' if label == 'Matching custom back' else label
        assert 'Matching back included: ' + display_label in ''.join(card['text']), f'{fid}: stale static back name'
        assert not re.search(r'\bR\d\d\b', ''.join(card['text'])), f'{fid}: visible technical ID'
        verify_declared_photo_entry(frame, choice)
        assert choice['one_piece_back'] is True, fid
        assert choice['unchanged_shared_back'] is (frame.get('backModelId') is not None), fid
        rejected = choice['rejected_options']
        for reason in rejected.values():
            assert reason['reason'].strip() and re.fullmatch('[a-f0-9]{64}', reason['evidence_sha256']), fid
        assert not frame.get('downloads'), f'{fid}: printable release is pending'
        assert frame['orientation'] in ('portrait', 'landscape')
        assert len(frame['size']) == 2 and all(math.isfinite(x) and x > 0 for x in frame['size'])
        assert math.isfinite(frame['visible']) and 0 < frame['visible'] <= 100
        assert {'Front', 'Oblique', 'Opposed', 'Low', 'Assembled', 'Back'} <= frame['views'].keys()
        view_records = {r['name']: r for r in renders[fid]['views']}
        assert len(view_records) == len(renders[fid]['views'])
        assert view_records.keys() == frame['views'].keys(), f'{fid}: stale view provenance'
        part_hashes = {part: view_records[part]['source_part_sha256'][part] for part in ('Front', 'Back')}
        assert all(re.fullmatch('[a-f0-9]{64}', value) for value in part_hashes.values())
        if fid in measured_ids:
            verify_photo_metrics(frame, part_hashes, metrics_sha256)
        plan = frame['colorPlan']
        assert plan['method'] == 'whole_layer_color_swaps'
        assert plan['coordinate'] == 'bed-relative Front print Z'
        assert plan['first_layer_mm'] == .18 and plan['layer_height_mm'] == .08
        assert plan['source_front_sha256'] == part_hashes['Front']
        assert plan['source_back_sha256'] == part_hashes['Back']
        assert math.isfinite(plan['source_min_z_mm'])
        assert re.fullmatch('#[0-9a-fA-F]{6}', plan['initial_color'])
        registration = renders[fid]['color_registration']
        assert registration == dict(mode='literal_horizontal_Front_print_Z', XY_paint=False, threshold_side='left')
        colors = {plan['initial_color'], *(c['color'] for c in plan['changes'])}
        assert set(plan['filaments']) == colors and 2 <= len(colors) <= 3
        estimate = frame['frontEstimate']
        assert estimate['input_sha256'] == plan['source_front_sha256']
        assert estimate['grams'] > 0 and estimate['time']
        last_layer = 0
        for change in plan['changes']:
            layer = change['after_completed_layer']
            assert isinstance(layer, int) and layer > last_layer
            top = plan['first_layer_mm'] + (layer - 1) * .08
            assert abs(change['completed_layer_top_mm'] - top) < 1e-8
            assert abs(change['first_new_layer_top_mm'] - (top + .08)) < 1e-8
            assert re.fullmatch('#[0-9a-fA-F]{6}', change['color'])
            assert layer < estimate['layers']
            assert abs(change['render_boundary_mm'] - top) < plan['layer_height_mm'] / 2
            last_layer = layer
        for view, spec in frame['views'].items():
            key = (fid, view)
            asset = assets[key]
            path = (collection / spec['src']).resolve()
            assert path.is_relative_to(collection.resolve()), f'{fid}/{view}: external or escaped asset'
            assert path == (root / asset['path']).resolve(), f'{fid}/{view}: stale image mapping'
            assert hashlib.sha256(path.read_bytes()).hexdigest() == asset['sha256'], f'{fid}/{view}: changed image'
            render = view_records[view]
            assert render['image_sha256'] == asset['sha256'], f'{fid}/{view}: stale image provenance'
            required_parts = {'Back'} if view == 'Back' else {'Front', 'Back'} if view.startswith('Assembled') else {'Front'}
            assert set(render['source_parts']) == required_parts
            assert render['source_part_sha256'].keys() == required_parts
            assert all(value == part_hashes[part] for part, value in render['source_part_sha256'].items()), f'{fid}/{view}: inconsistent model source'
            if view in ('Front', 'Oblique', 'Low'):
                derivative = cutouts[asset['path']]
                assert derivative['source_sha256'] == asset['sha256']
                assert derivative['source_front_sha256'] == part_hashes['Front']
            if view != 'Back':
                assert render['sample_photo_sha256'] == policy['sample_photo_sha256']
                verify_photo_overlay(renders[fid], spec, render)
            used.add(key)
    assert used == assets.keys(), 'Stale or missing view records'
    assert Counter(f['backModel'] for f in frames) == policy['counts']
    downloads = json.loads((root / 'catalog/collections.json').read_text())
    verify_download_selection(frames, downloads)
    for path in collection.rglob('*'):
        if path.suffix in ('.html', '.js', '.css', '.json'):
            text = path.read_text()
            assert '/Users/' not in text and 'file://' not in text, f'{path.name}: local path leaked'
    print(f'PASS: {len(frames)} Space Age frames, {len(assets)} hashed views, one sample photo, '
          'shared and custom back assignments checked.')


if __name__ == '__main__':
    verify()
