import { t, guessUiLang, uiDir, UI_LANGS } from './ui-strings.js';
import { SAMPLES, sampleLang } from '../src/core/samples.js';

const api = globalThis.browser ?? globalThis.chrome;
// service worker-ul poate fi adormit: erorile de conexiune se reîncearcă (toate mesajele Studio sunt idempotente)
const send = async (m) => {
  for (let i = 0; ; i++) {
    try {
      return await api.runtime.sendMessage(m);
    } catch (e) {
      if (i >= 2) return null;
      await new Promise((r) => setTimeout(r, 250 * (i + 1)));
    }
  }
};
const $ = (id) => document.getElementById(id);
// fundaluri pentru text alb: raport de contrast >= 4.5:1 (WCAG AA)
const COLORS = { spelling: '#c42418', grammar: '#a85500', punctuation: '#9a4a07', typography: '#2563eb', style: '#7c3aed' };
let ui = guessUiLang();
let timer = 0;
let version = 0;

function applyEdits(text, edits) {
  let out = text;
  for (const e of [...edits].sort((a, b) => b.offset - a.offset)) out = out.slice(0, e.offset) + e.replacement + out.slice(e.offset + e.length);
  return out;
}

/** Înlocuiește [off, off+len) prin „insertText”: păstrează istoricul de undo al textarea-ului (Ctrl+Z anulează corecția). */
function replaceIn(off, len, rep) {
  const t = $('txt');
  t.focus({ preventScroll: true });
  t.setSelectionRange(off, off + len);
  let ok = false;
  try {
    ok = document.execCommand('insertText', false, rep);
  } catch {}
  if (!ok) {
    t.setRangeText(rep, off, off + len, 'end');
    t.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertReplacementText', data: rep }));
  }
}
/** Aplică lista de corecții peste text; pentru texte foarte mari scrie direct valoarea (insertText pe megaocteți e lent). */
function applyTo(edits) {
  const t = $('txt');
  const before = t.value;
  const out = applyEdits(before, edits);
  if (out === before) return;
  if (before.length > 200000) t.value = out;
  else replaceIn(0, before.length, out);
}
// listă de probleme: cel mult atâtea elemente (un text de megaocteți ar produce mii de <li> la fiecare tastă)
const MAX_ITEMS = 200;

async function run() {
  const text = $('txt').value;
  const v = ++version;
  const lang = $('lang').value;
  const r = await send({ t: 'check', text, lang: lang === 'auto' ? undefined : lang });
  if (v !== version || !r?.ok) return;
  const ul = $('issues');
  ul.replaceChildren();
  ul.setAttribute('aria-label', t(ui, 'suggestions'));
  if (!r.matches.length) {
    const li = document.createElement('li');
    li.textContent = text.trim() ? t(ui, 'none') : t(ui, 'empty');
    ul.append(li);
  }
  for (const m of r.matches.slice(0, MAX_ITEMS)) {
    const li = document.createElement('li');
    const chip = document.createElement('span');
    chip.className = 'chip';
    chip.style.background = COLORS[m.c];
    chip.textContent = t(ui, 'cat_' + m.c);
    const ctxA = text.slice(Math.max(0, m.o - 25), m.o);
    const bad = text.slice(m.o, m.o + m.l);
    const ctxB = text.slice(m.o + m.l, m.o + m.l + 25);
    const p = document.createElement('div');
    p.dir = 'auto'; // contextul e în limba textului (idiș, arabă, ebraică…), indiferent de direcția interfeței
    p.append('…' + ctxA, Object.assign(document.createElement('mark'), { textContent: bad }), ctxB + '…');
    const msg = document.createElement('div');
    msg.className = 'muted';
    msg.textContent = m.m;
    const sug = document.createElement('div');
    sug.className = 'sug';
    const addBtn = (rep) => {
      const b = document.createElement('button');
      b.textContent = rep === '' ? '⌫' : rep;
      b.setAttribute('aria-label', rep === '' ? t(ui, 'remove') : rep);
      b.addEventListener('click', () => {
        // rezultatul poate fi învechit (textul s-a schimbat de la verificare): nu aplicăm pe poziții vechi
        if ($('txt').value.slice(m.o, m.o + m.l) !== bad) return schedule(0);
        replaceIn(m.o, m.l, rep);
        const t = $('txt');
        t.setSelectionRange(m.o + rep.length, m.o + rep.length);
        schedule(0);
      });
      sug.append(b);
    };
    if (m.id === 'SPELLING') {
      const more = document.createElement('button');
      more.textContent = '…';
      more.addEventListener('click', async () => {
        more.disabled = true;
        const s = await send({ t: 'suggest', word: bad, lang: r.lang, context: text.slice(Math.max(0, m.o - 100), m.o + 100) });
        more.remove();
        for (const x of (s?.suggestions || []).slice(0, 6)) addBtn(x.text);
        const add = document.createElement('button');
        add.textContent = t(ui, 'add_word');
        add.addEventListener('click', async () => {
          await send({ t: 'addWord', word: bad });
          schedule(0);
        });
        sug.append(add);
      });
      sug.append(more);
    } else for (const rep of (m.r || []).slice(0, 4)) addBtn(rep);
    li.append(chip, p, msg, sug);
    ul.append(li);
  }
  const rd = r.stats?.readability;
  $('stats').textContent = [r.lang, rd ? `${t(ui, 'readability')} ${rd.score}/100 (${t(ui, rd.label)})${rd.approx ? ' ≈' : ''}` : '', r.matches.length ? t(ui, 'issues', { n: r.matches.length }) : ''].filter(Boolean).join(' · ');
}
const schedule = (d = 350) => {
  clearTimeout(timer);
  timer = setTimeout(run, d);
};

