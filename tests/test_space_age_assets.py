"""Keep the canonical gallery tied to current pairs and immutable backs."""
from copy import deepcopy
import hashlib
import json
from pathlib import Path
import sys
import unittest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'tools'))
import verify_space_age_assets as checker


class CanonicalPriorityTests(unittest.TestCase):
    def fixtures(self, preference_order=None):
        order = preference_order or ['A1', 'B2', 'Matching custom back']
        base = checker.ROOT / 'development/shared-backs'
        reference = base / 'interfaces.json'
        types = {row['id']: row for row in json.loads(reference.read_text())['types']}
        frames, choices, renders = [], [], {}
        for number in range(1, 19):
            fid = f'R{number:02}'
            code = None if number == 18 else 'B2' if number == 17 else 'A1'
            front, pair = f'{number:064x}', f'{number + 100:064x}'
            payload = None if code is None else {
                kind: types[code]['files'][kind]['sha256'] for kind in ('3mf', 'stl')}
            back = f'{number + 200:064x}' if code is None else payload['3mf']
            frames.append(dict(id=fid, backModelId=code, loading='left',
                               backModel=checker.CANONICAL_LABELS[code], pair_sha256=pair))
            reason = dict(
                reason='Bounded current-source incompatibility',
                evidence_sha256='e' * 64, current_pair_sha256=pair)
            exclusions = {'A1', 'B2'} if code is None else set(order[:order.index(code)])
            rejected = {key: deepcopy(reason) for key in exclusions}
            choices.append(dict(id=fid, back=checker.CANONICAL_LABELS[code],
                                canonical_back_type=code, canonical_back_files=payload,
                                pair_sha256=pair, one_piece_back=True,
                                unchanged_shared_back=code is not None,
                                rejected_options=rejected,
                                selection_verification=dict(
                                    current_pair_sha256=pair, current_front_sha256=front,
                                    current_back_sha256=back,
                                    review_sha256={kind: 'd' * 64 for kind in
                                                   ('appearance', 'mechanics', 'film', 'priority')})))
            renders[fid] = dict(photo_top_plane_installed_z_mm=0.,
                                print_to_installed_transforms_world_y_up={
                                    part: [[1., 0., 0., 0.], [0., 1., 0., 0.],
                                           [0., 0., 1., 0.], [0., 0., 0., 1.]]
                                    for part in ('Front', 'Back')}, views=[
                dict(name='Front', source_part_sha256={'Front': front}),
                dict(name='Back', source_part_sha256={'Back': back})])
        policy = dict(preference_order=list(order),
                      canonical_reference_sha256=hashlib.sha256(reference.read_bytes()).hexdigest(),
                      frames=choices)
        return policy, frames, renders

    def test_current_reusable_and_custom_choices(self):
        checker.verify_canonical_priority(*self.fixtures())

    def test_b2_first_does_not_require_a_fabricated_a1_rejection(self):
        policy, frames, renders = self.fixtures(['B2', 'A1', 'Matching custom back'])
        self.assertEqual(policy['frames'][16]['rejected_options'], {})
        checker.verify_canonical_priority(policy, frames, renders)

    def test_b2_first_requires_b2_rejection_before_a1_or_custom(self):
        for index in (0, 17):
            with self.subTest(index=index):
                policy, frames, renders = self.fixtures(['B2', 'A1', 'Matching custom back'])
                del policy['frames'][index]['rejected_options']['B2']
                with self.assertRaisesRegex(AssertionError, 'priority exclusion'):
                    checker.verify_canonical_priority(policy, frames, renders)

    def test_genuine_later_standard_rejections_may_be_retained(self):
        for order, index, excluded in (
                (['A1', 'B2', 'Matching custom back'], 0, 'B2'),
                (['B2', 'A1', 'Matching custom back'], 16, 'A1')):
            with self.subTest(order=order):
                policy, frames, renders = self.fixtures(order)
                reason = dict(reason='Additional current-source exclusion retained',
                              evidence_sha256='e' * 64,
                              current_pair_sha256=frames[index]['pair_sha256'])
                policy['frames'][index]['rejected_options'][excluded] = reason
                checker.verify_canonical_priority(policy, frames, renders)
                reason['current_pair_sha256'] = 'f' * 64
                with self.assertRaisesRegex(AssertionError, 'stale exclusion'):
                    checker.verify_canonical_priority(policy, frames, renders)
                reason['current_pair_sha256'] = frames[index]['pair_sha256']
                reason['evidence_sha256'] = 'not-a-source-hash'
                with self.assertRaises(AssertionError):
                    checker.verify_canonical_priority(policy, frames, renders)

    def test_unknown_repeated_or_misplaced_priority_entries_are_rejected(self):
        for order in (
                ['B2', 'B2', 'Matching custom back'],
                ['B2', 'A1'],
                ['B2', 'Rail-32', 'Matching custom back'],
                ['Matching custom back', 'B2', 'A1'],
                ['B2', 'A1', 'Matching custom back', 'A1'],
                ['B2', ['A1'], 'Matching custom back'],
                'B2,A1,Matching custom back'):
            with self.subTest(order=order):
                policy, frames, renders = self.fixtures()
                policy['preference_order'] = order
                with self.assertRaises(AssertionError):
                    checker.verify_canonical_priority(policy, frames, renders)

    def test_selected_or_unknown_back_cannot_be_a_priority_exclusion(self):
        for excluded in ('B2', 'Rail-32'):
            with self.subTest(excluded=excluded):
                policy, frames, renders = self.fixtures(['B2', 'A1', 'Matching custom back'])
                policy['frames'][16]['rejected_options'][excluded] = dict(
                    reason='Invalid exclusion', evidence_sha256='e' * 64,
                    current_pair_sha256=frames[16]['pair_sha256'])
                with self.assertRaisesRegex(AssertionError, 'priority exclusion'):
                    checker.verify_canonical_priority(policy, frames, renders)

    def test_custom_requires_both_standard_rejections_in_either_order(self):
        for order in (['A1', 'B2', 'Matching custom back'],
                      ['B2', 'A1', 'Matching custom back']):
            for excluded in ('A1', 'B2'):
                with self.subTest(order=order, excluded=excluded):
                    policy, frames, renders = self.fixtures(order)
                    del policy['frames'][17]['rejected_options'][excluded]
                    with self.assertRaisesRegex(AssertionError, 'priority exclusion'):
                        checker.verify_canonical_priority(policy, frames, renders)

    def test_missing_current_review_is_rejected(self):
        policy, frames, renders = self.fixtures()
        del policy['frames'][0]['selection_verification']['review_sha256']['film']
        with self.assertRaises(AssertionError):
            checker.verify_canonical_priority(policy, frames, renders)

    def test_stale_pair_review_is_rejected(self):
        policy, frames, renders = self.fixtures()
        policy['frames'][0]['selection_verification']['current_pair_sha256'] = 'f' * 64
        with self.assertRaises(AssertionError):
            checker.verify_canonical_priority(policy, frames, renders)

    def test_changed_shared_stl_payload_is_rejected(self):
        policy, frames, renders = self.fixtures()
        policy['frames'][0]['canonical_back_files']['stl'] = 'f' * 64
        with self.assertRaisesRegex(AssertionError, 'changed canonical stl'):
            checker.verify_canonical_priority(policy, frames, renders)

    def test_b2_and_custom_require_current_priority_exclusions(self):
        for index, code in ((16, 'A1'), (17, 'B2')):
            with self.subTest(index=index):
                policy, frames, renders = self.fixtures()
                del policy['frames'][index]['rejected_options'][code]
                with self.assertRaisesRegex(AssertionError, 'priority exclusion'):
                    checker.verify_canonical_priority(policy, frames, renders)
        policy, frames, renders = self.fixtures()
        policy['frames'][17]['rejected_options']['B2']['current_pair_sha256'] = 'f' * 64
        with self.assertRaisesRegex(AssertionError, 'stale exclusion'):
            checker.verify_canonical_priority(policy, frames, renders)

    def test_displaced_photo_requires_bound_adapter(self):
        policy, frames, renders = self.fixtures()
        renders['R01']['photo_top_plane_installed_z_mm'] = -.08
        with self.assertRaisesRegex(AssertionError, 'bounded renderer adapter'):
            checker.verify_canonical_priority(policy, frames, renders)
        renders['R01']['site_renderer_adapter_sha256'] = 'a' * 64
        checker.verify_canonical_priority(policy, frames, renders)

    def test_photo_metric_uses_actual_installed_source_plane(self):
        policy, frames, renders = self.fixtures()
        frames[0]['photoMetrics'] = {'photo_source_z_mm': 0.}
        renders['R01']['print_to_installed_transforms_world_y_up']['Front'][2][3] = -2.
        with self.assertRaises(AssertionError):
            checker.verify_canonical_priority(policy, frames, renders)

    def test_entry_is_derived_from_actual_back_pose(self):
        identity = [[1., 0., 0., 0.], [0., 1., 0., 0.],
                    [0., 0., 1., 0.], [0., 0., 0., 1.]]
        self.assertEqual(checker.canonical_photo_entry(identity), 'left')
        quarter = [[0., -1., 0., 0.], [1., 0., 0., 0.],
                   [0., 0., 1., 0.], [0., 0., 0., 1.]]
        self.assertEqual(checker.canonical_photo_entry(quarter), 'bottom')
        policy, frames, renders = self.fixtures()
        renders['R06']['print_to_installed_transforms_world_y_up']['Back'] = quarter
        with self.assertRaisesRegex(AssertionError, 'stale loading edge'):
            checker.verify_canonical_priority(policy, frames, renders)

    def test_rigid_photo_translation_at_zero_z_requires_adapter(self):
        policy, frames, renders = self.fixtures()
        render = renders['R13']
        render['physical_photo_transform_world'] = [
            [1., 0., 0., 0.], [0., 1., 0., -.5],
            [0., 0., 1., 0.], [0., 0., 0., 1.]]
        render['physical_photo_display_config_sha256'] = 'b' * 64
        render['physical_photo_outline'] = dict(
            trace_sha256='c' * 64, nominal_sheet_size_mm=[86., 54.],
            nominal_image_size_mm=[62., 46.], untransformed_world_corners={
                'sheet': [[50., 27., 0.], [-36., 27., 0.],
                          [-36., -27., 0.], [50., -27., 0.]],
                'image': [[31., 23., 0.], [31., -23., 0.],
                          [-31., -23., 0.], [-31., 23., 0.]]})
        with self.assertRaisesRegex(AssertionError, 'bounded renderer adapter'):
            checker.verify_canonical_priority(policy, frames, renders)
        render['site_renderer_adapter_sha256'] = 'a' * 64
        checker.verify_canonical_priority(policy, frames, renders)
        render['physical_photo_transform_world'][0][0] = 1.01
        with self.assertRaises(AssertionError):
            checker.verify_canonical_priority(policy, frames, renders)

    def test_actual_rigid_corners_project_without_image_zoom(self):
        corners = {'sheet': [[50., 27., 0.], [-36., 27., 0.],
                             [-36., -27., 0.], [50., -27., 0.]],
                   'image': [[31., 23., 0.], [31., -23., 0.],
                             [-31., -23., 0.], [-31., 23., 0.]]}
        pose = [[1., 0., 0., 0.], [0., 1., 0., -.5],
                [0., 0., 1., 0.], [0., 0., 0., 1.]]
        view = dict(bounds=[[-100., -100.], [100., 100.]],
                    rotation=[[1., 0., 0.], [0., 1., 0.], [0., 0., 1.]],
                    translation=[0., 0., 0.])
        projected = checker.project_photo_overlay(corners, pose, view)
        self.assertEqual(projected['image'][0], [497.8, 294.5])
        self.assertAlmostEqual(projected['image'][0][0] - projected['image'][2][0], 62*3.8)
        self.assertAlmostEqual(projected['sheet'][0][1] - projected['sheet'][2][1], -54*3.8)

    def test_photo_rotation_is_rigid_and_reflection_is_rejected(self):
        record = dict(photo_top_plane_installed_z_mm=0.,
                      physical_photo_transform_world=[
                          [0., -1., 0., 0.], [1., 0., 0., 0.],
                          [0., 0., 1., 0.], [0., 0., 0., 1.]])
        self.assertEqual(checker.physical_photo_pose(record),
                         record['physical_photo_transform_world'])
        record['physical_photo_transform_world'][1][0] = -1.
        with self.assertRaises(AssertionError):
            checker.physical_photo_pose(record)

    def test_shared_custom_family_remains_custom_and_uses_identical_back(self):
        policy, frames, renders = self.fixtures()
        shared = '9' * 64
        for index in (16, 17):
            frame, choice = frames[index], policy['frames'][index]
            frame.update(backModelId=None, backModel='Shared custom back',
                         shared_custom_back_id='C1')
            choice.update(back='Shared custom back', canonical_back_type=None,
                          canonical_back_files=None, unchanged_shared_back=False,
                          shared_custom_back_id='C1')
            reason = dict(reason='Current standard and rounded incompatibility',
                          evidence_sha256='e' * 64,
                          current_pair_sha256=frame['pair_sha256'])
            choice['rejected_options'] = {'A1': deepcopy(reason), 'B2': deepcopy(reason)}
            choice['selection_verification']['current_back_sha256'] = shared
            renders[frame['id']]['views'][1]['source_part_sha256']['Back'] = shared
            renders[frame['id']]['shared_custom_back_id'] = 'C1'
            renders[frame['id']]['shared_custom_entry_local'] = 'left'
        policy['shared_custom_backs'] = {'C1': dict(
            member_ids=['R17', 'R18'], source_back_sha256=shared)}
        checker.verify_canonical_priority(policy, frames, renders)
        self.assertNotIn('C1', checker.back_label(None, 'C1'))
        policy['frames'][17]['selection_verification']['current_back_sha256'] = '8' * 64
        renders['R18']['views'][1]['source_part_sha256']['Back'] = '8' * 64
        with self.assertRaisesRegex(AssertionError, 'modified shared custom Back'):
            checker.verify_canonical_priority(policy, frames, renders)

    def test_shared_custom_id_cannot_be_a_canonical_back(self):
        with self.assertRaises(AssertionError):
            checker.back_label('A1', 'C1')

    def test_shared_custom_loading_axis_follows_actual_back_rotation(self):
        back_pose = [[0., 1., 0., 0.], [-1., 0., 0., 0.],
                     [0., 0., 1., -5.95], [0., 0., 0., 1.]]
        self.assertEqual(checker.shared_custom_photo_entry(back_pose, 'top'), 'right')
        self.assertEqual(checker.shared_custom_photo_entry(back_pose, 'bottom'), 'left')
        self.assertEqual(checker.shared_custom_photo_entry(back_pose, 'left'), 'top')

    def test_back_transform_must_not_scale_shear_or_reflect_payload(self):
        for matrix in (
                [[1., 0., 0.], [0., 1., 0.], [0., 0., 2.]],
                [[1., 0., 0.], [0., 2., 0.], [0., 0., 1.]],
                [[1., .1, 0.], [0., 1., 0.], [0., 0., 1.]],
                [[1., 0., 0.], [0., 1., 0.], [0., 0., -1.]]):
            with self.subTest(matrix=matrix):
                policy, frames, renders = self.fixtures()
                pose = renders['R01']['print_to_installed_transforms_world_y_up']['Back']
                for index, row in enumerate(matrix):
                    pose[index][:3] = row
                with self.assertRaises(AssertionError):
                    checker.verify_canonical_priority(policy, frames, renders)

    def overlay_fixture(self):
        corners = {'sheet': [[50., 27., 0.], [-36., 27., 0.],
                             [-36., -27., 0.], [50., -27., 0.]],
                   'image': [[31., 23., 0.], [31., -23., 0.],
                             [-31., -23., 0.], [-31., 23., 0.]]}
        record = dict(photo_top_plane_installed_z_mm=0.,
                      physical_photo_transform_world=[
                          [1., 0., 0., 0.], [0., 1., 0., -.5],
                          [0., 0., 1., 0.], [0., 0., 0., 1.]],
                      physical_photo_outline=dict(
                          trace_sha256='a'*64, nominal_sheet_size_mm=[86., 54.],
                          nominal_image_size_mm=[62., 46.],
                          untransformed_world_corners=corners))
        camera = dict(bounds=[[-100., -100.], [100., 100.]],
                      rotation=[[1., 0., 0.], [0., 1., 0.], [0., 0., 1.]],
                      translation=[0., 0., 0.])
        overlay = checker.project_photo_overlay(corners, checker.physical_photo_pose(record), camera)
        return record, dict(overlay=overlay), dict(camera=camera)

    def test_current_overlay_is_checked_against_actual_placement_and_camera(self):
        record, spec, render = self.overlay_fixture()
        checker.verify_photo_overlay(record, spec, render)
        # A stale pre-translation overlay remains a valid quadrilateral but is wrong.
        old = deepcopy(record)
        old['physical_photo_transform_world'][1][3] = 0.
        spec['overlay'] = checker.project_photo_overlay(
            old['physical_photo_outline']['untransformed_world_corners'],
            checker.physical_photo_pose(old), render['camera'])
        with self.assertRaisesRegex(AssertionError, 'Stale physical photo overlay'):
            checker.verify_photo_overlay(record, spec, render)

    def test_overlay_zoom_camera_scale_and_missing_camera_are_rejected(self):
        record, spec, render = self.overlay_fixture()
        for kind in ('sheet', 'image'):
            spec['overlay'][kind] = [[x*1.1, y] for x, y in spec['overlay'][kind]]
        with self.assertRaisesRegex(AssertionError, 'Stale physical photo overlay'):
            checker.verify_photo_overlay(record, spec, render)
        record, spec, render = self.overlay_fixture()
        render['camera']['rotation'][2][2] = 2.
        with self.assertRaisesRegex(AssertionError, 'Non-rigid rotation'):
            checker.verify_photo_overlay(record, spec, render)
        with self.assertRaises(KeyError):
            checker.verify_photo_overlay(record, spec, {})

    def test_outline_rejects_skew_rectangles_and_image_outside_sheet(self):
        record, _, _ = self.overlay_fixture()
        outline = record['physical_photo_outline']
        checker.verify_physical_outline(outline)
        skew = deepcopy(outline)
        height = (54.**2 - 27.**2)**.5
        skew['untransformed_world_corners']['sheet'] = [
            [0., 0., 0.], [86., 0., 0.], [113., height, 0.], [27., height, 0.]]
        with self.assertRaisesRegex(AssertionError, 'Non-rectangular'):
            checker.verify_physical_outline(skew)
        for point in outline['untransformed_world_corners']['image']:
            point[0] += 100.
        with self.assertRaisesRegex(AssertionError, 'Image outside physical sheet'):
            checker.verify_physical_outline(outline)

    def test_old_local_back_alias_is_rejected(self):
        policy, frames, renders = self.fixtures()
        frames[0]['backModelId'] = 'Rail-32'
        with self.assertRaisesRegex(AssertionError, 'obsolete shared-back alias'):
            checker.verify_canonical_priority(policy, frames, renders)


