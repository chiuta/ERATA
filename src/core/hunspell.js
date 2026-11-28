// Implementare proprie (clean-room) a formatului Hunspell .aff/.dic:
// parser, verificare cu prefixe/sufixe (inclusiv două niveluri), compuse simple
// și generare de sugestii. Scrisă pornind de la descrierea publică a formatului.

import { caseShape, applyShape, title, lower as lowerCase, caseLocale } from './text.js';

// Flagurile sunt internate ca numere întregi (1..n) per dicționar; listele lungi stau în Uint16Array/Uint32Array.
const hasFlag = (flags, f) => !!f && !!flags && flags.includes(f);

// Litere care nu se descompun prin NFD, dar sunt „aceeași literă de bază” la tastare (diacritice pe script).
const BASE_EXTRA = {
  ł: 'l', đ: 'd', ı: 'i', ø: 'o', ß: 's', ħ: 'h', æ: 'a', œ: 'o',
  ґ: 'г', є: 'е', і: 'и', ї: 'и', ў: 'у', ђ: 'д', ћ: 'ч', ѕ: 'з', љ: 'л', њ: 'н', џ: 'ц', ј: 'й', ъ: 'ь', ы: 'и', э: 'е',
  ς: 'σ',
  ך: 'כ', ם: 'מ', ן: 'נ', ף: 'פ', ץ: 'צ', 'װ': 'ו', 'ױ': 'ו', 'ײ': 'י',
};
const baseOf = (c) => {
  const b = BASE_EXTRA[c] || c.normalize('NFD')[0];
  return BASE_EXTRA[b] || b;
};
/** `longer` este `shorter` cu o literă dublată (o literă egală cu vecina ei în plus)? */
function dupOf(longer, shorter) {
  let i = 0;
  while (i < shorter.length && longer[i] === shorter[i]) i++;
  // litera în plus este longer[i]; trebuie să fie egală cu vecina din stânga sau din dreapta
  if (longer.slice(i + 1) !== shorter.slice(i)) return false;
  return longer[i] === longer[i - 1] || longer[i] === longer[i + 1];
}
const GREEK_RE = /[\u0370-\u03ff\u1f00-\u1fff]/;
const GREEK_TONOS = { α: 'ά', ε: 'έ', η: 'ή', ι: 'ί', ο: 'ό', υ: 'ύ', ω: 'ώ' };
const escRe = (x) => x.replace(/[.*+?^${}()|[\]\\\-]/g, '\\$&');

export const HUNSPELL_LIMITS = {
  maxWordLength: 128, // cuvintele mai lungi nu se caută în dicționar
  maxRules: 400000, // reguli de afix acceptate dintr-un .aff
  maxEntries: 8_000_000, // intrări acceptate dintr-un .dic
  maxLineLength: 2000, // .aff (×4)
  maxDicLine: 400000, // tr (tdd-ai): o rădăcină poate avea mii de flaguri numerice
  maxIconv: 5000,
  maxRep: 5000,
  cacheEntries: 60000,
  cacheKeyLength: 64,
};

const EMPTY = Object.freeze([]);

function parseFlags(str, mode) {
  if (!str) return EMPTY;
  if (mode === 'long') {
    const out = [];
    for (let i = 0; i + 1 < str.length; i += 2) out.push(str.slice(i, i + 2));
    return out;
  }
  if (mode === 'num') return str.split(',').filter(Boolean);
  return Array.from(str);
}

const NAMED = {
  NEEDAFFIX: 'needAffix',
  PSEUDOROOT: 'needAffix',
  ONLYINCOMPOUND: 'onlyCompound',
  FORBIDDENWORD: 'forbidden',
  KEEPCASE: 'keepCase',
  NOSUGGEST: 'noSuggest',
  COMPOUNDFLAG: 'compoundFlag',
  COMPOUNDBEGIN: 'compoundBegin',
  COMPOUNDMIDDLE: 'compoundMiddle',
  COMPOUNDEND: 'compoundEnd',
  COMPOUNDPERMITFLAG: 'compoundPermit',
  COMPOUNDFORBIDFLAG: 'compoundForbid',
  CIRCUMFIX: 'circumfix',
};

/** Etichetă TextDecoder pentru valoarea directivei SET (sau null dacă nu o recunoaștem). */
export function encodingLabel(set) {
  const v = String(set || '').trim();
  if (!v || /^utf-?8$/i.test(v)) return 'utf-8';
  let m = v.match(/^ISO-?8859-(\d+)$/i);
  if (m) return `iso-8859-${m[1]}`;
  m = v.match(/^(?:microsoft-)?(?:cp|windows-?)(\d{3,4})$/i);
  if (m) return `windows-${m[1]}`;
  if (/^koi8-?r$/i.test(v)) return 'koi8-r';
  if (/^koi8-?u$/i.test(v)) return 'koi8-u';
  if (/^TIS620/i.test(v)) return 'windows-874';
  if (/^utf-?16(le)?$/i.test(v)) return 'utf-16le';
  return null;
}

/**
 * Transformă octeții unui fișier .aff/.dic în text. Detectează BOM-ul (UTF-8/16) și, pentru .aff,
 * directiva `SET`; `fallbackLabel` (din .aff) se aplică fișierului .dic. Nu aruncă niciodată.
 * @returns {{text:string, label:string, warnings:string[]}}
 */
