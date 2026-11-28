#!/usr/bin/env python3
"""Constructor generic de dicționar-listă din surse libere (folosit pentru rue și rmy).

Folosire: python3 corpus_build.py <cfg.json>
cfg: {"alphabet": "...litere mici...", "latin": bool, "min_freq": 2, "en_dic": cale|null,
      "out_dic": ..., "holdout": {"path": fișier, "every": 5} (opțional),
      "sources": [{"label":..., "type": "wordlist|freqlist|mw|text|tatoeba|giella", "path": ..., ...}]}
Tipuri de surse:
  wordlist  – listă de cuvinte curatoriată (prima coloană); intră integral (după filtrul de alfabet)
  freqlist  – listă de frecvențe publicată ca date lexicale (unilex); intră integral
  mw        – mesaje MediaWiki (*.json; "path" poate fi listă de glob-uri)        } text: se numără
  text      – text simplu (liniile-URL sunt scoase)                                } aparițiile; intră
  tatoeba   – fișiere test.txt din Tatoeba-Challenge, coloana limbii "lang"        } formele cu
  giella    – XML din giellalt/corpus-* (doar documente cu <availability><free/>)  } frecvență >= min_freq
Formele din texte care sunt deja într-o listă intră indiferent de frecvență.
Opțiuni pe sursă: "min_freq" (prag propriu, ex. 1 pentru propoziții revizuite), "en_filter": true
(cuvintele văzute numai în asemenea surse și aflate în dict/en.dic sunt respinse).
Dacă "holdout" e dat, fiecare a N-a propoziție Tatoeba e scoasă din construcție și scrisă în fișierul de test.
"""
import sys, os, re, json, glob, collections
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *

cfg = json.load(open(sys.argv[1]))
MINF = cfg.get('min_freq', 2)
low = cfg['alphabet']
ALPHA = set(low + low.upper() + "-'")
def ok(w):
    return bool(w) and all(c in ALPHA for c in w) and w[0] not in "-'" and w[-1] not in "-'" and len(w) <= 40
def prep(s):
    return nfc(s.replace('́', '').replace('­', ''))
def paths(p):
    out = []
    for q in ([p] if isinstance(p, str) else p):
        out.extend(sorted(glob.glob(q, recursive=True)))
    return out

lists = {}; texts = {}; stats = {}
hold = []
for s in cfg['sources']:
    lab, typ = s['label'], s['type']
    if typ in ('wordlist', 'freqlist'):
        ws = set()
        for p in paths(s['path']):
            for line in open(p, encoding='utf8'):
                if line.startswith('#') or line.startswith('Form\t'): continue
                for t in tokens(prep(line.rstrip('\n').split('\t')[0])):
                    if ok(t): ws.add(t)
        lists[lab] = ws; stats[lab] = {'type': typ, 'forms': len(ws)}
        continue
    c = collections.Counter(); raw = []
    if typ == 'mw':
        for p in paths(s['path']): raw.extend(mw_json_messages(p))
    elif typ == 'text':
        for p in paths(s['path']): raw.append(open(p, encoding='utf8', errors='replace').read())
    elif typ == 'tatoeba':
        sent = set()
        for p in paths(s['path']):
            for line in open(p, encoding='utf8'):
                f = line.rstrip('\n').split('\t')
                if len(f) >= 4:
                    if f[0].split('_')[0] == s['lang']: sent.add(f[2])
                    if f[1].split('_')[0] == s['lang']: sent.add(f[3])
        sent = sorted(sent)
        if cfg.get('holdout'):
            n = cfg['holdout']['every']
            hold = [x for i, x in enumerate(sent) if i % n == 0]
            sent = [x for i, x in enumerate(sent) if i % n != 0]
        raw = sent
    elif typ == 'giella':
        for p in paths(s['path']):
            x = open(p, encoding='utf8', errors='replace').read()
            if '<availability><free/></availability>' not in x: continue
            body = x.split('<body>', 1)[-1]
            body = re.sub(r'<p [^>]*xml:lang="(?!rmy)[^"]*"[^>]*>.*?</p>', ' ', body, flags=re.S)
            raw.append(re.sub(r'<[^>]+>', ' ', body))
    for t in raw:
        c.update(w for w in tokens(clean_markup(prep(t))) if ok(w))
    texts[lab] = c; stats[lab] = {'type': typ, 'tokens': sum(c.values()), 'types': len(c)}

if hold:
    open(cfg['holdout']['path'], 'w', encoding='utf8').write('\n'.join(hold) + '\n')
    stats['holdout_sentences'] = len(hold)

english = set()
if cfg.get('en_dic'):
    for l in open(cfg['en_dic'], encoding='utf8', errors='replace'):
        english.add(l.split('/')[0].strip().lower())
listed = set().union(*lists.values()) if lists else set()
srcopt = {s['label']: s for s in cfg['sources']}
folded = {lab: fold_initial(c) for lab, c in texts.items()}
total = collections.Counter()
for c in texts.values(): total.update(c)
total = fold_initial(total)
def cnt(lab, w):
    c = folded[lab]
    return c.get(w, 0) + (c.get(w[0].upper() + w[1:], 0) if w[0].islower() else 0)
inc = set()
for w, n in total.items():
    if w in listed or w.lower() in listed:
        inc.add(w); continue
    per = {lab: cnt(lab, w) for lab in texts}
    # prag: global (min_freq) sau pragul propriu al unei surse («min_freq» pe sursă)
    if n < MINF and not any(per[lab] >= srcopt[lab].get('min_freq', 10**9) for lab in texts): continue
    if len(w) == 1 and n < 5: continue
    if len(w) > 1 and w.isupper(): continue                    # sigle
    # filtru de engleză: doar pentru cuvinte văzute exclusiv în surse marcate «en_filter»
    if english and len(w) >= 3 and w.lower() in english and all(srcopt[lab].get('en_filter') for lab in texts if per[lab] > 0): continue
    inc.add(w)
words = listed | inc
# curățare finală (și pentru liste): sigle, genitiv englezesc, litere izolate nevăzute în texte,
# cuvinte-unealtă englezești (numai pentru dicționare cu alfabet latin: cfg "en_stop": true)
EN_STOP = set('the and of for with from this that is are was were by it its not which you your has have'.split())
def junk(w):
    if len(w) > 1 and w.isupper(): return True
    if w.lower().endswith("'s"): return True
    if len(w) == 1 and total.get(w, 0) + total.get(w.lower(), 0) < 5: return True
    if cfg.get('en_stop') and w.lower() in EN_STOP: return True
    return False
removed = sorted(w for w in words if junk(w))
words = words - set(removed)
stats['_removed_junk'] = len(removed)
n = write_dic(cfg['out_dic'], words)
stats['_total'] = {'listed': len(listed), 'text_types': len(total), 'text_included': len(inc), 'text_new': len(inc - listed), 'entries': n, 'min_freq': MINF}
json.dump(stats, open(cfg['out_dic'] + '.stats.json', 'w'), indent=1, ensure_ascii=False)
print(json.dumps(stats, ensure_ascii=False))
