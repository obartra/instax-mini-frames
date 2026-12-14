"""Render the production STLs with Blender 4.3.2 and a neutral studio setup."""

import argparse
import json
import subprocess
import sys
import tempfile
from pathlib import Path

VIEWS = ("Front", "Three-quarter", "Side", "Exploded", "Closed")
HERE = Path(__file__).resolve().parent
KIT = HERE / "02-llibret-negre"


def prepare(view):
    import numpy as np

    from geometry import move
    from shutters import MID, motion

    scene = []
    angle = {"Closed": 0, "Exploded": 0}.get(view, 165)
    explode = view == "Exploded"

    def add(part, color, pose, offset=(0, 0, 0)):
        if explode:
            pose = move(*offset) @ pose
        scene.append([part, color, pose.tolist()])

    record = json.loads((KIT / "assembly.json").read_text())
    back = next(row for row in record["stock"] if row["part"] == "B2")
    add("Back", back["color"], np.array(back["print_to_frame"]), (0, 0, -36))
    if not explode:
        add("Film", "white", move(y=7, z=-0.3))
    for row in record["parts"]:
        name = row["part"]
        group = row["group"]
        m = motion(group, angle) @ np.array(row["print_to_frame"])
        x, y, _ = m[:3, 3]
        side = -1 if x < 0 else 1
        end = 1 if y > MID else -1
        offsets = {
            "Wall": (0, 0, 0),
            "Corbel": (side * 9, 8, 12),
            "Rosette": (0, 8, 12),
            "Cornice": (0, 19, 10),
            "Slab": (0, -26, 13),
            "Ironwork": (0, -14, 49),
            "Return": (side * 13, -12, 25),
            "Anchor": (side * 19, end * 18, 17),
        }
        if name.startswith(("Outer", "Inner")):
            side = -1 if group.startswith("L") else 1
            offset = (
                side * (19 if group.endswith("root") else 10),
                0 if "-panel-" in name else end * 9,
                28,
            )
        else:
            offset = offsets[name]
        add(name, row["color"], m, offset)
    for row in record["stock"]:
        if not row["part"].startswith("Pin"):
            continue
        p = motion(row["group"], angle) @ np.array(row["end_to_frame"])
        p = p @ move(z=row["length"] / 2)
        sx = -1 if p[0, 3] < 0 else 1
        sy = -1 if p[1, 3] < MID else 1
        add(
            "Pin" + str(row["length"]),
            row["color"],
            p,
            (sx * (19 if row["group"] == "fixed" else 10), sy * 23, 28),
        )
    return scene


