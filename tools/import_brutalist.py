#!/usr/bin/env python3
"""Import frozen, reviewed Brutalist exports. Never modifies CAD or slices a model.

Usage: python tools/import_brutalist.py --source /path/to/brutalist-frames-2026-12-10
       --renders /path/to/brutalist-website-assets
Requires Pillow only for the README/social compositions; the web build is stdlib-only.
"""
from pathlib import Path
import argparse, hashlib, html, json, os, re, shutil, zipfile
import xml.etree.ElementTree as ET
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
WEB = ROOT/'website'
BASE = 'https://obartra.github.io/instax-mini-frames/'
def sha(p): return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def write(p, s): p.parent.mkdir(parents=True, exist_ok=True); p.write_text(s)
def slug(s): return re.sub('[^a-z0-9]+', '-', s.lower()).strip('-')
def copy(src, dst):
    dst.parent.mkdir(parents=True, exist_ok=True)
    if dst.exists():
        if sha(src) == sha(dst): return
        dst.unlink()
    shutil.copyfile(src, dst)

def main():
    ap=argparse.ArgumentParser(); ap.add_argument('--source', type=Path, required=True); ap.add_argument('--renders', type=Path, required=True); a=ap.parse_args()
    source=a.source.resolve(); renders=a.renders.resolve()
    rev=source/'monochrome-one-piece-r02'; models=rev/'models-3d'
    gallery=json.loads((source/'GALLERY-DATA.json').read_text())
    rendered=json.loads((renders/'RENDERS.json').read_text())
    exports=json.loads((models/'DOWNLOADS.json').read_text())
    assert len(gallery)==8 and len(rendered)==48
    frames=[]; custody=[]; download_rows=[]
    media=WEB/'brutalist/media'; media.mkdir(parents=True,exist_ok=True)
    for row in gallery:
        sid=row['id']; ident=slug(row['name']); pairpath=models/'parts'/f'{sid}-PAIR.json'; pair=json.loads(pairpath.read_text())
        assert pair['separate_rails'] is False and pair['back_part_count']==1 and len(pair['palette'])==1
        views={}
        for q in [q for q in rendered if q['id']==sid]:
            assert q['source_pair']['sha256']==sha(pairpath) and sha(q['path'])==q['sha256']
            filename=f"{ident}-{q['view'].lower()}-{q['sha256'][:12]}.webp"
            copy(Path(q['path']),media/filename)
            orig=row['views'][q['view']]
            pts=lambda key: [list(map(float,p.split(','))) for p in orig[key].split()]
            views[q['view']]={'src':'media/'+filename, 'sha256':sha(media/filename),
                'overlay':{'raster_size':[760,760], 'sheet':pts('film'), 'image':pts('image')},
                'camera':{'rotation':q['display_rotation'], 'bounds_mm':q['world_bounds'], 'photo_plane_z_mm':q['photo_plane_installed_z_mm']}}
        dims=[float(x.strip()) for x in row['size'].removesuffix(' mm').split('×')]
        f={'id':sid, 'slug':ident,'title':row['name'], 'orientation':'landscape' if dims[0]>dims[1] else 'portrait',
           'size':dims[:2], 'depth':dims[2], 'loading':row['entry'].split()[0].lower(),
           'about':row['description'], 'views':views}
        frames.append(f)
        export=next(x for x in exports['models'] if x['id']==sid)
        assert export['source_pair']['sha256']==sha(pairpath) and sha(export['zip']['path'])==export['zip']['sha256']
        zname=f'brutalist-{ident}-Universal-3MF-STL.zip'; dest=WEB/'downloads/files'/zname
        copy(Path(export['zip']['path']),dest)
        members=[]
        with zipfile.ZipFile(dest) as z:
            assert z.testzip() is None
            for member in export['members']:
                assert hashlib.sha256(z.read(member['member'])).hexdigest()==member['sha256']
                members.append({'name':member['member'],'sha256':member['sha256']})
        custody.append({'id':sid,'name':row['name'],'source_pair_sha256':sha(pairpath),
            'approved_front_geometry_unchanged':True, 'printed_parts':['Front','Back'], 'back_connected_components':1,
            'filament_colors':1,'archive':'website/downloads/files/'+zname,'archive_sha256':sha(dest),'members':members})
        download_rows.append({'family':'brutalist','id':sid,'key':'brutalist-'+sid,'title':row['name'],
            'complete':True,'image':'../brutalist/'+views['Front']['src'], 'bambu':None,
            'portable':'files/'+zname, 'settings':None,
            'format_note':'Universal 3MF opens in Bambu Studio and other compatible slicers. Choose your printer and filament in the slicer.'})
    write(WEB/'brutalist/frames.json',json.dumps(frames,indent=2)+'\n')
    collection=WEB/'downloads/collections/brutalist-Collection-Universal-3MF-STL.zip'
    with zipfile.ZipFile(collection,'w',zipfile.ZIP_DEFLATED,compresslevel=9) as allz:
        for row in download_rows:
            with zipfile.ZipFile(WEB/'downloads'/row['portable']) as z:
                for name in z.namelist():
                    original=z.getinfo(name)
                    info=zipfile.ZipInfo(slug(row['title'])+'/'+name,date_time=original.date_time)
                    info.create_system=original.create_system;info.external_attr=original.external_attr
                    allz.writestr(info,z.read(name),compress_type=zipfile.ZIP_DEFLATED,compresslevel=9)
    with zipfile.ZipFile(collection) as z:
        assert z.testzip() is None
        for row in custody:
            for m in row['members']:
                assert hashlib.sha256(z.read(slug(row['name'])+'/'+m['name'])).hexdigest()==m['sha256']
    cat=json.loads((WEB/'downloads/catalog.json').read_text())
    cat['designs']=[x for x in cat['designs'] if x['family']!='brutalist']+download_rows
    cat['collections']['brutalist']={'family':'brutalist','title':'Brutalist','count':8,'complete_pairs':8,'bambu':None,
        'portable':{'url':'collections/'+collection.name,'bytes':collection.stat().st_size}}
    for path in [WEB/'downloads/catalog.json',ROOT/'catalog/collections.json']: write(path,json.dumps(cat,indent=2)+'\n')
    reviews={key:sha(path) for key,path in [('appearance',rev/'FINAL-DESIGN-REVIEW.json'),('digital_fit',models/'INDEPENDENT-COLLECTION-FIT-REVIEW.json')]}
    write(ROOT/'catalog/brutalist.json',json.dumps({'claim':'original contemporary Brutalist-inspired designs',
        'revision':'monochrome-one-piece-r02','review_scope':'Approved front geometry; two connected printed parts; independent digital geometry, masking and loading evidence. Native toolpaths and physical qualification are separate.',
        'review_sha256':reviews,'renderer_sha256':sha(renders/'render_web.py'),
        'designs':custody,'collection':{'path':str(collection.relative_to(ROOT)),'sha256':sha(collection)}},indent=2)+'\n')
    # Hero thumbnails can trim empty alpha; registered gallery canvases stay unchanged.
    for index,name in [(5,'panel'),(2,'lintel')]:
        thumb=Image.open(WEB/'brutalist'/frames[index]['views']['Front']['src']).convert('RGBA')
        bounds=thumb.getchannel('A').getbbox();assert bounds
        thumb=thumb.crop(bounds);thumb.save(WEB/f'media/cover-brutalist-{name}.webp',quality=92,method=6)
    build_gallery(frames)
    update_home(frames)
    update_shared(frames)
    brand_images(frames)
    print('Imported 8 monochrome pairs, 48 registered views, 8 individual ZIPs and collection ZIP')

