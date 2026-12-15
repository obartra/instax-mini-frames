#!/usr/bin/env python3
"""Compose the README banner, the per-collection README images and the home page sharing image.

Uses the material surface textures, transparent cover renders in website/media and the site's
own typeface, so the artwork matches the website. Re-run after adding a collection or changing
a cover.

Requires Pillow, NumPy, fontTools with brotli (to read the WOFF2 web font), and either
CairoSVG or WeasyPrint+pypdfium2 (to rasterize bougainvillea.svg):
    python3 tools/make_brand_images.py
"""
import io
import tempfile
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
from fontTools.ttLib import TTFont

try:
    import cairosvg
except ImportError:
    cairosvg = None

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
def gradient(w, h, stops, vertical=False):
    n = h if vertical else w
    xs = np.linspace(0, 1, n); out = np.zeros((h, w, 3), 'uint8')
    pos = [p for p, _ in stops]; cols = np.array([rgb(c) for _, c in stops], float)
    for ch in range(3):
        vals = np.interp(xs, pos, cols[:, ch])
        out[:, :, ch] = vals[:, None] if vertical else vals[None, :]
    return Image.fromarray(out).convert('RGBA')
def stick(bg, layer, x, y, angle=0, offset=(0, 7), blur=6, opacity=95):
    """Paste a layer with a soft contact shadow, as if held to the surface."""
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
def asset(name, width=None, height=None):
    im = Image.open(MEDIA / name).convert('RGBA')
    if width and height: return im.resize((width, height), Image.LANCZOS)
    if width: return im.resize((width, int(im.height * width / im.width)), Image.LANCZOS)
    if height: return im.resize((int(im.width * height / im.height), height), Image.LANCZOS)
    return im
def branch(width):
    """The bougainvillea branch from the Greco-Roman collection, drawn from its SVG."""
    svg_path = MEDIA / 'bougainvillea.svg'
    if cairosvg is not None:
        png = cairosvg.svg2png(url=str(svg_path), output_width=width)
        return Image.open(io.BytesIO(png)).convert('RGBA')
    import weasyprint, pypdfium2 as pdfium
    h_px = int(width * 0.78)
    html = f'<html><head><style>@page{{size:{width}px {h_px}px;margin:0;}}body{{margin:0;background:transparent;}}</style></head><body><img src="bougainvillea.svg" style="width:{width}px;display:block"></body></html>'
    pdf = weasyprint.HTML(string=html, base_url=str(MEDIA) + '/').write_pdf()
    doc = pdfium.PdfDocument(pdf)
    im = doc[0].render(scale=4 / 3, fill_color=(0, 0, 0, 0)).to_pil().convert('RGBA')
    doc.close()
    bbox = im.getbbox()
    return im.crop(bbox) if bbox else im

PLAIN = [(0, '#E6ECEA'), (.28, '#F7FAF9'), (.62, '#EFF3F2'), (1, '#E2E9E7')]
DOORS = {  # name: (label, cover, tile radius)
    'rococo': ('Rococo', 'rococo-oval', 0),
    'greco-roman': ('Greco-Roman', 'greco-roman-ionic', 0),
    'space-age': ('Space Age', 'space-age-delta', 28),
    'brutalist': ('Brutalist', 'brutalist-vista', 0),
    'kumiko': ('Kumiko', 'kumiko-asanoha', 0),
    # Prepared for future release:
    # 'catalan-balconies': ('Catalan Balconies', 'catalan-balcony', 0),
}

