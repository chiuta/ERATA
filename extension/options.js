import { t, UI_LANGS, UI_MACHINE, guessUiLang, uiDir } from './ui-strings.js';
import { Hunspell, decodeBytes } from '../src/core/hunspell.js';
import { analyzePattern } from '../src/core/userrules.js';

const api = globalThis.browser ?? globalThis.chrome;
const send = (m) => api.runtime.sendMessage(m);
const root = document.getElementById('root');
let S;
let langs = [];
let ui = guessUiLang();

const h = (tag, attrs = {}, ...kids) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') n.className = v;
    else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
    else if (v === true) n.setAttribute(k, '');
    else if (v !== false && v != null) n.setAttribute(k, v);
  }
  for (const k of kids.flat()) n.append(k instanceof Node ? k : document.createTextNode(String(k)));
  return n;
};

async function save(patch) {
  Object.assign(S, patch);
  await send({ t: 'setSettings', patch });
  flash();
}
let flashTimer;
function flash(msg, bad = false) {
  const el = document.getElementById('flash');
  if (!el) return;
  el.setAttribute('role', bad ? 'alert' : 'status');
  el.textContent = msg ?? '✓ ' + t(ui, 'saved');
  clearTimeout(flashTimer);
  flashTimer = setTimeout(() => (el.textContent = ''), bad ? 6000 : 1500);
}

const check = (label, key, get = () => S[key], set = (v) => save({ [key]: v })) => {
  const i = h('input', { type: 'checkbox' });
  i.checked = !!get();
  i.addEventListener('change', () => set(i.checked));
  return h('label', {}, i, label);
};