def build_gallery(frames):
    s=(WEB/'kumiko/index.html').read_text()
    s=s.replace('door-kumiko','door-brutalist').replace('#C9CFD2','#384A59')
    s=s.replace('Kumiko · Instax Mini Frames','Brutalist · Instax Mini Frames')
    s=re.sub(r'<meta name="description" content="[^"]+">','<meta name="description" content="Eight single-color architectural frames for Instax Mini. Explore deep recesses, projecting slabs and matching one-piece backs. Download STL and universal 3MF models.">',s)
    s=s.replace(BASE+'kumiko/',BASE+'brutalist/')
    front=frames[5]['views']['Front']['src']; exploded=frames[5]['views']['Exploded']['src']
    s=re.sub(r'(<meta (?:property="og:image"|name="twitter:image") content=")[^"]+("\s*>)',lambda m:m[1]+BASE+'brutalist/'+front+m[2],s)
    start=s.index('<section class="hero"'); end=s.index('<section id="collection"',start)
    hero=f'''<section class="hero" id="top"><div class="hero-copy"><h1 class="tiles big"><span>Brutalist</span></h1><p class="tiles"><span>sculptural</span> <span class="y">frames</span></p><p>Deep recesses, rough ribs and projecting slabs, inspired by concrete architecture. Eight small structures for your photographs, each printed in a single color. Stone gray is just one possibility.</p><div class="actions"><a class="button primary" href="#collection">See the frames</a><a class="text-link" href="../downloads/?collection=brutalist">Download models</a></div><p class="hero-note"><span>One color, your choice</span><span>Untrimmed Instax Mini</span><span>One-piece back</span></p></div><figure class="hero-figure"><img src="{front}" width="760" height="760" alt="Perforated Panel in stone gray, with twelve circular recesses and a deeply inset photograph" fetchpriority="high"><figcaption>Perforated Panel, shown in stone gray</figcaption></figure></section>'''
    s=s[:start]+hero+s[end:]
    s=s.replace('<span>Pick</span> <span>a</span> <span>pattern</span>','<span>Pick</span> <span>a</span> <span>structure</span>')
    s=s.replace('Compare front, angled and side views, switch on the photo outline to see what each opening covers, or open a frame for a closer look.','Compare front, angled and side views. Switch on the photo outline to see the full sheet behind the relief, or open a frame to inspect its back and exploded assembly.')
    cards=[]
    for f in frames:
        cards.append(f'''<article class="frame" data-id="{f['id']}" id="{f['slug']}"><button class="preview" type="button" data-open="{f['id']}" aria-label="Explore {f['title']}"><img src="{f['views']['Front']['src']}" width="760" height="760" loading="lazy" alt="{f['title']}, front view"><svg class="photo-outline" viewBox="0 0 760 760" aria-hidden="true"><path class="film-band" fill-rule="evenodd"></path><polygon class="film-edge"></polygon><polygon class="image-edge"></polygon></svg><span class="image-label">View details</span></button><div class="frame-copy"><p class="frame-id">{f['orientation'].title()}</p><h3><button type="button" data-open="{f['id']}">{f['title']}</button></h3><p class="dimensions">{' × '.join(str(x) for x in f['size'])} mm</p><a class="download" href="../downloads/#brutalist-{f['id']}">Download models</a></div></article>''')
    s=re.sub(r'<div class="catalog">.*?</div><p class="render-note">','<div class="catalog">'+''.join(cards)+'</div><p class="render-note">',s,flags=re.S)
    start=s.index('<section class="section fit"');end=s.index('<section class="section guide-callout"',start)
    sections=f'''<section class="section fit" id="how-it-fits"><div class="fit-copy"><h2 class="tiles"><span>A</span> <span>whole</span> <span>photo</span> <span>inside</span></h2><p>The architectural relief hides the white film border. Your whole Instax Mini sheet sits behind it, without trimming or folding.</p><p>Each design has one front and one integral back. The mounting rails, pegs and flexible retainers are already part of that back, so there are no extra rail pieces to assemble.</p><p>The glued back stays fixed when you change the photograph. Slide the sheet through the entry edge listed for your frame.</p><p><a class="text-link" href="../guide/">See the assembly &amp; care guide</a></p></div><figure><img src="{exploded}" width="760" height="760" loading="lazy" alt="Perforated Panel separated into its front, whole photograph and one-piece matching back"><figcaption>Two printed parts: front and integral back. The photograph slides between them.</figcaption></figure></section><section class="section" id="print-setup"><h2 class="tiles"><span>Print</span> <span>it</span> <span>in</span> <span>one</span> <span class="y">color</span></h2><div class="print-grid"><div><p>Try a matte stone gray for a concrete-like finish, or choose any single filament color. Its stepped surfaces and recesses create the light and shadow.</p><p>Each download contains a complete front and its matching one-piece back in STL and universal 3MF. Open either format in Bambu Studio or your preferred compatible slicer, choose your printer and filament, and keep the original size.</p><a class="button primary" href="../downloads/?collection=brutalist">Download models</a></div><dl class="specs"><div><dt>Printed parts</dt><dd>Front + one-piece back</dd></div><div><dt>Colors</dt><dd>One, your choice</dd></div><div><dt>Photo</dt><dd>Instax Mini, 86 × 54 mm</dd></div><div><dt>Magnets</dt><dd>Three, 6 × 3 mm</dd></div><div><dt>Formats</dt><dd>STL + universal 3MF</dd></div></dl></div><p class="guide-print-link"><a href="../guide/#printing">Opening models and printing the matching parts</a></p></section>'''
    s=s[:start]+sections+s[end:]
    s=s.replace('Kumiko Instax Frames','Brutalist Instax Frames').replace('Lattice frames for Instax Mini photos','Architectural frames for Instax Mini photos')
    s=re.sub(r'<p class="small estimate-note">.*?</p>','',s,flags=re.S)
    s=re.sub(r'<details class="detail-print">.*?</details>','',s,flags=re.S)
    write(WEB/'brutalist/index.html',s)
    js=(WEB/'kumiko/gallery.js').read_text().replace("const cutSrc=s=>s.replace(/\\.webp$/,'-cut.webp');","const cutSrc=s=>s;")
    js=js.replace("Rear:'Back'","Opposed:'Opposite angle',Rear:'Back'")
    js=js.replace('The lattice and frame hide the film border, leaving the picture in view.','The architectural relief conceals the film border.').replace('An angled view shows the raised lattice and the depth of the frame.','An angled view shows the relief and recessed picture opening.').replace('The front, photograph, matching back and magnets, separated to show how they fit together.','The front, whole photograph and one-piece back, separated to show how they fit together.')
    js=js.replace("const descriptions={Front:","const descriptions={Opposed:'An opposite angle shows the other side of the relief.',Front:")
    a=js.index("  $('#detail-specs').replaceChildren(");z=js.index('  const downloads=',a)
    js=js[:a]+"  $('#detail-specs').replaceChildren(specification('Photo entry (front view)',`${selectedFrame.loading[0].toUpperCase()+selectedFrame.loading.slice(1)} edge`),specification('Printed parts','Front + one-piece matching back'),specification('Filament colors','One, your choice'),specification('Magnets','Three, 6 × 3 mm'));\n"+js[z:]
    js=js.replace("render(downloads,'kumiko'","render(downloads,'brutalist'")
    write(WEB/'brutalist/gallery.js',js)
    # Reuse established layout mechanics; collection colors belong in fridge.css.
    write(WEB/'brutalist/style.css','@import url("../kumiko/style.css");\n')

