"""Render the production STLs with Blender 4.3.2 and a neutral studio setup."""

import argparse
import json
import subprocess
import sys
import tempfile
from pathlib import Path

VIEWS = ("Front", "Three-quarter", "Side", "Exploded", "Closed")
HERE = Path(__file__).resolve().parent


def prepare(kit, view, angle, fold):
    import numpy as np

    from geometry import move
    from shutters import motion

    scene = []
    explode = view == "Exploded"
    if view in ("Exploded", "Closed"):
        angle, fold = 0, 0

    def add(part, color, pose, offset=(0, 0, 0)):
        if explode:
            pose = move(*offset) @ pose
        scene.append([part, color, pose.tolist()])

    record = json.loads((kit / "assembly.json").read_text())
    back = next(row for row in record["stock"] if row["part"] == "standard")
    add("Back", back["color"], np.array(back["print_to_frame"]), (0, 0, -45))
    if not explode:
        add("Film", "photo", move(y=7, z=-0.30))
    for row in record["parts"]:
        name = row["part"]
        group = row["group"]
        m = motion(group, angle, fold) @ np.array(row["print_to_frame"])
        sx = -1 if m[0, 3] < 0 else 1
        sy = -1 if m[1, 3] < 7 else 1
        if name == "Wall":
            offset = (0, 0, 0)
        elif name.startswith("Shutter"):
            offset = (sx * (24 if group.endswith("root") else 8), 0, 27)
        elif name.startswith("Pivot"):
            offset = (sx * (24 if "shoe" in name else 8), sy * 8, 27)
        elif name == "Slab":
            offset = (0, -30, 13)
        elif name in ("Rail-comb", "Rail-hook", "Rail-flowers"):
            offset = (0, -11, {"Rail-comb": 35, "Rail-hook": 51, "Rail-flowers": 68}[name])
        elif name == "Plaque-frame":
            offset = (0, 16, 14)
        elif name == "Eaves":
            offset = (0, 40, 18)
        elif name == "Blind-scroll":
            offset = (sx * 17, 17, 32)
        elif name == "Awning-bar":
            offset = (0, 8, 51)
        elif name == "Awning":
            offset = (0, 17, 32)
        elif name == "Awning-stripe":
            offset = ((m[0, 3] + 3.58) * 0.28, 17, 32)
        elif name == "Arm":
            offset = (sx * 13, 13, 11)
        elif name.startswith(("Rail", "Post", "Bar")):
            offset = (sx * 17, -13, 24) if "return" in name.lower() else (0, -11, 61)
        elif name.startswith(("Eaves", "Cornice")):
            offset = (0, 25 if "lower" not in name else 12, 16)
        elif name.startswith(("Corbel", "String", "Rosette", "Lintel")):
            offset = (0, 10, 22 if "back" not in name else 10)
        elif name.startswith(("Frieze", "Tile")):
            offset = (0, -22 if "sill" in name.lower() else -9, 33)
        else:
            offset = (sx * 5, 17, 32 if "arm" not in name.lower() else 15)
        add(name, row["color"], m, offset)
    for row in record["stock"]:
        if row["part"] == "standard":
            continue
        p = motion(row["group"], angle, fold) @ np.array(row["end_to_frame"])
        p = p @ move(z=row["length"] / 2)
        sx = -1 if p[0, 3] < 0 else 1
        sy = -1 if p[1, 3] < 7 else 1
        add(
            "@" + str(row["length"]) + "/" + str(row["diameter"]),
            row["color"],
            p,
            (sx * (24 if row["group"] == "fixed" else 8), sy * 17, 27),
        )
    return scene