export function decodeBytes(bytes, fallbackLabel = null) {
  const warnings = [];
  let u8 = bytes instanceof Uint8Array ? bytes : ArrayBuffer.isView(bytes) ? new Uint8Array(bytes.buffer, bytes.byteOffset, bytes.byteLength) : new Uint8Array(bytes);
  let label = fallbackLabel;
  if (u8.length >= 3 && u8[0] === 0xef && u8[1] === 0xbb && u8[2] === 0xbf) {
    u8 = u8.subarray(3);
    label = 'utf-8';
  } else if (u8.length >= 2 && u8[0] === 0xff && u8[1] === 0xfe) {
    u8 = u8.subarray(2);
    label = 'utf-16le';
  } else if (u8.length >= 2 && u8[0] === 0xfe && u8[1] === 0xff) {
    u8 = u8.subarray(2);
    label = 'utf-16be';
  } else if (!label) {
    // căutăm „SET xxx” în primii 4 KB, interpretați ca latin1 (SET este ASCII)
    let head = '';
    const n = Math.min(u8.length, 4096);
    for (let i = 0; i < n; i++) head += String.fromCharCode(u8[i]);
    const m = head.match(/^\s*SET[ \t]+(\S+)/m);
    label = m ? encodingLabel(m[1]) : 'utf-8';
    if (m && !label) warnings.push(`codare necunoscută în SET: ${m[1].slice(0, 30)}; se folosește UTF-8`);
    label = label || 'utf-8';
  }
  let text;
  try {
    text = new TextDecoder(label).decode(u8);
  } catch {
    warnings.push(`TextDecoder nu cunoaște „${label}”; se folosește UTF-8`);
    label = 'utf-8';
    text = new TextDecoder('utf-8').decode(u8);
  }
  return { text, label, warnings };
}

/**
 * Condiție de afix Hunspell → expresie regulată sigură. În Hunspell doar `.`, `[...]` și `[^...]` au sens
 * special; orice alt caracter este literal (nu se pot produce cuantificatori sau grupuri).
 * @returns {RegExp|null|false} null = fără condiție („.”); false = condiție invalidă
 */
export function conditionToRegex(cond, suffix) {
  if (cond === '.' || cond === '') return null;
  let src = '';
  const chars = Array.from(cond);
  for (let i = 0; i < chars.length; i++) {
    const c = chars[i];
    if (c === '[') {
      let j = i + 1;
      let neg = false;
      if (chars[j] === '^') {
        neg = true;
        j++;
      }
      let members = '';
      while (j < chars.length && chars[j] !== ']') members += '\\u{' + chars[j++].codePointAt(0).toString(16) + '}';
      if (j >= chars.length || !members) return false;
      src += (neg ? '[^' : '[') + members + ']';
      i = j;
    } else if (c === '.') src += '.';
    else if (c === ']') return false;
    else src += '\\u{' + c.codePointAt(0).toString(16) + '}';
  }
  try {
    return new RegExp(suffix ? `(?:${src})$` : `^(?:${src})`, 'su');
  } catch {
    return false;
  }
}

export class Hunspell {
  /**
   * @param {string|Uint8Array|ArrayBuffer} aff
   * @param {string|Uint8Array|ArrayBuffer} dic
   * Nu aruncă niciodată: problemele din fișiere se găsesc în `this.warnings`.
   */
  constructor(aff, dic, { name = '', lang = '' } = {}) {
    this.name = name;
    this.lang = lang;
    this.loc = caseLocale(lang || name);
    this._fid = new Map();
    this.ignore = '';
    this._ignoreRe = null;
    this.fullStrip = false;
    this.compoundWordMax = 0;
    this.compoundSyllable = null;
    this.compoundPatterns = [];
    this.compoundDup = false;
    this.checkSharps = false; // CHECKSHARPS: în cuvintele scrise cu majuscule „SS” poate fi „ß” (STRASSE → Straße)
    this.compoundTriple = false; // CHECKCOMPOUNDTRIPLE: nu se acceptă compuse cu trei litere identice la îmbinare
    this.unsupported = [];
    this.warnings = [];
    this.flagMode = 'ascii';
    this.tryChars = '';
    this.keyRows = [];
    this.rep = [];
    this.iconv = [];
    this.maps = [];
    this.af = [];
    this.flag = {};
    this.compoundMin = 3;
    this.prefixes = [];
    this.suffixes = [];
    this.encoding = 'utf-8';
    this._cache = new Map();
    this.dict = new Map();
    try {
      const a = this._text(aff, 'aff', null);
      this.encoding = a.label;
      const d = this._text(dic, 'dic', a.label);
      this._parseAff(a.text);
      this._buildIndex();
      this._parseDic(d.text);
    } catch (e) {
      this.warnings.push(`eroare neașteptată la încărcare: ${String(e && e.message ? e.message : e).slice(0, 120)}`);
      this._buildIndex();
    }
    this._alphabet = this._buildAlphabet();
    this._neighbors = this._buildNeighbors();
    this._greek = GREEK_RE.test(this.tryChars) || /^el\b/i.test(this.lang || this.name);
  }

  /** Numărul de intrări (rădăcini) din .dic. */
  get size() {
    return this.dict.size;
  }

  _lc(w) {
    return lowerCase(w, this.loc);
  }

  _id(flag) {
    let id = this._fid.get(flag);
    if (!id) this._fid.set(flag, (id = this._fid.size + 1));
    return id;
  }

  _ids(list) {
    if (!list.length) return EMPTY;
    const out = new Array(list.length);
    for (let i = 0; i < list.length; i++) out[i] = this._id(list[i]);
    return out;
  }

  _text(x, what, label) {
    if (typeof x === 'string') {
      if (x.includes('�')) this.warnings.push(`${what}: conține caractere de înlocuire U+FFFD (decodare greșită?)`);
      return { text: x.replace(/^﻿/, ''), label: label || 'utf-8' };
    }
    if (x instanceof ArrayBuffer || ArrayBuffer.isView(x)) {
      const r = decodeBytes(x, label);
      for (const w of r.warnings) this.warnings.push(`${what}: ${w}`);
      return r;
    }
    if (x != null) this.warnings.push(`${what}: tip neașteptat (${typeof x}); se ignoră`);
    else this.warnings.push(`${what}: lipsește`);
    return { text: '', label: label || 'utf-8' };
  }

  /** Rezolvă un șir de flaguri, ținând cont de aliasurile AF (indici 1..n). */
  _flags(str) {
    if (!str) return EMPTY;
    if (this.af.length && /^\d+$/.test(str)) {
      const a = this.af[+str - 1];
      return a ? this._ids(parseFlags(a, this.flagMode)) : EMPTY;
    }
    return this._ids(parseFlags(str, this.flagMode));
  }