def update_home(frames):
    p=WEB/'index.html';s=p.read_text().replace('in three collections: Rococo, Kumiko and Space Age','in four collections: Rococo, Kumiko, Space Age and Brutalist').replace('in three collections that have little in common','in four distinct collections').replace('<span>Three</span> <span>collections</span>','<span>Four</span> <span>collections</span>')
    start=re.search(r'<div class="cluster(?: cluster-four)?">',s).start();end=s.index('\n</div>',start)
    blocks=[]
    for family,name,path,position in [
        ('rococo','Rococo','media/cover-rococo-arch.webp','cluster-rococo'),
        ('kumiko','Kumiko','media/cover-kumiko-kagome.webp','cluster-kumiko'),
        ('space-age','Space Age','media/cover-space-age-visor.webp','cluster-space'),
        ('brutalist','Brutalist','media/cover-brutalist-panel.webp','cluster-brutalist')]:
        blocks.append(f'<a class="cluster-frame {position}" href="{family}/"><img class="stuck" src="{path}" width="760" height="760" alt="{name} frame"><span class="tile">{name}</span></a>')
    s=s[:start]+'<div class="cluster cluster-four">'+''.join(blocks)+s[end:]
    card=f'''<a class="panel panel-brutalist" href="brutalist/"><span class="handle" aria-hidden="true"></span><span class="pic"><img class="stuck" src="media/cover-brutalist-lintel.webp" alt="Coffered Lintel, a gray architectural frame" loading="lazy"></span><span class="tile name">Brutalist</span><p>Deep recesses, coffered panels and projecting slabs. Architectural relief in a single color.</p><span class="button">Explore Brutalist</span></a>'''
    s=re.sub(r'<a class="panel panel-brutalist".*?</a>','',s,flags=re.S)
    target=s.index('</div>',s.index('<div class="doors">'));s=s[:target]+card+s[target:]
    write(p,s)

