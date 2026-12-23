"""Incremental diner build. Cache input and output digests outside the web root."""
from pathlib import Path
import hashlib
import json
import os
import shutil
import subprocess
import sys
import time

os.chdir(Path(__file__).resolve().parent)
cache = Path('.diner')
cache.mkdir(exist_ok=True)
dist = Path('dist')
verbose = os.getenv('V') == '1'


def check():
    if subprocess.check_output(['node', '-p', 'process.versions.node'], text=True).strip() != Path('.node-version').read_text().strip():
        sys.exit('Use Node ' + Path('.node-version').read_text().strip())
    lock = json.loads(Path('package-lock.json').read_text())['packages']
    for group in ['dependencies', 'devDependencies']:
        for name in lock[''][group]:
            path = Path('node_modules') / name
            if not (path/'package.json').exists() or json.loads((path/'package.json').read_text())['version'] != lock[str(path)]['version']:
                sys.exit(f'{name} missing or differs from lockfile. Run make setup.')
    from importlib.metadata import version
    if sys.version_info[:2] != (3, 13) or 'numpy=='+version('numpy') != Path('requirements.txt').read_text().strip():
        sys.exit('Use Python 3.13 and the pinned NumPy. Run make setup.')


def run(name, *commands):
    start = time.monotonic()
    log = cache/(name+'.log')
    with log.open('w') as stream:
        for command in commands:
            result = subprocess.run(command, stdout=stream, stderr=subprocess.STDOUT)
            if result.returncode:
                print('\n'.join(log.read_text().splitlines()[-25:]), file=sys.stderr)
                sys.exit(f'{name} failed. See {log}')
    if verbose:
        print(log.read_text().rstrip())
    print(f'{name} passed in {time.monotonic()-start:.1f}s')


def digest(paths):
    h = hashlib.sha256()
    for path in sorted(map(Path, paths)):
        h.update(str(path).encode()+b'\0')
        h.update(hashlib.sha256(path.read_bytes()).digest())
    return h.hexdigest()


def build(force):
    dist.mkdir(exist_ok=True)
    manifest = cache/'build.json'
    old = json.loads(manifest.read_text()) if manifest.exists() else {}
    assets = [p for p in Path('assets').rglob('*') if p.is_file() and p.name not in ('frames.json','.DS_Store')]
    copies = {dist/p.relative_to('assets'):p for p in assets}
    copies[dist/'study/inertia.js'] = Path('inertia.mjs')
    for dest, src in copies.items():
        if force or not dest.exists() or src.read_bytes() != dest.read_bytes():
            dest.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(src,dest)
    for obsolete in set(old.get('static',[]))-set(map(str,copies)):
        if Path(obsolete).resolve().is_relative_to(dist.resolve()):
            Path(obsolete).unlink(missing_ok=True)
    state = {'static':sorted(map(str,copies))}
    def stage(name, inputs, outputs, *commands):
        fingerprint = digest([*inputs,'diner.py','package-lock.json'])
        previous = old.get(name,{})
        if force or previous.get('inputs') != fingerprint or not all(p.is_file() for p in outputs) or digest(outputs) != previous.get('outputs'):
            if name == 'geometry':
                shutil.copyfile('assets/frames.json','dist/frames.json')
            run(name,*commands)
        else:
            print(name+' cached')
        state[name] = {'inputs':fingerprint,'outputs':digest(outputs)}
    frames = json.loads(Path('assets/frames.json').read_text())
    ids = [f'{i+1:02}' for i in range(len(frames))]
    shared = Path('../shared-backs')
    inputs = ['assets/frames.json','requirements.txt','build-parts.mjs','slice.py','motion-mesh.mjs','finish-preview.mjs',
              '../../tools/mesh_io.py','../../tools/back_registry.py','../../tools/verify_shared_backs.py',
              '../../website/casting/Gravity-Casting-Kit.zip',shared/'standard/Back.3mf',
              *(shared/f'space-age/R{i}-Front.3mf' for i in ids)]
    generated = ['frames.json','cast.zip',*(f'kits/{f["key"]}-kit.zip' for f in frames),
                 *(f'mold-{k}.bin' for k in 'cavity lid solid overflow plate stop pin'.split())]
    for i in ids+['back']:
        generated.extend([i+'.bin','paths/'+i+'.bin','motion/'+i+'.idx'])
    stage('geometry',inputs,[dist/p for p in generated],['node','build-parts.mjs','../..'],
          ['python3','slice.py','--back'],['python3','slice.py'],['node','motion-mesh.mjs'],['node','finish-preview.mjs'])
    for name, entry, target, flags in [('worker','kit-worker.js','kit-worker.js',[]),
          ('scene','study-counter.js','study/counter.js',['--format=esm','--define:HALO=true','--define:ULTRA=true'])]:
        meta = cache/(name+'.json')
        deps = list(json.loads(meta.read_text())['inputs']) if meta.exists() else []
        deps = [p for p in deps if not p.startswith('node_modules/') and Path(p).exists()]
        stage(name,[entry,*deps],[dist/target,meta],['node_modules/.bin/esbuild',entry,'--bundle','--minify',
              '--outfile=dist/'+target,'--metafile='+str(meta),*flags])
        deps = [p for p in json.loads(meta.read_text())['inputs'] if not p.startswith('node_modules/')]
        state[name]['inputs'] = digest([entry,*deps,'diner.py','package-lock.json'])
    manifest.write_text(json.dumps(state,sort_keys=True))
    size = (dist/'study/counter.js').stat().st_size
    print(f'Scene {size/1024:.1f} KiB ({size-707524:+d} bytes vs v41)')
    if size > 780000:
        print('Warning: scene exceeds 780 kB',file=sys.stderr)


if __name__ == '__main__':
    check()
    action = sys.argv[1]
    if action == 'doctor':
        print('Node, npm dependencies, Python and NumPy match')
    elif action == 'test':
        run('tests',['bash','verify.sh'],['python3','release.py','test'])
    elif action in ('build','rebuild'):
        build(action == 'rebuild')
    else:
        sys.exit('Unknown action')
