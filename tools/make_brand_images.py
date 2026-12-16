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
import math
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
from fontTools.ttLib import TTFont

try:
    import cairosvg
except ImportError:
    cairosvg = None

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / 'website'
MEDIA = SITE / 'media'
OUT = ROOT / 'assets/readme'

_tmp = tempfile.NamedTemporaryFile(suffix='.ttf', delete=False)
_f = TTFont(SITE / 'fonts/bricolage-grotesque.woff2'); _f.flavor = None; _f.save(_tmp.name)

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
def frame_image(rel_or_cover, width):
    p = SITE / rel_or_cover if '/' in rel_or_cover else MEDIA / f'cover-{rel_or_cover}.webp'
    im = Image.open(p).convert('RGBA')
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
    # The site preparation step creates the transparent cover before enabling this collection.
    **({'mediterranean-balconies': ('Mediterranean Balconies', 'mediterranean-balcony', 0)}
       if (MEDIA / 'cover-mediterranean-balcony.webp').is_file() else {}),
}

def banner():
    """Headline on the left, collection frames on the right on a clean plain fridge door."""
    W, H = 1600, 680; bg = gradient(W, H, PLAIN)
    d = ImageDraw.Draw(bg, 'RGBA')
    d.rectangle([0, 0, 5, H], fill=(22, 32, 30, 34))
    d.rectangle([W - 6, 0, W, H], fill=(22, 32, 30, 42))
    stick(bg, tile('Instax Mini Frames', 32, '#16201E', '#FFFFFF'), 64, 50, 1.5, (0, 4), 4, 90)
    lines = [[('Proper', '#FFFFFF', 2), ('frames', '#FFFFFF', -1.5)], [('for', '#FFFFFF', -2), ('fridge', '#FFFFFF', 1.5)], [('photos', '#FFD43A', -1)]]
    for row_idx, words in enumerate(lines):
        x = 64
        for i, (t, c, a) in enumerate(words):
            tl = tile(t, 76, c); stick(bg, tl, x, 132 + row_idx * 120 + (6 if i else 0), a, (0, 8), 7, 90); x += tl.width + 16
    stick(bg, tile('Printable magnetic frames for Instax Mini', 26), 68, 540, -1, (0, 4), 4, 90)
    U = 252
    top = [
        ('rococo-arch', 1.0, 4),
        ('greco-roman-coffered', .84, -3),
        ('space-age/media/R10-front-4e0eda2b6330-cut.webp', .98, 4),
    ]
    low = [
        ('brutalist-steps', 1.0, -3),
        ('kumiko-kagome', 1.2, 3),
    ]
    if 'mediterranean-balconies' in DOORS:
        low = [('brutalist-steps', .90, -3), ('kumiko-kagome', 1.03, 3),
               ('mediterranean-balcony', .76, -2)]
    def place_row(items, x0, x1, cy, gap=26):
        frames = [(frame_image(n, int(U * w)), a) for n, w, a in items]
        x = x0 + (x1 - x0 - sum(f.width for f, _ in frames) - gap * (len(frames) - 1)) // 2
        for f, a in frames:
            stick(bg, f, x, cy - f.height // 2, a, (0, 9), 8); x += f.width + gap
    place_row(top, 700, 1524, 190); place_row(low, 700, 1524, 496)
    ph = asset('plain-handle.webp', height=300)
    bg.alpha_composite(ph, (W - ph.width - 8, (H - ph.height) // 2))
    bg.convert('RGB').save(OUT / 'banner.png')
    bg.resize((1200, 510), Image.LANCZOS).convert('RGB').save(MEDIA / 'collections-social.webp', quality=90, method=6)
    card = gradient(1280, 640, PLAIN); card.alpha_composite(bg.resize((1280, 544), Image.LANCZOS), (0, 48))
    card.convert('RGB').save(ROOT / 'assets/brand/social-preview.png')

def draw_meander(bg, y0, band_h=28, step=46):
    """Draw a crisp classical Greek Key (meander) frieze band across width."""
    W = bg.width
    d = ImageDraw.Draw(bg, 'RGBA')
    d.rectangle([0, y0, W, y0 + band_h], fill=(246, 242, 233, 255))
    blue = (27, 79, 156, 255)
    d.rectangle([0, y0, W, y0 + 3], fill=blue)
    d.rectangle([0, y0 + band_h - 3, W, y0 + band_h], fill=blue)
    u = band_h / 24.0
    sw = max(2, int(round(2.6 * u)))
    for ox in range(0, W + step, step):
        sx = step / 40.0
        def pt(px, py): return (ox + px * sx, y0 + py * u)
        d.line([pt(0, 18.5), pt(16, 18.5), pt(16, 5.5), pt(4, 5.5), pt(4, 14.5), pt(11, 14.5), pt(11, 10), pt(8, 10)], fill=blue, width=sw, joint='curve')
        d.line([pt(16, 18.5), pt(24, 18.5), pt(24, 5.5), pt(36, 5.5), pt(36, 14.5), pt(29, 14.5), pt(29, 10), pt(32, 10)], fill=blue, width=sw, joint='curve')
        d.line([pt(24, 18.5), pt(40, 18.5)], fill=blue, width=sw)

def collection(name):
    label, art, radius = DOORS[name]; S = 640
    if name == 'rococo':
        dam = Image.open(MEDIA / 'surface-damask.webp').convert('RGBA')
        bg = Image.new('RGBA', (S, S))
        for tx in range(0, S, dam.width):
            for ty in range(0, S, dam.height):
                bg.paste(dam, (tx, ty))
        # Subtle salon depth shading
        shade = gradient(S, S, [(0, '#7D182A'), (.5, '#681221'), (1, '#430914')])
        shade.putalpha(86)
        bg = Image.alpha_composite(bg, shade)
        d = ImageDraw.Draw(bg, 'RGBA')
        d.rectangle([1, 1, S - 2, S - 2], outline=(230, 200, 115, 110), width=2)
        d.rectangle([16, 16, S - 17, S - 17], outline=(230, 200, 115, 145), width=2)
        d.rectangle([21, 21, S - 22, S - 22], outline=(230, 200, 115, 48), width=2)
    elif name == 'greco-roman':
        bg = Image.new('RGBA', (S, S), rgb('#F6F2E9') + (255,))
        dado_y = int(S * .82)
        plaster = asset('surface-plaster.webp', S, dado_y)
        bg.alpha_composite(plaster, (0, 0))
        cobalt = gradient(S, S - dado_y, [(0, '#1F57AA'), (.55, '#194A94'), (1, '#143C7A')], vertical=True)
        bg.alpha_composite(cobalt, (0, dado_y))
        draw_meander(bg, dado_y - 28, band_h=28, step=46)
        b = branch(230); bg.alpha_composite(b, (S - b.width + 24, -18))
        d = ImageDraw.Draw(bg, 'RGBA')
        d.rectangle([0, 0, S - 1, S - 1], outline=(27, 79, 156, 56), width=2)
    elif name == 'space-age':
        bg = asset('surface-space-age.webp', S, S)
        # Bigger circular Braun speaker grille evenly clipped off the top-right corner (2x supersampled)
        g_size = 220
        gr = Image.new('RGBA', (g_size * 2, g_size * 2), (0, 0, 0, 0))
        gd = ImageDraw.Draw(gr, 'RGBA')
        gc = g_size
        gd.ellipse([14, 14, g_size*2 - 14, g_size*2 - 14], fill=(10, 86, 80, 68), outline=(7, 61, 57, 72), width=4)
        gd.ellipse([18, 18, g_size*2 - 18, g_size*2 - 18], outline=(255, 255, 255, 96), width=3)
        for ring_r, count in [(0, 1), (34, 6), (68, 12), (102, 18), (136, 24), (170, 30)]:
            for k in range(count):
                ang = 2 * math.pi * k / count
                px = gc + ring_r * math.cos(ang)
                py = gc + ring_r * math.sin(ang)
                gd.ellipse([px - 6.5 + 1.5, py - 6.5 + 1.8, px + 6.5 + 1.5, py + 6.5 + 1.8], fill=(221, 252, 249, 82))
                gd.ellipse([px - 6.5, py - 6.5, px + 6.5, py + 6.5], fill=(7, 61, 57, 184))
        gr = gr.resize((g_size, g_size), Image.LANCZOS)
        # Center symmetrically near top-right corner so top and right edges clip evenly
        bg.alpha_composite(gr, (S - g_size + 46, -46))
        d = ImageDraw.Draw(bg, 'RGBA')
        d.rounded_rectangle([3, 3, S - 4, S - 4], 34, outline=(255, 255, 255, 172), width=4)
        d.rounded_rectangle([8, 8, S - 9, S - 9], 30, outline=(8, 108, 100, 74), width=3)
    elif name == 'brutalist':
        bg = asset('surface-concrete.webp', S, S)
        d = ImageDraw.Draw(bg, 'RGBA')
        d.rectangle([0, 0, S - 1, S - 1], outline=(10, 16, 22, 165), width=2)
        d.rectangle([7, 7, S - 8, S - 8], outline=(14, 22, 28, 52), width=7)
    elif name == 'kumiko':
        bg = asset('surface-hinoki.webp', S, S)
        d = ImageDraw.Draw(bg, 'RGBA')
        d.rectangle([0, 0, S - 1, S - 1], outline=(220, 196, 154, 255), width=8)
        d.rectangle([8, 8, S - 9, S - 9], outline=(112, 78, 42, 92), width=1)
    elif name == 'mediterranean-balconies':
        plaster = asset('surface-plaster.webp', S, S)
        sage = Image.new('RGBA', (S, S), (58, 79, 66, 224))
        bg = Image.alpha_composite(plaster, sage)
        d = ImageDraw.Draw(bg, 'RGBA')
        d.rectangle([0, 0, S, 8], fill=(184, 92, 67, 255))
        d.rectangle([0, S - 7, S, S], fill=(208, 194, 170, 255))
    else:
        bg = gradient(S, S, PLAIN)

    im = Image.open(MEDIA / f'cover-{art}.webp')
    fr = frame_image(art, int(im.width * min(470 / im.width, 400 / im.height)))
    stick(bg, fr, (S - fr.width) // 2, (465 - fr.height) // 2 + 16, 2.5, (0, 9), 8, 95)
    t = tile(label, 50, '#FFFFFF', '#16201E', radius)
    stick(bg, t, 36, S - t.height - 34, -1.5, (0, 5), 5, 90)
    bg.convert('RGB').save(OUT / f'{name}.png')

if __name__ == '__main__':
    OUT.mkdir(parents=True, exist_ok=True)
    (ROOT / 'assets/brand').mkdir(parents=True, exist_ok=True)
    banner()
    for name in DOORS: collection(name)
    print('Wrote', OUT / 'banner.png', 'and', len(DOORS), 'collection images, plus', MEDIA / 'collections-social.webp')
