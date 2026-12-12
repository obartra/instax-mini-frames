#!/usr/bin/env python3
"""Check frozen presentation assets and back choices; does not qualify printing."""
from collections import Counter
import hashlib
from html.parser import HTMLParser
import json
import math
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]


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


def verify_priority_impact(policy, frames, renders):
    review_sha256 = policy['priority_impact_review_sha256']
    assert isinstance(review_sha256, str) and re.fullmatch('[a-f0-9]{64}', review_sha256)
    verified = [r for r in policy['frames'] if 'selection_verification' in r]
    assert len(verified) == 3 and {r['id'] for r in verified} == {'R07', 'R08', 'R13'}, \
        'Only R07/R08/R13 require one current priority-impact verification each'
    current = {f['id']: f for f in frames}
    for choice in verified:
        fid = choice['id']
        record = choice['selection_verification']
        assert isinstance(record, dict) and set(record) == {
            'priority_impact_review_sha256', 'current_pair_sha256',
            'current_front_sha256', 'retained_prior_rejections'}, fid
        assert record['retained_prior_rejections'] is True, fid
        for field in ('priority_impact_review_sha256', 'current_pair_sha256', 'current_front_sha256'):
            assert isinstance(record[field], str) and re.fullmatch('[a-f0-9]{64}', record[field]), fid
        front = [v for v in renders[fid]['views'] if v['name'] == 'Front']
        assert len(front) == 1, f'{fid}: duplicate or missing Front provenance'
        assert record['priority_impact_review_sha256'] == review_sha256, f'{fid}: stale priority review'
        assert record['current_pair_sha256'] == current[fid]['pair_sha256'] == choice['pair_sha256'], \
            f'{fid}: stale priority pair'
        assert record['current_front_sha256'] == front[0]['source_part_sha256']['Front'], \
            f'{fid}: stale priority Front'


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


