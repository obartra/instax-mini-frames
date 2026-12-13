#!/usr/bin/env python3
"""Compose the README banner, the per-collection README images and the home page sharing image.

Uses the transparent cover renders in website/media and the site's own typeface, so the
artwork matches the fridge-door website. Re-run after adding a collection or changing a cover.

Requires Pillow, NumPy and fontTools with brotli (to read the WOFF2 web font):
    python3 tools/make_brand_images.py
"""
import tempfile
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parents[1]
MEDIA = ROOT / 'website/media'
OUT = ROOT / 'assets/readme'

_tmp = tempfile.NamedTemporaryFile(suffix='.ttf', delete=False)
_f = TTFont(ROOT / 'website/fonts/bricolage-grotesque.woff2'); _f.flavor = None; _f.save(_tmp.name)

def font(size, weight=800):
    f = ImageFont.truetype(_tmp.name, size)
    f.set_variation_by_axes([min(96, max(12, size)), weight])
    return f
def rgb(h): return tuple(int(h[i:i + 2], 16) for i in (1, 3, 5))
def gradient(w, h, stops):
    xs = np.linspace(0, 1, w); out = np.zeros((h, w, 3), 'uint8')
    pos = [p for p, _ in stops]; cols = np.array([rgb(c) for _, c in stops], float)
    for ch in range(3): out[:, :, ch] = np.interp(xs, pos, cols[:, ch])[None, :]
    return Image.fromarray(out).convert('RGBA')
