# SPDX-License-Identifier: MIT
"""Production views and actual-size registration sheets from the packaged meshes."""
from hashlib import sha256
from io import BytesIO
from base64 import b64encode
import numpy as np
from PIL import Image, ImageOps
from scipy.ndimage import gaussian_filter
import trimesh
from back_registry import ROOT
from visibility_atlas import load, mat, scene

VIEWS = dict(Front=(0, 0), Oblique=(32, -22), Low=(8, -66),
             Rear=(180, 0), Exploded=(56, -15))


def template(title, front, rim, entry):
    # Orthographic underside. The origin is the centre of the sheet.
    pixels = 2000
    mask = np.zeros((pixels, pixels), np.uint8)
    for parts, value in [([front], 195), ([rim], 55)]:
        s, bindings = scene(parts)
        for y in range(0, pixels, 100):
            i, j = np.mgrid[y:y+100, :pixels]
            o = np.float32(np.c_[100-(j.ravel()+.5)/10, 100-(i.ravel()+.5)/10, np.full(i.size, -100)])
            hit = s.run(o, np.tile(np.float32([0, 0, 1]), (len(o), 1)), output=1)
            mask[y:y+100][hit["geomID"].reshape(i.shape) >= 0] = value
    buf = BytesIO()
    Image.fromarray(255-mask).save(buf, "PNG")
    page = f"""<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="210mm" height="250mm" viewBox="0 0 210 250">
    <g font-family="sans-serif" font-size="4" fill="#173344">
    <text x="10" y="12" font-size="6">{title} · rear view</text>
    <text x="10" y="20">Print at 100%. Place the carving face down with its top toward the top of the page.</text>
    <image x="5" y="22" width="200" height="200" xlink:href="data:image/png;base64,{b64encode(buf.getvalue()).decode()}"/>
    <text x="10" y="224">Light grey is the front. Dark grey is the mat. Entry from the {entry} when viewed from the front.</text>
    <path d="M10 235h50 M10 233v4 M60 233v4" stroke="#173344" stroke-width=".25"/>
    <text x="64" y="236">Check this line measures 50 mm before use.</text></g></svg>"""
    return page.encode()


def gallery(site, data, key, frame, paths):
    family, fid = key.split("-", 1)
    k = family == "kumiko"
    co = fid == "canted-octagon"
    aux = []
    origin = [0, 0] if k else data["pairs"][key]["registration"]["sheet_center_xy"]
    turns = data["studies"][fid]["clockwise_degrees"] // 90 if k else 0
    shift = [0, 0]
    if not k and not co:
        row = data["rococo_insert"]["assemblies"][key]
        turns, shift = row["turns"], row["shift_xy"]
        frame["loading"] = row["entry"]
    if co:
        frame["loading"] = "right"
    rot = np.linalg.matrix_power(np.array([[0, -1, 0], [1, 0, 0], [0, 0, 1.]]), turns)
    pose = mat()
    pose[:3, :3] = rot
    mats = []
    if k:
        front = load(paths[0].read_bytes(), pose)
    else:
        pos = -np.r_[origin, 0] - rot @ np.r_[shift, 0]
        front = load(paths[0].read_bytes(), mat(*pos))
        if co:
            pose = mat(-124, -128, -4.12)
            mats = load(paths[2].read_bytes(), np.diag([1., -1., -1., 1.]))
        else:
            pose[2, 3] = -2.3
            mats = load(paths[2].read_bytes(), pose)
            aux.append(("REGISTER.svg", template(frame["title"], np.concatenate(front), mats[0], row["entry"])))
    if not co:
        pose[2, 3] -= 6.4
    back = load(paths[1].read_bytes(), pose)
    z = (-.52 if co else 0 if k else -2.3) - .30
    film = (trimesh.creation.box([86, 54, .8]).triangles + [0, 0, z-.4]) @ rot.T
    colors = ([(244, 229, 195), (171, 104, 58)] if k else [(211, 157, 83)] * len(front))
    colors += [(233, 207, 155)] * len(mats) + [(70, 68, 62)] * len(back) + [(251, 249, 241)]
    raw = front + mats + back + [film]
    offsets = [0]*len(front) + [-17]*len(mats) + [-49 if mats else -34]*len(back) + [-32 if mats else -17]
    frame["depth"] = round(float(max(p[..., 2].max() for p in front) - min(p[..., 2].min() for p in back)), 2)
    frame["frontDepth"] = round(float(max(p[..., 2].max() for p in front)), 2)
    frame.pop("files", None)
    frame.pop("geometry_hashes", None)
    frame["views"] = {}
    size = (460, 620) if turns else (620, 460)
    with Image.open(ROOT / "assets/brand/simulated-coastal-photo.png") as photo:
        texture = np.asarray(ImageOps.fit(photo.convert("RGB"), size))
    for name, angles in VIEWS.items():
        exploded = name == "Exploded"
        meshes = [p + np.float32([0, 0, d]) for p, d in zip(raw, offsets)] if exploded else raw
        out, overlay = render(meshes, colors, texture, angles, rot, z + (offsets[-1] if exploded else 0))
        path = site / family / "media" / (fid + "-" + name + "-kit.webp")
        out.save(path.with_name(path.stem + "-cut.webp"), quality=92)
        paper = Image.new("RGB", out.size, "#f7f5ee")
        paper.paste(out, mask=out.getchannel("A"))
        paper.save(path, quality=92)
        frame["views"][name] = dict(src="media/" + path.name, overlay=overlay,
                                    sha256=sha256(path.read_bytes()).hexdigest())
    return aux


