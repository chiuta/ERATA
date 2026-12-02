// Toate limbile din registru (27): dicționare, scripturi non-latine, majuscule locale, detecție, încărcare leneșă.
// Datele (cuvinte, paragrafe) sunt scrise de autorul motorului: test/eval/langs-all-data.mjs.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Erata, LANGUAGES, LIMITS, registerDictMeta } from '../src/core/engine.js';
import { Hunspell } from '../src/core/hunspell.js';
import { tokenize, caseShape, scriptOf, title } from '../src/core/text.js';
import { detectLanguage } from '../src/core/langid.js';
import { tableRule, uni } from '../src/core/rules/util.js';
import { generate } from '../scripts/gen-rules-index.mjs';
import { DATA, PARTIAL } from './eval/langs-all-data.mjs';
import { evaluate } from './eval/detect25/run.mjs';
import { fragments, LANGS as DETECT_LANGS } from './eval/detect25/fragments.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dir = resolve(root, 'dict');
const meta = JSON.parse(readFileSync(resolve(dir, 'meta.json'), 'utf8'));
registerDictMeta(meta);
const loads = [];
const mk = (opts = {}) =>
  new Erata({
    loadDict: async (n) => {
      loads.push(n);
      return existsSync(`${dir}/${n}.aff`) ? { aff: readFileSync(`${dir}/${n}.aff`, 'utf8'), dic: readFileSync(`${dir}/${n}.dic`, 'utf8') } : null;
    },
    ...opts,
  });
const e = mk();
const spelling = async (t, lang, extra = {}) => (await e.check(t, { lang, ...extra })).matches.filter((m) => m.c === 'spelling').map((m) => t.slice(m.o, m.o + m.l));
const ids = async (t, lang, extra = {}) => (await e.check(t, { lang, ...extra })).matches.map((m) => m.id);
const ALL = JSON.parse(readFileSync(resolve(root, 'scripts/languages.json'), 'utf8')).map((l) => l.code);

test('registru: toate limbile din scripts/languages.json, cu scripturi, dicționare și reguli din indexul generat', () => {
  assert.ok(ALL.length >= 27);
  for (const code of ALL) {
    const d = LANGUAGES[code];
    assert.ok(d, `lipsește ${code}`);
    assert.ok(d.name && d.scripts.length && d.dicts.length && Array.isArray(d.rules) && typeof d.pack === 'object', code);
    assert.ok(typeof d.bundled === 'boolean');
  }
  assert.deepEqual(LANGUAGES.sr.scripts, ['Cyrl', 'Latn']);
  assert.deepEqual(LANGUAGES.yi.scripts, ['Hebr']);
  assert.equal(LANGUAGES.yi.dir, 'rtl');
  assert.deepEqual(LANGUAGES.pt.dicts, ['pt', 'pt-PT']);
  // indexul regulilor este la zi cu fișierele src/core/rules/<cod>.js
  assert.equal(readFileSync(resolve(root, 'src/core/rules/index.js'), 'utf8'), generate(), 'rulează `npm run rules`');
});

test('dicționare: fiecare limbă cu fișiere în dict/ apare ca „inclusă”; metadatele au sursă, versiune, dată, licență', () => {
  for (const [name, m] of Object.entries(meta)) {
    assert.ok(existsSync(`${dir}/${name}.aff`) && existsSync(`${dir}/${name}.dic`), name);
    assert.ok(m.source && m.license && m.date && ['full', 'wordlist'].includes(m.quality), name);
  }
  const lic = readFileSync(resolve(dir, 'LICENSES.md'), 'utf8');
  for (const name of Object.keys(meta)) assert.ok(lic.includes(`${name}.aff, ${name}.dic`), `LICENSES.md: ${name}`);
  assert.ok(/GPL-3\.0\]\(https:\/\/www\.gnu\.org/.test(lic) && /NU sunt sub licența Apache-2.0/.test(lic));
  const st = Object.fromEntries(e.languages().map((l) => [l.code, l]));
  for (const code of Object.keys(DATA)) assert.equal(st[code].status, 'bundled', code);
  for (const code of Object.keys(PARTIAL)) if (meta[code]) assert.equal(st[code].quality, 'wordlist', code);
  // o limbă fără fișiere devine „fără dicționar”
  const saved = meta.la;
  registerDictMeta({ ...meta, la: undefined });
  assert.equal(e.languages().find((l) => l.code === 'la').status, 'none');
  registerDictMeta({ ...meta, la: saved });
  assert.equal(e.languages().find((l) => l.code === 'la').status, 'bundled');
});