def stick(bg, layer, x, y, angle=0, offset=(0, 7), blur=6, opacity=95):
    """Paste a layer with a soft contact shadow, as if held to the door."""
    layer = layer.rotate(angle, expand=True, resample=Image.BICUBIC)
    shadow = Image.new('RGBA', layer.size, (0, 0, 0, 0)); shadow.putalpha(layer.split()[3].point(lambda v: v * opacity // 255))
    pad = 30; canvas = Image.new('RGBA', (layer.width + pad * 2, layer.height + pad * 2), (0, 0, 0, 0)); canvas.paste(shadow, (pad, pad))
    bg.alpha_composite(canvas.filter(ImageFilter.GaussianBlur(blur)), (int(x - pad + offset[0]), int(y - pad + offset[1])))
    bg.alpha_composite(layer, (int(x), int(y)))
def tile(text, size, bg='#FFFFFF', fg='#16201E', radius=0):
    f = font(size); l, t, r, b = f.getbbox(text); px = int(size * .36); w = r - l + px * 2; h = int(size * 1.34)
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    d.rounded_rectangle([0, 0, w - 1, h - 1], radius, fill=rgb(bg) + (255,))
    d.text((px - l, h / 2 + size * .02), text, font=f, fill=rgb(fg) + (255,), anchor='lm')
    return im
def cover(name, width):
    im = Image.open(MEDIA / f'cover-{name}.webp').convert('RGBA')
    return im.resize((width, int(im.height * width / im.width)), Image.LANCZOS)
def cutout(path, width):
    """A gallery cutout from a collection folder, trimmed to the frame."""
    im = Image.open(ROOT / 'website' / path).convert('RGBA'); im = im.crop(im.getbbox())
    return im.resize((width, int(im.height * width / im.width)), Image.LANCZOS)

PLAIN = [(0, '#E3E9E7'), (.3, '#F7FAF9'), (.62, '#EDF1F0'), (1, '#DDE4E2')]
DOORS = {  # name: (label, door gradient, cover, tile radius)
    'rococo': ('Rococo', [(0, '#6E1423'), (.32, '#A92A3D'), (.65, '#8E1F2F'), (1, '#5F101D')], 'rococo-oval', 0),
    'kumiko': ('Kumiko', None, 'kumiko-asanoha', 0),
    'space-age': ('Space Age', [(0, '#1D968E'), (.3, '#4FCFC5'), (.66, '#2DB5AB'), (1, '#1D968E')], 'space-age-twin-arc', 30),
    'brutalist': ('Brutalist', [(0, '#293B4A'), (.32, '#4A5D6A'), (.68, '#384A59'), (1, '#263845')], 'brutalist-vista', 0),
    'greco-roman': ('Greco-Roman', [(0, '#F1EDE3'), (.32, '#FCFAF5'), (.68, '#F6F2E9'), (1, '#ECE7DB')], 'greco-roman-ionic', 0),
}

def banner():
    W, H = 1600, 600; bg = gradient(W, H, PLAIN)
    stick(bg, tile('Instax Mini Frames', 34, '#16201E', '#FFFFFF'), 70, 56, 1.5, (0, 4), 4, 90)
    x = 70
    for i, (t, a) in enumerate([('Proper', 2), ('frames', -1.5)]):
        tl = tile(t, 88); stick(bg, tl, x, 160 + (6 if i else 0), a, (0, 8), 7, 90); x += tl.width + 18
    x = 70
    for i, (t, c, a) in enumerate([('for', '#FFFFFF', -2), ('fridge', '#FFFFFF', 1.5), ('photos', '#FFD43A', -1)]):
        tl = tile(t, 88, c); stick(bg, tl, x, 300 + (8 if i == 1 else 0), a, (0, 8), 7, 90); x += tl.width + 18
    stick(bg, tile('Printable magnetic frames for Instax Mini', 28), 74, 462, -1, (0, 4), 4, 90)
    stick(bg, cover('rococo-arch', 195), 868, 44, 5)
    stick(bg, cover('greco-roman-ionic', 172), 1106, 62, -3)
    stick(bg, cutout('space-age/media/R05-front-e4f9211b84c6-cut.webp', 200), 1318, 78, 4)
    stick(bg, cover('brutalist-steps', 185), 975, 345, -3)
    stick(bg, cover('kumiko-kagome', 215), 1225, 362, 4)
    handle = gradient(26, 300, [(0, '#8d9598'), (.35, '#f4f7f7'), (.6, '#aab1b3'), (1, '#6f777a')])
    mask = Image.new('L', handle.size, 0); ImageDraw.Draw(mask).rounded_rectangle([0, 0, 25, 299], 13, fill=255); handle.putalpha(mask)
    stick(bg, handle, 1546, 150, 0, (3, 6), 6, 80)
    bg.convert('RGB').save(OUT / 'banner.png')
    # Sharing image: the banner on a little more door, at the size the home page already declares.
    social = gradient(1200, 510, PLAIN); small = bg.resize((1200, 450), Image.LANCZOS); social.alpha_composite(small, (0, 30))
    social.convert('RGB').save(MEDIA / 'collections-social.webp', quality=90, method=6)
    # Repository social preview, 1280 x 640.
    card = gradient(1280, 640, PLAIN); card.alpha_composite(bg.resize((1280, 480), Image.LANCZOS), (0, 80))
    card.convert('RGB').save(ROOT / 'assets/brand/social-preview.png')

def collection(name):
    label, stops, art, radius = DOORS[name]; S = 640
    bg = gradient(S, S, stops or PLAIN)
    if name == 'greco-roman':  # whitewash above a band of Aegean blue
        ImageDraw.Draw(bg).rectangle([0, 470, S, S], fill='#1B4F9C')
    if stops is None:  # brushed steel
        a = np.asarray(bg).copy(); rows = np.array([195, 211, 211, 191] * (S // 4))[:, None]
        a[:, :, 0] = rows; a[:, :, 1] = rows + 7; a[:, :, 2] = rows + 10; bg = Image.fromarray(a)
    # Every cover is fitted to the same box, so all the images carry the same visual weight.
    im = Image.open(MEDIA / f'cover-{art}.webp'); fr = cover(art, int(im.width * min(460 / im.width, 360 / im.height)))
    stick(bg, fr, (S - fr.width) // 2, (480 - fr.height) // 2 + 20, 3, (0, 7), 6, 100)
    t = tile(label, 58, '#FFFFFF', '#16201E', radius); stick(bg, t, 40, S - t.height - 44, -2, (0, 5), 5, 90)
    bg.convert('RGB').save(OUT / f'{name}.png')

if __name__ == '__main__':
    banner()
    for name in DOORS: collection(name)
    print('Wrote', OUT / 'banner.png', 'and', len(DOORS), 'collection images, plus', MEDIA / 'collections-social.webp')
