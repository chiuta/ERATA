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
const CATEGORY_KEYS = ['spelling', 'grammar', 'punctuation', 'typography', 'style'];
const LANG_RE = /^(?:auto|[a-z]{2,3}(?:-[A-Za-z0-9]{2,8})?)$/;
/** Cod de limbă acceptat (nimic altceva nu ajunge în motor sau în promptul LLM-ului local). */
export const cleanLang = (l) => (typeof l === 'string' && LANG_RE.test(l) ? l : undefined);

/**
 * Punctul final LLM: doar http://127.0.0.1 sau http://localhost (orice port/cale), fără credențiale în URL.
 * https/ftp/ws etc. sunt respinse (permisiunea opțională este cerută doar pentru http://127.0.0.1/* și http://localhost/*).
 * @returns {URL} sau aruncă
 */
export function localEndpoint(str) {
  const u = new URL(str);
  if (u.protocol !== 'http:') throw new Error('local-only');
  if (!['127.0.0.1', 'localhost'].includes(u.hostname)) throw new Error('local-only');
  if (u.username || u.password) throw new Error('local-only');
  return u;
}

/**
 * Plafon suplimentar anti-ReDoS peste `isSafePattern` din motor: tiparele cu 3+ repetări variabile (`*`, `+`, `{n,}`, `{n,m}`
 * cu m-n ≥ 2), precum `[a-z]*[a-z]*[a-z]*c` sau `a{0,99}a{0,99}a{0,99}b`, trec de analiza din motor, dar sunt polinomiale de
 * grad ≥ 4 și blochează fundalul extensiei pe o fereastră de 1500 de caractere.
 */