  // ---------- AFF ----------
  _parseAff(aff) {
    const blocks = new Map();
    const lines = aff.split(/\r\n|\n|\r/);
    let afLeft = 0;
    for (let ln = 0; ln < lines.length; ln++) {
      const line = lines[ln].trim();
      if (!line || line[0] === '#' || line.length > HUNSPELL_LIMITS.maxLineLength * 4) continue;
      const t = line.split(/\s+/);
      const k = t[0];
      if (k === 'FLAG') {
        this.flagMode = t[1] === 'long' ? 'long' : t[1] === 'num' ? 'num' : 'utf8';
      } else if (k === 'TRY') this.tryChars = t[1] || '';
      else if (k === 'KEY') this.keyRows = (t[1] || '').split('|');
      else if (k === 'AF') {
        if (t.length === 2 && /^\d+$/.test(t[1]) && !afLeft && !this.af.length) afLeft = Math.min(+t[1], 100000);
        else if (t[1]) {
          if (this.af.length < 100000) this.af.push(t[1]);
          afLeft = Math.max(0, afLeft - 1);
        }
      } else if (k === 'REP' && t.length >= 3) {
        if (this.rep.length < HUNSPELL_LIMITS.maxRep && t[1] !== '^' && t[1] !== '$' && t[1] !== '^$') this.rep.push([t[1], t[2].replace(/_/g, ' ')]);
      } else if (k === 'ICONV' && t.length >= 3) {
        if (this.iconv.length < HUNSPELL_LIMITS.maxIconv && t[1]) this.iconv.push([t[1], t[2]]);
      } else if (k === 'MAP' && t.length === 2 && !/^\d+$/.test(t[1])) this.maps.push(Array.from(t[1]));
      else if (k === 'COMPOUNDMIN') this.compoundMin = Math.max(1, Math.min(20, parseInt(t[1], 10) || 3));
      else if (k === 'LANG' && t[1] && !this.lang) {
        this.lang = t[1];
        this.loc = caseLocale(t[1]);
      } else if (k === 'IGNORE' && t[1]) {
        this.ignore = t[1];
        this._ignoreRe = new RegExp('[' + escRe(t[1]) + ']', 'gu');
      } else if (k === 'FULLSTRIP') this.fullStrip = true;
      else if (k === 'COMPOUNDWORDMAX') this.compoundWordMax = Math.max(0, Math.min(20, parseInt(t[1], 10) || 0));
      else if (k === 'COMPOUNDSYLLABLE' && t[2]) this.compoundSyllable = { max: parseInt(t[1], 10) || 0, vowels: new Set(Array.from(t[2])) };
      else if (k === 'CHECKCOMPOUNDDUP') this.compoundDup = true;
      else if (k === 'CHECKCOMPOUNDPATTERN') {
        if (t.length >= 3 && this.compoundPatterns.length < 500) this.compoundPatterns.push([t[1].split('/')[0], t[2].split('/')[0]]);
      } else if (k === 'CHECKSHARPS') this.checkSharps = true;
      else if (k === 'CHECKCOMPOUNDTRIPLE') this.compoundTriple = true;
      else if (k === 'COMPOUNDRULE' || k === 'CHECKCOMPOUNDREP' || k === 'CHECKCOMPOUNDCASE' || k === 'AM' || k === 'COMPLEXPREFIXES' || k === 'OCONV') {
        // recunoscute, dar neimplementate (vezi docs/raport): se rețin pentru diagnostic
        if (!this.unsupported.includes(k)) this.unsupported.push(k);
      } else if (NAMED[k] && t[1]) this.flag[NAMED[k]] = this._id(parseFlags(t[1], this.flagMode)[0]);
      else if (k === 'PFX' || k === 'SFX') {
        const isHeader = t.length >= 4 && /^[YN]$/.test(t[2]) && /^\d+$/.test(t[3]) && t.length <= 5;
        if (isHeader) {
          blocks.set(k + t[1], t[2] === 'Y');
          continue;
        }
        if (t.length < 4) {
          this.warnings.push(`aff:${ln + 1}: regulă ${k} prea scurtă`);
          continue;
        }
        if (this.prefixes.length + this.suffixes.length >= HUNSPELL_LIMITS.maxRules) continue;
        const [strip0, addFull] = [t[2], t[3]];
        const cond = t[4] || '.';
        const sl = addFull.indexOf('/');
        let add = sl < 0 ? addFull : addFull.slice(0, sl);
        const contStr = sl < 0 ? '' : addFull.slice(sl + 1);
        if (add === '0') add = '';
        else if (this._ignoreRe) add = add.replace(this._ignoreRe, '');
        const strip = strip0 === '0' ? '' : strip0;
        const re = conditionToRegex(cond, k === 'SFX');
        if (re === false) {
          if (this.warnings.length < 200) this.warnings.push(`aff:${ln + 1}: condiție de afix invalidă „${cond.slice(0, 30)}”; regula se omite`);
          continue;
        }
        const rule = {
          flag: this._id(t[1]),
          cross: blocks.get(k + t[1]) ?? true,
          strip,
          add,
          cond: re,
          cont: contStr ? new Set(this._flags(contStr)) : null,
          circ: false, // CIRCUMFIX: valabil doar împreună cu un afix-pereche
          need: false, // NEEDAFFIX pe afix: forma cere încă un afix
        };
        (k === 'SFX' ? this.suffixes : this.prefixes).push(rule);
      }
    }
  }