(async () => {
  const r0 = await send({ t: 'getSettings' });
  const r = r0?.settings ? r0 : { settings: {}, languages: [] }; // fundal indisponibil: pagina rămâne utilizabilă
  ui = typeof r.settings.ui === 'string' && Object.hasOwn(UI_LANGS, r.settings.ui) ? r.settings.ui : ui;
  document.documentElement.lang = ui;
  document.documentElement.dir = uiDir(ui);
  document.title = 'ERATA — ' + t(ui, 'studio');
  $('title').textContent = 'ERATA · ' + t(ui, 'studio');
  $('hint').textContent = t(ui, 'studio_hint');
  $('txt').setAttribute('aria-label', t(ui, 'studio'));
  $('lang').setAttribute('aria-label', t(ui, 'language'));
  $('copy').setAttribute('aria-label', t(ui, 'copy'));
  $('copy').title = t(ui, 'copy');
  $('sample').textContent = t(ui, 'sample_text');
  $('fix').textContent = t(ui, 'fix_all');
  $('restore').textContent = t(ui, 'restore');
  const LANG_NOTE = { get none() { return t(ui, 'dict_state_none_short'); }, get wordlist() { return t(ui, 'dict_state_wordlist_short'); } };
  $('lang').append(
    new Option(t(ui, 'auto'), 'auto'),
    ...r.languages.map((l) => {
      const note = l.status === 'none' ? LANG_NOTE.none : l.quality === 'wordlist' ? LANG_NOTE.wordlist : '';
      const o = new Option(note ? `${l.name} (${note})` : l.name, l.code);
      o.lang = l.code; // numele limbii e în limba ei: cititorul de ecran folosește vocea potrivită
      return o;
    })
  );
  $('txt').addEventListener('input', () => schedule());
  $('lang').addEventListener('change', () => schedule(0));
  // corecția în bloc se aplică numai dacă textul nu s-a schimbat cât a durat cererea (altfel pozițiile ar strica textul)
  const bulk = (type) => async (ev) => {
    const btn = ev.currentTarget;
    if (btn.disabled) return;
    btn.disabled = true;
    try {
      const text = $('txt').value;
      const x = await send({ t: type, text, lang: $('lang').value === 'auto' ? undefined : $('lang').value });
      if (x?.ok && $('txt').value === text) applyTo(x.edits);
    } finally {
      btn.disabled = false;
      schedule(0);
    }
  };
  // testul de 30 de secunde: pune în câmp un text de probă (sintetic, cu greșeli intenționate) și îl verifică pe loc
  $('sample').addEventListener('click', () => {
    const l = sampleLang($('lang').value, ui);
    $('txt').value = SAMPLES[l];
    if (Object.hasOwn(SAMPLES, $('lang').value) === false) $('lang').value = l;
    $('txt').focus({ preventScroll: true });
    schedule(0);
  });
  $('fix').addEventListener('click', bulk('fixAll'));
  $('restore').addEventListener('click', bulk('restore'));
  let copyT = 0;
  $('copy').addEventListener('click', async () => {
    const v = $('txt').value;
    let ok = false;
    try {
      await navigator.clipboard.writeText(v);
      ok = true;
    } catch {
      $('txt').select(); // rezerva: clipboard API poate fi refuzat; selectăm și copiem clasic
      try {
        ok = document.execCommand('copy');
      } catch {}
    }
    const f = $('flash');
    f.textContent = ok ? '✓ ' + t(ui, 'copy') : '';
    clearTimeout(copyT);
    copyT = setTimeout(() => (f.textContent = ''), 1800);
  });
  schedule(0);
})();