export function variableRepeats(pattern) {
  let n = 0;
  for (let i = 0; i < pattern.length; i++) {
    const c = pattern[i];
    if (c === '\\') i++;
    else if (c === '[') {
      for (i++; i < pattern.length && pattern[i] !== ']'; i++) if (pattern[i] === '\\') i++;
    } else if (c === '*' || c === '+') n++;
    else if (c === '{') {
      const m = /^\{(\d+)(?:(,)(\d*))?\}/.exec(pattern.slice(i, i + 24));
      if (m) {
        if (m[2] && (m[3] === '' || +m[3] - +m[1] >= 2)) n++;
        i += m[0].length - 1;
      }
    }
  }
  return n;
}
export const MAX_VARIABLE_REPEATS = 2;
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
    for (const k of CATEGORY_KEYS) if (typeof o.categories[k] === 'boolean') out.categories[k] = o.categories[k]; // doar cheile cunoscute (nu „__proto__” etc.)
  }
  if (Array.isArray(o.userRules)) {
    const uiL = out.ui || guessUiLang(); // mesajul implicit al regulilor proprii în limba interfeței
    out.userRules = o.userRules
      .filter((r) => isObj(r) && isSafePattern(r.pattern)) // aceeași validare anti-ReDoS ca în motor (nu o variantă mai slabă)
      .slice(0, 200)
      .map((r) => ({
        // regulile peste plafonul anti-ReDoS se păstrează (utilizatorul nu pierde date), dar rămân oprite
        ...(r.enabled === false || variableRepeats(r.pattern) > MAX_VARIABLE_REPEATS ? { enabled: false } : {}),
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
    if (typeof o.llm.endpoint === 'string' && o.llm.endpoint.length < 300) {
      try {
        localEndpoint(o.llm.endpoint); // un punct final care nu e local nu se păstrează nici măcar dezactivat
        out.llm.endpoint = o.llm.endpoint;
      } catch {}
    }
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
const LLM_TEXT_MAX = 5000; // se trimite o propoziție, nu un document
const LLM_REPLY_MAX = 200_000; // octeți acceptați în răspuns
async function rewrite(text, lang) {
  const cfg = settings.llm;
  if (!cfg.enabled || !cfg.endpoint) throw new Error('llm-disabled');
  if (typeof text !== 'string' || !text || text.length > LLM_TEXT_MAX) throw new Error('bad-text');
  const u = localEndpoint(cfg.endpoint);
  const origin = `${u.protocol}//${u.hostname}/*`;
  const has = await api.permissions.contains({ origins: [origin] });
  if (!has) throw new Error('permission');
  const code = cleanLang(lang);
  const r = await fetch(u.href, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    redirect: 'error', // o redirecționare spre alt gazdă nu este urmată
    credentials: 'omit',
    cache: 'no-store',
    referrerPolicy: 'no-referrer',
    signal: AbortSignal.timeout(60000),
    body: JSON.stringify({
      model: cfg.model || undefined,
      temperature: 0.3,
      messages: [
        { role: 'system', content: `Rewrite the user's text in ${code && code !== 'auto' ? code : 'the same language'}: fix errors, keep meaning, tone and language. Reply with the rewritten text only.` },
        { role: 'user', content: text },
      ],
    }),
  });
  if (!r.ok) throw new Error('http ' + r.status);
  const raw = await r.text();
  if (raw.length > LLM_REPLY_MAX) throw new Error('reply-too-large');
  const c = JSON.parse(raw)?.choices?.[0]?.message?.content;
  return typeof c === 'string' ? c.trim().slice(0, LLM_TEXT_MAX * 4) : '';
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

const MAX_PERSONAL = 5000;
const goodStr = (x, max) => typeof x === 'string' && x.length <= max;

/** Handlere accesibile din scripturile de conținut (care rulează în pagini nesigure). */
const contentHandlers = {
  async getSettings() {
    // fiecare limbă cu starea ei: status = 'bundled' | 'imported' | 'none'; quality = 'full' | 'wordlist' | null
    return { settings, languages: engine.languages(), dictMeta };
  },
  async check({ text, lang }) {
    return engine.check(clip(text), engineOpts(cleanLang(lang) ? { lang: cleanLang(lang) } : {}));
  },
  async suggest({ word, lang, context }) {
    if (!goodStr(word, 200)) return { lang: settings.lang, suggestions: [] };
    return engine.suggest(word, engineOpts({ lang: cleanLang(lang) || settings.lang, context: goodStr(context, 20000) ? context : undefined }));
  },
  async addWord({ word }) {
    const w = goodStr(word, 200) ? word.trim() : '';
    if (!w || w.length >= 200) throw new Error('bad-word');
    if (!settings.personal.includes(w)) {
      if (settings.personal.length >= MAX_PERSONAL) throw new Error('limit');
      settings.personal = [...settings.personal, w];
    }
    await api.storage.local.set({ settings });
    return { ok: true };
  },
  async disableRule({ id }) {
    if (!goodStr(id, 80) || !id) throw new Error('bad-id');
    if (!settings.disabledRules.includes(id)) {
      if (settings.disabledRules.length >= MAX_PERSONAL) throw new Error('limit');
      settings.disabledRules = [...settings.disabledRules, id];
    }
    await api.storage.local.set({ settings });
    return { ok: true };
  },
  async toggleSite({ host }) {
    if (!goodStr(host, 199)) throw new Error('bad-host');
    const set = new Set(settings.disabledSites);
    if (!set.has(host) && set.size >= MAX_PERSONAL) throw new Error('limit');
    set.has(host) ? set.delete(host) : set.add(host);
    settings.disabledSites = [...set];
    await api.storage.local.set({ settings });
    return { disabled: set.has(host) };
  },
  async openOptions() {
    await api.runtime.openOptionsPage();
    return { ok: true };
  },
  async rewrite({ text, lang }) {
    return { text: await rewrite(text, lang) };
  },
  async fixAll({ text, lang }) {
    return engine.fixAll(text, engineOpts(cleanLang(lang) ? { lang: cleanLang(lang) } : {}));
  },
  async restore({ text, lang }) {
    return engine.restoreDiacritics(text, engineOpts(cleanLang(lang) ? { lang: cleanLang(lang) } : {}));
  },
};

/** Handlere doar pentru paginile extensiei (fereastra pop-up, setări, Studio): un script de conținut compromis nu le poate chema. */
const extensionHandlers = {
  async setSettings({ patch }) {
    settings = merge(settings, patch);
    // câmpurile eliminate de sanitizare nu trebuie salvate corupte
    await api.storage.local.set({ settings });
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
};

/** Mesajul vine dintr-o pagină a extensiei (nu dintr-un script de conținut, nici de la altă extensie)? */
export function isExtensionPage(sender) {
  if (!sender || (sender.id && sender.id !== api.runtime.id)) return false; // altă extensie ⇒ respins
  const base = api.runtime.getURL('');
  return typeof sender.url === 'string' ? sender.url.startsWith(base) : !sender.tab;
}

/** Alege handlerul pentru un mesaj, sau null (tip necunoscut / drepturi insuficiente). Căutarea e doar pe chei proprii. */
export function pickHandler(msg, sender) {
  const t = isObj(msg) && typeof msg.t === 'string' ? msg.t : null;
  if (!t) return null;
  if (Object.hasOwn(contentHandlers, t)) return contentHandlers[t];
  if (Object.hasOwn(extensionHandlers, t)) return isExtensionPage(sender) ? extensionHandlers[t] : null;
  return null;
}

api.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  const h = pickHandler(msg, sender);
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
