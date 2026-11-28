// Fundalul extensiei: găzduiește motorul ERATA (local, fără rețea) și răspunde mesajelor.
import { Erata, LANGUAGES, DEFAULT_OPTS, registerDictMeta } from '../src/core/engine.js';
import { t, guessUiLang } from './ui-strings.js';
import { isSafePattern } from '../src/core/userrules.js';

const api = globalThis.browser ?? globalThis.chrome;

export const DEFAULT_SETTINGS = {
  enabled: true,
  lang: 'auto',
  defaultLang: 'ro',
  enVariant: 'auto',
  ui: guessUiLang(),
  categories: { spelling: true, grammar: true, punctuation: true, typography: true, style: true },
  disabledRules: [],
  personal: [],
  userRules: [],
  disabledSites: [],
  longSentence: 40,
  partialSpelling: false, // ortografie și cu dicționare „listă de cuvinte” (crh, rue, rmy): dezactivată implicit
  hideNative: true,
  badge: true,
  llm: { enabled: false, endpoint: 'http://127.0.0.1:11434/v1/chat/completions', model: '' },
};

let settings = { ...DEFAULT_SETTINGS };
let dictMeta = {};
const ready = (async () => {
  try {
    const stored = await api.storage.local.get('settings');
    settings = merge(DEFAULT_SETTINGS, stored.settings);
  } catch {
    settings = { ...DEFAULT_SETTINGS };
  }
  try {
    // starea dicționarelor livrate (generată la build din dict/): limbile fără fișiere rămân „fără dicționar”
    dictMeta = JSON.parse(await fetchText('dict/meta.json'));
    registerDictMeta(dictMeta);
  } catch {}
  try {
    await refreshCustomLangs();
  } catch {}
})();

const isObj = (x) => x && typeof x === 'object' && !Array.isArray(x);
const strArr = (x, max = 5000) => (Array.isArray(x) ? x.filter((v) => typeof v === 'string' && v.length < 200).slice(0, max) : null);
/** Acceptă doar câmpuri cu tipul corect; restul revin la valorile implicite. */
function sanitize(raw) {
  const o = isObj(raw) ? raw : {};
  const out = {};
  for (const k of ['enabled', 'hideNative', 'badge', 'partialSpelling']) if (typeof o[k] === 'boolean') out[k] = o[k];
  for (const k of ['lang', 'defaultLang', 'enVariant', 'ui']) if (typeof o[k] === 'string' && o[k].length < 12) out[k] = o[k];
  if (Number.isFinite(o.longSentence)) out.longSentence = Math.max(15, Math.min(120, o.longSentence));
  for (const k of ['disabledRules', 'personal', 'disabledSites']) {
    const a = strArr(o[k]);
    if (a) out[k] = a;
  }
  if (isObj(o.categories)) {
    out.categories = {};
    for (const [k, v] of Object.entries(o.categories)) if (typeof v === 'boolean') out.categories[k] = v;
  }
  if (Array.isArray(o.userRules)) {
    const uiL = out.ui || guessUiLang(); // mesajul implicit al regulilor proprii în limba interfeței
    out.userRules = o.userRules
      .filter((r) => isObj(r) && isSafePattern(r.pattern)) // aceeași validare anti-ReDoS ca în motor (nu o variantă mai slabă)
      .slice(0, 200)
      .map((r) => ({
        id: String(r.id || 'USER_RULE').slice(0, 40),
        pattern: r.pattern,
        flags: typeof r.flags === 'string' ? [...new Set(r.flags.replace(/[^ims]/g, ''))].join('') + 'u' : 'iu',
        replacement: typeof r.replacement === 'string' ? r.replacement.slice(0, 200) : undefined,
        message: typeof r.message === 'string' && r.message ? r.message.slice(0, 200) : t(uiL, 'custom_rule'),
        lang: typeof r.lang === 'string' ? r.lang.slice(0, 8) : 'all',
        cat: ['grammar', 'spelling', 'punctuation', 'typography', 'style'].includes(r.cat) ? r.cat : undefined,
      }));
  }
  if (isObj(o.llm)) {
    out.llm = {};
    if (typeof o.llm.enabled === 'boolean') out.llm.enabled = o.llm.enabled;
    if (typeof o.llm.endpoint === 'string' && o.llm.endpoint.length < 300) out.llm.endpoint = o.llm.endpoint;
    if (typeof o.llm.model === 'string' && o.llm.model.length < 100) out.llm.model = o.llm.model;
  }
  return out;
}