for (const [lang, d] of Object.entries(DATA)) {
  test(`${lang}: 30 de cuvinte corecte acceptate, 10 greșite respinse, 5 corecții în top 5, paragraf corect fără alarme`, { timeout: 120000 }, async () => {
    const sp = await e.speller(lang);
    assert.ok(sp, `fără dicționar: ${lang}`);
    assert.ok(d.ok.length >= 30 && d.bad.length >= 10 && d.fix.length >= 5 && d.para.split(/\s+/).length >= 60);
    assert.deepEqual(d.ok.filter((w) => !sp.spell(w)), [], 'cuvinte corecte respinse');
    assert.deepEqual(d.bad.filter((w) => sp.spell(w)), [], 'cuvinte greșite acceptate');
    for (const [w, fix] of d.fix) {
      assert.equal(sp.spell(w), false, w);
      assert.ok(sp.suggest(w, 5).some((s) => s.text === fix), `${w} → ${fix}: ${sp.suggest(w, 5).map((s) => s.text)}`);
    }
    assert.deepEqual(await spelling(d.para, lang), []);
    // un cuvânt greșit din paragraf este semnalat exact pe poziția lui
    const bad = d.bad[0];
    const t = `${bad} ${d.para}`;
    const r = await e.check(t, { lang });
    assert.ok(r.matches.some((m) => m.id === 'SPELLING' && t.slice(m.o, m.o + m.l) === bad), `„${bad}” nesemnalat`);
    e.unload(lang);
  });
}

for (const [lang, text] of Object.entries(PARTIAL)) {
  test(`${lang}: listă de cuvinte parțială — fără alarme ortografice implicit; la cerere, doar indicii; regulile comune merg`, async () => {
    assert.deepEqual(await spelling(text, lang), []);
    assert.ok((await ids(text.replace(' ', '  '), lang)).includes('DOUBLE_SPACE'));
    if (!meta[lang]) return;
    const r = await e.check(lang === 'rue' ? 'ґґщщыь ' + text : 'qqxzzv ' + text, { lang, partialSpelling: true });
    const sp = r.matches.filter((m) => m.c === 'spelling');
    assert.ok(sp.length >= 1 && sp.every((m) => m.sev === 'hint'));
    e.unload(lang);
  });
}

test('limbă fără dicționar: 0 alarme ortografice, regulile comune funcționează', async () => {
  const none = mk({});
  none.loadDict = async () => null;
  for (const lang of ['rue', 'crh', 'rmy', 'hy', 'he']) {
    const r = await none.check('Abc  xyz qqq ,, wrt.', { lang });
    assert.equal(r.matches.filter((m) => m.c === 'spelling').length, 0, lang);
    assert.ok(r.matches.some((m) => m.id === 'DOUBLE_SPACE'), lang);
  }
});

