#!/usr/bin/env python3
"""Descarcă fișierele de localizare MediaWiki (translatewiki.net) pentru o limbă
din toate depozitele organizației GitHub „wikimedia” (nucleu, extensii, skinuri, biblioteci).

Folosire: python3 fetch_mediawiki_i18n.py <cod-fișier> <dir-ieșire>
   ex.:   python3 fetch_mediawiki_i18n.py rue /tmp/dl/mw-i18n/rue
Găsește fișierele cu API-ul de căutare GitHub (filename:<cod>.json org:wikimedia),
le ia de pe raw.githubusercontent.com la commit-ul raportat de căutare și scrie
MANIFEST.tsv (depozit, cale, commit, octeți). Fără date personale în cereri.
"""
import json, os, sys, time, urllib.request, urllib.parse, re, hashlib

code, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
UA = {'User-Agent': 'dict-builder', 'Accept': 'application/vnd.github+json'}

def get(url, raw=False, tries=4):
    for i in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=40) as r:
                b = r.read()
                return b if raw else json.loads(b)
        except Exception as e:
            err = e
            time.sleep(8 * (i + 1))
    raise err

items = {}
# căutarea întoarce cel mult 1000 de rezultate; împărțim pe intervale de mărime
for size in ('<300', '300..800', '800..2000', '2000..6000', '>6000'):
    page = 1
    while page <= 10:
        q = urllib.parse.quote(f'filename:{code}.json org:wikimedia size:{size}')
        d = get(f'https://api.github.com/search/code?q={q}&per_page=100&page={page}')
        its = d.get('items', [])
        for it in its:
            if os.path.basename(it['path']) != f'{code}.json':
                continue
            ref = urllib.parse.parse_qs(urllib.parse.urlparse(it['url']).query).get('ref', ['HEAD'])[0]
            items[(it['repository']['full_name'], it['path'])] = ref
        print(size, page, len(its), d.get('total_count'), file=sys.stderr)
        if len(its) < 100:
            break
        page += 1
        time.sleep(7)
    time.sleep(7)

man = open(os.path.join(out, 'MANIFEST.tsv'), 'w', encoding='utf8')
n = 0
for (repo, path), ref in sorted(items.items()):
    fn = os.path.join(out, re.sub(r'[^A-Za-z0-9._-]', '_', repo + '__' + path))
    if not os.path.exists(fn):
        try:
            b = get(f'https://raw.githubusercontent.com/{repo}/{ref}/{urllib.parse.quote(path)}', raw=True)
        except Exception as e:
            print('FAIL', repo, path, e, file=sys.stderr); continue
        open(fn, 'wb').write(b)
    man.write(f'{repo}\t{path}\t{ref}\t{os.path.getsize(fn)}\n'); n += 1
man.close()
print('files', n, file=sys.stderr)