  _buildIndex() {
    const f = this.flag;
    for (const r of this.prefixes) if (r.cont) { r.circ = !!f.circumfix && r.cont.has(f.circumfix); r.need = !!f.needAffix && r.cont.has(f.needAffix); }
    for (const r of this.suffixes) if (r.cont) { r.circ = !!f.circumfix && r.cont.has(f.circumfix); r.need = !!f.needAffix && r.cont.has(f.needAffix); }
    // indexare după șirul exact `add` (nu doar după ultima literă): dicționarele mari (fr: 5000 de reguli de sufix,
    // pt: 25 000) altfel testează sute de reguli pentru fiecare cuvânt verificat.
    const build = (rules, key) => {
      const all = new Map();
      const cont = new Map();
      for (const r of rules) {
        const k = key(r);
        (all.get(k) || all.set(k, []).get(k)).push(r);
        if (r.cont) (cont.get(k) || cont.set(k, []).get(k)).push(r);
      }
      const lens = (m) => Array.from(new Set(Array.from(m.keys(), (k) => k.length))).sort((x, y) => x - y);
      return { all, cont, lens: lens(all), contLens: lens(cont) };
    };
    this.sfxIdx = build(this.suffixes, (r) => r.add);
    this.pfxIdx = build(this.prefixes, (r) => r.add);
  }