test('scripturi: un cuvânt se verifică doar dacă scriptul lui este al limbii paragrafului', async () => {
  assert.equal(scriptOf('слово'), 'Cyrl');
  assert.equal(scriptOf('λέξη'), 'Grek');
  assert.equal(scriptOf('բառ'), 'Armn');
  assert.equal(scriptOf('וואָרט'), 'Hebr');
  assert.equal(scriptOf('wоrd'), 'Mixed'); // „о” chirilic
  assert.equal(scriptOf("l'été"), 'Latn');
  assert.deepEqual(await spelling('Я купил новый Thinkpadd и qwertzx вчера.', 'ru'), []);
  assert.deepEqual(await spelling('Я купил новый компьютерр вчера.', 'ru'), ['компьютерр']);
  assert.deepEqual(await spelling('Am citit despre перестройкаа și γλώσσαα ieri.', 'ro'), []);
  assert.deepEqual(await spelling('Το νέο Windowz είναι εδώ.', 'el'), []);
  // sârbă: ambele scripturi sunt ale limbii; se încarcă doar dicționarul scriptului prezent
  assert.deepEqual(await spelling('Деца иду у школлу.', 'sr'), ['школлу']);
  assert.deepEqual(await spelling('Deca idu u školu.', 'sr'), []);
  assert.deepEqual(await spelling('Deca idu u škollu.', 'sr'), ['škollu']);
});

test('tokenizare: armeană (՞ ՜ ՛ în cuvânt), idiș (makef, semne combinate), apostrof ucrainean', () => {
  const words = (t) => tokenize(t).filter((x) => x.type === 'word').map((x) => x.text);
  assert.deepEqual(words('Ինչպե՞ս ես։ Վա՜յ, եկա՛վ։'), ['Ինչպե՞ս', 'ես', 'Վա՜յ', 'եկա՛վ']);
  assert.deepEqual(words('ייִדיש־לשון איז שיין.'), ['ייִדיש־לשון', 'איז', 'שיין']);
  assert.deepEqual(words("м'ясо і п’ять"), ["м'ясо", 'і', 'п’ять']);
  assert.equal(caseShape('שלום'), 'lower');
  assert.equal(caseShape('Ελλάδα'), 'title');
  assert.equal(caseShape('ԵՐԵՎԱՆ'), 'upper');
  // limita de cuvânt ține cont de semnele combinatorii
  assert.equal('אַ בוך'.match(uni(/\bא\b/g)), null);
});

test('turcă: i/İ/ı/I — majuscule și minuscule locale', async () => {
  assert.equal(caseShape('İstanbul', 'tr'), 'title');
  assert.equal(caseShape('IŞIK', 'tr'), 'upper');
  assert.equal(title('ışık', 'tr'), 'Işık');
  assert.equal(title('istanbul', 'tr'), 'İstanbul');
  const sp = await e.speller('tr');
  for (const w of ['ışık', 'Işık', 'IŞIK', 'iyi', 'İyi', 'İYİ', 'İstanbul', 'kitap', 'KİTAP', 'Kitap']) assert.equal(sp.spell(w), true, w);
  for (const w of ['KITAP', 'Istanbul']) assert.equal(sp.spell(w), false, w); // „I” este majuscula lui „ı”, nu a lui „i”
  assert.equal(sp.suggest('KITAP', 5)[0].text, 'KİTAP');
  assert.equal(sp.spell("Ankara'ya"), true); // sufix după apostrof la nume proprii
  e.unload('tr');
});

test('greacă: sigma finală, majuscule fără tonos, „;” ca semn de întrebare, ano teleia', async () => {
  const sp = await e.speller('el');
  for (const w of ['δρόμος', 'Δρόμος', 'ΔΡΟΜΟΣ', 'ΑΘΗΝΑ', 'Αθήνα', 'ΣΧΟΛΕΙΟ', 'ΚΟΣΜΟΣ']) assert.equal(sp.spell(w), true, w);
  for (const w of ['δρόμοσ', 'δρομος', 'ΔΡΟΜΜΟΣ']) assert.equal(sp.spell(w), false, w);
  assert.ok(sp.suggest('δρόμοσ', 5).some((s) => s.text === 'δρόμος'));
  assert.ok(sp.suggest('δρομος', 5).some((s) => s.text === 'δρόμος'));
  const r = await e.check('Πού είναι το σχολείο; Είναι κοντά· πολύ κοντά.', { lang: 'el' });
  assert.deepEqual(r.matches.filter((m) => m.c !== 'style').map((m) => m.id), []);
  e.unload('el');
});