function merge(a, b) {
  const c = sanitize(b);
  return { ...a, ...c, categories: { ...a.categories, ...(c.categories || {}) }, llm: { ...a.llm, ...(c.llm || {}) } };
}

api.storage.onChanged.addListener((ch, area) => {
  if (area === 'local' && ch.settings) settings = merge(DEFAULT_SETTINGS, ch.settings.newValue);
});

// ---------- dicționare ----------
// o singură conexiune IndexedDB reutilizată (înainte se deschidea una nouă la fiecare căutare de dicționar și nu se închidea niciodată)
let idbConn = null;
const idb = () =>
  (idbConn ||= new Promise((res, rej) => {
    const r = indexedDB.open('erata', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('dicts', { keyPath: 'name' });
    r.onsuccess = () => {
      const db = r.result;
      db.onversionchange = () => {
        db.close();
        idbConn = null;
      };
      db.onclose = () => (idbConn = null);
      res(db);
    };
    r.onerror = () => {
      idbConn = null;
      rej(r.error);
    };
  }));
const idbGet = async (name) => {
  let db;
  try {
    db = await idb(); // IndexedDB indisponibil (mod privat etc.): se folosește dicționarul livrat, nu eșuează limba
  } catch {
    return null;
  }
  return new Promise((res) => {
    try {
      const q = db.transaction('dicts').objectStore('dicts').get(name);
      q.onsuccess = () => res(q.result || null);
      q.onerror = () => res(null);
    } catch {
      idbConn = null; // conexiune închisă între timp: următoarea căutare redeschide
      res(null);
    }
  });
};
const idbAll = async () => {
  let db;
  try {
    db = await idb();
  } catch {
    return [];
  }
  return new Promise((res) => {
    try {
      const q = db.transaction('dicts').objectStore('dicts').getAllKeys();
      q.onsuccess = () => res(q.result || []);
      q.onerror = () => res([]);
    } catch {
      idbConn = null;
      res([]);
    }
  });
};

async function fetchText(path) {
  const r = await fetch(api.runtime.getURL(path));
  if (!r.ok) throw new Error(path);
  return r.text();
}

const engine = new Erata({
  loadDict: async (name) => {
    const custom = await idbGet(name);
    if (custom) return { aff: custom.aff, dic: custom.dic };
    try {
      const [aff, dic] = await Promise.all([fetchText(`dict/${name}.aff`), fetchText(`dict/${name}.dic`)]);
      return { aff, dic };
    } catch {
      return null;
    }
  },
});

async function refreshCustomLangs() {
  const keys = await idbAll();
  const known = new Set(Object.values(LANGUAGES).flatMap((d) => d.dicts));
  engine.importedDicts = new Set(keys);
  engine.extraLangs = new Set(keys.filter((k) => !known.has(k) && !Object.hasOwn(LANGUAGES, k)));
}

// ---------- LLM local (opțional) ----------
async function rewrite(text, lang) {
  const cfg = settings.llm;
  if (!cfg.enabled || !cfg.endpoint) throw new Error('llm-disabled');
  const u = new URL(cfg.endpoint);
  if (!['127.0.0.1', 'localhost'].includes(u.hostname)) throw new Error('local-only');
  const origin = `${u.protocol}//${u.hostname}/*`;
  const has = await api.permissions.contains({ origins: [origin] });
  if (!has) throw new Error('permission');
  const r = await fetch(cfg.endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: cfg.model || undefined,
      temperature: 0.3,
      messages: [
        { role: 'system', content: `Rewrite the user's text in ${lang || 'the same language'}: fix errors, keep meaning, tone and language. Reply with the rewritten text only.` },
        { role: 'user', content: text },
      ],
    }),
  });
  if (!r.ok) throw new Error('http ' + r.status);
  const j = await r.json();
  return j.choices?.[0]?.message?.content?.trim() || '';
}

