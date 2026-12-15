#!/usr/bin/env python3
"""Compose the README banner, the per-collection README images and the home page sharing image.

Uses the transparent cover renders in website/media and the site's own typeface, so the
artwork matches the fridge-door website. Re-run after adding a collection or changing a cover.

Requires Pillow, NumPy, CairoSVG and fontTools with brotli (to read the WOFF2 web font):
    python3 tools/make_brand_images.py
"""
import tempfile
from pathlib import Path
import numpy as np
import io
import cairosvg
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
def branch(width):
    """The bougainvillea branch from the Greco-Roman door, drawn from its SVG."""
    png = cairosvg.svg2png(url=str(MEDIA / 'bougainvillea.svg'), output_width=width)
    return Image.open(io.BytesIO(png)).convert('RGBA')

PLAIN = [(0, '#E3E9E7'), (.3, '#F7FAF9'), (.62, '#EDF1F0'), (1, '#DDE4E2')]
DOORS = {  # name: (label, door gradient, cover, tile radius)
    'rococo': ('Rococo', [(0, '#6E1423'), (.32, '#A92A3D'), (.65, '#8E1F2F'), (1, '#5F101D')], 'rococo-oval', 0),
    'greco-roman': ('Greco-Roman', [(0, '#F1EDE3'), (.32, '#FCFAF5'), (.68, '#F6F2E9'), (1, '#ECE7DB')], 'greco-roman-ionic', 0),
    'space-age': ('Space Age', [(0, '#1D968E'), (.3, '#4FCFC5'), (.66, '#2DB5AB'), (1, '#1D968E')], 'space-age-delta', 30),
    'brutalist': ('Brutalist', [(0, '#293B4A'), (.32, '#4A5D6A'), (.68, '#384A59'), (1, '#263845')], 'brutalist-vista', 0),
    'kumiko': ('Kumiko', None, 'kumiko-asanoha', 0),
}

def banner():
    """Headline on the left, five frames on the right: three over two, each drawn at the same visual weight."""
    W, H = 1600, 680; bg = gradient(W, H, PLAIN)
    stick(bg, tile('Instax Mini Frames', 32, '#16201E', '#FFFFFF'), 64, 50, 1.5, (0, 4), 4, 90)
    lines = [[('Proper', '#FFFFFF', 2), ('frames', '#FFFFFF', -1.5)], [('for', '#FFFFFF', -2), ('fridge', '#FFFFFF', 1.5)], [('photos', '#FFD43A', -1)]]
    for row, words in enumerate(lines):
        x = 64
        for i, (t, c, a) in enumerate(words):
            tl = tile(t, 76, c); stick(bg, tl, x, 132 + row * 120 + (6 if i else 0), a, (0, 8), 7, 90); x += tl.width + 16
    stick(bg, tile('Printable magnetic frames for Instax Mini', 26), 68, 540, -1, (0, 4), 4, 90)
    b = branch(600).transpose(Image.FLIP_TOP_BOTTOM); bg.alpha_composite(b, (W - b.width + 36, H - b.height + 34))  # behind the frames, from the bottom right corner
    U = 262  # width of a square frame; the others are scaled to cover about the same area
    top = [('rococo-arch', 1.0, 4), ('greco-roman-ionic', .92, -3), ('space-age-delta', 1.03, 4)]
    low = [('brutalist-steps', 1.0, -3), ('kumiko-kagome', 1.22, 3)]
    def row(items, x0, x1, cy, gap=26):
        frames = [(cover(n, int(U * w)), a) for n, w, a in items]
        x = x0 + (x1 - x0 - sum(f.width for f, _ in frames) - gap * (len(frames) - 1)) // 2
        for f, a in frames:
            stick(bg, f, x, cy - f.height // 2, a, (0, 9), 8); x += f.width + gap
    row(top, 716, 1584, 188); row(low, 716, 1584, 498)
    bg.convert('RGB').save(OUT / 'banner.png')
    # Sharing image for the home page, 1200 x 510.
    bg.resize((1200, 510), Image.LANCZOS).convert('RGB').save(MEDIA / 'collections-social.webp', quality=90, method=6)
    # Repository social preview, 1280 x 640.
    card = gradient(1280, 640, PLAIN); card.alpha_composite(bg.resize((1280, 544), Image.LANCZOS), (0, 48))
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
    if name == 'greco-roman':
        b = branch(300); bg.alpha_composite(b, (S - b.width + 44, -34))
    im = Image.open(MEDIA / f'cover-{art}.webp'); fr = cover(art, int(im.width * min(540 / im.width, 430 / im.height)))
    stick(bg, fr, (S - fr.width) // 2, (500 - fr.height) // 2 + 14, 3, (0, 9), 8, 100)
    t = tile(label, 50, '#FFFFFF', '#16201E', radius); stick(bg, t, 36, S - t.height - 34, -2, (0, 5), 5, 90)
    bg.convert('RGB').save(OUT / f'{name}.png')

if __name__ == '__main__':
    banner()
    for name in DOORS: collection(name)
    print('Wrote', OUT / 'banner.png', 'and', len(DOORS), 'collection images, plus', MEDIA / 'collections-social.webp')