def update_shared(frames):
    css=WEB/'fridge.css';s=css.read_text()
    s=s.split('/* Brutalist shares the fridge language;',1)[0].rstrip()+'\n'
    s+='''
/* Brutalist shares the fridge language; the slate enamel contrasts with stone relief. */
body.door-brutalist{--door-ink:#F5F4EC;--door-muted:#E1E7EA;--mag:#FFD43A;background:linear-gradient(100deg,#293B4A,#4A5D6A 32%,#384A59 68%,#263845)}
body.door .panel-brutalist{background:linear-gradient(100deg,#293B4A,#4A5D6A 32%,#384A59 68%,#263845);color:#F5F4EC}
body.door .doors{grid-template-columns:repeat(2,minmax(0,1fr))}
body.door .panel{min-height:570px}
body.door .panel .pic{height:300px}
body.door .panel p{max-width:400px}
body.door .cluster-four{aspect-ratio:1;max-width:580px;display:grid;grid-template-columns:1fr 1fr;gap:18px 20px;align-items:center}
body.door .cluster-four .cluster-frame{position:relative;inset:auto;width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;min-width:0}
body.door .cluster-four img{width:100%;height:230px;object-fit:contain}
body.door .cluster-four .tile{position:relative;display:inline-block;inset:auto;margin-top:6px;background:#16201E;transform:rotate(-2deg)}
body.door .cluster-four .cluster-rococo{transform:rotate(-4deg)}
body.door .cluster-four .cluster-kumiko{transform:rotate(3deg)}
body.door .cluster-four .cluster-space{transform:rotate(2deg)}
body.door .cluster-four .cluster-brutalist{transform:rotate(-2deg)}
body.door .cluster-four .cluster-rococo .tile{background:#8E1F2F}
body.door .cluster-four .cluster-kumiko .tile{background:#4F5B60}
body.door .cluster-four .cluster-space .tile{background:#0B6B65}
body.door .cluster-four .cluster-brutalist .tile{background:#384A59}
body.door-brutalist .catalog{grid-template-columns:repeat(3,minmax(0,1fr))}
body.door-brutalist .hero-figure img,body.door-brutalist .fit img{aspect-ratio:1;object-fit:contain}
body.door .collection-pack-list,body.door .color-notes{grid-template-columns:repeat(2,minmax(0,1fr))}
body.door .collection-pack-list:has(.collection-pack[hidden]){grid-template-columns:minmax(0,560px)}
body.door .download-card[hidden],body.door .collection-pack[hidden]{display:none}
body.door .format-note{font-size:14px;line-height:1.5;max-width:650px;margin-top:12px;color:inherit}
@media(max-width:760px){
 body.door .doors,body.door .collection-pack-list,body.door .color-notes{grid-template-columns:1fr}
 body.door .panel{min-height:530px;padding:26px}
 body.door .panel .pic{height:270px}
 body.door .cluster-four{gap:18px 12px;max-width:520px}
 body.door .cluster-four img{height:clamp(135px,40vw,215px)}
 body.door-brutalist .catalog{grid-template-columns:repeat(2,minmax(0,1fr))}
 body.door .collection-switcher a{min-height:36px;display:inline-flex;align-items:center;padding:7px 10px}
}
'''
    write(css,s)
    d=WEB/'downloads/index.html';s=d.read_text()
    s=s.replace('<option value="brutalist">Brutalist</option>','')
    s=s.replace('<option value="space-age">Space Age</option>','<option value="space-age">Space Age</option><option value="brutalist">Brutalist</option>')
    s=s.replace('STL + 3MF for other printers','STL + universal 3MF').replace('Don’t have a Bambu printer? Choose these files for other 3D printers and slicers. Includes universal 3MF and separate STL components at their original size.','For Bambu Studio and other compatible slicers. Includes universal 3MF and separate STL models at their original size. Brutalist uses this format: choose your printer and filament in your slicer.')
    s=s.replace('A small settings pack for the printer you select below.','For designs with Bambu projects, a small settings pack for the printer you select below.')
    s=s.replace('Choose Bambu Studio projects or STL + 3MF files for other printers.','Choose Bambu Studio projects where offered, or STL + universal 3MF models for your slicer.')
    cards=''.join(f'''<article class="download-card" id="brutalist-{f['id']}" data-family="brutalist"><img src="../brutalist/{f['views']['Front']['src']}" width="140" height="140" loading="lazy" alt="{f['title']}"><div><p class="eyebrow">Brutalist</p><h2>{f['title']}</h2><div data-download-family="brutalist" data-download-id="{f['id']}"></div></div></article>''' for f in frames)
    s=re.sub(r'<article class="download-card" id="brutalist-.*?</article>','',s,flags=re.S)
    s=s.replace('</div><section class="download-steps">',cards+'</div><section class="download-steps">')
    s=s.replace('For another slicer, start with the universal 3MF','For Brutalist or another slicer, start with the universal 3MF')
    s=s.replace('<ol><li>Open the Bambu 3MF as a project.', '<p>For Bambu Studio projects:</p><ol><li>Open the Bambu 3MF as a project.') if '<p>For Bambu Studio projects:</p>' not in s else s
    write(d,s)
    guide=WEB/'guide/index.html';s=guide.read_text();target='<section class="guide-section" id="printing">'
    s=re.sub(r'<p class="paper"><strong>Brutalist:</strong>.*?</p>','',s,flags=re.S)
    s=s.replace('Open the supplied 3MF as a project to retain its parts, material assignments and settings. For another printer, select its actual printer, nozzle and filament profiles, then re-slice. Print the matching back separately.',
        'Open a Bambu Studio project as a project to retain its parts, material assignments and settings. For STL or universal 3MF, import the models and choose your printer, nozzle and filament profiles in the slicer. Keep the original size and print the matching front and back separately.')
    s=s.replace('Colors in the renders are suggestions. Map the project’s filament slots to your own spools, then check the material preview before printing.',
        'Colors in the renders are suggestions. For models with color assignments, map the filament slots to your own spools and check the material preview before printing. Brutalist uses one color for both printed pieces.')
    if '<h3>Brutalist</h3>' not in s:
        pos=s.index('</div>',s.index('<div class="color-notes">'))
        s=s[:pos]+'<article><h3>Brutalist</h3><p>Use one filament color for the front and its integral back. Matte gray suggests concrete; choose any color you like. The mounting rails and retainers are already part of the back.</p><a href="../brutalist/#print-setup">Brutalist model formats</a></article>'+s[pos:]
    s=s.replace('<a href="../space-age/">Space Age</a></p>','<a href="../space-age/">Space Age</a><a href="../brutalist/">Brutalist</a></p>')
    write(guide,s)
    license=WEB/'license/index.html';s=license.read_text().replace('Rococo source files','Project source files');write(license,s)
    ns='{http://www.sitemaps.org/schemas/sitemap/0.9}';ET.register_namespace('',ns[1:-1]);p=WEB/'sitemap.xml';tree=ET.parse(p)
    if not any(x.text==BASE+'brutalist/' for x in tree.getroot().iter(ns+'loc')):
        ET.SubElement(ET.SubElement(tree.getroot(),ns+'url'),ns+'loc').text=BASE+'brutalist/'
    tree.write(p,encoding='utf-8',xml_declaration=True)
    # One consistent navigation, at the correct relative depth on every page.
    csshash=sha(css)[:12];jshash=sha(WEB/'downloads/downloads.js')[:12]
    for p in WEB.rglob('*.html'):
        rel=os.path.relpath(WEB,p.parent).replace(os.sep,'/');rel='' if rel=='.' else rel+'/'
        active='brutalist' if p.parent==WEB/'brutalist' else None
        nav='<nav class="collection-switcher" aria-label="Frame collections">'
        for path,label in [('', 'Instax Mini Frames'),('rococo/','Rococo'),('kumiko/','Kumiko'),('space-age/','Space Age'),('brutalist/','Brutalist'),('guide/','Assembly &amp; care'),('downloads/','Downloads')]:
            dest=WEB/path/'index.html';current=' aria-current="page"' if p==dest else ''
            nav+=f'<a href="{rel+path or "./"}"{current}>{label}</a>'
        nav+='</nav>'
        s=p.read_text();s=re.sub(r'<nav class="collection-switcher"[^>]*>.*?</nav>',nav,s,flags=re.S)
        s=re.sub(r'fridge.css\?v=[a-f0-9]+','fridge.css?v='+csshash,s)
        s=re.sub(r'downloads.js\?v=[a-f0-9]+','downloads.js?v='+jshash,s)
        def version_asset(match):
            path=(p.parent/match[2]).resolve()
            return match[1]+match[2]+'?v='+sha(path)[:12] if path.is_file() else match[0]
        s=re.sub(r'((?:src|href)=")([^"?]+\.(?:css|js))\?v=[a-f0-9]+',version_asset,s)
        write(p,s)

