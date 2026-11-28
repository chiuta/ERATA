"""Funcții comune pentru construirea dicționarelor derivate (crh, rmy, rue).
Doar biblioteca standard Python. Vezi SOURCE.md din fiecare dict-extra/<cod>/."""
import json, os, re, collections, unicodedata

URL_RE = re.compile(r'(?:https?://|www\.|mailto:)\S+|\S+@\S+\.\S+|\b[\w.-]+\.(?:org|com|net|html?|php|js|css|json|png|jpg|svg)\b', re.I)
WORD_RE = re.compile(r"[^\W\d_]+(?:[-'’ʼ][^\W\d_]+)*")

def nfc(s):
    return unicodedata.normalize('NFC', s)

def clean_markup(s):
    """Scoate cod/markup din mesaje de interfață (MediaWiki, Fluent, .properties, DTD)."""
    s = nfc(s)
    s = URL_RE.sub(' ', s)
    s = re.sub(r'<[^>]*>', ' ', s)                      # HTML / taguri
    s = re.sub(r'&[#\w]+;', ' ', s)                     # entități
    s = re.sub(r'\{\{\s*[#A-Za-z_]+\s*:', ' ', s)        # {{PLURAL: {{GENDER: {{#if:
    s = re.sub(r'\{\s*[-$\w.]+(?:\([^)]*\))?\s*\}', ' ', s)  # { $var }, { -brand }, {0}
    s = re.sub(r'\[\[(?:[^\]|]*:)[^\]|]*\|?', ' ', s)    # [[Special:Foo|
    s = re.sub(r'\$\w+|%\d*\$?[sdSD@]|%\(\w+\)s|\\[ntr]', ' ', s)
    s = re.sub(r'\b\w*[_/\\=]\w*\b', ' ', s)             # identificatori, căi
    s = re.sub(r'\b[^\W\d_]*\d\w*\b', ' ', s)            # jetoane cu cifre
    return s

def tokens(s):
    """Cuvinte (litere, cu cratimă/apostrof intern). Apostroful e unificat la '."""
    for m in WORD_RE.finditer(s):
        yield m.group(0).replace('’', "'").replace('ʼ', "'")

def mw_json_messages(path):
    try:
        d = json.load(open(path, encoding='utf8'))
    except Exception:
        return
    if not isinstance(d, dict):
        return
    for k, v in d.items():
        if k.startswith('@'):
            continue
        if isinstance(v, str):
            yield v
        elif isinstance(v, dict):
            for x in v.values():
                if isinstance(x, str):
                    yield x
        elif isinstance(v, list):
            for x in v:
                if isinstance(x, str):
                    yield x

def fold_initial(counter, min_ratio=1.0):
    """Unește «Cuvânt» cu «cuvânt» când forma cu minusculă există (majusculă de început
    de propoziție). Rămân cu majusculă doar cuvintele văzute numai așa (nume proprii)."""
    out = collections.Counter()
    for w, c in counter.items():
        lw = w[0].lower() + w[1:]
        if w != lw and w[1:] == w[1:].lower() and counter.get(lw, 0) > 0:
            out[lw] += c
        else:
            out[w] += c
    return out

def write_dic(path, words):
    ws = sorted(set(words))
    with open(path, 'w', encoding='utf8', newline='\n') as f:
        f.write(f'{len(ws)}\n')
        for w in ws:
            f.write(w + '\n')
    return len(ws)

def load_wordset_dic(path):
    """Citește un .dic simplu (fără afixe) ca mulțime."""
    with open(path, encoding='utf8') as f:
        next(f)
        return {l.rstrip('\n').split('/')[0] for l in f if l.strip()}