def render(view, scene, output, res, samples, kit, top, cutout=False):
    import bpy
    from mathutils import Matrix, Vector

    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene
    s.render.engine = "CYCLES"
    s.cycles.samples = samples
    s.cycles.use_denoising = False
    s.cycles.max_bounces = 4
    s.cycles.use_adaptive_sampling = True
    s.cycles.adaptive_threshold = 0.16
    s.cycles.adaptive_min_samples = 4
    s.render.resolution_x = res
    s.render.resolution_y = res
    s.render.resolution_percentage = 100
    s.view_settings.view_transform = "AgX"
    s.view_settings.look = "AgX - Medium High Contrast"
    s.world = bpy.data.worlds.new("Studio")
    s.world.use_nodes = True
    env = s.world.node_tree.nodes["Background"]
    env.inputs["Color"].default_value = (0.82, 0.88, 1, 1)
    env.inputs["Strength"].default_value = 0.48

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

    for name, rgb in {
        "cream": (0.83, 0.69, 0.47),
        "limestone": (0.78, 0.61, 0.39),
        "concrete": (0.42, 0.415, 0.38),
        "walnut": (0.148, 0.055, 0.029),
        "pine": (0.68, 0.33, 0.084),
        "ochre": (0.50, 0.23, 0.066),
        "steel": (0.17, 0.18, 0.19),
        "cobalt": (0.008, 0.040, 0.46),
        "stone": (0.47, 0.445, 0.395),
        "render": (0.64, 0.63, 0.55),
        "yellow": (0.95, 0.64, 0.16),
        "sage": (0.28, 0.32, 0.245),
        "brick": (0.51, 0.132, 0.049),
        "umber": (0.29, 0.097, 0.048),
        "photo": (0.95, 0.94, 0.92),
        "brown": (0.20, 0.077, 0.035),
        "grey": (0.40, 0.40, 0.39),
        "gray": (0.40, 0.40, 0.39),
        "charcoal": (0.075, 0.075, 0.072),
    }.items():
        materials[name] = paint(name, rgb)

    def plane(z, size):
        bpy.ops.mesh.primitive_plane_add(size=size, location=(0, 0, z))
        return bpy.context.object

    if cutout:
        s.render.film_transparent = True
    elif view not in ("Side", "Exploded"):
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
    corners = []
    for name, color, pose in scene:
        if name == "Film":
            obj = plane(0, 2)
            mat = materials["photo"]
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
        elif name.startswith("@"):
            bpy.ops.mesh.primitive_cylinder_add(
                vertices=32,
                radius=float(name.split("/")[1]) / 2,
                depth=float(name[1:].split("/")[0]),
            )
            obj = bpy.context.object
        else:
            path = (HERE.parent / "shared-backs/standard" if name == "Back" else kit) / (
                name + ".stl"
            )
            bpy.ops.wm.stl_import(filepath=str(path))
            obj = bpy.context.object
        obj.data.materials.append(materials[color.split()[0]])
        if name in ("Awning", "Wall") and ", then " in color:
            # Generated coordinates follow the local print-Z axis even after
            # the model is rotated into the facade. A constant ramp gives
            # exact layer boundaries on long unsegmented mesh triangles.
            import re
            segments = color.split(", then ")
            changes = []
            for segment in segments[:-1]:
                match = re.fullmatch(r"(\w+) to ([\d.]+) mm", segment)
                assert match, segment
                changes.append((match[1], float(match[2])))
            if name == "Awning":
                assert len(changes) == 8 and segments[-1] == "yellow", color
            z0 = min(v.co.z for v in obj.data.vertices)
            height = max(v.co.z for v in obj.data.vertices) - z0
            if name == "Awning":
                assert abs(z0) < 1e-5 and abs(height - 64.44) < 1e-4
            banded = paint("Layer finish", (1, 1, 1))
            obj.data.materials[0] = banded
            nt = banded.node_tree
            tex = nt.nodes.new("ShaderNodeTexCoord")
            separate = nt.nodes.new("ShaderNodeSeparateXYZ")
            ramp = nt.nodes.new("ShaderNodeValToRGB")
            ramp.color_ramp.interpolation = "CONSTANT"
            def rgba(token):
                return tuple(materials[token].node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value)
            ramp.color_ramp.elements[0].color = rgba(changes[0][0])
            ramp.color_ramp.elements[1].color = rgba(segments[-1])
            for i, (_, boundary) in enumerate(changes):
                following = changes[i + 1][0] if i + 1 < len(changes) else segments[-1]
                element = ramp.color_ramp.elements.new(boundary / height)
                element.color = rgba(following)
            nt.links.new(tex.outputs["Generated"], separate.inputs[0])
            nt.links.new(separate.outputs["Z"], ramp.inputs["Fac"])
            nt.links.new(ramp.outputs["Color"], nt.nodes["Principled BSDF"].inputs["Base Color"])
        elif " then " in color:
            obj.data.materials.append(materials[color.split()[-1]])
            for face in obj.data.polygons:
                if face.center.z > float(color.split()[2]) + 0.0001:
                    face.material_index = 1
        obj.matrix_world = Matrix(pose)
        corners.extend(Matrix(pose) @ Vector(p) for p in obj.bound_box)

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
    bottom = -45
    target = (0, (top + bottom) / 2, 11) if view != "Exploded" else (0, 7, 19)
    direction, scale = {
        "Three-quarter": ((0.55, 0.31, 1), 147),
        "Side": ((1, 0, 0), 132),
        "Exploded": ((-0.65, 0.30, 1), 216),
    }.get(view, ((0, 0, 1), top - bottom + 14))
    bpy.ops.object.camera_add(location=Vector(target) + Vector(direction) * 220)
    cam = bpy.context.object
    cam.data.type = "ORTHO"
    cam.data.ortho_scale = scale
    back = (cam.location - Vector(target)).normalized()
    right = Vector((0, 1, 0)).cross(back).normalized()
    cam.rotation_euler = Matrix((right, back.cross(right), back)).transposed().to_euler()
    if view in ("Exploded", "Side", "Three-quarter"):
        up = back.cross(right)

        def limits(axis):
            values = [v.dot(axis) for v in corners]
            return (min(values) + max(values)) / 2, max(values) - min(values)

        cx, w = limits(right)
        cy, h = limits(up)
        cam.location = right * cx + up * cy + back * 310
        cam.data.ortho_scale = max(w, h) * 1.13
    s.camera = cam
    if view == "Side" and not cutout:
        end = max(
            (obj.matrix_world @ v.co).z
            for obj in s.objects
            if obj.type == "MESH"
            for v in obj.data.vertices
        )
        depth = end - 3.4
        import math

        ink = paint("Dimension", (0.043, 0.036, 0.027))
        for z, w, h in [(3.4, 0.17, 3.8), (end, 0.17, 3.8), ((end + 3.4) / 2, depth, 0.17)]:
            bpy.ops.mesh.primitive_cube_add(size=1, location=(72, bottom - 2, z))
            mark = bpy.context.object
            mark.dimensions = (0.1, h, w)
            mark.data.materials.append(ink)
            mark.visible_shadow = False
        bpy.ops.object.text_add(
            location=(72, bottom - 5.4, (end + 3.4) / 2), rotation=(0, math.pi / 2, 0)
        )
        label = bpy.context.object
        label.data.body = f"{depth:.2f} mm"
        label.data.size = 2.9
        label.data.align_x = "CENTER"
        label.data.align_y = "CENTER"
        label.data.materials.append(ink)
        label.visible_shadow = False
    if cutout:
        s.render.image_settings.file_format = "PNG"
        s.render.image_settings.color_mode = "RGBA"
        s.render.filepath = str(output / (view + "-cut.png"))
    else:
        s.render.image_settings.file_format = "JPEG"
        s.render.image_settings.quality = 91
        s.render.filepath = str(output / (view + ".jpg"))
    bpy.ops.render.render(write_still=True)