  // ---------- DIC ----------
  _parseDic(dic) {
    // listele de flaguri se internează după textul lor brut (multe intrări au exact aceeași listă)
    const interned = new Map();
    const pack = (arr) => {
      if (arr.length <= 12) return arr;
      return this._fid.size < 65536 ? Uint16Array.from(arr) : Uint32Array.from(arr);
    };
    const ign = this._ignoreRe;
    const lines = dic.split(/\r\n|\n|\r/);
    let i = /^\d+\s*$/.test(lines[0] || '') ? 1 : 0;
    let entries = 0;
    const dict = this.dict;
    for (; i < lines.length; i++) {
      const line = lines[i];
      if (!line || line[0] === '\t' || line[0] === '#') continue;
      if (line.length > HUNSPELL_LIMITS.maxDicLine) {
        if (this.warnings.length < 200) this.warnings.push(`dic:${i + 1}: linie prea lungă; se omite`);
        continue;
      }
      // primul câmp: până la spațiu/tab (datele morfologice de după se ignoră)
      let end = line.length;
      for (let k = 0; k < end; k++) {
        const c = line.charCodeAt(k);
        if (c === 9 || c === 32) {
          end = k;
          break;
        }
      }
      const tok = end === line.length ? line : line.slice(0, end);
      if (!tok) continue;
      let slash = -1;
      for (let k = 1; k < tok.length; k++) {
        if (tok.charCodeAt(k) === 47 && tok.charCodeAt(k - 1) !== 92) {
          slash = k;
          break;
        }
      }
      let word = slash < 0 ? tok : tok.slice(0, slash);
      if (word.includes('\\/')) word = word.replace(/\\\//g, '/');
      word = word.normalize('NFC');
      if (ign) word = word.replace(ign, '');
      if (!word || word.length > HUNSPELL_LIMITS.maxWordLength) continue;
      let flags = EMPTY;
      if (slash >= 0) {
        const raw = tok.slice(slash + 1);
        flags = interned.get(raw);
        if (!flags) interned.set(raw, (flags = pack(this._flags(raw))));
      }
      const prev = dict.get(word);
      if (prev !== undefined) {
        // omonime (de: „gehen/DIVXW” și „gehen/Sozm”): fiecare intrare își păstrează propriile flaguri
        if (prev === flags) continue;
        if (prev.h) {
          if (prev.h.length < 8 && !prev.h.includes(flags)) prev.h.push(flags);
        } else dict.set(word, { h: [prev, flags] });
      } else {
        if (++entries > HUNSPELL_LIMITS.maxEntries) {
          this.warnings.push('dic: prea multe intrări; restul se ignoră');
          break;
        }
        dict.set(word, flags);
      }
    }
  }

  // ---------- Verificare ----------
  _applyIconv(w) {
    for (const [from, to] of this.iconv) if (w.includes(from)) w = w.split(from).join(to);
    return w;
  }

  _entryOk(flags, folded) {
    const f = this.flag;
    if (hasFlag(flags, f.forbidden)) return false;
    if (hasFlag(flags, f.onlyCompound)) return false;
    if (folded && hasFlag(flags, f.keepCase)) return false;
    return true;
  }

  /** Vreun omonim al intrării `e` satisface predicatul? (`e` = listă de flaguri sau { h: [liste] }) */
  _some(e, pred) {
    if (e === undefined) return false;
    if (e.h) {
      for (const fl of e.h) if (pred(fl)) return true;
      return false;
    }
    return pred(e);
  }

  _stemOk(root, needFlag, folded) {
    const e = this.dict.get(root);
    if (e === undefined) return false;
    if (e.h) {
      for (const fl of e.h) if (hasFlag(fl, needFlag) && this._entryOk(fl, folded)) return true;
      return false;
    }
    return hasFlag(e, needFlag) && this._entryOk(e, folded);
  }

  /** Rădăcină cu ambele flaguri (prefix + sufix); flagul prefixului poate veni și din continuarea sufixului. */
  _crossOk(stem, pFlag, sFlag, sCont, folded) {
    const e = this.dict.get(stem);
    if (e === undefined) return false;
    const ok = (fl) => hasFlag(fl, sFlag) && (hasFlag(fl, pFlag) || (!!sCont && sCont.has(pFlag))) && this._entryOk(fl, folded);
    if (e.h) {
      for (const fl of e.h) if (ok(fl)) return true;
      return false;
    }
    return ok(e);
  }

  _isForbidden(w) {
    const ff = this.flag.forbidden;
    if (!ff) return false;
    const e = this.dict.get(w);
    if (e === undefined) return false;
    if (e.h) {
      // interzis doar dacă toate omonimele sunt interzise
      for (const fl of e.h) if (!fl.includes(ff)) return false;
      return true;
    }
    return e.includes(ff);
  }

  /** Reguli de sufix al căror `add` este un sufix al lui `w` (cu `contOnly`: doar cele cu continuări). */
  _sfxCandidates(w, contOnly = false) {
    const out = [];
    const idx = this.sfxIdx;
    const map = contOnly ? idx.cont : idx.all;
    for (const len of contOnly ? idx.contLens : idx.lens) {
      if (len > w.length) break;
      const list = map.get(len === 0 ? '' : w.slice(w.length - len));
      if (list) for (const r of list) out.push(r);
    }
    return out;
  }

  _pfxCandidates(w, contOnly = false) {
    const out = [];
    const idx = this.pfxIdx;
    const map = contOnly ? idx.cont : idx.all;
    for (const len of contOnly ? idx.contLens : idx.lens) {
      if (len > w.length) break;
      const list = map.get(w.slice(0, len));
      if (list) for (const r of list) out.push(r);
    }
    return out;
  }

  /** Verifică dacă `w` (deja normalizat la un caz) este formă validă din dicționar. */
  _stem(w, folded) {
    const e = this.dict.get(w);
    if (e !== undefined) {
      const na = this.flag.needAffix;
      if (e.h) {
        for (const fl of e.h) if (this._entryOk(fl, folded) && !hasFlag(fl, na)) return true;
      } else if (this._entryOk(e, folded) && !hasFlag(e, na)) return true;
      if (this._isForbidden(w)) return false;
    }
    const fs = this.fullStrip;
    const onlyC = this.flag.onlyCompound;
    // sufix (+ opțional prefix, + opțional sufix intern)
    for (const sr of this._sfxCandidates(w)) {
      if (onlyC && sr.cont && sr.cont.has(onlyC)) continue; // formă valabilă doar în compuse
      const root = w.slice(0, w.length - sr.add.length) + sr.strip;
      if ((!root && !fs) || (sr.cond && !sr.cond.test(root))) continue;
      if (!sr.circ && !sr.need && this._stemOk(root, sr.flag, folded)) return true;
      // al doilea nivel de sufix: root = stem + sufix2, iar sufix2 permite sr.flag
      if (!sr.circ) {
        for (const s2 of this._sfxCandidates(root, true)) {
          if (!s2.cont.has(sr.flag)) continue;
          const stem = root.slice(0, root.length - s2.add.length) + s2.strip;
          if (!stem || (s2.cond && !s2.cond.test(stem))) continue;
          if (this._stemOk(stem, s2.flag, folded)) return true;
        }
      }
      // prefix + sufix (produs încrucișat); CIRCUMFIX: ambele afixe sau niciunul
      if (sr.cross) {
        for (const pr of this._pfxCandidates(root)) {
          if (!pr.cross || pr.circ !== sr.circ) continue;
          const stem = pr.strip + root.slice(pr.add.length);
          if (!stem || (pr.cond && !pr.cond.test(stem))) continue;
          // flagul prefixului poate veni de la rădăcină sau din continuarea sufixului (hu: leg- + -bb)
          if (this._crossOk(stem, pr.flag, sr.flag, sr.cont, folded)) return true;
        }
      }
    }
    // prefix singur (+ al doilea nivel de prefix)
    for (const pr of this._pfxCandidates(w)) {
      const root = pr.strip + w.slice(pr.add.length);
      if (!root || (pr.cond && !pr.cond.test(root))) continue;
      if (!pr.circ && !pr.need && this._stemOk(root, pr.flag, folded)) return true;
      for (const p2 of this._pfxCandidates(root, true)) {
        if (!p2.cont.has(pr.flag)) continue;
        const stem = p2.strip + root.slice(p2.add.length);
        if (!stem || (p2.cond && !p2.cond.test(stem))) continue;
        if (this._stemOk(stem, p2.flag, folded)) return true;
      }
      // prefix → sufix intern (prefix aplicat peste o formă cu sufix)
      for (const sr of this._sfxCandidates(root)) {
        if (!pr.cross || !sr.cross || pr.circ !== sr.circ) continue;
        const stem = root.slice(0, root.length - sr.add.length) + sr.strip;
        if (!stem || (sr.cond && !sr.cond.test(stem))) continue;
        if (this._crossOk(stem, pr.flag, sr.flag, null, folded)) return true;
      }
    }
    return false;
  }

  _checkVariants(w) {
    const loc = this.loc;
    const shape = caseShape(w, loc);
    if (shape === 'lower' || shape === 'mixed') return this._stem(w, false);
    const lower = this._lc(w);
    if (shape === 'title') return this._stem(w, false) || this._stem(lower, true) || (this._greek && this._greekUpper(lower, true));
    // upper
    return this._stem(w, false) || this._stem(title(lower, loc), true) || this._stem(lower, true) || (this._greek && this._greekUpper(lower, false)) || (this.checkSharps && this._sharps(lower));
  }

  /** CHECKSHARPS: variantele lui „strasse” (din STRASSE) cu fiecare combinație „ss” → „ß” (cel mult 5 apariții). */
  _sharpVariants(lower) {
    const idx = [];
    for (let i = lower.indexOf('ss'); i >= 0 && idx.length < 5; i = lower.indexOf('ss', i + 2)) idx.push(i);
    const n = idx.length;
    const out = [];
    for (let mask = 1; mask < 1 << n; mask++) {
      let v = '';
      let last = 0;
      for (let k = 0; k < n; k++) {
        if (!(mask & (1 << k))) continue;
        v += lower.slice(last, idx[k]) + 'ß';
        last = idx[k] + 2;
      }
      out.push(v + lower.slice(last));
    }
    return out;
  }

  _sharps(lower) {
    for (const v of this._sharpVariants(lower)) if (this._stem(v, true) || this._stem(title(v, this.loc), true)) return true;
    return false;
  }

  /**
   * Greacă: majusculele se scriu fără tonos („ΑΘΗΝΑ”), iar dicționarul are „Αθήνα”. Încercăm tonosul pe fiecare vocală
   * (cel mult ~15 variante). `titleOnly`: cuvânt cu inițială majusculă și tonos pe prima literă omis nu se acceptă aici.
   */
  _greekUpper(lower, titleOnly) {
    if (titleOnly || !GREEK_RE.test(lower) || /[άέήίόύώΐΰ]/.test(lower)) return false;
    const c = Array.from(lower);
    if (c.length > 30) return false;
    for (let i = 0; i < c.length; i++) {
      const acc = GREEK_TONOS[c[i]];
      if (!acc) continue;
      const orig = c[i];
      c[i] = acc;
      const v = c.join('');
      c[i] = orig;
      if (this._stem(v, true) || this._stem(title(v), true)) return true;
    }
    return false;
  }

  /**
   * Un fragment poate fi parte de compus în rolul dat ('b' început, 'm' mijloc, 'e' sfârșit)?
   * Întoarce 0 (nu), 1 (da), 2 (da, dar doar forma cu majusculă există în dicționar — substantiv german).
   */
  _compoundPart(s, role) {
    const f = this.flag;
    const roleFlag = role === 'b' ? f.compoundBegin : role === 'm' ? f.compoundMiddle : f.compoundEnd;
    const okEntry = (e) => !!e && !hasFlag(e, f.forbidden) && !hasFlag(e, f.compoundForbid) && (hasFlag(e, f.compoundFlag) || hasFlag(e, roleFlag));
    const direct = (x) => this._some(this.dict.get(x), (e) => okEntry(e) && !hasFlag(e, f.needAffix));
    // formă cu sufix: la sfârșit orice sufix; în interior numai cu COMPOUNDPERMITFLAG
    const affixed = (x) => {
      for (const sr of this._sfxCandidates(x)) {
        const c = sr.cont;
        if (c && f.compoundForbid && c.has(f.compoundForbid)) continue;
        if (role !== 'e' && !(c && f.compoundPermit && c.has(f.compoundPermit))) continue;
        if (role === 'e' && c && f.onlyCompound && c.has(f.onlyCompound)) continue;
        const root = x.slice(0, x.length - sr.add.length) + sr.strip;
        if (!root || (sr.cond && !sr.cond.test(root))) continue;
        const viaCont = !!c && ((!!f.compoundFlag && c.has(f.compoundFlag)) || (!!roleFlag && c.has(roleFlag)));
        if (this._some(this.dict.get(root), (e) => hasFlag(e, sr.flag) && !hasFlag(e, f.forbidden) && !hasFlag(e, f.compoundForbid) && (viaCont || hasFlag(e, f.compoundFlag) || hasFlag(e, roleFlag)))) return true;
      }
      return false;
    };
    if (direct(s) || affixed(s)) return 1;
    const t = title(s, this.loc);
    if (t !== s && (direct(t) || affixed(t))) return 2;
    return 0;
  }

  /** Compus din părți marcate cu COMPOUNDFLAG / COMPOUNDBEGIN·MIDDLE·END. `capOk`: cuvântul original începe cu majusculă. */
  _compound(w, capOk = true) {
    const f = this.flag;
    if (!f.compoundFlag && !f.compoundBegin) return false;
    const min = Math.max(2, this.compoundMin);
    if (w.length < min * 2 || w.length > 60) return false;
    let maxParts = 6;
    if (this.compoundWordMax) {
      maxParts = this.compoundWordMax;
      // COMPOUNDSYLLABLE: mai multe părți sunt permise dacă întregul are puține silabe
      const sy = this.compoundSyllable;
      if (sy && sy.max) {
        let n = 0;
        for (const ch of w) if (sy.vowels.has(ch)) n++;
        if (n <= sy.max) maxParts = 6;
      }
    }
    const pats = this.compoundPatterns;
    const triple = this.compoundTriple;
    const badJoin = (left, rest) => {
      if (triple && left.length >= 2 && rest.length >= 2) {
        const l1 = left[left.length - 1];
        if ((left[left.length - 2] === l1 && rest[0] === l1) || (rest[0] === l1 && rest[1] === l1)) return true;
      }
      for (const [a, b] of pats) if (left.endsWith(a) && rest.startsWith(b)) return true;
      return false;
    };
    const partMemo = new Map();
    const part = (s, role) => {
      const k = role + s;
      let v = partMemo.get(k);
      if (v === undefined) partMemo.set(k, (v = this._compoundPart(s, role)));
      return v;
    };
    // programare dinamică pe (poziție, număr de părți): O(n²) căutări, nu exponențial
    const failed = new Set();
    let budget = 4000;
    const rec = (pos, count, prev) => {
      const key = pos * 16 + count;
      if (failed.has(key) || --budget < 0) return false;
      const rest = w.slice(pos);
      if (count > 0 && rest.length >= min) {
        const r = part(rest, 'e');
        if (r && (r === 1 || capOk) && !(this.compoundDup && rest === prev)) return true;
      }
      if (count + 2 <= maxParts) {
        for (let i = min; i <= rest.length - min; i++) {
          const head = rest.slice(0, i);
          if ((pats.length || triple) && badJoin(head, rest.slice(i))) continue;
          const r = part(head, count === 0 ? 'b' : 'm');
          // prima parte găsită doar cu majusculă (substantiv german): compusul trebuie scris cu majusculă
          if (r && (r === 1 || count > 0 || capOk) && rec(pos + i, count + 1, head)) return true;
        }
      }
      failed.add(key);
      return false;
    };
    return rec(0, 0, '');
  }

  /** Cuvântul este corect? */
  spell(word) {
    if (!word || typeof word !== 'string') return true;
    if (word.length > HUNSPELL_LIMITS.maxWordLength) return false;
    const hit = this._cache.get(word);
    if (hit !== undefined) return hit;
    let ok;
    if (/\p{N}/u.test(word)) ok = true;
    else {
      let w = word.normalize('NFC');
      if (this._ignoreRe) w = w.replace(this._ignoreRe, '');
      ok = this._spell(this._applyIconv(w), 0);
    }
    if (this._cache.size > HUNSPELL_LIMITS.cacheEntries) this._cache.clear();
    this._cache.set(word, ok);
    return ok;
  }

  _spell(w, depth = 0) {
    if (!w) return true;
    if (this._isForbidden(w)) return false;
    if (this._checkVariants(w)) return true;
    if (depth > 4) return false;
    if (/[-־֊–]/.test(w)) {
      const parts = w.split(/[-־֊–]/).filter(Boolean);
      if (parts.length > 1 && parts.length <= 12 && parts.every((p) => this._spell(p, depth + 1))) return true;
    }
    // elidare: l'homme, c'est, qu'il -> „l'” + „homme” (dicționarul franceză le tratează separat)
    const ap = w.search(/['’ʼ]/u);
    if (ap > 0 && ap < w.length - 1) {
      const left = w.slice(0, ap + 1);
      const right = w.slice(ap + 1);
      if (this._spell(left, depth + 1) && this._spell(right, depth + 1)) return true;
    }
    const lw = this._lc(w);
    const first = String.fromCodePoint(w.codePointAt(0));
    const capOk = first !== this._lc(first);
    if (this._compound(lw, capOk)) return true;
    // CHECKSHARPS: compuse scrise cu majuscule (STRASSENBAHN, FUSSBALL)
    if (this.checkSharps && lw.includes('ss') && w === w.toUpperCase() && w.length <= 40) {
      for (const v of this._sharpVariants(lw)) if (this._compound(v, true)) return true;
    }
    return false;
  }

  // ---------- Sugestii ----------
  _buildAlphabet() {
    const s = new Set();
    for (const c of Array.from(this._lc(this.tryChars))) if (!/[\s|]/.test(c)) s.add(c);
    for (const row of this.keyRows) for (const c of Array.from(this._lc(row))) s.add(c);
    if (!s.size) for (const c of 'abcdefghijklmnopqrstuvwxyz') s.add(c);
    return Array.from(s);
  }

  _buildNeighbors() {
    const n = new Map();
    const add = (a, b) => {
      if (!n.has(a)) n.set(a, new Set());
      n.get(a).add(b);
    };
    this.keyRows.forEach((row, r) => {
      const chars = Array.from(this._lc(row));
      chars.forEach((c, i) => {
        if (chars[i + 1]) {
          add(c, chars[i + 1]);
          add(chars[i + 1], c);
        }
        for (const dr of [-1, 1]) {
          const other = this.keyRows[r + dr];
          if (!other) continue;
          const oc = Array.from(this._lc(other));
          for (const j of [i - 1, i, i + 1]) if (oc[j]) add(c, oc[j]);
        }
      });
    });
    return n;
  }

  /** Aceeași literă de bază (diferă doar prin diacritice)? */
  static sameBase(a, b) {
    if (a === b) return true;
    return baseOf(a) === baseOf(b);
  }

  _altChars(c) {
    let m = this._altMemo;
    if (!m) m = this._altMemo = new Map();
    const hit = m.get(c);
    if (hit) return hit;
    const base = baseOf(c);
    const out = [];
    for (const a of this._alphabet) if (a !== c && baseOf(a) === base) out.push(a);
    // include litera de bază, chiar dacă nu apare în TRY
    if (base !== c && !out.includes(base)) out.push(base);
    m.set(c, out);
    return out;
  }

  /** Distanță Damerau–Levenshtein ponderată. */
  _dist(a, b) {
    const A = Array.from(a);
    const B = Array.from(b);
    const n = A.length;
    const m = B.length;
    const d = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = 0; i <= n; i++) d[i][0] = i;
    for (let j = 0; j <= m; j++) d[0][j] = j;
    for (let i = 1; i <= n; i++) {
      for (let j = 1; j <= m; j++) {
        let sub;
        if (A[i - 1] === B[j - 1]) sub = 0;
        else if (Hunspell.sameBase(A[i - 1], B[j - 1])) sub = 0.25;
        else if (this._neighbors.get(A[i - 1])?.has(B[j - 1])) sub = 0.7;
        else sub = 1;
        let v = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + sub);
        if (i > 1 && j > 1 && A[i - 1] === B[j - 2] && A[i - 2] === B[j - 1]) v = Math.min(v, d[i - 2][j - 2] + 0.8);
        d[i][j] = v;
      }
    }
    return d[n][m];
  }

  *_edits1(w) {
    const c = Array.from(w);
    const n = c.length;
    for (let i = 0; i < n; i++) yield c.slice(0, i).concat(c.slice(i + 1)).join('');
    for (let i = 0; i < n - 1; i++) {
      const t = c.slice();
      [t[i], t[i + 1]] = [t[i + 1], t[i]];
      yield t.join('');
    }
    for (let i = 0; i < n; i++) {
      for (const a of this._alphabet) {
        if (a === c[i]) continue;
        const t = c.slice();
        t[i] = a;
        yield t.join('');
      }
    }
    for (let i = 0; i <= n; i++) {
      for (const a of this._alphabet) yield c.slice(0, i).join('') + a + c.slice(i).join('');
    }
  }

  *_diacriticVariants(w, maxChanges = 3, cap = 1500) {
    const chars = Array.from(w);
    const positions = [];
    chars.forEach((ch, i) => {
      const alts = this._altChars(ch);
      if (alts.length) positions.push([i, alts]);
    });
    const results = [];
    const go = (pi, changes, cur) => {
      if (results.length >= cap) return;
      if (changes > 0) results.push(cur.join(''));
      if (changes >= maxChanges) return;
      for (let k = pi; k < positions.length; k++) {
        const [idx, alts] = positions[k];
        const orig = cur[idx];
        for (const a of alts) {
          cur[idx] = a;
          go(k + 1, changes + 1, cur);
        }
        cur[idx] = orig;
      }
    };
    go(0, 0, chars.slice());
    for (const r of results) yield r;
  }

  _validSurface(c) {
    if (this.spell(c)) return c;
    const t = title(c, this.loc);
    if (t !== c && this.spell(t)) return t;
    return null;
  }

  _suggestible(s) {
    const ns = this.flag.noSuggest;
    if (!ns) return true;
    const e = this.dict.get(s) ?? this.dict.get(this._lc(s));
    return !this._some(e, (fl) => hasFlag(fl, ns));
  }

  /**
   * Cuvântul este „aproape” corect? (diacritice schimbate, două litere adiacente inversate).
   * Ieftin: cel mult ~70 de căutări. Folosit pentru a deosebi numele proprii de greșelile de scriere.
   */
  /**
   * Cuvântul este „aproape” corect doar prin diacritice (Perez → Pérez)? Folosit pentru a distinge numele proprii
   * de greșeli. Inversările de litere adiacente NU se iau în calcul: o mulțime de nume proprii (Cairo, Lima, Oslo)
   * sunt inversări ale unor cuvinte comune (cario, mila, solo).
   */
  nearMiss(word) {
    if (typeof word !== 'string' || word.length < 3 || word.length > 40) return false;
    const lw = this._lc(word);
    for (const v of this._diacriticVariants(lw, 2, 40)) if (this._validSurface(v)) return true;
    return false;
  }

  /**
   * Sugestii pentru un cuvânt greșit.
   * @returns {{text:string,cost:number}[]}
   */
  suggest(word, max = 8) {
    if (typeof word !== 'string' || !word || word.length > HUNSPELL_LIMITS.cacheKeyLength) return [];
    let w0 = word.normalize('NFC');
    if (this._ignoreRe) w0 = w0.replace(this._ignoreRe, '');
    const w = this._applyIconv(w0);
    const loc = this.loc;
    const ap = w.search(/'/u);
    if (ap > 0 && ap < w.length - 1 && this.spell(w.slice(0, ap + 1)) && !this.spell(w.slice(ap + 1))) {
      const head = w.slice(0, ap + 1);
      return this.suggest(w.slice(ap + 1), max).map((x) => ({ text: head + x.text, cost: x.cost }));
    }
    const lw = this._lc(w);
    const shape = caseShape(w, loc);
    const found = new Map(); // surface -> cost

    const consider = (cand, bonus = 0, cap = Infinity) => {
      if (!cand || cand === lw || cand === w) return;
      const surface = this._validSurface(cand);
      if (!surface || !this._suggestible(surface)) return;
      const lc = this._lc(cand);
      let cost = this._dist(lw, lc) + bonus;
      // literă dublată din greșeală (școalla → școala) sau dublare uitată (zusamen → zusammen): greșeli foarte frecvente
      if (lc.length === lw.length - 1 && dupOf(lw, lc)) cost = Math.min(cost, 0.5 + bonus);
      else if (lc.length === lw.length + 1 && dupOf(lc, lw)) cost = Math.min(cost, 0.6 + bonus);
      // o cratimă introdusă de editare (z-samen) este rareori corecția dorită
      if (lc.includes('-') && !lw.includes('-')) cost += 0.6;
      if (cand[0] !== lw[0] && !Hunspell.sameBase(cand[0], lw[0])) cost += 0.3;
      cost = Math.min(cost, cap);
      const out = applyShape(surface, shape === 'upper' || (shape === 'title' && surface === cand) ? shape : 'lower', loc);
      const final = shape === 'title' && out === cand ? title(out, loc) : out;
      const prev = found.get(final);
      if (prev === undefined || prev > cost) found.set(final, cost);
    };

    // 0. aceeași literă mică, dar cuvântul există doar cu majusculă (nume proprii: pérez → Pérez, madrid → Madrid)
    if (shape === 'lower') {
      const t = title(lw, loc);
      if (t !== lw && this.spell(t) && !this.spell(lw)) found.set(t, 0.15);
    }
    // 1. diacritice (cel mai frecvent caz în română/franceză)
    for (const v of this._diacriticVariants(lw)) consider(v, 0);
    // 2. tabelul REP
    for (const [from, to] of this.rep) {
      let pat = from;
      const anchorStart = pat.startsWith('^');
      const anchorEnd = pat.endsWith('$');
      if (anchorStart) pat = pat.slice(1);
      if (anchorEnd) pat = pat.slice(0, -1);
      if (!pat) continue; // model gol: ar produce o buclă infinită
      let idx = lw.indexOf(pat);
      while (idx >= 0) {
        if ((!anchorStart || idx === 0) && (!anchorEnd || idx + pat.length === lw.length)) {
          const cand = lw.slice(0, idx) + to + lw.slice(idx + pat.length);
          if (cand.includes(' ')) {
            const ok = cand.split(' ').every((p) => this.spell(p));
            if (ok) found.set(cand, Math.min(found.get(cand) ?? 9, 0.9));
          } else consider(cand, 0, 0.8);
        }
        idx = lw.indexOf(pat, idx + 1);
      }
    }
    // 3. distanță de editare 1
    if (lw.length <= 40) for (const e of this._edits1(lw)) consider(e, 0);
    // 4. distanță 2 (limitat) dacă avem puține rezultate; dacă există deja o sugestie bună, doar un buget mic
    //    (altfel un cuvânt de 11 litere în franceză ajungea la ~5 s)
    if (lw.length >= 5 && lw.length <= 14 && (found.size < 2 || Math.min(...found.values()) > 1.05)) {
      let budget = found.size && Math.min(...found.values()) <= 1.05 ? 2500 : 60000;
      const firstLevel = Array.from(this._edits1(lw)).filter((e) => e.length < lw.length || e === lw);
      const seen = new Set();
      outer: for (const e1 of firstLevel.slice(0, 120)) {
        for (const e2 of this._edits1(e1)) {
          if (seen.has(e2)) continue;
          seen.add(e2);
          if (--budget < 0) break outer;
          consider(e2, 0.2);
        }
        if (found.size >= 6) break;
      }
    }
    // 5. separare în două cuvinte
    if (lw.length >= 4) {
      for (let i = 2; i <= lw.length - 2; i++) {
        const a = lw.slice(0, i);
        const b = lw.slice(i);
        if (this.spell(a) && this.spell(b)) {
          const s = applyShape(a, shape === 'title' ? 'title' : 'lower', loc) + ' ' + b;
          if (!found.has(s)) found.set(s, 1.4 + (i < 3 ? 0.4 : 0));
        }
      }
    }
    return Array.from(found, ([text, cost]) => ({ text, cost }))
      .sort((a, b) => a.cost - b.cost || Math.abs(a.text.length - w.length) - Math.abs(b.text.length - w.length) || a.text.localeCompare(b.text))
      .slice(0, max);
  }
}