def render(meshes, colors, texture, angles, rot, z):
    a, b = np.radians(angles)
    right = np.array([np.cos(a), 0, -np.sin(a)])
    eye = np.array([np.sin(a)*np.cos(b), np.sin(b), np.cos(a)*np.cos(b)])
    up = np.cross(eye, right)
    basis = np.float32([right, -up])
    screen = np.concatenate([m.reshape(-1, 3) @ basis.T for m in meshes])
    center = (screen.min(0) + screen.max(0))/2
    width, height = 1200, 860
    scale = min((width-86, height-68)/np.ptp(screen, axis=0))
    def outline(x, X, y):
        pts = np.array([[x, y, z], [X, y, z], [X, -y, z], [x, -y, z]]) @ rot.T
        return ((pts @ basis.T - center)*scale + [width/2, height/2]).round(4).tolist()
    overlay = dict(sheet=outline(-43, 43, 27), image=outline(-24, 38, 23), raster_size=[width, height])
    s, bindings = scene(meshes)
    image = np.zeros((height, width, 4), np.uint8)
    depth = np.zeros((height, width), np.float32)
    for i in range(0, height, 86):
        y, x = np.mgrid[i:i+86, :width]
        xy = (np.c_[x.ravel(), y.ravel()] + .5 - [width/2, height/2])/scale + center
        origins = np.float32(xy @ basis + 260*eye)
        hit = s.run(origins, np.tile(-eye.astype("f"), (len(origins), 1)), output=1)
        ok = hit["geomID"] >= 0
        gids = hit["geomID"][ok]
        normals = hit["Ng"][ok]
        normals /= np.maximum(1e-12, np.linalg.norm(normals, axis=1)[:, None])
        normals[normals @ eye < 0] *= -1
        light = eye*.81 - right*.37 + up*.45
        value = np.maximum(0, normals @ light)
        rgb = np.array(colors)[gids] * (.51 + .54*value[:, None])
        rgb += 35*np.clip(normals @ ((light+eye)/np.linalg.norm(light+eye)), 0, 1)[:, None]**24
        dist = hit["tfar"][ok]
        xyz = origins[ok] - dist[:, None]*eye
        local = xyz @ rot
        mask = (gids == len(meshes)-1) & (normals[:, 2]>.99) & (eye[2]>0) & (abs(local[:, 0]-7)<31) & (abs(local[:, 1])<23)
        uv = (xyz[mask] - rot @ [7, 0, 0])[:, :2]*[10,-10] + np.array(texture.shape[1::-1])/2
        u, v = np.clip(uv.astype(int), 0, np.array(texture.shape[1::-1])-1).T
        rgb[mask] = texture[v, u]
        image[i:i+86].reshape(-1, 4)[ok] = np.c_[rgb.clip(0, 255), np.full(len(rgb), 255)]
        depth[i:i+86].reshape(-1)[ok] = 260-dist
    valid = (image[..., 3]>0).astype("f")
    for radius in [2, 10]:
        mean = gaussian_filter(depth, radius)/np.maximum(.001, gaussian_filter(valid, radius))
        image[..., :3] = image[..., :3] * (1-.17*np.clip(mean-depth, 0, 1))[..., None]
    return Image.fromarray(image).resize((900, 645), Image.Resampling.LANCZOS), overlay