test('armeană: „.” nu încheie propoziția (fără alarmă de majusculă); semnele din cuvânt se ignoră la verificare', async () => {
  const t = 'Նա ասաց. վաղը կգամ։ Ինչպե՞ս ես։';
  const r = await e.check(t, { lang: 'hy' });
  assert.deepEqual(r.matches.filter((m) => m.c !== 'style').map((m) => `${m.id}:${t.slice(m.o, m.o + m.l)}`), []);
  e.unload('hy');
});

test('idiș: fără majuscule ⇒ fără alarme de majusculă; ortografia YIVO punctată este acceptată', async () => {
  const t = 'ער איז געקומען. זי האָט געזאָגט אַז עס איז גוט. פֿון ייִדיש קען מען לערנען.';
  const r = await e.check(t, { lang: 'yi' });
  assert.deepEqual(r.matches.filter((m) => m.id === 'SENTENCE_CAPITAL' || m.c === 'spelling').map((m) => t.slice(m.o, m.o + m.l)), []);
  // compus cu makef: se semnalează doar partea necunoscută
  const t2 = 'דאָס איז אַ בוך־קקקקק.';
  const r2 = await e.check(t2, { lang: 'yi' });
  assert.deepEqual(r2.matches.filter((m) => m.c === 'spelling').map((m) => t2.slice(m.o, m.o + m.l)), ['קקקקק']);
  e.unload('yi');
});

test('germană: omonime în .dic (sehen/Sehen), compuse, fixAll nu schimbă doar majuscula', async () => {
  const sp = await e.speller('de');
  for (const w of ['sehen', 'treffen', 'gehen', 'Sehen', 'Haus', 'Hausaufgabe', 'Arbeitszeit', 'Klassenzimmer', 'gemacht']) assert.equal(sp.spell(w), true, w);
  for (const w of ['arbeitszeit', 'Hausaufgabbe', 'sehhen']) assert.equal(sp.spell(w), false, w);
  const t = 'Wir sehen uns morgen und treffen die anderen.';
  assert.deepEqual(await spelling(t, 'de'), []);
  assert.deepEqual((await e.fixAll(t, { lang: 'de' })).edits, []);
  // un cuvânt care există doar ca substantiv nu este „corectat” automat prin majusculă
  const f = await e.fixAll('Das ist mein haus.', { lang: 'de' });
  assert.ok(!f.edits.some((x) => x.replacement === 'Haus'));
  e.unload('de');
});

test('latină: macronuri ignorate; u/v și i/j acceptate ca variante', async () => {
  const sp = await e.speller('la');
  for (const w of ['uva', 'vva', 'iuvenis', 'juvenis', 'ius', 'jus', 'vīnum', 'vinum', 'amīcus', 'Iulius', 'Julius']) assert.equal(sp.spell(w), true, w);
  for (const w of ['vinnum', 'amiccus']) assert.equal(sp.spell(w), false, w);
  e.unload('la');
});

test('maghiară/poloneză/cehă/slovacă/croată/albaneză: varianta cu diacritice apare ca sugestie', async () => {
  for (const [lang, w, want] of [['hu', 'szello', 'szellő'], ['hu', 'tukor', 'tükör'], ['pl', 'zolty', 'żółty'], ['pl', 'lodka', 'łódka'], ['cs', 'reka', 'řeka'], ['sk', 'lahky', 'ľahký'], ['hr', 'dak', 'đak'], ['sq', 'eshte', 'është'], ['tr', 'isik', 'ışık']]) {
    const sp = await e.speller(lang);
    const s = sp.suggest(w, 5).map((x) => x.text);
    assert.ok(s.includes(want), `${lang}: ${w} → ${want}; obținut ${s}`);
    e.unload(lang);
  }
});