function render() {
  ui = S.ui || ui;
  document.documentElement.lang = ui;
  document.documentElement.dir = uiDir(ui);
  document.title = 'ERATA — ' + t(ui, 'settings');
  root.replaceChildren();
  root.append(h('div', { class: 'row', style: 'justify-content:space-between' }, h('h1', {}, 'ERATA'), h('span', { id: 'flash', class: 'muted', role: 'status' })));
  root.append(h('p', { class: 'muted' }, t(ui, 'tagline') + '. ' + t(ui, 'privacy')));

  // General
  const uiSel = h('select', {}, ...Object.entries(UI_LANGS).map(([c, n]) => h('option', { value: c, selected: c === ui }, n)));
  uiSel.addEventListener('change', async () => {
    await save({ ui: uiSel.value });
    render();
  });
  const defSel = h('select', {}, ...langs.map((l) => h('option', { value: l.code, selected: l.code === S.defaultLang }, l.name)));
  defSel.addEventListener('change', () => save({ defaultLang: defSel.value }));
  const enSel = h('select', {}, ...[['auto', 'US + GB'], ['us', 'US'], ['gb', 'GB']].map(([v, n]) => h('option', { value: v, selected: v === S.enVariant }, n)));
  enSel.addEventListener('change', () => save({ enVariant: enSel.value }));
  const long = h('input', { type: 'number', min: 15, max: 120, value: S.longSentence });
  long.addEventListener('change', () => save({ longSentence: Math.max(15, Math.min(120, +long.value || 40)) }));
  root.append(
    h('h2', {}, t(ui, 'general')),
    check(t(ui, 'enabled'), 'enabled'),
    h('div', { class: 'grid' }, t(ui, 'ui_lang'), uiSel, t(ui, 'default_lang'), defSel, t(ui, 'en_variant'), enSel, t(ui, 'long_sentence'), long),
    ...(UI_MACHINE.includes(ui) ? [h('p', { class: 'note', lang: 'en', dir: 'ltr' }, 'Machine translation, not yet reviewed by a native speaker. Corrections are welcome: https://github.com/chiuta/ERATA/issues')] : []),
    check(t(ui, 'badge'), 'badge'),
    check(t(ui, 'hide_native'), 'hideNative')
  );

  // Categorii
  root.append(
    h('h2', {}, t(ui, 'categories')),
    ...['spelling', 'grammar', 'punctuation', 'typography', 'style'].map((c) =>
      check(t(ui, 'cat_' + c), c, () => S.categories[c], (v) => save({ categories: { ...S.categories, [c]: v } }))
    )
  );

  // Dicționar personal
  const pers = h('textarea', { rows: 6, 'aria-label': t(ui, 'personal') }, S.personal.join('\n'));
  pers.addEventListener('change', () => save({ personal: [...new Set(pers.value.split(/\n+/).map((x) => x.trim()).filter(Boolean))] }));
  root.append(h('h2', {}, t(ui, 'personal')), pers);

  // Reguli dezactivate
  const dis = h('div', { class: 'row' });
  for (const id of S.disabledRules) {
    dis.append(h('button', { class: 'danger', title: t(ui, 'remove'), 'aria-label': `${t(ui, 'remove')}: ${id}`, onclick: () => save({ disabledRules: S.disabledRules.filter((x) => x !== id) }).then(render) }, id + ' ✕'));
  }
  if (!S.disabledRules.length) dis.append(h('span', { class: 'muted' }, t(ui, 'empty')));
  root.append(h('h2', {}, t(ui, 'disabled_rules')), dis);

  // Site-uri dezactivate
  const sites = h('div', { class: 'row' });
  for (const s of S.disabledSites) sites.append(h('button', { class: 'danger', title: t(ui, 'remove'), 'aria-label': `${t(ui, 'remove')}: ${s}`, onclick: () => save({ disabledSites: S.disabledSites.filter((x) => x !== s) }).then(render) }, s + ' ✕'));
  if (!S.disabledSites.length) sites.append(h('span', { class: 'muted' }, t(ui, 'empty')));
  root.append(h('h2', {}, t(ui, 'disabled_sites')), sites);

  // Reguli proprii
  root.append(h('h2', {}, t(ui, 'rules')), customRules());

  // Dicționare importate
  root.append(h('h2', {}, t(ui, 'langs_title')), langTable());
  root.append(h('h2', {}, t(ui, 'dicts')), dictImport());

  // LLM local
  root.append(h('h2', {}, t(ui, 'llm_title')), llmSection());

  // Export / import
  const file = h('input', { type: 'file', accept: '.json', hidden: true });
  file.setAttribute('aria-label', t(ui, 'import'));
  file.addEventListener('change', async () => {
    try {
      const raw = JSON.parse(await file.files[0].text());
      if (!raw || typeof raw !== 'object' || Array.isArray(raw)) throw new Error('shape');
      // doar chei cunoscute; fundalul validează tipurile, iar noi reîncărcăm starea validată (nu cea brută)
      const patch = Object.fromEntries(Object.entries(raw).filter(([k]) => k !== '__proto__' && Object.hasOwn(S, k)));
      if (!Object.keys(patch).length) throw new Error('empty');
      await send({ t: 'setSettings', patch });
      S = (await send({ t: 'getSettings' })).settings;
      render();
      flash();
    } catch {
      flash(t(ui, 'import_invalid'), true);
    }
    file.value = '';
  });
  root.append(
    h('h2', {}, t(ui, 'advanced')),
    h('div', { class: 'row' },
      h('button', { onclick: () => download('erata-settings.json', JSON.stringify(S, null, 2)) }, t(ui, 'export')),
      h('button', { onclick: () => file.click() }, t(ui, 'import')),
      h('button', { onclick: () => api.tabs.create({ url: api.runtime.getURL('studio.html') }) }, t(ui, 'studio')),
      file)
  );

  // Scurtături (aceleași ca în manifest; se pot schimba din setările browserului)
  root.append(
    h('h2', {}, t(ui, 'shortcuts')),
    h('ul', { style: 'padding-inline-start:1.2em' }, ...[
      ['Alt+Shift+F', t(ui, 'fix_all')],
      ['Alt+Shift+E', `${t(ui, 'site_on')} / ${t(ui, 'site_off')}`],
      ['Alt+Shift+Space', t(ui, 'suggestions')],
      ['Alt+Shift+M', t(ui, 'open_menu')],
      ['Esc', t(ui, 'close')],
    ].map(([k, v]) => h('li', {}, h('code', { dir: 'ltr' }, k), ' — ', v)))
  );
}