def configuration(number, kit, res, samples, views=None, cutout=False):
    """Single source of truth for the renderer and its exact-input cache."""
    from architecture import TOP

    if not views:
        views = VIEWS if number in (1, 2, 4, 5, 8) else VIEWS[:-1]
    return dict(
        res=res, samples=samples, top=TOP[number], cutout=cutout,
        scenes={
            v: prepare(kit, v, 130, 7)
            if v == "Front" and number in (2, 5)
            else prepare(kit, v, 160, None)
            for v in views
        },
    )


if __name__ == "__main__":
    if "bpy" in sys.modules:
        config = json.loads(Path(sys.argv[-1]).read_text())
        for view, scene in config["scenes"].items():
            render(
                view,
                scene,
                Path(config["output"]),
                config["res"],
                config["samples"],
                Path(config["kit"]),
                config["top"],
                config.get("cutout", False),
            )
    else:
        from build import directory

        p = argparse.ArgumentParser(description=__doc__)
        p.add_argument("number", type=int, choices=range(1, 9))
        p.add_argument("--output", type=Path)
        p.add_argument("--res", type=int, default=880)
        p.add_argument("--samples", type=int, default=16)
        p.add_argument("--views", choices=VIEWS, nargs="+", default=None)
        p.add_argument("--cutout", action="store_true", help="Render collection views with transparent backgrounds")
        args = p.parse_args()
        kit = directory(args.number)
        if not args.views:
            args.views = VIEWS if args.number in (1, 2, 4, 5, 8) else VIEWS[:-1]
        if args.cutout and not set(args.views) <= {"Front", "Three-quarter", "Side"}:
            p.error("--cutout requires front, angled or side views")
        output = args.output or kit
        output.mkdir(parents=True, exist_ok=True)
        with tempfile.TemporaryDirectory() as tmp:
            src = Path(tmp) / "scene.json"
            src.write_text(
                json.dumps(
                    dict(output=str(output.resolve()), kit=str(kit),
                         **configuration(args.number, kit, args.res, args.samples,
                                         args.views, args.cutout))
                )
            )
            subprocess.run(
                [
                    "blender",
                    "-b",
                    "-t",
                    "3",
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

