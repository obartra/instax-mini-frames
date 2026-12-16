# SPDX-License-Identifier: MIT
from collections import Counter
from io import BytesIO
from pathlib import Path
import sys
import unittest
from zipfile import ZipFile

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tools"))
from back_registry import development_assignments, geometry, verify, SHARED


class RegistryTest(unittest.TestCase):
    def test_masking_fronts_use_distinct_geometry_and_keep_downloads(self):
        rows = verify()["pairs"]
        studies = [row for row in rows.values() if "mask_study" in row]
        self.assertEqual(len({row["mask_study"]["model_xml"] for row in studies}), 3)
        for row in studies:
            self.assertFalse(row["mask_study"]["adopted"])
            self.assertTrue(row["downloads"][0])
            self.assertEqual(row["back"], "standard")

    def test_brutalist_photo_orientation(self):
        rows = verify()["pairs"]
        images = [r["image_in_back_xy"] for k, r in rows.items() if k.startswith("brutalist-")]
        self.assertEqual(images, [[-38, -23, 24, 23]] * 10)

    def test_recovered_space_age_sources(self):
        from back_registry import read, space_age_files, verify_space_age_sources

        rows = verify()["pairs"]
        frames = read("catalog/space-age.json")["frames"]
        roles = {}
        for frame in frames:
            fid = frame["id"]
            row = rows["space-age-" + fid]
            self.assertEqual(row["downloads"], [None, None])
            roles[fid] = space_age_files(fid, row["back"])
        self.assertEqual(len({r["Front"] for r in roles.values()}), 15)
        self.assertEqual(len({r["Back"] for r in roles.values()}), 1)
        self.assertEqual(set(roles), {f"R{i:02}" for i in range(1, 16)})
        self.assertEqual(roles["R01"]["Back"], SHARED / "standard/Back.3mf")
        record = next(r for r in frames if r["id"] == "R01")["selection_verification"]
        for role, other in [("Front", "R02"), ("Back", "R02")]:
            files = dict(roles["R01"])
            files[role] = roles[other]["Front"]
            with self.assertRaises(ValueError):
                verify_space_age_sources(files, record)

    def test_space_age_evidence_subjects(self):
        import json
        from hashlib import sha256
        from back_registry import read, LEDGER

        rows = read(LEDGER)["pairs"]
        report = read(SHARED / "space-age/fit.json")
        poses = read("catalog/space-age-renders.json")["frames"]
        expected = {"space-age-" + r["id"] for r in poses}
        self.assertEqual(set(report["inputs"]), expected)
        self.assertEqual(set(report["results"]), expected)
        for render in poses:
            key = "space-age-" + render["id"]
            payload = json.dumps([rows[key], render], sort_keys=True).encode()
            self.assertEqual(report["inputs"][key], sha256(payload).hexdigest(), key)
            result = report["results"][key]
            self.assertEqual(result["seated_mm3"], [0, 0], key)
            self.assertEqual(result["loading_mm3"], [0] * 4, key)
            self.assertEqual(result["border_misses"], [[0, 0]] * 4, key)

    def test_current_pairs(self):
        data = verify()
        rows = data["pairs"]
        counts = Counter(row["back"] for row in rows.values())
        balconies = 8 if (SHARED.parents[1] / "catalog/mediterranean-balconies.json").is_file() else 0
        self.assertEqual((len(rows), len(counts), counts["standard"]), (49 + balconies, 17, 28 + balconies))
        self.assertEqual(set(counts), set(data["backs"]))
        self.assertNotIn("R03-fitted", data["backs"])
        self.assertEqual(counts["G04-existing-fitted"], 4)
        self.assertNotIn("C1", counts)
        for first, second in [("K2", "K6"), ("K5", "K7")]:
            a, b = [rows["kumiko-" + k] for k in (first, second)]
            self.assertEqual(a["back"], b["back"])
            self.assertNotEqual(a["members"][0], b["members"][0])

    def test_standard_front_coverage(self):
        data = verify()
        expected = {f"brutalist-B{i:02}" for i in range(1, 11)}
        expected.update(f"greco-roman-G{i:02}" for i in (1, 2, 5))
        expected.update(
            f"space-age-R{i:02}"
            for i in range(1, 16)
        )
        if (SHARED.parents[1] / "catalog/mediterranean-balconies.json").is_file():
            expected.update(f"mediterranean-balconies-C{i:02}" for i in range(1, 9))
        self.assertEqual(
            {key for key, row in data["pairs"].items() if row["back"] == "standard"},
            expected,
        )
        self.assertEqual(
            data["backs"]["standard"]["source"],
            "53005fce3627eef661868247589d9bcb7bae46dbcbdbc02a239356c764a77f5f",
        )

    def test_development_only(self):
        data = verify()
        plan = development_assignments(data)
        self.assertEqual(plan.keys(), data["pairs"].keys())
        counts = Counter(plan.values())
        self.assertEqual(len(counts), 4)
        balconies = 8 if (SHARED.parents[1] / "catalog/mediterranean-balconies.json").is_file() else 0
        self.assertEqual(counts["standard"], 43 + balconies)
        self.assertNotIn("D1", counts)
        self.assertEqual(counts["G04-existing-fitted"], 4)
        self.assertEqual(counts["CO-R3"], 1)
        self.assertNotIn("Thin-Shared", counts)
        self.assertEqual(data["pairs"]["greco-roman-G07"]["back"], "G04-existing-fitted")
        data["common_carrier"]["fronts"].append("greco-roman-G03")
        with self.assertRaisesRegex(ValueError, "carrier coverage"):
            development_assignments(data)

    def test_rococo_insert_is_separate_from_downloads(self):
        data = verify()
        plan = development_assignments(data)
        study = data["rococo_insert"]
        self.assertEqual(len(study["assemblies"]), 7)
        for key in study["assemblies"]:
            self.assertEqual(plan[key], "standard")
            self.assertEqual(data["pairs"][key]["back"], key)
        self.assertEqual(plan["rococo-canted-octagon"], "CO-R3")
        self.assertEqual(study["assemblies"]["rococo-segmental-arch"]["entry"], "top")
        study["assemblies"]["rococo-floral-corners"]["shift_xy"][1] = 1
        with self.assertRaisesRegex(ValueError, "Rococo registration"):
            development_assignments(data)

        study["assemblies"]["rococo-floral-corners"]["shift_xy"][1] = 0
        data["pairs"]["rococo-floral-corners"]["registration"]["sheet_center_xy"][0] += 1
        with self.assertRaisesRegex(ValueError, "Rococo registration"):
            development_assignments(data)

    def test_g04_shared_back_is_identical(self):
        data = verify()
        data["pairs"]["greco-roman-G08"]["members"][1] = "0" * 64
        with self.assertRaisesRegex(ValueError, "shared back"):
            development_assignments(data)

    def test_edge_study_controls(self):
        data = verify()
        controls = development_assignments(data, controls=True)
        self.assertEqual(controls["greco-roman-G04"], "G04-existing-fitted")
        self.assertEqual(controls["rococo-canted-octagon"], "CO-R2")
        data["edge_studies"]["assemblies"]["greco-roman-G08"]["Gate_file"] = None
        with self.assertRaisesRegex(ValueError, "G08 gate"):
            development_assignments(data)

    def test_material_and_packaging_are_not_mesh_identity(self):
        raw = (SHARED / "standard/Back.3mf").read_bytes()
        xml = ZipFile(BytesIO(raw)).read("3D/3dmodel.model")

        def repack(body):
            stream = BytesIO()
            with ZipFile(stream, "w") as archive:
                archive.writestr("3D/3dmodel.model", body)
            return geometry(stream.getvalue())

        self.assertEqual(geometry(raw), repack(xml.replace(b"name=", b"label=")))
        changed = xml.replace(b"-41.053513796840726", b"-41.05351", 1)
        self.assertNotEqual(geometry(raw), repack(changed))

    def test_native_plate_and_materials(self):
        import tempfile
        import xml.etree.ElementTree as ET
        from kumiko_native import export
        from unittest.mock import patch

        data = verify()
        # Only K3-8 studies are stored. K1/K2 are rebuilt by the geometry exporter.
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            for key in ("K1", "K2"):
                del data["studies"][key]
            for key in data["studies"]:
                study = SHARED / "kumiko-standard/studies" / (key + "-Front.3mf")
                (root / (key + ".3mf")).write_bytes(study.read_bytes())
            with patch("kumiko_native.verify", return_value=data):
                export(root, root / "native")
            for key in data["studies"]:
                with ZipFile(root / (key + ".3mf")) as portable:
                    raw = portable.read("3D/3dmodel.model")
                    self.assertIn(b"<model xmlns=", raw)
                    expected = ET.fromstring(raw).findall(".//{*}mesh")
                with ZipFile(root / "native" / (key + ".3mf")) as project:
                    model = ET.fromstring(project.read("3D/Objects/object_1.model"))
                    meshes = model.findall(".//{*}mesh")
                    config = ET.fromstring(
                        project.read("Metadata/model_settings.config")
                    )
                    self.assertEqual(len(meshes), 2)
                    for i, mesh in enumerate(meshes):
                        self.assertEqual(ET.tostring(mesh), ET.tostring(expected[i]))
                        part = config.findall(".//part")[i]
                        self.assertEqual(
                            part.find("metadata[@key='extruder']").get("value"),
                            str(i + 1),
                        )

    def test_native_pair_results(self):
        from back_registry import read

        data = verify()
        results = read(SHARED / "Native.json")
        space = read(SHARED / "space-age/precision.json")
        backs = {data["pairs"]["space-age-" + key]["back"] for key in space}
        self.assertEqual(set(results), set(space) | backs | set(data["studies"]))
        for key, record in results.items():
            self.assertRegex(record["project_digest"], "^[a-f0-9]{64}$")
            self.assertGreater(record["layers"], 0)
            if key in data["studies"]:
                self.assertEqual(record["layers"], 82)
                self.assertGreater(record["minimum_socket_radius_mm"], 1.4)
                continue
            self.assertLess(record["max_vertex_error_mm"], 0.00002)
            if key in backs:
                self.assertEqual(len(record["magnet_path_radii_mm"]), 3)
                self.assertGreater(min(record["magnet_path_radii_mm"]), 3.29)
            else:
                self.assertEqual(len(record["roof_start_mm"]), 4)
                self.assertEqual(record["intersection_mm3"], 0)
                self.assertEqual(record["loading_mm3"], [0] * 4)

    def test_back_overview(self):
        from back_overview import overview

        self.assertEqual(overview(verify()), (SHARED / "Variants.md").read_text())

    def test_matrix_assignments(self):
        rows = [
            line.split(" | ")
            for line in (SHARED / "Matrix.md").read_text().splitlines()[6:]
        ]
        data = verify()
        pairs = data["pairs"]
        self.assertEqual(
            {line[0][2:].split(" · ")[0]: line[2] for line in rows},
            {
                k: data["back_names"][v]
                for k, v in development_assignments(data).items()
            },
        )
        self.assertEqual(len(rows), len(pairs))
        self.assertEqual(
            {line[0][2:].split(" · ")[0]: line[1] for line in rows},
            {key: data["back_names"][row["back"]] for key, row in pairs.items()},
        )

    def test_proposals_are_separate(self):
        data = verify()
        self.assertEqual(set(data["studies"]), {f"K{i}" for i in range(1, 9)})
        for key, study in data["studies"].items():
            self.assertNotEqual(data["pairs"]["kumiko-" + key]["back"], study["back"])
            self.assertGreater(study["exterior_clearance_mm"], 1.493)
            self.assertEqual(study["seated_intersection_mm3"], 0)
        co = data["development_pairs"]["rococo-canted-octagon"]
        self.assertNotIn(co["back"], data["backs"])
        self.assertNotEqual(co["control_mesh"], co["mesh"])
        self.assertEqual(
            set(data["common_carrier"]["M1_front_sha256"]),
            set(data["common_carrier"]["fronts"]),
        )
        self.assertNotEqual(co["source_mesh"], co["mesh"])