function download(name, text) {
  const a = h('a', { href: URL.createObjectURL(new Blob([text], { type: 'application/json' })), download: name });
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function customRules() {
  const wrap = h('div');
  const tbl = h('table');
  const draw = () => {
    tbl.replaceChildren(h('tr', {}, ...[t(ui, 'pattern'), t(ui, 'replacement'), t(ui, 'message'), t(ui, 'language'), ''].map((x) => h('th', {}, x))));
    S.userRules.forEach((r, i) =>
      tbl.append(
        h('tr', {}, h('td', {}, h('code', {}, r.pattern)), h('td', {}, r.replacement ?? ''), h('td', {}, r.message ?? ''), h('td', {}, r.lang || 'all'),
          h('td', {}, h('button', { class: 'danger', title: t(ui, 'remove'), 'aria-label': `${t(ui, 'remove')}: ${r.pattern}`, onclick: () => save({ userRules: S.userRules.filter((_, j) => j !== i) }).then(draw) }, '✕')))
      )
    );
  };
  draw();
  const p = h('input', { type: 'text', placeholder: '\\bteh\\b', 'aria-label': t(ui, 'pattern') });
  const rp = h('input', { type: 'text', placeholder: 'the', 'aria-label': t(ui, 'replacement') });
  const ms = h('input', { type: 'text', placeholder: '…', 'aria-label': t(ui, 'message') });
  const lg = h('select', { 'aria-label': t(ui, 'language') }, h('option', { value: 'all' }, '*'), ...langs.map((l) => h('option', { value: l.code }, l.code)));
  const err = h('span', { class: 'muted', role: 'alert' });
  const add = h('button', {
    onclick: async () => {
      if (!p.value) return;
      // aceeași analiză statică ca în fundal și în motor: nu acceptăm în tăcere un tipar care va fi aruncat
      if (!analyzePattern(p.value).ok) {
        err.textContent = t(ui, 'pattern_unsafe');
        return;
      }
      err.textContent = '';
      await save({ userRules: [...S.userRules, { id: 'USER_' + Date.now().toString(36), pattern: p.value, flags: 'giu', replacement: rp.value, message: ms.value || t(ui, 'custom_rule'), lang: lg.value }] });
      p.value = rp.value = ms.value = '';
      draw();
    },
  }, t(ui, 'add'));
  wrap.append(tbl, h('div', { class: 'row', style: 'margin-top:8px' }, p, rp, ms, lg, add), err);
  return wrap;
}

const stateText = (l) =>
  l.status === 'imported' ? t(ui, 'dict_state_imported') : l.status === 'none' ? t(ui, 'dict_state_none') : l.quality === 'wordlist' ? t(ui, 'dict_state_wordlist') : t(ui, 'dict_state_bundled');

/** Toate limbile de verificare, cu starea dicționarului fiecăreia. */
function langTable() {
  const wrap = h('div');
  const tbl = h('table');
  const draw = (list, loaded = []) => {
    tbl.replaceChildren(
      ...list.map((l) =>
        h('tr', {},
          h('td', {}, h('code', {}, l.code)),
          h('td', { lang: l.code, dir: l.dir || 'ltr' }, l.name),
          h('td', {}, stateText(l) + (l.loaded || loaded.includes(l.code) ? ` · ${t(ui, 'dict_state_loaded')}` : '')))
      )
    );
  };
  draw(langs);
  send({ t: 'dictStatus' }).then((r) => r?.ok && draw(r.languages)).catch(() => {});
  wrap.append(
    h('p', { class: 'muted' }, t(ui, 'langs_note')),
    tbl,
    check(t(ui, 'partial_spelling'), 'partialSpelling'),
    h('p', { class: 'muted' }, h('a', { href: api.runtime.getURL('dict/LICENSES.md'), target: '_blank', rel: 'noopener' }, t(ui, 'dict_licenses')))
  );
  return wrap;
}

const MAX_ENTRY = 80 * 1024 * 1024;

/** Cititor ZIP minimal (intrări „stored” sau „deflate”), pentru pachete cu .aff + .dic. Nu scrie nimic pe disc. */
async function unzip(buf) {
  const u8 = new Uint8Array(buf);
  const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
  let eocd = -1;
  for (let i = u8.length - 22; i >= Math.max(0, u8.length - 66000); i--) {
    if (dv.getUint32(i, true) === 0x06054b50) {
      eocd = i;
      break;
    }
  }
  if (eocd < 0) throw new Error('zip');
  const count = dv.getUint16(eocd + 10, true);
  let p = dv.getUint32(eocd + 16, true);
  const out = new Map();
  for (let k = 0; k < count && k < 200; k++) {
    if (p + 46 > u8.length || dv.getUint32(p, true) !== 0x02014b50) break;
    const method = dv.getUint16(p + 10, true);
    const csize = dv.getUint32(p + 20, true);
    const usize = dv.getUint32(p + 24, true);
    const nlen = dv.getUint16(p + 28, true);
    const elen = dv.getUint16(p + 30, true);
    const clen = dv.getUint16(p + 32, true);
    const lho = dv.getUint32(p + 42, true);
    const name = new TextDecoder().decode(u8.subarray(p + 46, p + 46 + nlen));
    p += 46 + nlen + elen + clen;
    if (!/\.(aff|dic)$/i.test(name) || name.includes('..') || usize > MAX_ENTRY) continue; // doar ce ne trebuie; fără bombe
    const start = lho + 30 + dv.getUint16(lho + 26, true) + dv.getUint16(lho + 28, true);
    if (start + csize > u8.length) throw new Error('zip');
    if (dv.getUint16(p - (46 + nlen + elen + clen) + 8, true) & 1) continue; // intrare criptată: nu o putem citi
    const data = u8.subarray(start, start + csize);
    if (method === 0) out.set(name, data);
    else if (method === 8) {
      // plafon aplicat ÎN TIMPUL decomprimării (dimensiunea declarată în ZIP poate minți): nicio bombă ZIP în memorie
      const reader = new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();
      const parts = [];
      let total = 0;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        total += value.byteLength;
        if (total > MAX_ENTRY) {
          await reader.cancel();
          throw new Error('zip-size');
        }
        parts.push(value);
      }
      out.set(name, new Uint8Array(await new Blob(parts).arrayBuffer()));
    }
  }
  return out;
}