def banner():
    """Headline on the left, five frames on the right: three over two, each drawn at the same visual weight."""
    W, H = 1600, 680; bg = gradient(W, H, PLAIN)
    d = ImageDraw.Draw(bg, 'RGBA')
    d.rectangle([0, 0, 5, H], fill=(22, 32, 30, 34))
    d.rectangle([W - 6, 0, W, H], fill=(22, 32, 30, 42))
    stick(bg, tile('Instax Mini Frames', 32, '#16201E', '#FFFFFF'), 64, 50, 1.5, (0, 4), 4, 90)
    lines = [[('Proper', '#FFFFFF', 2), ('frames', '#FFFFFF', -1.5)], [('for', '#FFFFFF', -2), ('fridge', '#FFFFFF', 1.5)], [('photos', '#FFD43A', -1)]]
    for row, words in enumerate(lines):
        x = 64
        for i, (t, c, a) in enumerate(words):
            tl = tile(t, 76, c); stick(bg, tl, x, 132 + row * 120 + (6 if i else 0), a, (0, 8), 7, 90); x += tl.width + 16
    stick(bg, tile('Printable magnetic frames for Instax Mini', 26), 68, 540, -1, (0, 4), 4, 90)
    b = branch(600).transpose(Image.FLIP_TOP_BOTTOM); bg.alpha_composite(b, (W - b.width + 36, H - b.height + 34))
    U = 258
    top = [('rococo-arch', 1.0, 4), ('greco-roman-ionic', .92, -3), ('space-age-delta', 1.03, 4)]
    low = [('brutalist-steps', 1.0, -3), ('kumiko-kagome', 1.22, 3)]
    def row(items, x0, x1, cy, gap=24):
        frames = [(cover(n, int(U * w)), a) for n, w, a in items]
        x = x0 + (x1 - x0 - sum(f.width for f, _ in frames) - gap * (len(frames) - 1)) // 2
        for f, a in frames:
            stick(bg, f, x, cy - f.height // 2, a, (0, 9), 8); x += f.width + gap
    row(top, 706, 1540, 188); row(low, 706, 1540, 498)
    ph = asset('plain-handle.webp', height=300)
    bg.alpha_composite(ph, (W - ph.width - 6, (H - ph.height) // 2))
    bg.convert('RGB').save(OUT / 'banner.png')
    bg.resize((1200, 510), Image.LANCZOS).convert('RGB').save(MEDIA / 'collections-social.webp', quality=90, method=6)
    card = gradient(1280, 640, PLAIN); card.alpha_composite(bg.resize((1280, 544), Image.LANCZOS), (0, 48))
    card.convert('RGB').save(ROOT / 'assets/brand/social-preview.png')

def collection(name):
    label, art, radius = DOORS[name]; S = 640
    if name == 'rococo':
        bg = gradient(S, S, [(0, '#7D182A'), (.48, '#681221'), (1, '#4C0C17')])
        d = ImageDraw.Draw(bg, 'RGBA')
        d.rectangle([18, 18, S - 19, S - 19], outline=(230, 200, 115, 84), width=2)
    elif name == 'greco-roman':
        bg = Image.new('RGBA', (S, S), rgb('#F6F2E9') + (255,))
        plaster = asset('surface-plaster.webp', S, int(S * .58))
        bg.alpha_composite(plaster, (0, 0))
        cobalt = gradient(S, S - int(S * .58), [(0, '#1F57AA'), (1, '#153E7E')], vertical=True)
        bg.alpha_composite(cobalt, (0, int(S * .58)))
        b = branch(250); bg.alpha_composite(b, (S - b.width + 26, -20))
    elif name == 'space-age':
        bg = gradient(S, S, [(0, '#25A49B'), (.28, '#4FD0C6'), (.60, '#38BCB2'), (1, '#21988F')])
    elif name == 'brutalist':
        bg = asset('surface-concrete.webp', S, S)
        overlay = Image.new('RGBA', (S, S), (22, 32, 40, 64))
        bg = Image.alpha_composite(bg, overlay)
    elif name == 'kumiko':
        bg = asset('surface-hinoki.webp', S, S)
        d = ImageDraw.Draw(bg, 'RGBA')
        d.rectangle([0, 0, 16, S], fill=(250, 248, 242, 255))
        d.line([(16, 0), (16, S)], fill=(138, 104, 64, 62), width=1)
    elif name == 'catalan-balconies':
        plaster = asset('surface-plaster.webp', S, S)
        sage = Image.new('RGBA', (S, S), (58, 79, 66, 224))
        bg = Image.alpha_composite(plaster, sage)
        d = ImageDraw.Draw(bg, 'RGBA')
        d.rectangle([0, 0, S, 7], fill=(184, 92, 67, 255))
    else:
        bg = gradient(S, S, PLAIN)

    im = Image.open(MEDIA / f'cover-{art}.webp')
    fr = cover(art, int(im.width * min(480 / im.width, 410 / im.height)))
    stick(bg, fr, (S - fr.width) // 2 + (8 if name == 'kumiko' else 0), (470 - fr.height) // 2 + 16, 2.5, (0, 9), 8, 95)
    t = tile(label, 50, '#FFFFFF', '#16201E', radius)
    stick(bg, t, 46 if name == 'kumiko' else 36, S - t.height - 34, -1.5, (0, 5), 5, 90)
    bg.convert('RGB').save(OUT / f'{name}.png')

if __name__ == '__main__':
    banner()
    for name in DOORS: collection(name)
    print('Wrote', OUT / 'banner.png', 'and', len(DOORS), 'collection images, plus', MEDIA / 'collections-social.webp')
