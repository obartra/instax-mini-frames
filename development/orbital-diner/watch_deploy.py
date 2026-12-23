"""Local, opt-in watcher for explicit, content-bound private study releases."""
import fcntl
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import time
import uuid

from release import ROOT, FILES, BUNDLE, pack, read_bundle

CACHE = ROOT/'.diner'
REQUEST = CACHE/'deploy-request.json'
STATUS = CACHE/'deploy-status.json'


def write(path, data):
    temp = path.with_suffix('.'+uuid.uuid4().hex+'.tmp')
    temp.write_text(json.dumps(data)+'\n')
    temp.replace(path)


def fingerprint(files):
    v = int(re.search(rb'build:(\d+),initial',files['study.html'])[1])
    sha = hashlib.sha256()
    for name in FILES:
        sha.update(hashlib.sha256(files[name]).digest())
    return {'version':v,'digest':sha.hexdigest()}


def current():
    return fingerprint({name:(ROOT/'dist'/name).read_bytes() for name in FILES})


def queue():
    request = dict(current(),id=uuid.uuid4().hex)
    write(REQUEST,request)
    print(f"Queued v{request['version']} for the private study")


def process(request):
    target = current()
    if request != dict(target,id=request['id']):
        raise ValueError('Request differs from build. Run make request-deploy again.')
    if STATUS.exists():
        last = json.loads(STATUS.read_text())
        if last.get('id')==request['id']:
            return
        if last.get('published',0)>=target['version']:
            print('Skipping duplicate or older release',flush=True)
            return
    else:
        last = {}
    status = dict(request,published=last.get('published',0),state='testing')
    write(STATUS,status)
    try:
        print(f"Testing v{target['version']}",flush=True)
        subprocess.run(['make','-j1','visual'],check=True)
        if json.loads(REQUEST.read_text())!=request or current()!=target:
            raise ValueError('Build or request changed during testing')
        pack()
        if fingerprint(read_bundle())!=target:
            raise ValueError('Packaged assets differ from request')
        status.update(state='publishing')
        write(STATUS,status)
        print('Publishing private study',flush=True)
        subprocess.run(['bash','publish.sh'],check=True)
        status.update(state='verified',published=target['version'])
    except BaseException:
        status.update(state='stopped')
        raise
    finally:
        write(STATUS,status)


def watch():
    with (CACHE/'watch.lock').open('a') as lock:
        try:
            fcntl.flock(lock,fcntl.LOCK_EX|fcntl.LOCK_NB)
        except BlockingIOError:
            sys.exit('A deployment watcher is already running')
        print('Watching private study requests. Ctrl-C stops the watcher.',flush=True)
        seen = None
        while True:
            try:
                if REQUEST.exists():
                    raw = REQUEST.read_bytes()
                    if raw!=seen:
                        seen=raw
                        process(json.loads(raw))
            except (OSError,ValueError,KeyError,TypeError,subprocess.CalledProcessError,SystemExit) as error:
                print(f'Deploy stopped. {error} Run make request-deploy to retry.',flush=True)
            time.sleep(1)


if __name__=='__main__':
    os.chdir(ROOT)
    CACHE.mkdir(exist_ok=True)
    if sys.argv[1:]==['request']:
        queue()
    elif sys.argv[1:]==['watch']:
        try:
            watch()
        except KeyboardInterrupt:
            print('Watcher stopped')
    else:
        sys.exit('Expected request or watch')