def brand_images(frames):
    # Compose existing, exact model renders; never invent product geometry.
    paths=[WEB/'media/cover-rococo-arch.webp',WEB/'media/cover-kumiko-kagome.webp',WEB/'media/cover-space-age-visor.webp',WEB/'media/cover-brutalist-panel.webp']
    names=['Rococo','Kumiko','Space Age','Brutalist'];colors=['#8E1F2F','#C9CFD2','#2DB5AB','#384A59']
    def font(n):
        p=Path('/System/Library/Fonts/Supplemental/Arial Bold.ttf')
        return ImageFont.truetype(str(p),n) if p.exists() else ImageFont.load_default(size=n)
    banner=Image.new('RGB',(1600,680),'#EDF1F0');d=ImageDraw.Draw(banner)
    d.text((54,30),'Proper frames for fridge photos.',font=font(49),fill='#16201E')
    d.text((56,99),'Four collections. Your printer, your colors.',font=font(25),fill='#39433F')
    for i,(name,color,path) in enumerate(zip(names,colors,paths)):
        x=35+395*i;d.rounded_rectangle((x,162,x+350,642),radius=4,fill=color)
        im=Image.open(path).convert('RGBA');im.thumbnail((312,350),Image.Resampling.LANCZOS)
        banner.paste(im,(x+(350-im.width)//2,188+(350-im.height)//2),im)
        box=d.textbbox((0,0),name,font=font(33));w=box[2]-box[0]
        d.rectangle((x+22,563,x+42+w,614),fill='white');d.text((x+32,569),name,font=font(33),fill='#16201E')
        thumb=banner.crop((x,162,x+350,642));thumb.save(ROOT/f'assets/readme/{slug(name)}.png')
    banner.save(ROOT/'assets/readme/banner.png')
    social=WEB/'media/collections-social.webp';banner.resize((1200,510),Image.Resampling.LANCZOS).save(social,quality=90,method=6)
    p=WEB/'index.html';s=p.read_text();s=re.sub(r'(<meta (?:property="og:image"|name="twitter:image") content=")[^"]+("\s*>)',lambda m:m[1]+BASE+'media/collections-social.webp'+m[2],s);write(p,s)
    p=ROOT/'README.md';s=p.read_text().replace('in three collections','in four collections').replace('A gold Rococo frame, a Kumiko lattice frame and an orange Space Age frame','Rococo, Kumiko, Space Age and gray Brutalist frames')
    start=s.index('| [Rococo]');end=s.index('\n\nThe galleries',start)
    table='| '+' | '.join(f'[{name}]({BASE}{slug(name)}/)' for name in names)+' |\n| '+ ' | '.join([':---:']*4)+' |\n| '
    table+=' | '.join(f'<a href="{BASE}{slug(name)}/"><img src="assets/readme/{slug(name)}.png" width="220" alt="{name} frame on its fridge door"></a>' for name in names)+' |\n| Carved flowers and curves | Geometric lattice | Rounded shells and bold colors | Architectural relief in one color |'
    s=s[:start]+table+s[end:]
    s=s.replace('Rococo and Kumiko have a matching back for every front.','Rococo, Kumiko and Brutalist have a matching back for every front. Brutalist uses universal STL/3MF models in one color, with its mounting rails integrated into one back piece.')
    extra=' Brutalist offers STL + universal 3MF, usable in Bambu Studio and other compatible slicers without a saved printer profile.'
    s=s.replace(extra,'')
    s=s.replace('Choose your own printer, filament and plate, arrange the parts and re-slice.','Choose your own printer, filament and plate, arrange the parts and re-slice.'+extra)
    write(p,s)

if __name__=='__main__': main()
