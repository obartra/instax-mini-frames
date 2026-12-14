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
    def test_current_pairs(self):
        data = verify()
        rows = data["pairs"]
        counts = Counter(row["back"] for row in rows.values())
        self.assertEqual((len(rows), len(counts), counts["B2"]), (52, 20, 28))
        self.assertNotIn("A1", counts)
        self.assertEqual(counts["Thin-Shared"], 3)
        self.assertEqual(counts["C1"], 2)
        for first, second in [("K2", "K6"), ("K5", "K7")]:
            a, b = [rows["kumiko-" + k] for k in (first, second)]
            self.assertEqual(a["back"], b["back"])
            self.assertNotEqual(a["members"][0], b["members"][0])

    def test_development_only(self):
        data = verify()
        plan = development_assignments(data)
        self.assertEqual(plan.keys(), data["pairs"].keys())
        counts = Counter(plan.values())
        self.assertEqual(len(counts), 13)
        self.assertEqual(counts["B2"], 36)
        self.assertEqual(counts["D1"], 4)
        self.assertEqual(counts["CO-R3"], 1)
        self.assertNotIn("Thin-Shared", counts)
        self.assertEqual(data["pairs"]["greco-roman-G07"]["back"], "Thin-Shared")
        data["common_carrier"]["fronts"].append("greco-roman-G03")
        with self.assertRaisesRegex(ValueError, "carrier coverage"):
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
        raw = (SHARED / "B2/Back.3mf").read_bytes()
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
                study = SHARED / "kumiko-B2/studies" / (key + "-Front.3mf")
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

    def test_matrix_assignments(self):
        rows = [
            line.split(" | ")
            for line in (SHARED / "Matrix.md").read_text().splitlines()[6:]
        ]
        data = verify()
        pairs = data["pairs"]
        self.assertEqual(
            {
                line[0][2:].split(" · ")[0]: line[2].removesuffix(" study")
                for line in rows
            },
            development_assignments(data),
        )
        self.assertEqual(len(rows), len(pairs))
        self.assertEqual(
            {line[0][2:].split(" · ")[0]: line[1] for line in rows},
            {key: row["back"] for key, row in pairs.items()},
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