def verify(root=ROOT):
    preview = root / 'website/space-age/preview'
    frames = json.loads((preview / 'frames.json').read_text())
    manifest = json.loads((preview / 'SHARED-BACK-PREVIEW.json').read_text())
    policy = json.loads((root / 'catalog/space-age-preview.json').read_text())
    provenance = json.loads((preview / 'render-provenance.json').read_text())
    height_plans = json.loads((preview / 'height-color-plans.json').read_text())
    assert height_plans['method'] == manifest['color_method'] == provenance['color_method'] == 'whole_layer_color_swaps'
    assert height_plans['selection_sha256'] == manifest['selection_sha256']
    plans = {p['id']: p for p in height_plans['frames']}
    expected_ids = {f'R{i:02}' for i in range(1, 19)}
    assert {f['id'] for f in frames} == expected_ids and len(frames) == 18
    assert len({f['title'] for f in frames}) == 18
    metrics_sha256 = manifest.get('aperture_metrics_sha256')
    assert isinstance(metrics_sha256, str) and re.fullmatch('[a-f0-9]{64}', metrics_sha256), \
        'Current preview requires source-bound aperture metrics'
    assert provenance.get('aperture_metrics_sha256') == metrics_sha256
    measured_ids = {f['id'] for f in frames if 'photoMetrics' in f}
    assert measured_ids == expected_ids, 'All 18 current frames require source-bound aperture metrics'
    assert set(plans) == expected_ids and len(height_plans['frames']) == 18
    assert policy['status'] == 'DIGITAL_BACK_PRIORITY_REVIEW_COMPLETE'
    assert policy['preference_order'] == ['Standard', 'Compact', 'Matching custom back']
    assert policy['selection_sha256'] == manifest['selection_sha256']
    assert provenance['selection_sha256'] == manifest['selection_sha256']
    assert provenance['selection_source_manifest_sha256'] == manifest['selection_sha256']
    assert provenance['sample_photo_sha256'] == manifest['sample_photo_sha256']
    photo = root / provenance['sample_photo_repository_path']
    assert hashlib.sha256(photo.read_bytes()).hexdigest() == manifest['sample_photo_sha256']
    labels = {'Rounded': 'Standard', 'Rail-32': 'Compact',
              'Rail-35': 'Compact Wide', None: 'Matching custom back'}
    records = {r['id']: r for r in manifest['frames']}
    choices = {r['id']: r for r in policy['frames']}
    renders = {r['id']: r for r in provenance['frames']}
    cards = Cards()
    html = (preview / 'index.html').read_text()
    cards.feed(html)
    assert 'id="frame-data"' not in html, 'Duplicate embedded gallery data'
    assert len(records) == len(manifest['frames']) == 18
    assert len(choices) == len(policy['frames']) == 18
    assert set(records) == set(choices) == expected_ids
    assert len(renders) == len(provenance['frames']) == 18
    assert set(renders) == set(cards.cards) == expected_ids
    verify_priority_impact(policy, frames, renders)
    assets = {(a['id'], a['view']): a for a in manifest['assets']}
    assert len(assets) == len(manifest['assets']), 'Duplicate asset records'
    used = set()
    for frame in frames:
        fid = frame['id']
        record, choice = records[fid], choices[fid]
        label = labels[frame.get('backModelId')]
        assert frame['backModel'] == record['back'] == choice['back'] == label, fid
        assert frame['pair_sha256'] == record['pair_sha256'] == choice['pair_sha256'], fid
        assert renders[fid]['pair_sha256'] == frame['pair_sha256'], f'{fid}: stale render provenance'
        verify_render_rebind(renders[fid], frame['pair_sha256'])
        card = cards.cards[fid]
        assert card['image'] == frame['views']['Front']['src'], f'{fid}: stale static preview'
        assert frame['title'] in ''.join(card['text']), f'{fid}: stale static name'
        assert ' × '.join(f'{x:.1f}' for x in frame['size']) + ' mm' in ''.join(card['text']), f'{fid}: stale static size'
        display_label = 'Custom' if label == 'Matching custom back' else label
        assert 'Matching back included: ' + display_label in ''.join(card['text']), f'{fid}: stale static back name'
        assert not re.search(r'\bR\d\d\b', ''.join(card['text'])), f'{fid}: visible technical ID'
        assert frame['photoEntry'] == record['photo_entry'], fid
        assert choice['one_piece_back'] is True, fid
        assert choice['unchanged_shared_back'] is (frame.get('backModelId') is not None), fid
        rejected = choice['rejected_options']
        if label != 'Standard':
            assert 'Standard' in rejected, f'{fid}: Compact/custom selected before Standard exclusion'
        if label == 'Matching custom back':
            assert {'Compact', 'Compact Wide'} <= rejected.keys(), f'{fid}: missing Compact exclusions'
        for reason in rejected.values():
            assert reason['reason'].strip() and re.fullmatch('[a-f0-9]{64}', reason['evidence_sha256']), fid
        assert not frame.get('downloads'), f'{fid}: printable downloads are outside this preview'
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
        assert plans[fid] == dict(id=fid, pair_sha256=frame['pair_sha256'], **plan), fid
        assert plan['method'] == 'whole_layer_color_swaps'
        assert plan['coordinate'] == 'bed-relative Front print Z'
        assert plan['first_layer_mm'] == .2 and plan['layer_height_mm'] == .08
        assert plan['source_front_sha256'] == part_hashes['Front']
        assert plan['source_back_sha256'] == part_hashes['Back']
        assert plan['native_validation'] == plan['physical_validation'] == 'pending'
        assert math.isfinite(plan['source_min_z_mm'])
        assert re.fullmatch('#[0-9a-fA-F]{6}', plan['initial_color'])
        registration = renders[fid]['color_registration']
        assert registration == dict(mode='literal_horizontal_Front_print_Z', XY_paint=False, threshold_side='left')
        last_layer = 0
        for change in plan['changes']:
            layer = change['after_completed_layer']
            assert isinstance(layer, int) and layer > last_layer
            top = .2 + (layer - 1) * .08
            assert abs(change['completed_layer_top_mm'] - top) < 1e-8
            assert abs(change['first_new_layer_top_mm'] - (top + .08)) < 1e-8
            assert re.fullmatch('#[0-9a-fA-F]{6}', change['color'])
            last_layer = layer
        for view, spec in frame['views'].items():
            key = (fid, view)
            asset = assets[key]
            path = (preview / spec['src']).resolve()
            assert path.is_relative_to(preview.resolve()), f'{fid}/{view}: external or escaped asset'
            assert path == (root / asset['path']).resolve(), f'{fid}/{view}: stale image mapping'
            assert hashlib.sha256(path.read_bytes()).hexdigest() == asset['sha256'], f'{fid}/{view}: changed image'
            render = view_records[view]
            assert render['image_sha256'] == asset['sha256'], f'{fid}/{view}: stale image provenance'
            required_parts = {'Back'} if view == 'Back' else {'Front', 'Back'} if view.startswith('Assembled') else {'Front'}
            assert set(render['source_parts']) == required_parts
            assert render['source_part_sha256'].keys() == required_parts
            assert all(value == part_hashes[part] for part, value in render['source_part_sha256'].items()), f'{fid}/{view}: inconsistent model source'
            if view != 'Back':
                assert render['sample_photo_sha256'] == manifest['sample_photo_sha256']
                overlay = spec['overlay']
                assert len(overlay['raster_size']) == 2 and all(x > 0 for x in overlay['raster_size'])
                for kind in ('sheet', 'image'):
                    assert len(overlay[kind]) == 4
                    assert all(len(p) == 2 and all(math.isfinite(x) for x in p) for p in overlay[kind])
            used.add(key)
    assert used == assets.keys(), 'Stale or missing view records'
    assert Counter(f['backModel'] for f in frames) == policy['counts']
    assert policy['native_validation'] == policy['physical_validation'] == 'pending'
    for path in preview.rglob('*'):
        if path.suffix in ('.html', '.js', '.css', '.json'):
            text = path.read_text()
            assert '/Users/' not in text and 'file://' not in text, f'{path.name}: local path leaked'
    print(f'PASS: 18 Space Age preview frames, {len(assets)} hashed views, one sample photo, '
          'Standard/Compact/custom priority and no printable release.')


if __name__ == '__main__':
    verify()
