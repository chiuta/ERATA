// Aduce dicționarele Hunspell în dict/ din surse FIXATE (commit sau versiune npm), reproductibil.
// Dicționarele sunt date terțe, sub licențele lor (vezi dict/LICENSES.md); nu provin din LanguageTool.
//
//   node scripts/fetch-dicts.mjs              aduce tot (descărcările se păstrează în node_modules/.cache/erata-dicts)
//   node scripts/fetch-dicts.mjs --if-missing nu face nimic dacă dict/ este deja complet (folosit de `pretest`/build)
//   node scripts/fetch-dicts.mjs --offline    nu descarcă; folosește doar cache-ul și ce există deja în dict/
//   node scripts/fetch-dicts.mjs --verify     FĂRĂ rețea și fără scriere: verifică dict/ față de dict/meta.json (SHA-256 al fișierelor
//                                             livrate, octeți, fișiere de licență, rânduri în LICENSES.md); ieșire 1 la orice abatere
//
// Surse: (1) github.com/LibreOffice/dictionaries la un commit fixat, (2) depozitul proiectului-sursă la o etichetă
// fixată, (3) pachetele npm dictionary-* (wooorm/dictionaries) acolo unde sunt varianta cea mai nouă,
// (4) dict-extra/<cod>/{<cod>.aff,<cod>.dic,LICENSE,SOURCE.md} — dicționare predate separat (crh, rmy, rue, sq, yi…).
import { copyFileSync, mkdirSync, existsSync, readFileSync, writeFileSync, readdirSync, statSync, rmSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = resolve(root, 'dict');
const EXTRA = resolve(root, 'dict-extra');
const CACHE = resolve(root, 'node_modules/.cache/erata-dicts');
const args = new Set(process.argv.slice(2));

const LO = '79195b017e6d70151337856c59e7d13d311d6630'; // LibreOffice/dictionaries, master la 2026-11-24
const lo = (path) => `https://raw.githubusercontent.com/LibreOffice/dictionaries/${LO}/${path}`;
const LO_SRC = `LibreOffice/dictionaries@${LO.slice(0, 10)}`;
const RU = '69a18ae079084f11569f5190ac2080289055ef5e'; // Goudron/ru-spelling-dictionary v1.0.9
const TR = '7302eca5f3652fe7ae3d3ec06c44697c97342b4e'; // tdd-ai/hunspell-tr v1.1.1

const L = {
  'GPL-2.0': 'https://www.gnu.org/licenses/old-licenses/gpl-2.0.txt',
  'GPL-3.0': 'https://www.gnu.org/licenses/gpl-3.0.txt',
  'LGPL-2.1': 'https://www.gnu.org/licenses/old-licenses/lgpl-2.1.txt',
  'LGPL-3.0': 'https://www.gnu.org/licenses/lgpl-3.0.txt',
  'MPL-1.1': 'https://www.mozilla.org/MPL/1.1/',
  'MPL-2.0': 'https://www.mozilla.org/MPL/2.0/',
  'BSD-3-Clause': 'https://opensource.org/license/bsd-3-clause',
  MIT: 'https://opensource.org/license/mit',
};

/**
 * cod intern → sursă. `license` = licențele oferite de autori; `chosen` = licența sub care ERATA redistribuie
 * fișierul (când există alegere, cea mai permisivă); `date` = ultima actualizare din amonte a fișierului .dic.
 */
export const SOURCES = {
  ro: { lang: 'ro', name: 'Română', aff: lo('ro/ro_RO.aff'), dic: lo('ro/ro_RO.dic'), src: `${LO_SRC} ro/ (Rospell)`, version: '3.3.10', date: '2026-07-27', license: 'GPL-2.0 OR LGPL-2.1 OR MPL-1.1', chosen: 'MPL-1.1' },
  en: { lang: 'en', name: 'English (US)', aff: lo('en/en_US.aff'), dic: lo('en/en_US.dic'), src: `${LO_SRC} en/en_US (SCOWL)`, version: '2020.12.07', date: '2021-05-12', license: 'MIT AND BSD (SCOWL)', chosen: 'MIT AND BSD', url: lo('en/README_en_US.txt') },
  'en-GB': { lang: 'en', name: 'English (GB)', aff: lo('en/en_GB.aff'), dic: lo('en/en_GB.dic'), src: `${LO_SRC} en/en_GB (Marco A.G. Pinto)`, version: '2025-03 (3.2.x)', date: '2025-03-31', license: 'LGPL-3.0', chosen: 'LGPL-3.0' },
  fr: { lang: 'fr', name: 'Français', aff: lo('fr_FR/dictionaries/fr.aff'), dic: lo('fr_FR/dictionaries/fr.dic'), src: `${LO_SRC} fr_FR/ (Grammalecte, « classique »)`, version: '7.7', date: '2026-07-04', license: 'MPL-2.0', chosen: 'MPL-2.0' },
  es: { lang: 'es', name: 'Español', aff: lo('es/es_ES.aff'), dic: lo('es/es_ES.dic'), src: `${LO_SRC} es/es_ES (RLA-ES)`, version: '2.9', date: '2025-02-13', license: 'GPL-3.0 OR LGPL-3.0 OR MPL-1.1', chosen: 'MPL-1.1' },
  pt: { lang: 'pt', name: 'Português (Brasil)', aff: lo('pt_BR/pt_BR.aff'), dic: lo('pt_BR/pt_BR.dic'), src: `${LO_SRC} pt_BR/ (VERO)`, version: '3.2 (2021-11)', date: '2021-11-12', license: 'LGPL-3.0 OR MPL-2.0', chosen: 'MPL-2.0' },
  'pt-PT': { lang: 'pt', name: 'Português (Portugal)', aff: lo('pt_PT/pt_PT.aff'), dic: lo('pt_PT/pt_PT.dic'), src: `${LO_SRC} pt_PT/ (Projecto Natura, U. Minho)`, version: '2025-10', date: '2025-10-23', license: 'GPL-2.0 OR LGPL-2.1 OR MPL-1.1', chosen: 'MPL-1.1' },
  de: { lang: 'de', name: 'Deutsch', aff: lo('de/de_DE_frami.aff'), dic: lo('de/de_DE_frami.dic'), src: `${LO_SRC} de/de_DE_frami (igerman98 + frami)`, version: '2017-01-12 + completări 2024', date: '2024-12-09', license: 'GPL-2.0 OR GPL-3.0', chosen: 'GPL-3.0' },
  it: { lang: 'it', name: 'Italiano', aff: lo('it_IT/it_IT.aff'), dic: lo('it_IT/it_IT.dic'), src: `${LO_SRC} it_IT/ (LibreItalia)`, version: '5.1.1', date: '2022-11-11', license: 'GPL-3.0', chosen: 'GPL-3.0' },
  hu: { lang: 'hu', name: 'Magyar', aff: lo('hu_HU/hu_HU.aff'), dic: lo('hu_HU/hu_HU.dic'), src: `${LO_SRC} hu_HU/ (Magyar Ispell, Németh L.)`, version: '1.9', date: '2025-12-16', license: 'LGPL-3.0 OR MPL-2.0', chosen: 'MPL-2.0' },
  tr: { lang: 'tr', name: 'Türkçe', aff: `https://raw.githubusercontent.com/tdd-ai/hunspell-tr/${TR}/tr_TR.aff`, dic: `https://raw.githubusercontent.com/tdd-ai/hunspell-tr/${TR}/tr_TR.dic`, src: `tdd-ai/hunspell-tr@${TR.slice(0, 10)} (Turkish Data Depository)`, version: '1.1.1', date: '2023-12-30', license: 'MPL-2.0', chosen: 'MPL-2.0' },
  ru: { lang: 'ru', name: 'Русский', aff: `https://raw.githubusercontent.com/Goudron/ru-spelling-dictionary/${RU}/ru_RU.aff`, dic: `https://raw.githubusercontent.com/Goudron/ru-spelling-dictionary/${RU}/ru_RU.dic`, src: `Goudron/ru-spelling-dictionary@${RU.slice(0, 10)}`, version: '1.0.9', date: '2026-08-19', license: 'MPL-2.0', chosen: 'MPL-2.0' },
  sr: { lang: 'sr', name: 'Српски (ћирилица)', aff: lo('sr/sr.aff'), dic: lo('sr/sr.dic'), src: `${LO_SRC} sr/ (Milutin Smiljanić)`, version: '2019-04', date: '2019-04-20', license: 'LGPL-3.0 OR MPL-2.0 OR GPL-3.0', chosen: 'MPL-2.0' },
  'sr-latn': { lang: 'sr', name: 'Srpski (latinica)', aff: lo('sr/sr-Latn.aff'), dic: lo('sr/sr-Latn.dic'), src: `${LO_SRC} sr/ (Milutin Smiljanić)`, version: '2019-04', date: '2019-04-20', license: 'LGPL-3.0 OR MPL-2.0 OR GPL-3.0', chosen: 'MPL-2.0' },
  sk: { lang: 'sk', name: 'Slovenčina', aff: lo('sk_SK/sk_SK.aff'), dic: lo('sk_SK/sk_SK.dic'), src: `${LO_SRC} sk_SK/ (sk-spell)`, version: '2.4.8', date: '2024-09-13', license: 'GPL-2.0 OR LGPL-2.1 OR MPL-1.1', chosen: 'MPL-1.1' },
  bg: { lang: 'bg', name: 'Български', aff: lo('bg_BG/bg_BG.aff'), dic: lo('bg_BG/bg_BG.dic'), src: `${LO_SRC} bg_BG/ (bgoffice)`, version: '4.x', date: '2018-06-29', license: 'GPL-2.0 OR LGPL-2.1 OR MPL-1.1', chosen: 'GPL-2.0', note: 'Atenție: revizia fixată din amonte (LibreOffice/dictionaries) livrează pentru bg_BG doar textul GPL-2.0 (COPYING); triplă licență GPL/LGPL/MPL este atestată de metadatele wooorm/dictionaries (dictionary-bg), nu de un fișier din sursa folosită. De verificat cu autorii bgOffice; până atunci, GPL-2.0 este singura licență dovedită.' },
  el: { lang: 'el', name: 'Ελληνικά', npm: 'dictionary-el', src: 'npm dictionary-el (wooorm/dictionaries; elspell)', date: '2019-05-05', license: 'GPL-2.0 OR LGPL-2.1 OR MPL-1.1', chosen: 'MPL-1.1' },
  hr: { lang: 'hr', name: 'Hrvatski', npm: 'dictionary-hr', src: 'npm dictionary-hr (wooorm/dictionaries; krunose/hr-hunspell)', date: '2023-11-03', license: 'LGPL-2.1 OR SISSL', chosen: 'LGPL-2.1', note: 'Fișierul license din pachetul npm dictionary-hr spune doar „LGPL/SISSL license, 2003”, fără versiunea LGPL; „LGPL-2.1” este presupunerea metadatelor wooorm/dictionaries (de verificat cu autorii).' },
  pl: { lang: 'pl', name: 'Polski', aff: lo('pl_PL/pl_PL.aff'), dic: lo('pl_PL/pl_PL.dic'), src: `${LO_SRC} pl_PL/ (sjp.pl)`, version: '20260511', date: '2026-06-10', license: 'GPL-2.0 OR LGPL-2.1 OR MPL-1.1 OR Apache-2.0 OR CC-BY-4.0', chosen: 'MPL-1.1' },
  hy: { lang: 'hy', name: 'Հայերեն', npm: 'dictionary-hy', src: 'npm dictionary-hy (wooorm/dictionaries; hyspell)', date: '2022-02-05', license: 'GPL-2.0 OR LGPL-2.1 OR MPL-1.1', chosen: 'MPL-1.1' },
  uk: { lang: 'uk', name: 'Українська', aff: lo('uk_UA/uk_UA.aff'), dic: lo('uk_UA/uk_UA.dic'), src: `${LO_SRC} uk_UA/ (brown-uk/dict_uk)`, version: '6.7.5', date: '2026-02-25', license: 'MPL-1.1', chosen: 'MPL-1.1', note: 'În amonte există dict_uk v6.8.6 (2026-11), dar fără fișiere Hunspell gata construite în depozit.' },
  cs: { lang: 'cs', name: 'Čeština', npm: 'dictionary-cs', src: 'npm dictionary-cs (wooorm/dictionaries; Czech-Hunspell)', date: '2022-02-06', license: 'GPL-2.0', chosen: 'GPL-2.0' },
  mk: { lang: 'mk', name: 'Македонски', npm: 'dictionary-mk', src: 'npm dictionary-mk (wooorm/dictionaries)', date: '2017-08-08', license: 'GPL-3.0', chosen: 'GPL-3.0' },
  eo: { lang: 'eo', name: 'Esperanto', aff: lo('eo/eo.aff'), dic: lo('eo/eo.dic'), src: `${LO_SRC} eo/ (Esperantilo)`, version: '2021-04', date: '2021-04-11', license: 'GPL-2.0-or-later', chosen: 'GPL-2.0' },
  la: { lang: 'la', name: 'Latina', npm: 'dictionary-la', src: 'npm dictionary-la (wooorm/dictionaries; Karl Zeiler, Latin spelling dictionary)', date: '2017-08-08', license: 'GPL-2.0', chosen: 'GPL-2.0' },
};

/**
 * Notificările de drepturi de autor și de licență ale proiectelor-sursă (README-uri/COPYING), copiate neschimbate din revizia
 * fixată în dict/licenses/notices/<cod>/. Licențele cer ca ele să însoțească redistribuirea (de ex. nota SCOWL pentru en).
 * Intrările npm (el, hr, hy, cs, mk, la…) iau fișierul `license` din pachetul instalat.
 */
const gh = (repo, rev, path) => `https://raw.githubusercontent.com/${repo}/${rev}/${path}`;
const NOTICES = {
  ro: ['ro/README_EN.txt', 'ro/COPYING.MPL'].map(lo),
  en: ['en/README_en_US.txt'].map(lo),
  'en-GB': ['en/README_en_GB.txt'].map(lo),
  fr: ['fr_FR/dictionaries/README_dict_fr.txt'].map(lo),
  es: ['es/README_hunspell_es.txt', 'es/LICENSE.md'].map(lo),
  pt: ['pt_BR/README_pt_BR.txt'].map(lo),
  'pt-PT': ['pt_PT/README_pt_PT.txt', 'pt_PT/LICENSES.txt'].map(lo),
  de: ['de/README_de_DE_frami.txt'].map(lo),
  it: ['it_IT/README_it_IT.txt'].map(lo),
  hu: ['hu_HU/README_hu_HU.txt'].map(lo),
  sr: ['sr/README.txt'].map(lo),
  'sr-latn': ['sr/README.txt'].map(lo),
  sk: ['sk_SK/README_en.txt', 'sk_SK/LICENSE.txt'].map(lo),
  bg: ['bg_BG/COPYING'].map(lo),
  pl: ['pl_PL/README_en.txt'].map(lo),
  uk: ['uk_UA/README_uk_UA.txt'].map(lo),
  eo: ['eo/desc_en.txt'].map(lo),
  tr: [gh('tdd-ai/hunspell-tr', TR, 'LICENSE')],
  ru: [gh('Goudron/ru-spelling-dictionary', RU, 'LICENSE')],
};

// Metadate pentru dicționarele predate în dict-extra/ (rezumat al fișierelor SOURCE.md, care rămân sursa de adevăr și
// se copiază în dict/licenses/<cod>-SOURCE.md). Un cod nou, absent de aici, primește metadate deduse din SOURCE.md.
const EXTRA_META = {
  sq: { name: 'Shqip', source: 'bgodole/korrektor@d938b148eb („Korrektor i gjuhës shqipe”)', version: '1.26.11', date: '2026-11-06', license: 'GPL-3.0', quality: 'full' },
  yi: { name: 'ייִדיש', source: 'alephreish/hunspell-yi@9f537e5a46 + bloc ICONV propriu (acceptă și ortografia YIVO punctată)', version: '9f537e5', date: '2017-05-11', license: 'GPL-3.0', quality: 'full' },
  crh: { name: 'Qırımtatarca (latin)', source: 'listă construită cu analizorul apertium/apertium-crh@10156a7f60 din texte și liste libere (Firefox l10n, MediaWiki, Tatoeba, Wikipedia, Wikționar, fineweb-2)', version: 'construit 2026-11-28', date: '2026-11-28', license: 'GPL-3.0 (derivat din apertium-crh; surse de text: MPL-2.0, GPL-2.0-or-later, CC BY 2.0 FR, CC BY-SA 3.0/4.0, Apache-2.0)', quality: 'wordlist', coverage: '92,1 % pe text din același domeniu; 43,6–67 % pe text tehnic' },
  rue: { name: 'Русиньскый', source: 'listă construită din lemkotools.rue.lemko 0.3.0 (keymanapp/lexical-models@1935a2e538), MediaWiki, Wikipedia, Wikționar, fineweb-2', version: 'construit 2026-11-28', date: '2026-11-28', license: 'MIT + GPL-2.0-or-later + CC BY-SA 3.0/4.0 + Apache-2.0 (agregat; vezi SOURCE)', quality: 'wordlist', coverage: '91,5 % pe text din același domeniu; 67,3 % pe text tehnic' },
  rmy: { name: 'Romani', source: 'listă construită din unicode-org/unilex rom, fineweb-2, Wikționar, MediaWiki, Wikipedia, Tatoeba', version: 'construit 2026-11-28', date: '2026-11-28', license: 'Unicode-DFS-2016 + Apache-2.0 + CC BY-SA 3.0/4.0 + GPL-2.0-or-later + CC BY 2.0 FR (agregat; vezi SOURCE)', quality: 'wordlist', coverage: '93,6 % pe propoziții din același domeniu; 43,6 % pe text tehnic' },
};

// texte integrale ale licențelor sub care ERATA redistribuie (SPDX license-list-data, etichetă fixată); copiate în dict/licenses/texts/
const SPDX_TAG = 'v3.25.0';
const TEXTS = { 'GPL-2.0': 'GPL-2.0-only', 'GPL-3.0': 'GPL-3.0-only', 'LGPL-2.1': 'LGPL-2.1-only', 'LGPL-3.0': 'LGPL-3.0-only', 'MPL-1.1': 'MPL-1.1', 'MPL-2.0': 'MPL-2.0', MIT: 'MIT' };
/** Scrie doar dacă octeții diferă (nu atinge fișierele neschimbate: nici dată, nici citiri concurente întrerupte). */
const put = (file, data) => {
  const b = Buffer.isBuffer(data) ? data : Buffer.from(data);
  if (existsSync(file) && readFileSync(file).equals(b)) return;
  writeFileSync(file, b);
};
const sha = (buf) => createHash('sha256').update(buf).digest('hex');

async function download(url) {
  mkdirSync(CACHE, { recursive: true });
  const file = resolve(CACHE, sha(url).slice(0, 24));
  if (existsSync(file)) return readFileSync(file);
  if (args.has('--offline')) throw new Error(`offline: lipsește din cache ${url}`);
  let buf;
  try {
    // curl respectă proxy-ul și lanțul de certificate ale mediului; fetch() din Node este varianta de rezervă
    buf = execFileSync('curl', ['-sSfL', '--retry', '3', '--max-time', '300', url], { maxBuffer: 256 * 1024 * 1024 });
  } catch {
    const r = await fetch(url);
    if (!r.ok) throw new Error(`${r.status} ${url}`);
    buf = Buffer.from(await r.arrayBuffer());
  }
  writeFileSync(file, buf);
  return buf;
}

/** Octeți → text UTF-8 (după directiva SET din .aff), cu SET rescris la UTF-8 și sfârșituri de linie LF. */
function toUtf8(affBuf, dicBuf) {
  const head = affBuf.subarray(0, 8192).toString('latin1');
  const m = head.match(/^\s*SET[ \t]+(\S+)/m);
  let enc = (m ? m[1] : 'UTF-8').toLowerCase();
  enc = enc.replace(/^iso8859-/, 'iso-8859-').replace(/^microsoft-cp/, 'windows-').replace(/^cp(\d{3,4})$/, 'windows-$1');
  if (enc === 'iso-8859-1') enc = 'latin1';
  const dec = (b) => new TextDecoder(enc === 'latin1' ? 'windows-1252' : enc).decode(b).replace(/^﻿/, '').replace(/\r\n?/g, '\n');
  let aff = dec(affBuf);
  if (m) aff = aff.replace(/^(\s*)SET[ \t]+\S+/m, '$1SET UTF-8');
  else aff = 'SET UTF-8\n' + aff;
  return { aff, dic: dec(dicBuf), enc };
}

if (args.has('--verify')) {
  const bad = [];
  const mp = resolve(OUT, 'meta.json');
  if (!existsSync(mp)) { console.error('dict/meta.json lipsește'); process.exit(1); }
  const m0 = JSON.parse(readFileSync(mp, 'utf8'));
  const lic = existsSync(resolve(OUT, 'LICENSES.md')) ? readFileSync(resolve(OUT, 'LICENSES.md'), 'utf8') : '';
  const onDisk = readdirSync(OUT).filter((f) => /\.(aff|dic)$/.test(f)).map((f) => f.replace(/\.(aff|dic)$/, ''));
  for (const c of new Set(onDisk)) if (!m0[c]) bad.push(`${c}: fișiere în dict/ fără intrare în meta.json`);
  for (const [c, m] of Object.entries(m0)) {
    const a = resolve(OUT, `${c}.aff`), d = resolve(OUT, `${c}.dic`);
    if (!existsSync(a) || !existsSync(d)) { bad.push(`${c}: lipsește ${c}.aff/.dic`); continue; }
    const ab = readFileSync(a), db = readFileSync(d);
    if (m.bytes !== ab.length + db.length) bad.push(`${c}: octeți ${ab.length + db.length} ≠ meta ${m.bytes}`);
    if (!m.files) bad.push(`${c}: meta fără files.sha256 (rulați npm run dicts)`);
    else if (m.files.aff !== sha(ab) || m.files.dic !== sha(db)) bad.push(`${c}: SHA-256 al fișierelor livrate ≠ meta.json`);
    for (const k of ['license', 'date', 'version', 'name', 'source']) if (!m[k] || m[k] === '-') bad.push(`${c}: câmp lipsă „${k}”`);
    if (!/^\d{4}-\d\d-\d\d$/.test(m.date || '')) bad.push(`${c}: data „${m.date}” nu este AAAA-LL-ZZ`);
    if (!m.sha256?.aff || !m.sha256?.dic) bad.push(`${c}: lipsește sha256 al sursei`);
    for (const k of ['licenseFile', 'sourceFile']) if (m[k] && !existsSync(resolve(OUT, m[k]))) bad.push(`${c}: ${k} ${m[k]} lipsește`);
    if (!lic.includes(`| ${c}.aff, ${c}.dic |`)) bad.push(`${c}: fără rând în LICENSES.md`);
    // fiecare dicționar are textul licenței / notificările autorilor (nu doar un rând în tabel)
    if (!m.licenseFile && !(m.notices?.length)) bad.push(`${c}: fără fișier de licență sau notificări ale autorilor în meta.json`);
    for (const n of m.notices || []) {
      const f = resolve(OUT, n.file);
      if (!existsSync(f)) bad.push(`${c}: notificare lipsă ${n.file}`);
      else if (sha(readFileSync(f)) !== n.sha256) bad.push(`${c}: SHA-256 al ${n.file} ≠ meta.json`);
    }
    if (m.stale) bad.push(`${c}: intrare marcată stale`);
  }
  // fișiere de licență orfane (nelistate) nu trebuie să rămână în dict/ (ar ajunge nedeclarate în pachet); trimiterile „../licenses/X” se rezolvă
  const listed = new Set(Object.values(m0).flatMap((m) => [...(m.notices || []).map((n) => n.file), m.licenseFile, m.sourceFile].filter(Boolean)));
  const walk = (d, rel) => readdirSync(d).flatMap((f) => (statSync(resolve(d, f)).isDirectory() ? (f === 'texts' && rel === 'licenses' ? [] : walk(resolve(d, f), `${rel}/${f}`)) : [`${rel}/${f}`]));
  if (existsSync(resolve(OUT, 'licenses'))) {
    for (const f of walk(resolve(OUT, 'licenses'), 'licenses')) {
      if (!listed.has(f)) bad.push(`fișier orfan în dict/: ${f}`);
      if (/\.(txt|md)$/.test(f)) for (const m of readFileSync(resolve(OUT, f), 'utf8').matchAll(/\.\.\/licenses\/([A-Za-z0-9_.-]+)/g)) if (!existsSync(resolve(OUT, 'licenses', m[1]))) bad.push(`${f}: trimitere „../licenses/${m[1]}” fără fișier`);
    }
  }
  if (bad.length) { console.error('dict/ inconsecvent:\n  ' + bad.join('\n  ')); process.exit(1); }
  console.log(`dict/ consecvent cu meta.json (${Object.keys(m0).length} dicționare, fără rețea)`);
  process.exit(0);
}

const wanted = Object.keys(SOURCES);
const extraCodes = existsSync(EXTRA) ? readdirSync(EXTRA).filter((c) => /^[a-z]{2,3}(-[a-z]+)?$/i.test(c) && existsSync(resolve(EXTRA, c, `${c}.aff`)) && existsSync(resolve(EXTRA, c, `${c}.dic`))) : [];
const complete = () => [...wanted, ...extraCodes].every((c) => existsSync(resolve(OUT, `${c}.aff`)) && existsSync(resolve(OUT, `${c}.dic`))) && existsSync(resolve(OUT, 'meta.json')) && extraCodes.every((c) => JSON.parse(readFileSync(resolve(OUT, 'meta.json'), 'utf8'))[c]) && Object.values(JSON.parse(readFileSync(resolve(OUT, 'meta.json'), 'utf8'))).every((m) => m.licenseFile || m.notices?.length);

if (args.has('--if-missing') && complete()) process.exit(0);

mkdirSync(OUT, { recursive: true });
const meta = {};
const failed = [];
// metadatele anterioare: o sursă fixată (commit/versiune) care aduce alți octeți decât cei înregistrați este o abatere gravă
// (amonte rescris, pachet npm substituit, cache corupt); cere --accept-changes pentru a o accepta conștient
const prev = existsSync(resolve(OUT, 'meta.json')) ? JSON.parse(readFileSync(resolve(OUT, 'meta.json'), 'utf8')) : {};
mkdirSync(resolve(OUT, 'licenses', 'notices'), { recursive: true });
rmSync(resolve(OUT, 'licenses', 'notices'), { recursive: true, force: true });
mkdirSync(resolve(OUT, 'licenses', 'notices'), { recursive: true });
for (const [code, s] of Object.entries(SOURCES)) {
  try {
    let affBuf, dicBuf, version = s.version;
    if (s.npm) {
      const dir = resolve(root, 'node_modules', s.npm);
      if (!existsSync(dir)) throw new Error(`lipsește ${s.npm}; rulează npm install`);
      affBuf = readFileSync(resolve(dir, 'index.aff'));
      dicBuf = readFileSync(resolve(dir, 'index.dic'));
      version = `${s.npm}@${JSON.parse(readFileSync(resolve(dir, 'package.json'), 'utf8')).version}`;
    } else {
      affBuf = await download(s.aff);
      dicBuf = await download(s.dic);
    }
    const p0 = prev[code];
    if (p0?.sha256 && !p0.stale && !args.has('--accept-changes') && (p0.sha256.aff !== sha(affBuf) || p0.sha256.dic !== sha(dicBuf))) {
      throw new Error(`sursa fixată a dat alți octeți decât cei înregistrați în meta.json (SHA-256); verificați amontele, apoi rulați cu --accept-changes`);
    }
    const t = toUtf8(affBuf, dicBuf);
    put(resolve(OUT, `${code}.aff`), t.aff);
    put(resolve(OUT, `${code}.dic`), t.dic);
    const notices = [];
    const nlist = s.npm ? [{ npmFile: 'license' }] : (NOTICES[code] || []).map((url) => ({ url }));
    for (const n of nlist) {
      const nb = n.npmFile ? readFileSync(resolve(root, 'node_modules', s.npm, n.npmFile)) : await download(n.url);
      let base = (n.npmFile || n.url.split('/').pop()).replace(/[^A-Za-z0-9_.-]/g, '_');
      if (!/\.(txt|md)$/i.test(base)) base += '.txt';
      const file = `licenses/notices/${code}/${base}`;
      mkdirSync(resolve(OUT, 'licenses', 'notices', code), { recursive: true });
      writeFileSync(resolve(OUT, file), nb);
      notices.push({ file, sha256: sha(nb), from: n.npmFile ? `${s.npm}/${n.npmFile}` : n.url });
    }
    if (!notices.length) throw new Error('fără notificări de licență pentru această sursă (completați NOTICES)');
    meta[code] = { lang: s.lang, name: s.name, source: s.src, version, date: s.date, license: s.license, chosen: s.chosen, quality: 'full', sha256: { aff: sha(affBuf), dic: sha(dicBuf) }, bytes: Buffer.byteLength(t.aff) + Buffer.byteLength(t.dic), files: { aff: sha(Buffer.from(t.aff)), dic: sha(Buffer.from(t.dic)) }, notices, ...(s.note ? { note: s.note } : {}) };
  } catch (e) {
    failed.push(`${code}: ${e.message}`);
    // păstrăm ce există deja în dict/ (de exemplu fără rețea), cu metadatele din tabel
    if (existsSync(resolve(OUT, `${code}.aff`)) && existsSync(resolve(OUT, `${code}.dic`))) meta[code] = { lang: s.lang, name: s.name, source: s.src, version: s.version || s.npm, date: s.date, license: s.license, chosen: s.chosen, quality: 'full', stale: true };
  }
}

// dict-extra/<cod>/: dicționare predate separat; metadatele vin din SOURCE.md (linii „Cheie: valoare”) și LICENSE
const field = (text, ...keys) => {
  for (const k of keys) {
    const m = text.match(new RegExp(`^[\\s>*#-]*\\**${k}\\**\\s*[:=]\\s*\\**\\s*(.+?)\\s*$`, 'im'));
    if (m) return m[1].replace(/[`*]/g, '').trim();
  }
  return '';
};
for (const code of extraCodes) {
  const d = resolve(EXTRA, code);
  const t = toUtf8(readFileSync(resolve(d, `${code}.aff`)), readFileSync(resolve(d, `${code}.dic`)));
  put(resolve(OUT, `${code}.aff`), t.aff);
  put(resolve(OUT, `${code}.dic`), t.dic);
  const srcMd = existsSync(resolve(d, 'SOURCE.md')) ? readFileSync(resolve(d, 'SOURCE.md'), 'utf8') : '';
  const lic = existsSync(resolve(d, 'LICENSE')) ? readFileSync(resolve(d, 'LICENSE'), 'utf8') : '';
  if (lic) {
    mkdirSync(resolve(OUT, 'licenses'), { recursive: true });
    writeFileSync(resolve(OUT, 'licenses', `${code}.txt`), lic);
  }
  const q = field(srcMd, 'quality', 'calitate').toLowerCase();
  const hasAffixes = /^\s*[PS]FX\s/m.test(t.aff);
  const entries = t.dic.split('\n').length - 2;
  // SOURCE.md este proză + tabele: extragem ce se poate (prima licență SPDX, prima dată ISO, „versiune”), iar restul
  // rămâne în fișierul copiat alături (dict/licenses/<cod>-SOURCE.md)
  const spdx = [...new Set((srcMd.match(/\b(?:GPL-[23]\.0(?:-or-later)?|LGPL-[23]\.\d(?:-or-later)?|MPL-[12]\.\d|MIT|Apache-2\.0|CC BY(?:-SA)? [234]\.0(?: FR)?|Unicode-DFS-2016)\b/g) || []))];
  const dates = (srcMd.match(/\b20\d\d-\d\d-\d\d\b/g) || []).sort();
  const cov = [...srcMd.matchAll(/(\d{1,3}(?:[.,]\d)?)\s*%/g)].map((m) => parseFloat(m[1].replace(',', '.')));
  mkdirSync(resolve(OUT, 'licenses'), { recursive: true });
  if (srcMd) writeFileSync(resolve(OUT, 'licenses', `${code}-SOURCE.md`), srcMd);
  const wordlist = /word ?list|list[ăa]/.test(q) ? true : q === 'full' ? false : !hasAffixes && !/^\s*ICONV\s/m.test(t.aff) ? true : !hasAffixes && entries < 400000 && /list[ăa] simpl[ăa]/i.test(srcMd) && /construit/i.test(srcMd);
  meta[code] = {
    lang: code.toLowerCase().split('-')[0],
    name: field(srcMd, 'name', 'nume', 'language', 'limba') || (srcMd.match(/^#\s*(.+)$/m) || [])[1]?.replace(/—.*$/, '').trim() || code,
    source: field(srcMd, 'source', 'sursa', 'sursă', 'url') || `dict-extra/${code} (vezi licenses/${code}-SOURCE.md)`,
    version: field(srcMd, 'version', 'versiune', 'commit') || (srcMd.match(/\b\d+\.\d+\.\d+\b/) || ['-'])[0],
    date: field(srcMd, 'date', 'data', 'updated') || (dates.length ? dates[dates.length - 1] : '-'),
    license: field(srcMd, 'license', 'licence', 'licență', 'licenta') || spdx.join(' + ') || (lic.split('\n').find((l) => l.trim()) || '').trim().slice(0, 80) || 'vezi dict/licenses/' + code + '.txt',
    quality: wordlist ? 'wordlist' : 'full',
    extra: true,
    entries,
    coverageNote: wordlist && cov.length ? `acoperire măsurată ${Math.min(...cov.filter((x) => x > 20 && x <= 100))}–${Math.max(...cov.filter((x) => x <= 100))} %` : undefined,
    bytes: Buffer.byteLength(t.aff) + Buffer.byteLength(t.dic),
    sha256: { aff: sha(readFileSync(resolve(d, `${code}.aff`))), dic: sha(readFileSync(resolve(d, `${code}.dic`))) },
    files: { aff: sha(Buffer.from(t.aff)), dic: sha(Buffer.from(t.dic)) },
    licenseFile: lic ? `licenses/${code}.txt` : undefined,
  };
  if (EXTRA_META[code]) Object.assign(meta[code], EXTRA_META[code], { coverageNote: EXTRA_META[code].coverage, sourceFile: `licenses/${code}-SOURCE.md` });
  // notificările însoțitoare: textul licenței și creditele din amonte (COPYING, README-upstream.md) + textele partajate din
  // dict-extra/licenses/ la care trimit LICENSE/SOURCE.md prin „../licenses/<fișier>” (copiate în dict/licenses/, unde trimiterea se rezolvă)
  const notices = [];
  const addNotice = (src, file, from) => {
    const nb = readFileSync(src);
    mkdirSync(dirname(resolve(OUT, file)), { recursive: true });
    put(resolve(OUT, file), nb);
    if (!notices.some((n) => n.file === file)) notices.push({ file, sha256: sha(nb), from });
  };
  for (const [from, to] of [['COPYING', 'COPYING.txt'], ['README-upstream.md', 'README-upstream.md']]) if (existsSync(resolve(d, from))) addNotice(resolve(d, from), `licenses/notices/${code}/${to}`, `dict-extra/${code}/${from}`);
  for (const ref of new Set([...`${lic}\n${srcMd}`.matchAll(/\.\.\/licenses\/([A-Za-z0-9_.-]+)/g)].map((m) => m[1]))) {
    if (!existsSync(resolve(EXTRA, 'licenses', ref))) throw new Error(`${code}: trimitere „../licenses/${ref}” fără fișier în dict-extra/licenses/`);
    addNotice(resolve(EXTRA, 'licenses', ref), `licenses/${ref}`, `dict-extra/licenses/${ref}`);
  }
  if (notices.length) meta[code].notices = notices;
}

writeFileSync(resolve(OUT, 'meta.json'), JSON.stringify(meta, null, 1) + '\n');

const usedChosen = new Set(Object.values(meta).flatMap((m) => Object.keys(TEXTS).filter((k) => new RegExp(`(^|[^-A-Za-z0-9.])${k.replace(/\./g, '\\.')}(?![-A-Za-z0-9.])`).test(m.chosen || m.license || ''))));
mkdirSync(resolve(OUT, 'licenses', 'texts'), { recursive: true });
const textFiles = [];
for (const k of [...usedChosen].sort()) {
  try {
    const buf = await download(`https://raw.githubusercontent.com/spdx/license-list-data/${SPDX_TAG}/text/${TEXTS[k]}.txt`);
    writeFileSync(resolve(OUT, 'licenses', 'texts', `${k}.txt`), buf);
    textFiles.push(k);
  } catch (e) {
    const f = resolve(OUT, 'licenses', 'texts', `${k}.txt`);
    if (existsSync(f)) textFiles.push(k); else failed.push(`text licență ${k}: ${e.message}`);
  }
}
const links = (lic) => [...new Set(Object.keys(L).filter((k) => String(lic).includes(k)))].map((k) => `[${k}](${L[k]})`).join(', ');
const rows = Object.entries(meta).map(([code, m]) => `| ${code}.aff, ${code}.dic | ${m.name} | ${m.source} | ${m.version || '-'} | ${m.date || '-'} | ${m.license} | ${m.chosen || m.license}${m.licenseFile ? ` (text: ${m.licenseFile})` : ''} | ${m.quality === 'wordlist' ? `listă de cuvinte, acoperire parțială${m.coverageNote ? ` (${m.coverageNote})` : ''}` : 'complet'}${m.sourceFile ? `; detalii: ${m.sourceFile}` : ''}${m.notices?.length ? `; notificări: ${m.notices.map((n) => n.file).join(', ')}` : ''} |`);
const usedLic = [...new Set(Object.values(meta).flatMap((m) => Object.keys(L).filter((k) => `${m.license} ${m.chosen || ''}`.includes(k))))];
writeFileSync(
  resolve(OUT, 'LICENSES.md'),
  `# Dicționare incluse / Bundled dictionaries

Fișierele \`.aff\`/\`.dic\` din acest dosar sunt **date terțe**: dicționare Hunspell ale unor proiecte independente.
Ele NU sunt sub licența Apache-2.0 a codului ERATA; fiecare rămâne sub licența (licențele) autorilor săi, listate mai jos.
ERATA doar le citește, nemodificate (transcodate la UTF-8 unde era cazul), cu un parser propriu (src/core/hunspell.js);
programul și dicționarele sunt lucrări separate, distribuite împreună (simplă agregare).
Unde autorii oferă mai multe licențe la alegere, coloana „Folosită” arată licența sub care ERATA redistribuie fișierul.
Dicționarele oferite numai sub GPL (de, it, cs, mk și, dacă există, cele din dict-extra) rămân sub GPL; sursa lor
completă este chiar perechea .aff/.dic livrată, iar originea exactă (commit/versiune) este în tabel.

The \`.aff\`/\`.dic\` files are third-party data under their own licences (table below), not under ERATA's Apache-2.0 licence.
GPL-only dictionaries stay under the GPL; their complete source is the shipped .aff/.dic pair.

| Fișiere | Limbă | Sursă (fixată) | Versiune | Actualizat în amonte | Licență (autori) | Folosită | Tip |
|---|---|---|---|---|---|---|---|
${rows.join('\n')}

Notificările de drepturi de autor și de licență ale proiectelor-sursă sunt copiate neschimbate în \`licenses/notices/<cod>/\` (de exemplu nota SCOWL pentru engleză).
Textele licențelor: ${usedLic.map((k) => `[${k}](${L[k]})`).join(' · ')}.
Textele integrale ale licențelor sub care sunt redistribuite fișierele (copii locale, SPDX ${SPDX_TAG}): ${textFiles.map((k) => `[${k}](licenses/texts/${k}.txt)`).join(' · ')}.
Metadatele în format citibil de program: \`dict/meta.json\` (generat de scripts/fetch-dicts.mjs, cu SHA-256 al fișierelor-sursă).
${Object.values(meta).filter((m) => m.note).map((m) => `\nNotă (${m.lang}): ${m.note}`).join('')}
`
);
console.log('Dicționare în dict/:', Object.keys(meta).join(', '));
if (failed.length) {
  console.error('ATENȚIE — surse neaduse:\n  ' + failed.join('\n  '));
  if (!complete()) process.exit(1);
}
void links;
void statSync;
void copyFileSync;
