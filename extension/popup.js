import { t, guessUiLang, uiDir, UI_LANGS } from './ui-strings.js';
import { checkForUpdate, RELEASES_PAGE } from '../src/core/update.js';
const pickUi = (u) => (typeof u === 'string' && Object.hasOwn(UI_LANGS, u) ? u : guessUiLang());

const api = globalThis.browser ?? globalThis.chrome;
const $ = (id) => document.getElementById(id);

// service worker-ul poate fi adormit: o reîncercare scurtă, apoi popup-ul rămâne utilizabil (nu se golește) cu un mesaj
async function getSettings() {
  for (let i = 0; i < 3; i++) {
    try {
      const r = await api.runtime.sendMessage({ t: 'getSettings' });
      if (r?.ok) return r;
    } catch {}
    await new Promise((res) => setTimeout(res, 150 * (i + 1)));
  }
  return null;
}

// „Caută versiune nouă”: rețea numai la apăsare (src/core/update.js); nu depinde de fundal
function bindUpdate(ui) {
  const btn = $('upd');
  const out = $('upd-status');
  btn.textContent = t(ui, 'upd_btn');
  $('upd-hint').textContent = t(ui, 'upd_hint');
  let busy = false;
  btn.addEventListener('click', async () => {
    if (busy) return;
    busy = true;
    out.textContent = t(ui, 'upd_busy');
    const u = await checkForUpdate(api.runtime.getManifest().version);
    if (u.state === 'newer') {
      const a = document.createElement('a');
      a.href = a.textContent = RELEASES_PAGE;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      out.replaceChildren(t(ui, 'upd_new', { v: u.version }), ' ', a);
    } else out.textContent = u.state === 'latest' ? t(ui, 'upd_latest', { v: u.version }) : u.state === 'offline' ? t(ui, 'upd_offline') : t(ui, 'upd_err', { e: u.detail });
    busy = false;
  });
}

(async () => {
  const r = await getSettings();
  if (!r) {
    const ui = guessUiLang();
    document.documentElement.lang = ui;
    document.documentElement.dir = uiDir(ui);
    $('tag').textContent = t(ui, 'tagline');
    $('status').textContent = t(ui, 'connection_lost');
    $('status').setAttribute('role', 'alert');
    for (const id of ['enabled', 'site']) $(id).closest('label').hidden = true;
    $('studio').textContent = t(ui, 'studio');
    $('studio').addEventListener('click', () => api.tabs.create({ url: api.runtime.getURL('studio.html') }));
    $('opts').textContent = t(ui, 'settings');
    $('opts').addEventListener('click', () => api.runtime.openOptionsPage());
    bindUpdate(ui);
    return;
  }
  const S = r.settings;
  const ui = pickUi(S.ui);
  document.documentElement.lang = ui;
  document.documentElement.dir = uiDir(ui);
  $('ver').textContent = 'v' + api.runtime.getManifest().version;
  $('tag').textContent = t(ui, 'tagline');
  $('l-enabled').textContent = t(ui, 'enabled');
  $('studio').textContent = t(ui, 'studio');
  $('opts').textContent = t(ui, 'settings');
  $('priv').textContent = t(ui, 'privacy');
  $('kb').textContent = t(ui, 'kb_hint');
  bindUpdate(ui);
  $('enabled').checked = S.enabled;
  $('enabled').addEventListener('change', (e) => api.runtime.sendMessage({ t: 'setSettings', patch: { enabled: e.target.checked } }));

  let host = '';
  let tab;
  try {
    [tab] = await api.tabs.query({ active: true, currentWindow: true });
    host = new URL(tab.url).hostname;
  } catch {}
  if (host) {
    $('l-site').textContent = `${t(ui, 'site_on')} (${host})`;
    $('site').checked = !S.disabledSites.includes(host);
    $('site').addEventListener('change', () => api.runtime.sendMessage({ t: 'toggleSite', host }));
    try {
      const st = await api.tabs.sendMessage(tab.id, { t: 'status' });
      if (st) $('status').textContent = st.count ? `${t(ui, 'issues', { n: st.count })}${st.lang ? ' · ' + st.lang : ''}` : st.lang ? t(ui, 'none') + ' · ' + st.lang : '';
      const info = st?.lang && (r.languages || []).find((l) => l.code === st.lang);
      const POPUP_NOTE = { none: t(ui, 'dict_state_none'), wordlist: t(ui, 'dict_state_wordlist_off') };
      const note = info ? (info.status === 'none' ? POPUP_NOTE.none : info.quality === 'wordlist' && !S.partialSpelling ? POPUP_NOTE.wordlist : '') : '';
      if (note) {
        $('status').textContent += ` (${note})`;
        $('status').title = info.name;
      }
    } catch {}
  } else $('site').closest('label').hidden = true;

  $('studio').addEventListener('click', () => api.tabs.create({ url: api.runtime.getURL('studio.html') }));
  $('opts').addEventListener('click', () => api.runtime.openOptionsPage());
})();
