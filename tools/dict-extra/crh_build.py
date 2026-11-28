#!/usr/bin/env python3
"""Construiește dict-extra/crh/crh.dic (tătară crimeeană, alfabet latin).

Surse (vezi dict-extra/crh/SOURCE.md):
  A. analizorul morfologic apertium-crh (GPL-3.0), compilat cu crh_compile_fst.py
  B. localizarea Firefox «crh» (mozilla-l10n/firefox-l10n, MPL-2.0)
  C. localizarea MediaWiki «crh-latn» (GPL-2.0-or-later), luată cu fetch_mediawiki_i18n.py
  D. propozițiile Tatoeba «crh» din Helsinki-NLP/Tatoeba-Challenge data/test (CC BY 2.0 FR)
  E. eșantion Wikipedia crh (InputNeuron/langcat train2/crh.txt, text Wikipedia CC BY-SA 3.0)
  F. liste de cuvinte: Wikționar (iwsfutcmd/wiktionary_extract wordlists/crh, CC BY-SA) și
     huggingface/fineweb-2 wordlists-0.85/crh_Latn.txt (Apache-2.0) – intră direct
  V. texte folosite NUMAI ca filtru de frecvență pentru formele generate de A
     (apertium-crh/texts, prosvita/QIRIMTATARTILI *.crh.md); niciun cuvânt nu intră
     în dicționar doar pentru că apare în ele.
Reguli de includere:
  1. cuvânt din B–F acceptat de A               -> inclus (orice frecvență)
  2. cuvânt din B–F neacceptat de A             -> inclus dacă apare de >= MINF ori,
     e scris numai cu alfabetul crh și nu e cuvânt englezesc (dict/en.dic, doar citire)
  3. cuvânt din V acceptat de A                   -> inclus (forma e generată de A)
  4. forme generate de A: pentru fiecare lemă din lexiconul apertium, cele mai frecvente
     șabloane de flexiune ale clasei sale (șabloane învățate din analiza B–F+V).
UDHR «crh» (textul de test) NU este folosit.

Folosire: PYTHONPATH=<shim> python3 crh_build.py <cfg.json>
"""
import sys, os, re, json, glob, collections
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *
import hfst

cfg = json.load(open(sys.argv[1]))
MINF = cfg.get('min_freq', 3)
ALPHA = set("abcçdefgğhıijklmnñoöpqrsştuüvyzâ" + "abcçdefgğhıijklmnñoöpqrsştuüvyzâ".upper() + "İI-'")

def crh_lower(s):
    return s.replace('I', 'ı').replace('İ', 'i').lower()

# ---------- corpus ----------
def ftl_values(path):
    for line in open(path, encoding='utf8', errors='replace'):
        if line.startswith('#') or not line.strip():
            continue
        m = re.match(r'\s*\.?[\w-]+\s*=\s*(.*)$', line)
        if m:
            if re.match(r'\s*\.(accesskey|key|commandkey)\b', line) or re.search(r'(accesskey|commandkey|\.key)\s*=', line.split('=')[0] + '='):
                continue
            yield m.group(1)
        elif line[0] in ' \t':
            t = line.strip()
            if t.startswith('[') or t.startswith('*['):
                t = t.split(']', 1)[-1]
            if not t.startswith('}') and not t.endswith('->'):
                yield t

def prop_values(path):
    for line in open(path, encoding='utf8', errors='replace'):
        if line.lstrip().startswith(('#', '!')) or '=' not in line:
            continue
        k, v = line.split('=', 1)
        if re.search(r'(accesskey|commandkey|\.key)\s*$', k, re.I):
            continue
        yield v

def count(texts):
    c = collections.Counter()
    for t in texts:
        c.update(tokens(clean_markup(t)))
    return c

src = {}
ff = []
for root, _, files in os.walk(cfg['firefox']):
    for fn in files:
        p = os.path.join(root, fn)
        if fn.endswith('.ftl'): ff.extend(ftl_values(p))
        elif fn.endswith('.properties'): ff.extend(prop_values(p))
src['firefox'] = count(ff)
mw = []
for p in glob.glob(os.path.join(cfg['mw_dir'], '*.json')) + glob.glob(os.path.join(cfg['mw_core'], '**', 'crh-latn.json'), recursive=True):
    mw.extend(mw_json_messages(p))
src['mediawiki'] = count(mw)
tat = set()
for p in glob.glob(os.path.join(cfg['tatoeba'], '*crh*', 'test.txt')):
    for line in open(p, encoding='utf8'):
        f = line.rstrip('\n').split('\t')
        if len(f) >= 4:
            s = f[2] if f[0].startswith('crh') else f[3]
            if not re.search(r'[Ѐ-ӿ]', s):
                tat.add(s)
src['tatoeba'] = count(sorted(tat))
wk = []
for p in cfg.get('wiki_text', []):
    wk.append(open(p, encoding='utf8', errors='replace').read())
src['wikipedia'] = count(wk)
lex = collections.Counter()
for p in cfg.get('lexicon_lists', []):
    for line in open(p, encoding='utf8'):
        for t in tokens(nfc(line.split('\t')[0]).replace('\u0301', '')):
            lex[t] = max(lex[t], MINF)        # liste de cuvinte (Wikționar, fineweb-2): intră direct
src['lexicons'] = lex
val = []
for p in cfg['validation_files']:
    for q in glob.glob(p, recursive=True):
        val.append(open(q, encoding='utf8', errors='replace').read())
valc = count(val)
for k, c in src.items():
    print(k, 'tokens', sum(c.values()), 'types', len(c), file=sys.stderr)
