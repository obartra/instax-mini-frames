"""Produce the visitor entrance and keep the design explorations local."""
from pathlib import Path
import re


def render_sign():
    # The rim catches the ceiling lights. A recessed red edge separates it from the face.
    layers = ((5, '#332521', '#211a18', 7), (4, 'url(#alloy)', 'url(#rim)', 5),
              (2, '#610e0b', '#7a1612', 4), (0, 'url(#rim)', 'url(#rim)', 3),
              (0, None, '#fff7e3', .6))
    pieces = []
    for glyph, x in zip('SPACE*AGE', (0, 76, 144, 225, 299, 400, 431, 512, 590)):
        star = glyph == '*'
        kind, name = ('flash', 'star') if star else ('letter', glyph)
        face = 'url(#ruby)' if star else 'url(#alloy)'
        stack = ''.join(
            f'<use xlink:href="#badge-{name}" x="{x}" y="{y}" fill="{fill or face}" stroke="{edge}" stroke-width="{width}"/>'
            for y, fill, edge, width in layers)
        pieces.append(f'<g class="{kind}">{stack}</g>')
    return Path('sign.svg').read_text().replace('<!-- letters -->', ''.join(pieces))


def build():
    source = Path('assets/study.html').read_text()
    Path('dist/lab.html').write_text(source)
    page = re.sub(r'<img id="plan".*?</section></main>', '</main>', source, count=1, flags=re.S)
    page = re.sub(r'<nav id="modes".*?</nav>', '', page, count=1, flags=re.S)
    page = page.replace('Orbital Diner · Spatial study', 'Space Age · Instax Mini Frames')
    icons = re.findall(r'<svg .*?</svg>', source.split('<nav id="sun"', 1)[1].split('</nav>', 1)[0])
    if len(icons) != 2:
        raise ValueError('Expected sun and moon icons')
    sign = '<button id="worlds" aria-label="Space Age" aria-description="Turn to the six worlds">' + render_sign() + '</button>'
    toggle = '<header>' + sign + '<nav id="sun" aria-label="Lighting"><button type="button" aria-label="Night mode">' + ''.join(icons) + '</button></nav></header>'
    page = re.sub(r'<header>.*?</header>', toggle, page, count=1, flags=re.S)
    page = page.replace('<body>', '<body class="visitor">')
    if 'id="modes"' in page or 'id="plan"' in page or 'id="lights"' in page or 'id="exports"' not in page:
        raise ValueError('Unexpected diner template')
    for name in ('index.html', 'study.html'):
        Path('dist', name).write_text(page)


def stage(destination):
    import shutil
    root = Path(destination).resolve()
    if not destination or not (root / 'cabin.html').is_file() or root.is_relative_to(Path('dist').resolve()):
        raise SystemExit('Set STUDIO_DIR to the built workshop directory containing cabin.html')
    shutil.copytree('dist', root / 'orbital', ignore=shutil.ignore_patterns('lab.html', 'proof.js'))
    entry = root / 'cabin.html'
    temporary = entry.with_suffix('.html.new')
    with temporary.open('x') as output:
        output.write("""<!doctype html><meta charset="utf-8"><title>Space Age</title>
<a href="./orbital/">Enter the diner</a>
<script>
const diner = new URL('./orbital/', location.href)
diner.search = location.search
const frame = /^#space-age-R(0[1-9]|1[0-5])$/.exec(location.hash)
if (frame) diner.searchParams.set('frame', Number(frame[1]))
location.replace(diner.href)
</script>""")
    temporary.replace(entry)


if __name__ == '__main__':
    import argparse
    parser = argparse.ArgumentParser()
    parser.add_argument('--stage')
    args = parser.parse_args()
    if args.stage is None:
        build()
    else:
        stage(args.stage)