test('Hunspell: IGNORE, FULLSTRIP, CIRCUMFIX, NEEDAFFIX pe afix, flaguri num/long, AF, omonime, compuse cu afixe', () => {
  const h = new Hunspell(
    ['SET UTF-8', 'FLAG num', 'IGNORE ´', 'NEEDAFFIX 99', 'CIRCUMFIX 98', 'COMPOUNDBEGIN 97', 'COMPOUNDEND 96', 'COMPOUNDPERMITFLAG 95', 'ONLYINCOMPOUND 94', 'COMPOUNDMIN 2', 'FULLSTRIP',
      'SFX 1 Y 1', 'SFX 1 0 s .', 'SFX 2 Y 1', 'SFX 2 0 t/98 .', 'PFX 3 Y 1', 'PFX 3 0 ge/98 .', 'SFX 4 Y 1', 'SFX 4 0 0/97,94,95 .', 'SFX 5 Y 1', 'SFX 5 ab x ab'].join('\n'),
    ['7', 'haus/1,4', 'tür/96,1', 'mach/2,3', 'stem/99,1', 'gehen', 'gehen/94', 'ab/5', 'wo´rt'].join('\n')
  );
  for (const w of ['haus', 'hauss'.slice(0, 5).replace('ss', 's') + 's', 'gemacht', 'stems', 'haustür', 'haustürs', 'gehen', 'x', 'wort', 'wo´rt']) assert.equal(h.spell(w), true, w);
  for (const w of ['macht', 'gemach', 'stem', 'türhaus', 'haushaus']) assert.equal(h.spell(w), false, w);
  const af = new Hunspell('SET UTF-8\nFLAG long\nAF 2\nAF AaBb\nAF Bb\nSFX Aa Y 1\nSFX Aa 0 x .\nSFX Bb Y 1\nSFX Bb 0 y .', '2\none/1\ntwo/2');
  assert.deepEqual(['onex', 'oney', 'twoy', 'twox'].map((w) => af.spell(w)), [true, true, true, false]);
});

test('reguli: tableRule cu lookahead/lookbehind și $1; o regulă cu înlocuire câștigă în fața SPELLING; linia de pauză pe limbă', async () => {
  const out = [];
  const ctx = { text: 'un xfoo bar si un qfoo baz', lang: 'ro', add: (m) => out.push(m) };
  tableRule('T', 'grammar', [[/(?<=un )([xq])foo(?= ba[rz])/gu, '$1-FOO', 'm']]).run(ctx);
  assert.deepEqual(out.map((m) => m.rep[0]), ['x-FOO', 'q-FOO']);
  // SPELLING pe același interval cu o regulă care propune înlocuire: rămâne regula
  const r = await e.check('Aceasta este o zzqqw.', { lang: 'ro', userRules: [{ id: 'U1', pattern: 'zzqqw', replacement: 'probă', message: 'x', cat: 'style' }] });
  assert.deepEqual(r.matches.filter((m) => m.o === 15).map((m) => m.id), ['U1']);
  const dash = async (lang) => (await e.check('слово - слово', { lang })).matches.find((m) => m.id === 'SPACED_HYPHEN')?.r?.[0];
  if (await dash('ru')) assert.equal(await dash('ru'), ' — ');
  assert.equal((await e.check('cuvânt - cuvânt', { lang: 'ro' })).matches.find((m) => m.id === 'SPACED_HYPHEN').r[0], ' – ');
});