// ---------- mesaje ----------
function engineOpts(extra = {}) {
  return { ...DEFAULT_OPTS, ...settings, ...extra };
}

/** Cel mult 80 000 de caractere, fără a tăia o pereche surogat în două. */
function clip(text) {
  if (typeof text !== 'string') return '';
  if (text.length <= 80000) return text;
  const hi = text.charCodeAt(79999);
  return text.slice(0, hi >= 0xd800 && hi <= 0xdbff ? 79999 : 80000);
}

const handlers = {
  async getSettings() {
    // fiecare limbă cu starea ei: status = 'bundled' | 'imported' | 'none'; quality = 'full' | 'wordlist' | null
    return { settings, languages: engine.languages(), dictMeta };
  },
  async setSettings({ patch }) {
    settings = merge(settings, patch);
    // câmpurile eliminate de sanitizare nu trebuie salvate corupte
    await api.storage.local.set({ settings });
    return { ok: true };
  },
  async check({ text, lang }) {
    return engine.check(clip(text), engineOpts(lang ? { lang } : {}));
  },
  async suggest({ word, lang, context }) {
    return engine.suggest(word, engineOpts({ lang: lang || settings.lang, context }));
  },
  async fixAll({ text, lang }) {
    return engine.fixAll(text, engineOpts(lang ? { lang } : {}));
  },
  async restore({ text, lang }) {
    return engine.restoreDiacritics(text, engineOpts(lang ? { lang } : {}));
  },
  async addWord({ word }) {
    const w = word.trim();
    if (w && !settings.personal.includes(w)) settings.personal = [...settings.personal, w];
    await api.storage.local.set({ settings });
    return { ok: true };
  },
  async disableRule({ id }) {
    if (!settings.disabledRules.includes(id)) settings.disabledRules = [...settings.disabledRules, id];
    await api.storage.local.set({ settings });
    return { ok: true };
  },
  async toggleSite({ host }) {
    const set = new Set(settings.disabledSites);
    set.has(host) ? set.delete(host) : set.add(host);
    settings.disabledSites = [...set];
    await api.storage.local.set({ settings });
    return { disabled: set.has(host) };
  },
  async openOptions() {
    await api.runtime.openOptionsPage();
    return { ok: true };
  },
  async reloadDicts() {
    engine.invalidate();
    await refreshCustomLangs();
    return { ok: true };
  },
  /** Dicționarele aflate acum în memorie (se încarcă leneș, la prima folosire a limbii; cel mult 4, LRU). */
  async dictStatus() {
    return { loaded: engine.loadedDicts(), languages: engine.languages() };
  },
  async unloadDicts({ lang }) {
    engine.unload(typeof lang === 'string' ? lang : undefined);
    return { loaded: engine.loadedDicts() };
  },
  async rewrite({ text, lang }) {
    return { text: await rewrite(text, lang) };
  },
};

api.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  const h = handlers[msg?.t];
  if (!h) return false;
  ready
    .then(() => h(msg))
    .then((r) => sendResponse({ ok: true, ...r }))
    .catch((e) => sendResponse({ ok: false, error: String(e?.message || e) }));
  return true;
});

api.commands?.onCommand.addListener(async (cmd) => {
  const [tab] = await api.tabs.query({ active: true, currentWindow: true });
  if (tab?.id == null) return;
  // „toggle-site” doar în cadrul principal: altfel fiecare iframe ar inversa din nou setarea site-ului
  const opts = cmd === 'toggle-site' ? { frameId: 0 } : undefined;
  api.tabs.sendMessage(tab.id, { t: 'command', cmd }, opts).catch(() => {});
});

api.runtime.onInstalled.addListener((d) => {
  if (d.reason === 'install') api.runtime.openOptionsPage?.();
});