print('validation tokens', sum(valc.values()), 'types', len(valc), file=sys.stderr)

direct = collections.Counter()
for c in src.values():
    direct.update(c)

# ---------- analizor ----------
ist = hfst.HfstInputStream(cfg['fst']); gen = ist.read(); ist.close()   # analiză:suprafață
ana = hfst.HfstTransducer(gen); ana.invert(); ana.minimize()
ana.convert(hfst.ImplementationType.HFST_OL_TYPE)   # căutare rapidă
gen.convert(hfst.ImplementationType.HFST_OL_TYPE)
EPS = '@_EPSILON_SYMBOL_@'
cache = {}
def analyses(w):
    if w not in cache:
        r = set()
        for cand in {w, crh_lower(w), crh_lower(w[0]) + w[1:]}:
            for a in ana.lookup(cand):
                r.add((cand, a[0].replace(EPS, '')))
        cache[w] = r
    return cache[w]

english = set()
if cfg.get('en_dic'):
    for l in open(cfg['en_dic'], encoding='utf8', errors='replace'):
        english.add(l.split('/')[0].strip().lower())

out = set(); stats = collections.Counter()
templ = collections.Counter()          # (clasa, șablon) -> frecvență
def note_templates(w, c):
    for surf, a in analyses(w):
        m = re.match(r'^([^<+]+)((?:<[^>]+>)+)(.*)$', a)
        if not m: continue
        lemma, tags, rest = m.groups()
        tl = re.findall(r'<[^>]+>', tags)
        if tl[0] in ('<n>', '<adj>', '<adv>', '<num>'): head, tail = tl[0], ''.join(tl[1:])
        elif tl[0] in ('<v>', '<np>') and len(tl) > 1: head, tail = tl[0] + tl[1], ''.join(tl[2:])
        else: continue
        templ[(head, tail + rest)] += c

def ok_alpha(w):
    return all(ch in ALPHA for ch in w) and not w.startswith(('-', "'")) and not w.endswith(('-', "'"))

for w, c in direct.items():
    if not ok_alpha(w) or len(w) > 40: stats['direct_bad_alpha'] += 1; continue
    a = analyses(w)
    if a:
        out.update(s for s, _ in a); stats['direct_fst'] += 1; note_templates(w, c)
    elif c >= MINF and len(w) >= 2 and not (w.isupper() and len(w) > 1) and (len(w) < 3 or (crh_lower(w) not in english and w.lower() not in english)):
        out.add(w); stats['direct_freq'] += 1
    else:
        stats['direct_rejected'] += 1
for w, c in valc.items():
    if not ok_alpha(w): continue
    a = analyses(w)
    if a:
        out.update(s for s, _ in a); stats['validated_fst'] += 1; note_templates(w, c)
direct_out = fold_initial(collections.Counter({w: 1 for w in out}))
out = set(direct_out)
print(dict(stats), 'after corpus stage', len(out), file=sys.stderr)

# ---------- generare din lexicon ----------
CLASS_HEAD = {'N1': '<n>', 'N5': '<n>', 'A1': '<adj>', 'A3': '<adj>', 'A2': '<adj>', 'A4': '<adj>', 'ADV': '<adv>',
              'V-TV': '<v><tv>', 'V-IV': '<v><iv>', 'V-TV-AR': '<v><tv>', 'V-IV-AR': '<v><iv>', 'V-TD': '<v><tv>',
              'NP-TOP': '<np><top>', 'NP-ANT-M': '<np><ant>', 'NP-ANT-F': '<np><ant>', 'NP-COG-OV': '<np><cog>',
              'NP-COG-MF': '<np><cog>', 'NP-AL': '<np><al>'}
LIMITS = cfg.get('template_limits', {})
lemmas = collections.defaultdict(set)
for line in open(cfg['lexc'], encoding='utf8'):
    line = line.split('!')[0]
    m = re.match(r'^\s*([^\s:;<>]+)(?::[^\s;]*)?\s+([A-Z0-9-]+)\s*;', line)
    if m and m.group(2) in CLASS_HEAD:
        lemmas[CLASS_HEAD[m.group(2)]].add(m.group(1).replace('%', ''))
bytempl = collections.defaultdict(list)
for (head, tail), c in templ.items():
    bytempl[head].append((c, tail))
gen_n = 0; used = {}
for head, ls in lemmas.items():
    cands = sorted(bytempl.get(head, []), reverse=True)
    if head.startswith('<np>') and not cands:
        cands = sorted(bytempl.get('<np><top>', []), reverse=True)
    lim = LIMITS.get(head, LIMITS.get('default', 30))
    tails = [t for c, t in cands if c >= cfg.get('template_min', 2)][:lim]
    used[head] = (len(ls), len(tails), len(cands))
    for lemma in ls:
        for tail in tails:
            for r in gen.lookup(lemma + head + tail):
                s = r[0].replace(EPS, '')
                if s and ' ' not in s and ok_alpha(s) and s not in out:
                    out.add(s); gen_n += 1
print('lemmas/templates used', used, 'generated new', gen_n, file=sys.stderr)
n = write_dic(cfg['out_dic'], out)
json.dump({'stats': dict(stats), 'sources': {k: [sum(c.values()), len(c)] for k, c in src.items()},
           'validation': [sum(valc.values()), len(valc)], 'templates': {k: list(v) for k, v in used.items()},
           'generated_new': gen_n, 'entries': n}, open(cfg['out_dic'] + '.stats.json', 'w'), indent=1)
print('entries', n, file=sys.stderr)