test('încărcare leneșă și LRU: dicționarele se încarcă la prima folosire; cel mult LIMITS.maxDicts rămân după inactivitate', async () => {
  const x = mk();
  loads.length = 0;
  await x.check('Un text simplu.', { lang: 'ro' });
  assert.deepEqual([...new Set(loads)], ['ro']);
  assert.deepEqual(x.loadedDicts(), ['ro']);
  for (const l of ['hu', 'pl', 'bg', 'hr', 'eo']) await x.check('abc def', { lang: l });
  // folosite în ultimele secunde: rămân (sub plafonul dur); după „inactivitate” se evacuează până la maxDicts
  assert.ok(x.loadedDicts().length <= LIMITS.maxDictsHard);
  for (const en of x._dicts.values()) en.usedAt = 1;
  await x.check('abc def', { lang: 'la' });
  assert.ok(x.loadedDicts().length <= LIMITS.maxDicts, x.loadedDicts().join(','));
  assert.ok(x.loadedDicts().includes('la'));
  // limba evacuată se reîncarcă la următoarea folosire și dă același rezultat
  const before = loads.length;
  const r = await x.check('Un textt simplu.', { lang: 'ro' });
  assert.ok(loads.length > before && r.matches.some((m) => m.id === 'SPELLING'));
  x.unload();
  assert.deepEqual(x.loadedDicts(), []);
});

test('detecția limbii: scriptul decide (el, hy, yi; ebraica nu e idiș), chirilicele și latinele se disting', () => {
  const d = (t) => detectLanguage(t)?.lang;
  assert.equal(d('Καλημέρα'), 'el');
  assert.equal(d('Բարև ձեզ'), 'hy');
  assert.equal(d('דאָס איז אַ שיינער טאָג און מיר גייען אין שול'), 'yi');
  assert.equal(d('שלום עולם, מה שלומך היום? אני הולך לבית הספר'), 'he');
  assert.equal(d('Я не знаю, що він сказав, але це дуже цікаво'), 'uk');
  assert.equal(d('Я не знаю, что он сказал, но это очень интересно'), 'ru');
  assert.equal(d('Не знам какво каза той, но това е много интересно'), 'bg');
  assert.equal(d('Не знам што рече тој, но тоа е многу интересно'), 'mk');
  assert.equal(d('Не знам шта је рекао, али то је веома занимљиво'), 'sr');
  assert.equal(d('Nem tudom, hogy mit mondott, de ez nagyon érdekes'), 'hu');
  assert.equal(d('Ne dediğini bilmiyorum ama bu çok ilginç'), 'tr');
  assert.equal(d('Nie wiem, co powiedział, ale to jest bardzo ciekawe'), 'pl');
  assert.equal(d('Nevím, co řekl, ale je to velmi zajímavé'), 'cs');
  assert.equal(d('Neviem, čo povedal, ale je to veľmi zaujímavé'), 'sk');
  assert.equal(d('Nuk e di çfarë tha, por kjo është shumë interesante'), 'sq');
  assert.equal(d('Mi ne scias, kion li diris, sed tio estas tre interesa'), 'eo');
  assert.equal(d('Nescio quid dixerit, sed hoc est mihi et omnibus nobis gratum'), 'la');
});

test('detecția limbii pe fragmente (3–50 de cuvinte, ≥ 40 per limbă): ≥ 95 % la ≥ 8 cuvinte', { timeout: 600000 }, async () => {
  for (const l of DETECT_LANGS) assert.ok(fragments(l).length >= 40, `${l}: ${fragments(l).length} fragmente`);
  assert.ok(DETECT_LANGS.length >= 27);
  const r = await evaluate();
  assert.ok(r.long.ok / r.long.n >= 0.95, `≥8 cuvinte: ${r.long.ok}/${r.long.n} ${JSON.stringify(r.confusion)}`);
  assert.ok(r.short.ok / r.short.n >= 0.85, `3–6 cuvinte: ${r.short.ok}/${r.short.n}`);
  for (const [l, s] of Object.entries(r.per)) {
    // hr fără forme (i)jekaviene nu se poate deosebi de sr latin: motorul se abține (rămâne limba documentului)
    if (l === 'hr') assert.ok(s.ok8 / s.n8 >= 0.5 && !Object.keys(r.confusion).some((k) => k.startsWith('hr→') && !k.endsWith('∅')), `hr: ${JSON.stringify(r.confusion)}`);
    else assert.ok(s.ok8 / s.n8 >= 0.95, `${l}: ${s.ok8}/${s.n8} la ≥8 cuvinte`);
  }
});