function dictImport() {
  const wrap = h('div');
  const list = h('div', { class: 'row' });
  // alegerea limbii: una dintre limbile cunoscute sau un cod nou
  const sel = h('select', { 'aria-label': t(ui, 'import_lang') }, ...langs.map((l) => h('option', { value: l.code }, `${l.code} — ${l.name}`)), h('option', { value: '' }, t(ui, 'import_other')));
  const code = h('input', { type: 'text', placeholder: t(ui, 'dict_code'), size: 8, 'aria-label': t(ui, 'dict_code'), hidden: true });
  sel.addEventListener('change', () => (code.hidden = sel.value !== ''));
  const files = h('input', { type: 'file', accept: '.zip,.aff,.dic,.oxt,.xpi', multiple: true, 'aria-label': t(ui, 'import_zip') });
  const msg = h('span', { class: 'muted', role: 'status' });
  const say = (text, bad = false) => {
    msg.setAttribute('role', bad ? 'alert' : 'status');
    msg.textContent = text;
  };
  const openDb = () =>
    new Promise((res, rej) => {
      const r = indexedDB.open('erata', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('dicts', { keyPath: 'name' });
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
  const store = async (fn) => {
    const db = await openDb();
    try {
      await new Promise((res, rej) => {
        const tx = db.transaction('dicts', 'readwrite');
        fn(tx.objectStore('dicts'));
        tx.oncomplete = res;
        tx.onerror = () => rej(tx.error);
        tx.onabort = () => rej(tx.error || new Error('abort')); // ex. QuotaExceededError la un dicționar mare: nu rămâne promisiune pendinte
      });
    } finally {
      db.close();
    }
  };

  const go = h('button', {
    onclick: async () => {
      const c = (sel.value || code.value).trim().toLowerCase();
      const picked = [...files.files];
      if (!/^[a-z]{2,3}(-[a-z0-9]+)?$/i.test(c) || !picked.length) {
        say(t(ui, 'import_invalid'), true);
        return;
      }
      try {
        // fie un ZIP (și .oxt/.xpi sunt ZIP-uri) cu exact un .aff și un .dic, fie perechea de fișiere
        let affB, dicB;
        const zip = picked.find((f) => /\.(zip|oxt|xpi)$/i.test(f.name));
        if (zip) {
          const entries = await unzip(await zip.arrayBuffer());
          const affs = [...entries.keys()].filter((n) => /\.aff$/i.test(n) && !/hyph/i.test(n));
          const dics = [...entries.keys()].filter((n) => /\.dic$/i.test(n) && !/hyph/i.test(n));
          // mai multe perechi (ex. de_DE, de_AT): se alege cea al cărei nume începe cu codul limbii
          const pick = (arr) => (arr.length === 1 ? arr[0] : arr.find((n) => n.split('/').pop().toLowerCase().startsWith(c.split('-')[0])));
          const a = pick(affs);
          const d = pick(dics);
          if (!a || !d) {
            say(t(ui, 'import_zip_bad'), true);
            return;
          }
          affB = entries.get(a);
          dicB = entries.get(d);
        } else {
          const a = picked.find((f) => /\.aff$/i.test(f.name));
          const d = picked.find((f) => /\.dic$/i.test(f.name));
          if (!a || !d) {
            say(t(ui, 'import_invalid'), true);
            return;
          }
          affB = new Uint8Array(await a.arrayBuffer());
          dicB = new Uint8Array(await d.arrayBuffer());
        }
        // decodare după BOM / directiva SET (aceeași funcție ca în motor), apoi stocare ca UTF-8
        const A = decodeBytes(affB);
        const D = decodeBytes(dicB, A.label);
        const fallback = A.warnings.length > 0;
        const affT = /^\s*SET\s+\S+/m.test(A.text) ? A.text.replace(/^(\s*)SET\s+\S+/m, '$1SET UTF-8') : 'SET UTF-8\n' + A.text;
        const hs = new Hunspell(affT, D.text, { name: c, lang: c });
        if (!hs.size) {
          say(t(ui, 'import_invalid'), true);
          return;
        }
        // numele sub care motorul caută dicționarul limbii (primul din registru; pentru sr: după script)
        const known = langs.find((l) => l.code === c);
        // nume de dicționar cunoscut, cu majusculele lui (en-GB, pt-PT): altfel „en-gb” ar deveni o limbă nouă inexistentă
        const exact = langs.flatMap((l) => l.dicts || []).find((n) => n.toLowerCase() === c);
        const name = c === 'sr' && /[a-z]/i.test(hs.tryChars) && !/[\u0400-\u04ff]/.test(hs.tryChars) ? 'sr-latn' : exact || known?.dictName || c;
        await store((os) => os.put({ name, aff: affT, dic: D.text }));
        await send({ t: 'reloadDicts' });
        say(`${t(ui, 'import_done', { code: c, n: hs.size })}${fallback ? ' ⚠ ' + t(ui, 'import_encoding') : ''}`, fallback);
        files.value = '';
        await refresh();
      } catch {
        say(t(ui, 'import_invalid'), true);
      }
    },
  }, t(ui, 'import'));
  async function refresh() {
    const r = await send({ t: 'getSettings' });
    langs = r.languages;
    const imported = langs.filter((l) => l.status === 'imported');
    list.replaceChildren(
      ...imported.map((l) =>
        h('button', {
          class: 'danger',
          title: t(ui, 'dict_remove'),
          'aria-label': `${t(ui, 'dict_remove')}: ${l.code}`,
          onclick: async () => {
            await store((os) => {
              // toate numele de dicționar ale limbii (en: en + en-GB; pt: pt + pt-PT; sr: sr + sr-latn)
              for (const n of new Set([l.code, ...(l.dicts || [])])) os.delete(n);
            });
            await send({ t: 'reloadDicts' });
            await refresh();
          },
        }, `${l.code} ✕`)
      )
    );
    if (!imported.length) list.append(h('span', { class: 'muted' }, t(ui, 'empty')));
  }
  refresh();
  wrap.append(h('p', { class: 'muted' }, t(ui, 'import_dict') + ' ' + t(ui, 'import_zip') + '.'), list, h('div', { class: 'row', style: 'margin-top:8px' }, sel, code, files, go, msg));
  return wrap;
}

function llmSection() {
  const L = S.llm;
  const ep = h('input', { type: 'text', value: L.endpoint, size: 44, 'aria-label': t(ui, 'llm_endpoint') });
  const md = h('input', { type: 'text', value: L.model, size: 16, 'aria-label': t(ui, 'llm_model') });
  const on = h('input', { type: 'checkbox' });
  on.checked = L.enabled;
  const apply = async () => {
    const llm = { enabled: on.checked, endpoint: ep.value.trim(), model: md.value.trim() };
    if (llm.enabled) {
      try {
        const u = new URL(llm.endpoint);
        if (!['127.0.0.1', 'localhost'].includes(u.hostname)) throw new Error('local-only');
        const origin = `${u.protocol}//${u.hostname}/*`;
        const ok = await api.permissions.request({ origins: [origin] });
        if (!ok) llm.enabled = false;
      } catch {
        llm.enabled = false;
      }
      on.checked = llm.enabled;
    }
    await save({ llm });
  };
  on.addEventListener('change', apply);
  ep.addEventListener('change', apply);
  md.addEventListener('change', apply);
  return h('div', {}, h('p', { class: 'muted' }, t(ui, 'llm_note')), h('label', {}, on, t(ui, 'enabled')), h('div', { class: 'grid' }, t(ui, 'llm_endpoint'), ep, t(ui, 'llm_model'), md));
}

(async () => {
  const r = await send({ t: 'getSettings' });
  S = r.settings;
  langs = r.languages;
  render();
})();