def render(view, scene, output, res, samples):
    import bpy
    from mathutils import Matrix, Vector

    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene
    s.render.engine = "CYCLES"
    s.cycles.samples = samples
    s.cycles.use_denoising = False
    s.cycles.max_bounces = 5
    s.render.resolution_x = res
    s.render.resolution_y = res
    s.render.resolution_percentage = 100
    s.view_settings.view_transform = "AgX"
    s.view_settings.look = "AgX - Medium High Contrast"
    s.world = bpy.data.worlds.new("Studio")
    s.world.use_nodes = True
    env = s.world.node_tree.nodes["Background"]
    env.inputs["Color"].default_value = (0.82, 0.88, 1, 1)
    env.inputs["Strength"].default_value = 0.68

    def paint(name, rgb, rough=0.72):
        mat = bpy.data.materials.new(name)
        mat.use_nodes = True
        bsdf = mat.node_tree.nodes.get("Principled BSDF")
        bsdf.inputs["Roughness"].default_value = rough
        bsdf.inputs["Base Color"].default_value = (*rgb, 1)
        return mat

    materials = {
        "ivory": paint("Limestone", (0.83, 0.672, 0.46)),
        "black": paint("Iron", (0.017, 0.020, 0.023), 0.42),
        "terracotta": paint("Terracotta", (0.60, 0.17, 0.064)),
        "white": paint("Instax", (0.95, 0.94, 0.92)),
    }

    def plane(z, size):
        bpy.ops.mesh.primitive_plane_add(size=size, location=(0, 0, z))
        return bpy.context.object

    if view not in ("Side", "Exploded"):
        plane(-6.48, 1000).data.materials.append(paint("Wall", (0.50, 0.46, 0.40)))
    else:
        s.render.film_transparent = True
        s.use_nodes = True
        nt = s.node_tree
        nt.nodes.clear()
        layers = nt.nodes.new("CompositorNodeRLayers")
        over = nt.nodes.new("CompositorNodeAlphaOver")
        over.inputs[1].default_value = (0.68, 0.64, 0.59, 1)
        nt.links.new(layers.outputs["Image"], over.inputs[2])
        nt.links.new(over.outputs[0], nt.nodes.new("CompositorNodeComposite").inputs[0])
    for name, color, pose in scene:
        if name == "Film":
            obj = plane(0, 2)
            mat = materials["white"]
            nt = mat.node_tree
            image = nt.nodes.new("ShaderNodeTexImage")
            image.image = bpy.data.images.load(
                str(HERE.parents[1] / "assets/brand/simulated-coastal-photo.png")
            )
            bsdf = nt.nodes["Principled BSDF"]
            nt.links.new(image.outputs["Color"], bsdf.inputs["Base Color"])
            nt.links.new(image.outputs["Color"], bsdf.inputs["Emission Color"])
            bsdf.inputs["Emission Strength"].default_value = 0.36
            for v in obj.data.vertices:
                v.co.x *= 23
                v.co.y *= 31
        elif name.startswith("Pin"):
            bpy.ops.mesh.primitive_cylinder_add(vertices=40, radius=0.875, depth=float(name[3:]))
            obj = bpy.context.object
        else:
            path = (HERE.parent / "shared-backs/B2" if name == "Back" else KIT) / (name + ".stl")
            bpy.ops.wm.stl_import(filepath=str(path))
            obj = bpy.context.object
        obj.data.materials.append(materials[color.split()[0]])
        if " then " in color:
            obj.data.materials.append(materials["ivory"])
            for face in obj.data.polygons:
                if face.center.z > float(color.split()[2]) + 0.0001:
                    face.material_index = 1
        obj.matrix_world = Matrix(pose)

    def aim(obj, target):
        obj.rotation_euler = (Vector(target) - obj.location).to_track_quat("-Z", "Y").to_euler()

    for pos, power, size, tint in [
        ((-80, 115, 130), 228000, 76, (1, 0.89, 0.76)),
        ((118, 20, 90), 128000, 95, (0.86, 0.94, 1)),
        ((-80, -50, 60), 36000, 100, (1, 0.86, 0.75)),
    ]:
        bpy.ops.object.light_add(type="AREA", location=pos)
        lamp = bpy.context.object
        lamp.data.energy = power
        lamp.data.size = size
        lamp.data.color = tint
        aim(lamp, (0, 5, 0))
    target = (0, 6, 11) if view != "Exploded" else (0, 5, 19)
    direction, scale = {
        "Three-quarter": ((0.66, 0.35, 1), 127),
        "Side": ((1, 0, 0), 120),
        "Exploded": ((-0.65, 0.30, 1), 216),
    }.get(view, ((0, 0, 1), 116))
    bpy.ops.object.camera_add(location=Vector(target) + Vector(direction) * 220)
    cam = bpy.context.object
    cam.data.type = "ORTHO"
    cam.data.ortho_scale = scale
    back = (cam.location - Vector(target)).normalized()
    right = Vector((0, 1, 0)).cross(back).normalized()
    cam.rotation_euler = Matrix((right, back.cross(right), back)).transposed().to_euler()
    s.camera = cam
    if view == "Side":
        # The wall face is z=3.20. The corner finials project .05 beyond the tile.
        import math

        ink = paint("Dimension", (0.043, 0.036, 0.027))
        for z, w, h in [(3.2, 0.17, 3.8), (30.55, 0.17, 3.8), (16.875, 27.35, 0.17)]:
            bpy.ops.mesh.primitive_cube_add(size=1, location=(52, -38.9, z))
            mark = bpy.context.object
            mark.dimensions = (0.1, h, w)
            mark.data.materials.append(ink)
            mark.visible_shadow = False
        bpy.ops.object.text_add(location=(52, -43, 16.875), rotation=(0, math.pi / 2, 0))
        label = bpy.context.object
        label.data.body = "27.35 mm"
        label.data.size = 3.7
        label.data.align_x = "CENTER"
        label.data.align_y = "CENTER"
        label.data.materials.append(ink)
        label.visible_shadow = False
    s.render.image_settings.file_format = "JPEG"
    s.render.image_settings.quality = 91
    s.render.filepath = str(output / (view + ".jpg"))
    bpy.ops.render.render(write_still=True)


if __name__ == "__main__":
    if "bpy" in sys.modules:
        config = json.loads(Path(sys.argv[-1]).read_text())
        for view, scene in config["scenes"].items():
            render(view, scene, Path(config["output"]), config["res"], config["samples"])
    else:
        p = argparse.ArgumentParser(description=__doc__)
        p.add_argument("--output", type=Path, default=KIT)
        p.add_argument("--res", type=int, default=1200)
        p.add_argument("--samples", type=int, default=48)
        p.add_argument("--views", choices=VIEWS, nargs="+", default=VIEWS)
        args = p.parse_args()
        args.output.mkdir(parents=True, exist_ok=True)
        with tempfile.TemporaryDirectory() as tmp:
            src = Path(tmp) / "scene.json"
            src.write_text(
                json.dumps(
                    dict(
                        output=str(args.output.resolve()),
                        res=args.res,
                        samples=args.samples,
                        scenes={v: prepare(v) for v in args.views},
                    )
                )
            )
            subprocess.run(
                [
                    "blender",
                    "-b",
                    "--factory-startup",
                    "--python-exit-code",
                    "1",
                    "--python",
                    __file__,
                    "--",
                    str(src),
                ],
                check=True,
            )
