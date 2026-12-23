"""Pack and verify the study overlay. Never upload, log or persist credentials."""
from getpass import getpass
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys
import tarfile
from urllib.request import Request, build_opener, HTTPRedirectHandler
import zipfile

ROOT = Path(__file__).resolve().parent
SITE = 'https://orbital-workshop-os-3d.obartra.chatgpt.site'
FILES = ('study.html','study/view.js','study/projection.css','study/counter.js')
BUNDLE = ROOT/'.diner/study.zip'


def require(condition, message):
    if not condition:
        raise SystemExit(message)


def pack():
    BUNDLE.parent.mkdir(exist_ok=True)
    data = {n:(ROOT/'dist'/n).read_bytes() for n in FILES}
    build = re.search(rb'build:(\d+),initial',data['study.html'])[1].decode()
    for parent, child in [('study.html','view.js'),('study.html','projection.css'),('study/view.js','counter.js')]:
        require(f'{child}?v={build}'.encode() in data[parent], 'Stale cache key for '+child)
    with zipfile.ZipFile(BUNDLE,'w') as z:
        for name, payload in data.items():
            z.writestr(zipfile.ZipInfo(name),payload,compress_type=zipfile.ZIP_DEFLATED)
    print(f'v{build} study overlay, {len(data)} files, {BUNDLE.stat().st_size:,} bytes')


def read_bundle():
    with zipfile.ZipFile(BUNDLE) as z:
        require(sorted(z.namelist()) == sorted(FILES),'Unexpected or duplicate ZIP path')
        data = {name:z.read(name) for name in FILES}
        # The site root and existing study bookmarks use the same verified bytes.
        require(b'class="visitor"' in data['study.html'], 'Missing visitor build')
        return dict(data, **{'index.html': data['study.html']})


def apply(root, data):
    root = root.resolve()
    def git(*args):
        return subprocess.check_output(['git','-C',str(root),*args])
    require(not git('status','--porcelain'),'Start with a clean checkout')
    for n in data:
        p = root/'dist'/n
        require(p.is_file() and p.resolve()==p, 'Unsafe or missing path '+n)
    changed = {n for n in data if (root/'dist'/n).read_bytes()!=data[n]}
    for n in changed:
        (root/'dist'/n).write_bytes(data[n])
    require(set(git('diff','--name-only').decode().splitlines())=={'dist/'+n for n in changed},'Unexpected diff')
    print(f'{len(changed)} changed, {len(data)-len(changed)} unchanged')


def matches(name, expected, actual):
    if actual==expected:
        return True
    if name not in ('study.html','index.html') or expected.count(b'</body>')!=1:
        return False
    i=expected.index(b'</body>')
    if not actual.startswith(expected[:i]) or not actual.endswith(expected[i:]):
        return False
    extra=actual[i:len(actual)-len(expected)+i]
    return (extra.startswith(b'<script>') and extra.endswith(b'</script>')
            and extra.lower().count(b'<script')==extra.lower().count(b'</script>')==1
            and b'__CF$cv$params' in extra and b'challenge-platform' in extra)


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self,*args):
        return None


def live(data):
    # Hidden pipe from the Sites workflow. Never pass tokens in arguments.
    raw = getpass('Ready for private verification JSON (hidden). ') if sys.stdin.isatty() else sys.stdin.readline()
    token=json.loads(raw)['token']
    headers={'OAI-Sites-Authorization':'Bearer '+token,'Cache-Control':'no-cache'}
    client=build_opener(NoRedirect)
    for name,expected in data.items():
        route={'study.html':'study','index.html':''}.get(name,name)
        url=SITE+'/'+route+'?check='+hashlib.sha256(expected).hexdigest()[:16]
        with client.open(Request(url,headers=headers),timeout=30) as response:
            require(response.status==200 and matches(name,expected,response.read()),'Live mismatch '+name)
    (ROOT/'.diner/live.sha256').write_text(hashlib.sha256(BUNDLE.read_bytes()).hexdigest())
    print('Verified visitor entrance and study files')


def archive(path,data):
    with tarfile.open(path) as t:
        for n,b in data.items():
            items=[m for m in t if m.name.removeprefix('./')=='dist/'+n]
            require(len(items)==1 and items[0].isfile() and t.extractfile(items[0]).read()==b,'Archive mismatch '+n)
    print('Verified deployment archive')


if __name__=='__main__':
    action=sys.argv[1]
    if action=='pack':
        pack()
    elif action=='apply':
        apply(Path(sys.argv[2]),read_bundle())
    elif action=='live':
        live(read_bundle())
    elif action=='archive':
        archive(sys.argv[2],read_bundle())
    elif action=='test':
        cf=b'<script>__CF$cv$params challenge-platform</script>'
        html=b'<body>test</body>'
        for extra, ok in [(b'',True),(cf,True),(cf+cf,False),(b'<script>unexpected</script>',False)]:
            require(matches('study.html',html,html.replace(b'</body>',extra+b'</body>'))==ok,'HTML check failed')
        require(not matches('study.html',html,html.upper()),'HTML mismatch passed')
        require(not matches('view.js',html,html.replace(b'</body>',cf+b'</body>')),'JS mismatch passed')
    else:
        sys.exit('Expected pack, apply, archive, live or test')