class CollectionIntegrationTests(unittest.TestCase):
    def setUp(self):
        self.frames = json.loads((ROOT / 'website/space-age/frames.json').read_text())
        self.downloads = json.loads((ROOT / 'catalog/collections.json').read_text())

    def test_current_category_has_registered_assets_and_matching_catalog(self):
        checker.verify(ROOT)
        self.assertFalse((ROOT / 'website/space-age/preview').exists())
        self.assertFalse((ROOT / 'catalog/space-age-preview.json').exists())

    def test_old_design_cannot_reappear_in_downloads(self):
        row = next(r for r in self.downloads['designs'] if r['family'] == 'space-age')
        row['id'] = 'S1'
        with self.assertRaisesRegex(AssertionError, 'membership differs'):
            checker.verify_download_selection(self.frames, self.downloads)

    def test_unqualified_model_cannot_offer_a_file_or_settings(self):
        for key in ('bambu', 'portable', 'settings'):
            with self.subTest(key=key):
                changed = deepcopy(self.downloads)
                row = next(r for r in changed['designs'] if r['family'] == 'space-age')
                row[key] = 'files/older-model.zip'
                with self.assertRaisesRegex(AssertionError, 'Premature printable release'):
                    checker.verify_download_selection(self.frames, changed)

    def test_duplicate_or_stale_download_card_is_rejected(self):
        row = next(r for r in self.downloads['designs'] if r['family'] == 'space-age')
        self.downloads['designs'].append(deepcopy(row))
        with self.assertRaisesRegex(AssertionError, 'membership differs'):
            checker.verify_download_selection(self.frames, self.downloads)

    def test_deep_custom_loading_edge_remains_bound_to_reviewed_pair(self):
        policy = json.loads((ROOT / 'catalog/space-age.json').read_text())
        choice = next(r for r in policy['frames'] if r['id'] == 'R03')
        frame = next(f for f in self.frames if f['id'] == 'R03')
        checker.verify_declared_photo_entry(frame, choice)
        frame['loading'] = 'top'
        with self.assertRaisesRegex(AssertionError, 'stale loading edge'):
            checker.verify_declared_photo_entry(frame, choice)


if __name__ == '__main__':
    unittest.main()
